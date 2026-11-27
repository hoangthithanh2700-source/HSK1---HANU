import express, { Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { promises as fsp } from 'fs';
import crypto from 'crypto';
import zlib from 'zlib';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Respect reverse-proxy headers (Cloud Run / Nginx) for accurate client IP rate limiting
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Lightweight security & caching baseline headers (iframe-compatible, no X-Frame-Options)
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// ============================================================================
// ZERO-DEPENDENCY GZIP/BROTLI RESPONSE COMPRESSION (cuts JSON/JS/CSS traffic ~70%)
// ============================================================================
const COMPRESSIBLE_RE = /^(?:text\/|application\/(?:json|javascript|xml)|image\/svg\+xml)/i;

app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.method === 'HEAD') return next();
  const acceptEnc = String(req.headers['accept-encoding'] || '');
  const hasBrotli = /\bbr\b/i.test(acceptEnc);
  const hasGzip = /\bgzip\b/i.test(acceptEnc);
  if (!hasBrotli && !hasGzip) return next();

  const origSend = res.send.bind(res);
  (res as any).send = (body: any) => {
    if (res.headersSent || res.getHeader('Content-Encoding')) {
      return origSend(body);
    }

    const contentType = String(res.getHeader('Content-Type') || '');
    const isStringOrBuf = typeof body === 'string' || Buffer.isBuffer(body);
    if (!isStringOrBuf) return origSend(body);

    const buf = typeof body === 'string' ? Buffer.from(body, 'utf8') : body;
    // Skip tiny payloads or non-compressible binary content
    if (buf.length < 1024 || (contentType && !COMPRESSIBLE_RE.test(contentType))) {
      return origSend(body);
    }

    try {
      // Use fast Gzip level 4 for larger payloads (>128KB) to keep event-loop latency ultra-low under bursts
      const useGzip = hasGzip && (buf.length > 131_072 || !hasBrotli);
      const compressed = useGzip
        ? zlib.gzipSync(buf, { level: 4 })
        : zlib.brotliCompressSync(buf, {
            params: { [zlib.constants.BROTLI_PARAM_QUALITY]: buf.length > 131_072 ? 2 : 4 },
          });

      res.setHeader('Content-Encoding', useGzip ? 'gzip' : 'br');
      res.setHeader('Vary', 'Accept-Encoding');
      res.removeHeader('Content-Length');
      return origSend(compressed);
    } catch {
      return origSend(body);
    }
  };
  next();
});

// Route-scoped JSON body parsers: 25 MB ONLY on audio upload route, 512 KB everywhere else
const standardJsonParser = express.json({ limit: '512kb' });
const uploadJsonParser = express.json({ limit: '25mb' });

app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.path === '/api/recordings' && req.method === 'POST') {
    return uploadJsonParser(req, res, next);
  }
  return standardJsonParser(req, res, next);
});

// ============================================================================
// HIGH-TRAFFIC RESILIENCE: SLIDING-WINDOW RATE LIMITER & CONCURRENCY BULKHEADS
// ============================================================================
interface RateBucket {
  hits: number[];
  lastSeen: number;
}

function createRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
  name: string;
}) {
  const buckets = new Map<string, RateBucket>();
  const { windowMs, maxRequests, name } = options;

  // Periodic cleanup prevents memory growth under high unique-IP traffic
  setInterval(() => {
    const cutoff = Date.now() - windowMs * 2;
    for (const [key, bucket] of buckets.entries()) {
      if (bucket.lastSeen < cutoff) buckets.delete(key);
    }
  }, Math.max(30_000, windowMs)).unref();

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    const now = Date.now();
    const windowStart = now - windowMs;

    let bucket = buckets.get(ip);
    if (!bucket) {
      // Bound total tracked IPs to prevent unbounded memory growth
      if (buckets.size > 10_000) {
        const oldestKey = buckets.keys().next().value;
        if (oldestKey !== undefined) buckets.delete(oldestKey);
      }
      bucket = { hits: [], lastSeen: now };
      buckets.set(ip, bucket);
    }

    // Prune timestamps outside the sliding window
    while (bucket.hits.length > 0 && bucket.hits[0] <= windowStart) {
      bucket.hits.shift();
    }
    bucket.lastSeen = now;

    if (bucket.hits.length >= maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((bucket.hits[0] + windowMs - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      return res.status(429).json({
        success: false,
        error: `Hệ thống đang có nhiều lượt truy cập (${name}). Vui lòng thử lại sau ${retryAfterSec} giây.`,
      });
    }

    bucket.hits.push(now);
    next();
  };
}

// Classroom-friendly limits (supports shared school/office Wi-Fi while blocking abuse loops)
const ttsRateLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 180, name: 'TTS' });
const aiRateLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 90, name: 'AI' });
const uploadRateLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 25, name: 'Upload' });

// Bounded concurrency bulkhead with queue & wait timeout so upstream spikes never crash Node
class AsyncSemaphore {
  private active = 0;
  private queue: Array<{
    resolve: (release: () => void) => void;
    reject: (err: Error) => void;
    timer: NodeJS.Timeout;
  }> = [];

  constructor(
    private readonly maxConcurrent: number,
    private readonly maxQueue: number,
    private readonly queueTimeoutMs: number
  ) {}

  acquire(): Promise<() => void> {
    if (this.active < this.maxConcurrent) {
      this.active += 1;
      return Promise.resolve(this.createRelease());
    }
    if (this.queue.length >= this.maxQueue) {
      return Promise.reject(new Error('SERVER_BUSY'));
    }
    return new Promise((resolve, reject) => {
      const entry = {
        resolve,
        reject,
        timer: setTimeout(() => {
          const idx = this.queue.indexOf(entry);
          if (idx >= 0) this.queue.splice(idx, 1);
          reject(new Error('QUEUE_TIMEOUT'));
        }, this.queueTimeoutMs),
      };
      this.queue.push(entry);
    });
  }

  private createRelease(): () => void {
    let released = false;
    return () => {
      if (released) return;
      released = true;
      const next = this.queue.shift();
      if (next) {
        clearTimeout(next.timer);
        next.resolve(this.createRelease());
      } else {
        this.active = Math.max(0, this.active - 1);
      }
    };
  }

  stats() {
    return { active: this.active, queued: this.queue.length, max: this.maxConcurrent };
  }
}

// Separate bulkheads so heavy TTS bursts never starve interactive AI calls or grading
const ttsBulkhead = new AsyncSemaphore(10, 90, 8000);
const aiBulkhead = new AsyncSemaphore(14, 60, 7000);

function isTransientUpstreamError(err: any): boolean {
  const status = Number(err?.status || err?.statusCode || err?.code);
  if (status === 429 || status === 500 || status === 502 || status === 503 || status === 504) {
    return true;
  }
  const msg = String(err?.message || '').toLowerCase();
  return (
    msg.includes('429') ||
    msg.includes('resource exhausted') ||
    msg.includes('rate limit') ||
    msg.includes('overloaded') ||
    msg.includes('unavailable') ||
    msg.includes('econnreset') ||
    msg.includes('etimedout')
  );
}

async function runWithTimeoutAndRetry<T>(
  bulkhead: AsyncSemaphore,
  task: () => Promise<T>,
  options: { timeoutMs: number; maxRetries?: number }
): Promise<T> {
  const maxRetries = options.maxRetries ?? 1;
  const release = await bulkhead.acquire();
  try {
    let lastError: any = null;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      let timeoutId: NodeJS.Timeout | undefined;
      try {
        const timeoutPromise = new Promise<never>((_, reject) => {
          timeoutId = setTimeout(() => reject(new Error('UPSTREAM_TIMEOUT')), options.timeoutMs);
        });
        return await Promise.race([task(), timeoutPromise]);
      } catch (err: any) {
        lastError = err;
        if (attempt < maxRetries && isTransientUpstreamError(err)) {
          const backoffMs = 220 * Math.pow(2, attempt) + Math.floor(Math.random() * 140);
          await new Promise((r) => setTimeout(r, backoffMs));
          continue;
        }
        throw err;
      } finally {
        if (timeoutId) clearTimeout(timeoutId);
      }
    }
    throw lastError;
  } finally {
    release();
  }
}

// Safe path boundary confinement helper
function resolveConfinedPath(baseDir: string, fileName: string): string | null {
  const resolvedBase = path.resolve(baseDir);
  const target = path.resolve(resolvedBase, fileName);
  if (!target.startsWith(resolvedBase + path.sep)) {
    return null;
  }
  return target;
}

// Generic bounded TTL LRU Cache for fast AI/metadata caching
class TtlLruCache<V> {
  private map = new Map<string, { value: V; expiresAt: number; bytes: number }>();
  private totalBytes = 0;

  constructor(
    private readonly maxEntries: number,
    private readonly maxTotalBytes: number,
    private readonly defaultTtlMs: number
  ) {}

  get(key: string): V | null {
    const entry = this.map.get(key);
    if (!entry) return null;
    if (entry.expiresAt > 0 && Date.now() > entry.expiresAt) {
      this.totalBytes = Math.max(0, this.totalBytes - entry.bytes);
      this.map.delete(key);
      return null;
    }
    // Refresh LRU order
    this.map.delete(key);
    this.map.set(key, entry);
    return entry.value;
  }

  set(key: string, value: V, bytes = 1024, ttlMs = this.defaultTtlMs) {
    const prev = this.map.get(key);
    if (prev) {
      this.totalBytes = Math.max(0, this.totalBytes - prev.bytes);
      this.map.delete(key);
    }

    const expiresAt = ttlMs > 0 ? Date.now() + ttlMs : 0;
    this.map.set(key, { value, expiresAt, bytes });
    this.totalBytes += bytes;

    while (this.map.size > this.maxEntries || this.totalBytes > this.maxTotalBytes) {
      const oldestKey = this.map.keys().next().value;
      if (oldestKey === undefined || oldestKey === key) break;
      const oldest = this.map.get(oldestKey);
      if (oldest) this.totalBytes = Math.max(0, this.totalBytes - oldest.bytes);
      this.map.delete(oldestKey);
    }
  }

  delete(key: string) {
    const prev = this.map.get(key);
    if (prev) {
      this.totalBytes = Math.max(0, this.totalBytes - prev.bytes);
      this.map.delete(key);
    }
  }

  stats() {
    return { entries: this.map.size, memoryMb: Number((this.totalBytes / (1024 * 1024)).toFixed(2)) };
  }
}

// ============================================================================
// INITIALIZE GEMINI CLIENT (server-side API key strictly via process.env)
// ============================================================================
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Fallback canned responses if Gemini API is unavailable or temporarily busy
const FALLBACK_RESPONSES: Record<string, any[]> = {
  default: [
    {
      chinese: '你好！我是小语。很高兴听到你的声音！',
      pinyin: 'Nǐ hǎo! Wǒ shì Xiǎoyǔ. Hěn gāoxìng tīng dào nǐ de shēngyīn!',
      vietnamese: 'Xin chào! Mình là Tiểu Ngữ. Rất vui được nghe giọng nói của bạn!',
      suggestedReplies: [
        { chinese: '你好！小语。', pinyin: 'Nǐ hǎo! Xiǎoyǔ.', vietnamese: 'Chào bạn! Tiểu Ngữ.' },
        { chinese: '我也很高兴！', pinyin: 'Wǒ yě hěn gāoxìng!', vietnamese: 'Mình cũng rất vui!' },
        { chinese: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', vietnamese: 'Bạn tên là gì?' },
      ],
      coachingTip: "Khi phát âm 'Nǐ hǎo' (hai thanh 3 đi liền nhau), nhớ biến điệu từ 'Nǐ' đọc thành 'Ní' nhé!",
    },
    {
      chinese: '今天你学汉语了吗？感觉怎么样？',
      pinyin: 'Jīntiān nǐ xué Hànyǔ le ma? Gǎnjué zěnmeyàng?',
      vietnamese: 'Hôm nay bạn đã học tiếng Trung chưa? Cảm thấy thế nào?',
      suggestedReplies: [
        { chinese: '我学了，汉语很有趣。', pinyin: 'Wǒ xué le, Hànyǔ hěn yǒuqù.', vietnamese: 'Mình học rồi, tiếng Trung rất thú vị.' },
        { chinese: '有一点儿难，但我喜欢。', pinyin: 'Yǒu yìdiǎnr nán, dàn wǒ xǐhuan.', vietnamese: 'Có một chút khó, nhưng mình rất thích.' },
        { chinese: '我正在练习发音。', pinyin: 'Wǒ zhèngzài liànxí fāyīn.', vietnamese: 'Mình đang luyện phát âm nè.' },
      ],
      coachingTip: "Cụm từ '好好学习，天天向上' - Chăm chỉ học tập, mỗi ngày đều tiến bộ!",
    },
  ],
};

// ============================================================================
// LOCAL HANZI STROKE DATA API (Non-blocking async I/O + Bounded LRU + Immutable HTTP Cache)
// ============================================================================
const HANZI_DATA_DIR = path.resolve(__dirname, 'node_modules', 'hanzi-writer-data');
const hanziStrokeCache = new TtlLruCache<string>(2500, 20 * 1024 * 1024, 0);

app.get('/api/hanzi-data/:char', async (req: Request, res: Response) => {
  const raw = String(req.params.char || '').trim();
  const char = raw.replace(/\.json$/i, '');
  if (!/^\p{Script=Han}$/u.test(char)) {
    return res.status(400).json({ error: 'Invalid Chinese character' });
  }

  const cached = hanziStrokeCache.get(char);
  if (cached) {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=604800, immutable');
    return res.send(cached);
  }

  const filePath = resolveConfinedPath(HANZI_DATA_DIR, `${char}.json`);
  if (!filePath) {
    return res.status(400).json({ error: 'Invalid path' });
  }

  try {
    const jsonText = await fsp.readFile(filePath, 'utf8');
    hanziStrokeCache.set(char, jsonText, Buffer.byteLength(jsonText, 'utf8'));
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=604800, immutable');
    return res.send(jsonText);
  } catch (err: any) {
    if (err?.code === 'ENOENT') {
      return res.status(404).json({ error: 'Stroke data not found' });
    }
    return res.status(500).json({ error: 'Failed to read stroke data' });
  }
});

// ============================================================================
// SHORT-TTL AI RESPONSE CACHES (deduplicates common HSK 1 evaluations across users)
// ============================================================================
const aiEvalCache = new TtlLruCache<any>(600, 4 * 1024 * 1024, 15 * 60 * 1000);
const aiCheckCache = new TtlLruCache<any>(600, 4 * 1024 * 1024, 15 * 60 * 1000);

// API: AI Tiểu Ngữ Phone Call
app.post('/api/gemini/call', aiRateLimiter, async (req: Request, res: Response) => {
  try {
    const message = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 400) : '';
    const lessonTopic = typeof req.body?.lessonTopic === 'string' ? req.body.lessonTopic.trim().slice(0, 140) : '';
    const lessonId = Number(req.body?.lessonId) || '';
    const keyWords = Array.isArray(req.body?.keyWords) ? req.body.keyWords : [];
    const history = Array.isArray(req.body?.history) ? req.body.history : [];

    if (!ai) {
      const fallbackList = FALLBACK_RESPONSES.default;
      const randomFallback = fallbackList[Math.floor(Math.random() * fallbackList.length)];
      return res.json({ success: true, data: randomFallback, note: 'demo_mode' });
    }

    const keyWordsHint =
      keyWords.length > 0
        ? ` Từ trọng tâm Bài ${lessonId}: ${keyWords.slice(0, 12).map((k: any) => String(k).slice(0, 30)).join(', ')}.`
        : '';

    const systemInstruction = `Bạn là AI Tiểu Ngữ (小语) — người bạn luyện nói HSK 1 cực kỳ dịu dàng, linh hoạt, phản xạ tự nhiên nhanh nhạy như đối thoại thật (phong cách Doubao) với học viên Việt Nam mới học từ đầu.
Chủ đề: "${lessonTopic || 'Giao tiếp HSK 1'}".${keyWordsHint}
Quy tắc:
1. Người học là trên hết: luôn khích lệ, không chê bai; bỏ qua các tiếng ngập ngừng (ờm, à, 嗯, 呃) trong câu nói của học viên.
2. Chỉ dùng từ vựng & ngữ pháp HSK 1, câu tiếng Trung ngắn gọn tự nhiên (1–2 câu ngắn để nghe và phản xạ ngay).
3. Viết coachingTip tiếng Việt thật ngắn (1 câu dịu dàng), gợi ý đúng 3 câu trả lời ngắn (suggestedReplies) bám sát bài học.
4. Trả về JSON đúng schema.`;

    const compactHistory = history.slice(-4);
    const chatPrompt = `Hội thoại gần nhất: ${JSON.stringify(compactHistory)}
Học viên vừa nói: "${message || 'Bắt đầu cuộc gọi'}".
Phản hồi tự nhiên, nhanh nhạy và ấm áp.`;

    const response = await runWithTimeoutAndRetry(
      aiBulkhead,
      () =>
        ai!.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: chatPrompt,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                chinese: {
                  type: Type.STRING,
                  description: 'Câu tiếng Trung ngắn gọn tự nhiên (1-2 câu HSK 1)',
                },
                pinyin: {
                  type: Type.STRING,
                  description: 'Pinyin có dấu chuẩn từng chữ',
                },
                vietnamese: {
                  type: Type.STRING,
                  description: 'Nghĩa tiếng Việt tự nhiên, gần gũi',
                },
                suggestedReplies: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      chinese: { type: Type.STRING },
                      pinyin: { type: Type.STRING },
                      vietnamese: { type: Type.STRING },
                    },
                    required: ['chinese', 'pinyin', 'vietnamese'],
                  },
                  description: '3 gợi ý trả lời ngắn HSK 1',
                },
                coachingTip: {
                  type: Type.STRING,
                  description: '1 câu mẹo phát âm/ngữ pháp ngắn dịu dàng bằng tiếng Việt',
                },
              },
              required: ['chinese', 'pinyin', 'vietnamese', 'suggestedReplies', 'coachingTip'],
            },
          },
        }),
      { timeoutMs: 6500, maxRetries: 1 }
    );

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error('Gemini Call Note:', error?.message || error);
    const fallbackList = FALLBACK_RESPONSES.default;
    const randomFallback = fallbackList[Math.floor(Math.random() * fallbackList.length)];
    return res.json({ success: true, data: randomFallback, note: 'fallback_handled' });
  }
});

// API: Flexible Gentle Reply Evaluator for AI Tiểu Ngữ ("Ý bạn là ... đúng không?")
app.post('/api/gemini/evaluate-reply', aiRateLimiter, async (req: Request, res: Response) => {
  try {
    const userMessage = typeof req.body?.userMessage === 'string' ? req.body.userMessage.trim().slice(0, 300) : '';
    const currentQuestion = typeof req.body?.currentQuestion === 'string' ? req.body.currentQuestion.trim().slice(0, 300) : '';
    const currentQuestionVi = typeof req.body?.currentQuestionVi === 'string' ? req.body.currentQuestionVi.trim().slice(0, 300) : '';
    const lessonTopic = typeof req.body?.lessonTopic === 'string' ? req.body.lessonTopic.trim().slice(0, 120) : 'HSK 1';
    const expectedExamples = Array.isArray(req.body?.expectedExamples) ? req.body.expectedExamples.slice(0, 3) : [];

    if (!userMessage) {
      return res.status(400).json({ success: false, error: 'Missing userMessage' });
    }

    const cacheKey = `${lessonTopic}|${currentQuestion}|${userMessage}`;
    const cached = aiEvalCache.get(cacheKey);
    if (cached) {
      return res.json({ success: true, data: cached, cached: true });
    }

    if (!ai) {
      return res.status(503).json({ success: false, error: 'Evaluator unavailable' });
    }

    const evalInstruction = `Trợ lý sư phạm tiếng Trung HSK 1 siêu nhanh, dịu dàng và linh hoạt.
Bỏ qua hoàn toàn các tiếng ngập ngừng/đệm (嗯, 呃, 啊, 哦, ờm, à, um, uh) khi đánh giá.
Quy tắc:
1. isAcceptable = true nếu câu học viên bằng tiếng Trung đúng nghĩa cơ bản và hợp lý với câu hỏi hiện tại (chấp nhận tên, tuổi, số lượng, món ăn, địa điểm khác mẫu hoặc câu trả lời ngắn tự nhiên như "我很忙", "不客气", "河内", "好啊").
2. isAcceptable = false nếu sai ngữ pháp HSK 1 rõ ("我人越南", "我不有", "二个", "我是名字..."), lạc đề, nói tiếng Việt/Anh không có chữ Hán, hoặc thiếu nghĩa.
3. Khi isAcceptable = false: đoán tinh tế câu HSK 1 chuẩn ngắn nhất (intendedChinese, intendedPinyin, intendedVietnamese), chọn promptStyle ("yisi" hoặc "xiangshuo"), và viết 1 câu gentleTip tiếng Việt ngắn gọn khích lệ mời nói "对" (duì).`;

    const evalPrompt = `Bài: ${lessonTopic}
Câu hỏi: "${currentQuestion}" (${currentQuestionVi})
Ví dụ: ${JSON.stringify(expectedExamples)}
Học viên nói: "${userMessage}"`;

    const response = await runWithTimeoutAndRetry(
      aiBulkhead,
      () =>
        ai!.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: evalPrompt,
          config: {
            systemInstruction: evalInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                isAcceptable: {
                  type: Type.BOOLEAN,
                  description: 'true nếu phù hợp HSK 1; false nếu cần Tiểu Ngữ gợi ý xác nhận nhẹ nhàng',
                },
                intendedChinese: {
                  type: Type.STRING,
                  description: 'Câu HSK 1 chuẩn xác nhất thể hiện ý học viên',
                },
                intendedPinyin: {
                  type: Type.STRING,
                  description: 'Pinyin có dấu chuẩn cho intendedChinese',
                },
                intendedVietnamese: {
                  type: Type.STRING,
                  description: 'Nghĩa tiếng Việt tự nhiên của intendedChinese',
                },
                promptStyle: {
                  type: Type.STRING,
                  description: '"yisi" hoặc "xiangshuo"',
                },
                gentleTip: {
                  type: Type.STRING,
                  description: '1 câu hướng dẫn ngắn dịu dàng bằng tiếng Việt',
                },
              },
              required: ['isAcceptable', 'intendedChinese', 'intendedPinyin', 'intendedVietnamese', 'promptStyle', 'gentleTip'],
            },
          },
        }),
      { timeoutMs: 4500, maxRetries: 1 }
    );

    const parsed = JSON.parse(response.text || '{}');
    aiEvalCache.set(cacheKey, parsed, 1024);
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error('Gemini Evaluate Error:', error?.message || error);
    return res.status(502).json({ success: false, error: 'Evaluation unavailable' });
  }
});

// API: AI Grading (0-100 scale) & Detailed Error Correction for Personal Speaking Monologues
app.post('/api/gemini/grade-monologue', aiRateLimiter, async (req: Request, res: Response) => {
  try {
    const transcript = typeof req.body?.transcript === 'string' ? req.body.transcript.trim().slice(0, 2000) : '';
    const topicTitleVi = typeof req.body?.topicTitleVi === 'string' ? req.body.topicTitleVi.trim().slice(0, 140) : 'Luyện nói HSK 1';
    const topicTitleCn = typeof req.body?.topicTitleCn === 'string' ? req.body.topicTitleCn.trim().slice(0, 120) : '';
    const promptGuide = typeof req.body?.promptGuide === 'string' ? req.body.promptGuide.trim().slice(0, 600) : '';
    const expectedPoints = Array.isArray(req.body?.expectedPoints) ? req.body.expectedPoints.slice(0, 12) : [];

    if (!transcript) {
      return res.status(400).json({ success: false, error: 'Vui lòng thu âm hoặc nhập nội dung bài nói trước khi chấm điểm.' });
    }

    if (!ai) {
      return res.status(503).json({ success: false, error: 'Dịch vụ AI chấm điểm chưa sẵn sàng. Vui lòng thử lại sau.' });
    }

    const systemInstruction = `Bạn là giáo viên tiếng Trung HSK 1 giàu kinh nghiệm, tận tâm chấm bài luyện nói cá nhân cho học viên Việt Nam.
Nhiệm vụ: Đánh giá bài nói (transcript tiếng Trung) theo thang điểm 100 một cách công tâm, chính xác, khích lệ và sửa lỗi thật cụ thể bằng tiếng Việt.

Tiêu chí chấm điểm (0–100):
- content (Nội dung & Đủ ý): Có bám sát chủ đề và trả lời đủ các ý chính không?
- grammar (Ngữ pháp HSK 1): Trật tự từ, lượng từ, trợ từ (的/了/吗/在), vị trí trạng ngữ thời gian/địa điểm có đúng không?
- vocabulary (Từ vựng & Diễn đạt): Dùng từ chính xác, tự nhiên với trình độ HSK 1 chưa?
- fluency (Độ mạch lạc & Tự nhiên): Các câu liên kết trôi chảy, rõ nghĩa không?
- score: Điểm tổng kết 0–100 phù hợp với 4 điểm thành phần (nếu transcript quá ngắn 1-2 từ hoặc không phải tiếng Trung thì điểm dưới 40; nếu tốt và đủ ý HSK 1 thì 80–98).

Quy tắc sửa lỗi (errors):
- Nếu phát hiện lỗi ngữ pháp, sai từ, thiếu lượng từ, sai trật tự câu, hoặc diễn đạt thiếu tự nhiên: liệt kê rõ từng lỗi với original (câu/cụm học viên nói), corrected (câu sửa đúng), pinyin (có dấu chuẩn), errorType (ví dụ: "Ngữ pháp", "Từ vựng", "Lượng từ", "Trật tự từ", "Chính tả/Nhận diện"), và explanationVi (giải thích ngắn gọn, dễ hiểu bằng tiếng Việt vì sao sai và cách sửa).
- Nếu bài nói không có lỗi ngữ pháp nào, trả mảng errors rỗng [] và khen ngợi trong overallFeedback.
- Luôn cung cấp improvedVersion (bài nói hoàn chỉnh đã sửa lỗi và làm tự nhiên hơn theo đúng thông tin cá nhân của học viên) gồm chinese, pinyin, vietnamese.
- Trả về đúng JSON schema.`;

    const userPrompt = `Chủ đề bài nói: ${topicTitleVi} (${topicTitleCn})
Yêu cầu đề bài: ${promptGuide}
Các ý gợi ý nên có: ${JSON.stringify(expectedPoints)}

Transcript bài nói của học viên:
"""
${transcript}
"""

Hãy chấm điểm thang 100, phân tích điểm mạnh, chỉ ra mọi lỗi sai (nếu có) kèm giải thích tiếng Việt dễ hiểu, và đề xuất phiên bản bài nói hoàn chỉnh.`;

    const response = await runWithTimeoutAndRetry(
      aiBulkhead,
      () =>
        ai!.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: userPrompt,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                score: { type: Type.INTEGER, description: 'Điểm tổng thang 0-100' },
                levelLabel: { type: Type.STRING, description: 'Xếp loại ngắn (VD: Xuất sắc, Rất tốt, Khá tốt, Đạt yêu cầu, Cần luyện thêm)' },
                subScores: {
                  type: Type.OBJECT,
                  properties: {
                    content: { type: Type.INTEGER },
                    grammar: { type: Type.INTEGER },
                    vocabulary: { type: Type.INTEGER },
                    fluency: { type: Type.INTEGER },
                  },
                  required: ['content', 'grammar', 'vocabulary', 'fluency'],
                },
                overallFeedback: { type: Type.STRING, description: 'Nhận xét tổng quan ấm áp, cụ thể bằng tiếng Việt (2-3 câu)' },
                strengths: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '2-3 điểm mạnh của bài nói bằng tiếng Việt',
                },
                errors: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      original: { type: Type.STRING, description: 'Cụm/câu bị lỗi trong transcript' },
                      corrected: { type: Type.STRING, description: 'Cụm/câu tiếng Trung đã sửa chuẩn' },
                      pinyin: { type: Type.STRING, description: 'Pinyin có dấu của cụm/câu đã sửa' },
                      errorType: { type: Type.STRING, description: 'Loại lỗi (Ngữ pháp / Từ vựng / Lượng từ / Trật tự từ / Diễn đạt)' },
                      explanationVi: { type: Type.STRING, description: 'Giải thích rõ ràng bằng tiếng Việt vì sao sai và cách nhớ' },
                    },
                    required: ['original', 'corrected', 'pinyin', 'errorType', 'explanationVi'],
                  },
                },
                improvedVersion: {
                  type: Type.OBJECT,
                  properties: {
                    chinese: { type: Type.STRING, description: 'Bài nói hoàn chỉnh bằng chữ Hán đã sửa mượt mà theo ý học viên' },
                    pinyin: { type: Type.STRING, description: 'Pinyin có dấu chuẩn cho toàn bài' },
                    vietnamese: { type: Type.STRING, description: 'Bản dịch tiếng Việt tự nhiên' },
                  },
                  required: ['chinese', 'pinyin', 'vietnamese'],
                },
              },
              required: ['score', 'levelLabel', 'subScores', 'overallFeedback', 'strengths', 'errors', 'improvedVersion'],
            },
          },
        }),
      { timeoutMs: 14_000, maxRetries: 1 }
    );

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error('Gemini Grade Monologue Error:', error?.message || error);
    const status = error?.message === 'SERVER_BUSY' || error?.message === 'QUEUE_TIMEOUT' ? 503 : 502;
    return res.status(status).json({
      success: false,
      error: 'Hệ thống chấm điểm đang bận do có nhiều lượt truy cập. Vui lòng thử lại sau vài giây.',
    });
  }
});

// API: Quick AI Feedback for Themed Dialogue Q&A Answer
app.post('/api/gemini/check-dialogue-answer', aiRateLimiter, async (req: Request, res: Response) => {
  try {
    const questionCn = typeof req.body?.questionCn === 'string' ? req.body.questionCn.trim().slice(0, 300) : '';
    const questionVi = typeof req.body?.questionVi === 'string' ? req.body.questionVi.trim().slice(0, 300) : '';
    const userAnswer = typeof req.body?.userAnswer === 'string' ? req.body.userAnswer.trim().slice(0, 400) : '';
    const sampleAnswer = typeof req.body?.sampleAnswer === 'string' ? req.body.sampleAnswer.trim().slice(0, 300) : '';

    if (!userAnswer) {
      return res.status(400).json({ success: false, error: 'Thiếu câu trả lời của học viên.' });
    }

    const cacheKey = `${questionCn}|${userAnswer}`;
    const cached = aiCheckCache.get(cacheKey);
    if (cached) {
      return res.json({ success: true, data: cached, cached: true });
    }

    if (!ai) {
      return res.status(503).json({ success: false, error: 'Dịch vụ AI nhận xét chưa sẵn sàng.' });
    }

    const systemInstruction = `Bạn là giáo viên tiếng Trung HSK 1 chấm câu trả lời hội thoại ngắn cho học viên Việt Nam.
Đánh giá xem câu trả lời tiếng Trung có đúng trọng tâm câu hỏi và đúng ngữ pháp HSK 1 không (chấp nhận mọi thông tin cá nhân thật như tên, tuổi, quê quán, giờ giấc, món ăn, giá tiền khác mẫu).
Trả về JSON gồm:
- isCorrect: true nếu đúng nghĩa và ngữ pháp chấp nhận được, false nếu sai ngữ pháp rõ ràng hoặc lạc đề.
- score: điểm 0-100 cho câu trả lời.
- correctedChinese: câu tiếng Trung chuẩn (nếu đã đúng thì giữ nguyên hoặc tinh chỉnh nhẹ cho tự nhiên).
- correctedPinyin: pinyin có dấu cho correctedChinese.
- explanationVi: 1-2 câu nhận xét/giải thích ngắn gọn bằng tiếng Việt (nếu có lỗi thì giải thích rõ lỗi gì).`;

    const response = await runWithTimeoutAndRetry(
      aiBulkhead,
      () =>
        ai!.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Câu hỏi: "${questionCn}" (${questionVi})
Câu trả lời mẫu tham khảo: "${sampleAnswer}"
Học viên trả lời: "${userAnswer}"`,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                isCorrect: { type: Type.BOOLEAN },
                score: { type: Type.INTEGER },
                correctedChinese: { type: Type.STRING },
                correctedPinyin: { type: Type.STRING },
                explanationVi: { type: Type.STRING },
              },
              required: ['isCorrect', 'score', 'correctedChinese', 'correctedPinyin', 'explanationVi'],
            },
          },
        }),
      { timeoutMs: 8500, maxRetries: 1 }
    );

    const parsed = JSON.parse(response.text || '{}');
    aiCheckCache.set(cacheKey, parsed, 1024);
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error('Gemini Check Dialogue Answer Error:', error?.message || error);
    const status = error?.message === 'SERVER_BUSY' || error?.message === 'QUEUE_TIMEOUT' ? 503 : 502;
    return res.status(status).json({
      success: false,
      error: 'Không thể nhận xét câu trả lời lúc này. Vui lòng thử lại sau vài giây.',
    });
  }
});

// ============================================================================
// 2-TIER TTS CACHE (Memory Byte-Bounded LRU + Persistent Disk Cache) + SINGLE-FLIGHT COALESCING
// Prevents duplicate Gemini TTS calls when hundreds of students play the same lesson concurrently
// ============================================================================
interface CachedTtsPayload {
  audioBase64: string;
  mimeType: string;
}

const TTS_DISK_CACHE_DIR = path.resolve(__dirname, 'data', 'tts-cache');
const TTS_DISK_MAX_FILES = 2500;
fs.mkdirSync(TTS_DISK_CACHE_DIR, { recursive: true });

// Tier 1: Fast memory LRU capped at 1500 entries OR 120 MB
const ttsMemoryCache = new TtlLruCache<CachedTtsPayload>(1500, 120 * 1024 * 1024, 0);
// Single-flight deduplication map so concurrent identical TTS requests share 1 upstream call
const inFlightTtsMap = new Map<string, Promise<CachedTtsPayload>>();

function ttsDiskFileName(cacheKey: string): string {
  const hash = crypto.createHash('sha256').update(cacheKey).digest('hex');
  return `${hash}.json`;
}

async function readTtsFromDisk(cacheKey: string): Promise<CachedTtsPayload | null> {
  const target = resolveConfinedPath(TTS_DISK_CACHE_DIR, ttsDiskFileName(cacheKey));
  if (!target) return null;
  try {
    const raw = await fsp.readFile(target, 'utf8');
    const parsed = JSON.parse(raw);
    if (typeof parsed?.audioBase64 === 'string' && parsed.audioBase64.length > 0) {
      return {
        audioBase64: parsed.audioBase64,
        mimeType: typeof parsed.mimeType === 'string' ? parsed.mimeType : 'audio/wav',
      };
    }
  } catch {
    // Disk miss
  }
  return null;
}

async function writeTtsToDisk(cacheKey: string, payload: CachedTtsPayload): Promise<void> {
  const target = resolveConfinedPath(TTS_DISK_CACHE_DIR, ttsDiskFileName(cacheKey));
  if (!target) return;
  try {
    await fsp.writeFile(target, JSON.stringify(payload), 'utf8');
  } catch {
    // Non-fatal disk cache write skip
  }
}

// Background disk cache cap maintenance (non-blocking)
async function pruneTtsDiskCache() {
  try {
    const files = await fsp.readdir(TTS_DISK_CACHE_DIR);
    if (files.length <= TTS_DISK_MAX_FILES) return;
    const stats = await Promise.all(
      files.map(async (name) => {
        const full = resolveConfinedPath(TTS_DISK_CACHE_DIR, name);
        if (!full) return null;
        try {
          const st = await fsp.stat(full);
          return { full, mtimeMs: st.mtimeMs };
        } catch {
          return null;
        }
      })
    );
    const valid = stats.filter(Boolean) as Array<{ full: string; mtimeMs: number }>;
    valid.sort((a, b) => a.mtimeMs - b.mtimeMs);
    const toDelete = valid.slice(0, Math.max(0, valid.length - Math.floor(TTS_DISK_MAX_FILES * 0.85)));
    await Promise.all(toDelete.map((item) => fsp.unlink(item.full).catch(() => {})));
  } catch {
    // Ignore prune errors
  }
}
setInterval(() => {
  pruneTtsDiskCache();
}, 30 * 60 * 1000).unref();

const ALLOWED_TTS_VOICES = new Set(['Zephyr', 'Kore', 'Puck', 'Charon', 'Fenrir']);

// API: Studio Standard Beijing Mandarin TTS with Upgraded Crisp Tone 4 (去声 51)
app.post('/api/gemini/tts', ttsRateLimiter, async (req: Request, res: Response) => {
  try {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const requestedVoice = typeof req.body?.voiceName === 'string' ? req.body.voiceName : 'Zephyr';
    const voiceName = ALLOWED_TTS_VOICES.has(requestedVoice) ? requestedVoice : 'Zephyr';
    const speedNum = Number(req.body?.speed) || 0.85;
    const paceBucket = speedNum <= 0.78 ? 'slow' : speedNum >= 0.96 ? 'normal' : 'clear';
    const requestedMode = typeof req.body?.mode === 'string' ? req.body.mode : '';
    const mode =
      requestedMode === 'word' || requestedMode === 'dialogue' || requestedMode === 'sentence'
        ? requestedMode
        : rawText.length <= 6
          ? 'word'
          : 'dialogue';

    if (!rawText) {
      return res.status(400).json({ success: false, error: 'Missing text for TTS' });
    }

    const cleanText = rawText.slice(0, 400);
    const cacheKey = `v2-t4|${voiceName}|${mode}|${paceBucket}|${cleanText}`;

    // Tier 1: Fast memory hit (< 1ms)
    const memHit = ttsMemoryCache.get(cacheKey);
    if (memHit) {
      return res.json({
        success: true,
        audioBase64: memHit.audioBase64,
        mimeType: memHit.mimeType,
        cached: true,
      });
    }

    // Tier 2: Persistent disk hit (< 3ms across restarts, zero Gemini quota used)
    const diskHit = await readTtsFromDisk(cacheKey);
    if (diskHit) {
      ttsMemoryCache.set(cacheKey, diskHit, Buffer.byteLength(diskHit.audioBase64, 'utf8'));
      return res.json({
        success: true,
        audioBase64: diskHit.audioBase64,
        mimeType: diskHit.mimeType,
        cached: true,
      });
    }

    if (!ai) {
      return res.status(503).json({ success: false, error: 'TTS service unavailable' });
    }

    // Single-flight coalescing: share one upstream synthesis across concurrent identical requests
    let pending = inFlightTtsMap.get(cacheKey);
    if (!pending) {
      const paceStyle =
        paceBucket === 'slow'
          ? 'Speak slowly, distinctly, and clearly for HSK 1 beginners with full canonical tone contours.'
          : paceBucket === 'normal'
            ? 'Speak at a clear, natural, authentic Beijing textbook pace.'
            : 'Speak at a crisp, measured, student-friendly Beijing Putonghua teaching pace.';

      const modeToneGuidance =
        mode === 'word'
          ? 'Textbook vocabulary citation style: pronounce every syllable distinctly with textbook-perfect canonical pitch contours. Make every Fourth Tone (去声, 51) unmistakably sharp, decisive, and energetic — starting high at level 5 and dropping cleanly all the way down to level 1 without flattening or trailing upward.'
          : 'HSK 1 textbook dialogue & reading style: crystal-clear Standard Beijing Mandarin with vivid, authoritative, decisive Fourth Tones (去声 51 — strong crisp high-to-low 5-to-1 pitch drop, never flat or weak), accurate 不 (bù/bú) and 一 (yī/yí/yì) tone sandhi, and natural third-tone sandhi.';

      const stylePrompt =
        `Pure, bright, articulate studio voice in certified Standard Beijing Mandarin (标准北京普通话 一级甲等 HSK 教材标准录音): ` +
        `${modeToneGuidance} Clear retroflexes (zh/ch/sh/r), clean light neutral tones, and natural Beijing intonation. ${paceStyle}`;

      pending = runWithTimeoutAndRetry(
        ttsBulkhead,
        async () => {
          const response: any = await ai!.models.generateContent({
            model: 'gemini-3.8-flash-lite-tts',
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: cleanText,
                    speechMetadata: {
                      style: stylePrompt,
                    },
                  },
                ],
              },
            ],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName },
                },
              },
            },
          });

          const inlineData = response?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
          const audioBase64 = inlineData?.data;
          const mimeType = inlineData?.mimeType || 'audio/wav';
          if (!audioBase64) {
            throw new Error('EMPTY_TTS_AUDIO');
          }
          const payload: CachedTtsPayload = { audioBase64, mimeType };
          ttsMemoryCache.set(cacheKey, payload, Buffer.byteLength(audioBase64, 'utf8'));
          // Persist asynchronously without blocking the HTTP response
          writeTtsToDisk(cacheKey, payload).catch(() => {});
          return payload;
        },
        { timeoutMs: 10_000, maxRetries: 1 }
      ).finally(() => {
        inFlightTtsMap.delete(cacheKey);
      });

      inFlightTtsMap.set(cacheKey, pending);
    }

    const result = await pending;
    return res.json({
      success: true,
      audioBase64: result.audioBase64,
      mimeType: result.mimeType,
      cached: false,
    });
  } catch (error: any) {
    console.error('Gemini TTS Error:', error?.message || error);
    const status = error?.message === 'SERVER_BUSY' || error?.message === 'QUEUE_TIMEOUT' ? 503 : 502;
    return res.status(status).json({
      success: false,
      error: 'Failed to synthesize Beijing Mandarin speech',
    });
  }
});

// ============================================================================
// CALL RECORDING STORAGE & SHAREABLE LINKS (MINIMUM 72-HOUR RETENTION, ASYNC I/O)
// ============================================================================
const RECORDINGS_DIR = path.resolve(__dirname, 'data', 'recordings');
const RECORDING_MIN_TTL_MS = 72 * 60 * 60 * 1000; // Guaranteed minimum 72 hours
const RECORDING_MAX_BYTES = 20 * 1024 * 1024; // 20 MB cap per recording
const recordingMetaCache = new TtlLruCache<StoredRecordingMeta>(500, 8 * 1024 * 1024, 10 * 60 * 1000);

fs.mkdirSync(RECORDINGS_DIR, { recursive: true });

interface StoredRecordingMeta {
  id: string;
  ext: string;
  mimeType: string;
  fileSize: number;
  lessonId: number;
  lessonTitle: string;
  lessonTitleCn: string;
  durationSeconds: number;
  createdAt: number;
  expiresAt: number;
  messages: Array<{
    sender: string;
    chinese: string;
    pinyin?: string;
    vietnamese?: string;
    timestamp?: string;
  }>;
}

function escapeHtml(str: unknown): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidRecordingId(id: string): boolean {
  return /^[A-Za-z0-9_-]{6,32}$/.test(id);
}

function getExtFromMime(mimeType: string): { cleanMime: string; ext: string } {
  const lower = (mimeType || '').toLowerCase();
  if (lower.includes('mp4') || lower.includes('m4a') || lower.includes('aac')) {
    return { cleanMime: 'audio/mp4', ext: 'm4a' };
  }
  if (lower.includes('ogg')) {
    return { cleanMime: 'audio/ogg', ext: 'ogg' };
  }
  if (lower.includes('wav')) {
    return { cleanMime: 'audio/wav', ext: 'wav' };
  }
  if (lower.includes('mpeg') || lower.includes('mp3')) {
    return { cleanMime: 'audio/mpeg', ext: 'mp3' };
  }
  return { cleanMime: 'audio/webm', ext: 'webm' };
}

async function cleanupSingleRecording(id: string, ext?: string) {
  recordingMetaCache.delete(id);
  const metaPath = resolveConfinedPath(RECORDINGS_DIR, `${id}.json`);
  if (metaPath) {
    await fsp.unlink(metaPath).catch(() => {});
  }
  if (ext && /^[a-z0-9]{2,5}$/.test(ext)) {
    const audioPath = resolveConfinedPath(RECORDINGS_DIR, `${id}.${ext}`);
    if (audioPath) {
      await fsp.unlink(audioPath).catch(() => {});
    }
  }
}

async function loadRecordingMeta(id: string): Promise<StoredRecordingMeta | null> {
  if (!isValidRecordingId(id)) return null;

  const cached = recordingMetaCache.get(id);
  if (cached) {
    if (typeof cached.expiresAt === 'number' && Date.now() > cached.expiresAt) {
      await cleanupSingleRecording(id, cached.ext);
      return null;
    }
    return cached;
  }

  const metaPath = resolveConfinedPath(RECORDINGS_DIR, `${id}.json`);
  if (!metaPath) return null;

  try {
    const raw = await fsp.readFile(metaPath, 'utf8');
    const meta = JSON.parse(raw) as StoredRecordingMeta;
    if (typeof meta.expiresAt === 'number' && Date.now() > meta.expiresAt) {
      await cleanupSingleRecording(id, meta.ext);
      return null;
    }
    const audioPath = resolveConfinedPath(RECORDINGS_DIR, `${id}.${meta.ext}`);
    if (!audioPath) return null;
    await fsp.access(audioPath);
    recordingMetaCache.set(id, meta, Buffer.byteLength(raw, 'utf8'));
    return meta;
  } catch {
    return null;
  }
}

async function sweepExpiredRecordings() {
  try {
    const files = await fsp.readdir(RECORDINGS_DIR);
    const now = Date.now();
    for (const file of files) {
      if (!file.endsWith('.json')) continue;
      const metaPath = resolveConfinedPath(RECORDINGS_DIR, file);
      if (!metaPath) continue;
      try {
        const raw = await fsp.readFile(metaPath, 'utf8');
        const meta = JSON.parse(raw) as StoredRecordingMeta;
        if (typeof meta.expiresAt === 'number' && now > meta.expiresAt) {
          await cleanupSingleRecording(meta.id, meta.ext);
        }
      } catch {
        // Ignore corrupt metadata during sweep
      }
    }
  } catch {
    // Ignore sweep errors
  }
}

sweepExpiredRecordings();
setInterval(() => {
  sweepExpiredRecordings();
}, 60 * 60 * 1000).unref();

// API: Upload a call recording & generate 72h shareable link (non-blocking async writes)
app.post('/api/recordings', uploadRateLimiter, async (req: Request, res: Response) => {
  try {
    const audioBase64 = typeof req.body?.audioBase64 === 'string' ? req.body.audioBase64.trim() : '';
    const rawMime = typeof req.body?.mimeType === 'string' ? req.body.mimeType : 'audio/webm';
    const lessonId = Number(req.body?.lessonId) || 1;
    const lessonTitle = typeof req.body?.lessonTitle === 'string' ? req.body.lessonTitle.slice(0, 140) : `Bài ${lessonId}`;
    const lessonTitleCn = typeof req.body?.lessonTitleCn === 'string' ? req.body.lessonTitleCn.slice(0, 80) : '';
    const durationSeconds = Math.max(0, Math.min(3600, Math.round(Number(req.body?.durationSeconds) || 0)));
    const rawMessages = Array.isArray(req.body?.messages) ? req.body.messages.slice(0, 80) : [];

    if (!audioBase64) {
      return res.status(400).json({ success: false, error: 'Thiếu dữ liệu âm thanh để lưu.' });
    }

    const cleanBase64 = audioBase64.includes(',') ? audioBase64.split(',').pop() || '' : audioBase64;
    const audioBuffer = Buffer.from(cleanBase64, 'base64');

    if (audioBuffer.length < 128) {
      return res.status(400).json({ success: false, error: 'Đoạn ghi âm quá ngắn hoặc chưa có âm thanh.' });
    }
    if (audioBuffer.length > RECORDING_MAX_BYTES) {
      return res.status(413).json({ success: false, error: 'File ghi âm vượt quá giới hạn 20MB.' });
    }

    const { cleanMime, ext } = getExtFromMime(rawMime);
    const id = crypto.randomBytes(6).toString('base64url');
    const createdAt = Date.now();
    // Guarantee at least 72 hours (+ 1 hour grace buffer so it's strictly >= 72h)
    const expiresAt = createdAt + RECORDING_MIN_TTL_MS + 60 * 60 * 1000;

    const messages = rawMessages.map((m: any) => ({
      sender: m?.sender === 'user' ? 'user' : 'xiaoyu',
      chinese: typeof m?.chinese === 'string' ? m.chinese.slice(0, 400) : '',
      pinyin: typeof m?.pinyin === 'string' ? m.pinyin.slice(0, 400) : '',
      vietnamese: typeof m?.vietnamese === 'string' ? m.vietnamese.slice(0, 400) : '',
      timestamp: typeof m?.timestamp === 'string' ? m.timestamp.slice(0, 20) : '',
    }));

    const meta: StoredRecordingMeta = {
      id,
      ext,
      mimeType: cleanMime,
      fileSize: audioBuffer.length,
      lessonId,
      lessonTitle,
      lessonTitleCn,
      durationSeconds,
      createdAt,
      expiresAt,
      messages,
    };

    const audioTarget = resolveConfinedPath(RECORDINGS_DIR, `${id}.${ext}`);
    const metaTarget = resolveConfinedPath(RECORDINGS_DIR, `${id}.json`);
    if (!audioTarget || !metaTarget) {
      return res.status(400).json({ success: false, error: 'Invalid storage path.' });
    }

    const metaJson = JSON.stringify(meta);
    await Promise.all([
      fsp.writeFile(audioTarget, audioBuffer),
      fsp.writeFile(metaTarget, metaJson, 'utf8'),
    ]);
    recordingMetaCache.set(id, meta, Buffer.byteLength(metaJson, 'utf8'));

    return res.json({
      success: true,
      data: {
        id,
        ext,
        mimeType: cleanMime,
        fileSize: audioBuffer.length,
        lessonId,
        lessonTitle,
        lessonTitleCn,
        durationSeconds,
        createdAt,
        expiresAt,
        sharePath: `/recording/${id}`,
        audioUrl: `/api/recordings/${id}/audio`,
        downloadUrl: `/api/recordings/${id}/download`,
      },
    });
  } catch (error: any) {
    console.error('Save Recording Error:', error?.message || error);
    return res.status(500).json({ success: false, error: 'Không thể lưu bản ghi âm lúc này.' });
  }
});

// API: Fetch recording metadata
app.get('/api/recordings/:id', async (req: Request, res: Response) => {
  const meta = await loadRecordingMeta(req.params.id);
  if (!meta) {
    return res.status(404).json({ success: false, error: 'Bản ghi âm không tồn tại hoặc đã hết hạn lưu trữ 72 giờ.' });
  }
  return res.json({
    success: true,
    data: {
      ...meta,
      sharePath: `/recording/${meta.id}`,
      audioUrl: `/api/recordings/${meta.id}/audio`,
      downloadUrl: `/api/recordings/${meta.id}/download`,
    },
  });
});

// API: Stream recording audio with HTTP Range support for seeking (non-blocking async stat)
app.get('/api/recordings/:id/audio', async (req: Request, res: Response) => {
  const meta = await loadRecordingMeta(req.params.id);
  if (!meta) {
    return res.status(404).send('Recording not found or expired');
  }
  const audioPath = resolveConfinedPath(RECORDINGS_DIR, `${meta.id}.${meta.ext}`);
  if (!audioPath) {
    return res.status(400).send('Invalid path');
  }

  try {
    const stat = await fsp.stat(audioPath);
    const total = stat.size;
    const range = req.headers.range;

    res.setHeader('Content-Type', meta.mimeType);
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'public, max-age=3600');

    if (range) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : total - 1;
      if (isNaN(start) || isNaN(end) || start >= total || end >= total || start > end) {
        res.status(416).setHeader('Content-Range', `bytes */${total}`).end();
        return;
      }
      const chunkSize = end - start + 1;
      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
      res.setHeader('Content-Length', chunkSize);
      fs.createReadStream(audioPath, { start, end }).pipe(res);
    } else {
      res.setHeader('Content-Length', total);
      fs.createReadStream(audioPath).pipe(res);
    }
  } catch {
    return res.status(404).send('Recording audio unavailable');
  }
});

// API: Download recording audio directly
app.get('/api/recordings/:id/download', async (req: Request, res: Response) => {
  const meta = await loadRecordingMeta(req.params.id);
  if (!meta) {
    return res.status(404).send('Recording not found or expired');
  }
  const audioPath = resolveConfinedPath(RECORDINGS_DIR, `${meta.id}.${meta.ext}`);
  if (!audioPath) {
    return res.status(400).send('Invalid path');
  }
  const dateTag = new Date(meta.createdAt).toISOString().slice(0, 10);
  const safeName = `TieuNgu_Bai${meta.lessonId}_${dateTag}_${meta.id}.${meta.ext}`;
  res.setHeader('Content-Type', meta.mimeType);
  res.setHeader('Content-Disposition', `attachment; filename="${safeName}"`);
  fs.createReadStream(audioPath).pipe(res);
});

// Lightweight health check endpoint for load balancers & monitoring (no secrets or internals exposed)
app.get('/api/health', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    ok: true,
    status: 'healthy',
    uptimeSec: Math.round(process.uptime()),
  });
});

// Safe API error handler (prevents stack trace leaks on malformed JSON or oversized payloads)
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  if (!err) return next();
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ success: false, error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.' });
  }
  if (err.type === 'entity.parse.failed' || err instanceof SyntaxError) {
    return res.status(400).json({ success: false, error: 'Định dạng dữ liệu không hợp lệ.' });
  }
  if (req.path.startsWith('/api/')) {
    console.error('Unhandled API Error:', err?.message || err);
    return res.status(500).json({ success: false, error: 'Đã xảy ra lỗi hệ thống. Vui lòng thử lại.' });
  }
  return next(err);
});

// Standalone Shareable Playback Page (/recording/:id) — works anywhere in browser
app.get('/recording/:id', async (req: Request, res: Response) => {
  const meta = await loadRecordingMeta(req.params.id);
  if (!meta) {
    return res.status(404).send(`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bản ghi âm đã hết hạn · AI Tiểu Ngữ HSK 1</title>
  <style>
    body { margin:0; font-family: system-ui, -apple-system, sans-serif; background:#F9EAEF; color:#5E1113; display:flex; align-items:center; justify-content:center; min-height:100vh; padding:1.5rem; }
    .box { max-width:30rem; width:100%; background:#FFFDF9; border:2px solid rgba(139,30,31,0.22); border-radius:1.25rem; padding:2rem; text-align:center; box-shadow:0 12px 30px rgba(94,17,19,0.12); }
    h1 { margin:0 0 0.65rem; font-size:1.3rem; color:#8B1E1F; }
    p { margin:0 0 1.25rem; font-size:0.9rem; line-height:1.6; opacity:0.88; }
    a { display:inline-block; padding:0.7rem 1.4rem; border-radius:0.75rem; background:#8B1E1F; color:#FFFDF9; text-decoration:none; font-weight:700; font-size:0.88rem; }
  </style>
</head>
<body>
  <div class="box">
    <h1>Bản ghi âm không tồn tại hoặc đã hết hạn</h1>
    <p>Các bản ghi âm cuộc trò chuyện cùng AI Tiểu Ngữ được lưu giữ tối thiểu 72 giờ kể từ khi ghi âm. Link này có thể đã quá thời hạn lưu trữ hoặc không chính xác.</p>
    <a href="/">Quay lại luyện nói cùng AI Tiểu Ngữ</a>
  </div>
</body>
</html>`);
  }

  const mins = Math.floor(meta.durationSeconds / 60).toString().padStart(2, '0');
  const secs = (meta.durationSeconds % 60).toString().padStart(2, '0');
  const createdStr = new Date(meta.createdAt).toLocaleString('vi-VN', { hour12: false });
  const expiresStr = new Date(meta.expiresAt).toLocaleString('vi-VN', { hour12: false });
  const remainingHours = Math.max(1, Math.ceil((meta.expiresAt - Date.now()) / (60 * 60 * 1000)));
  const sizeKb = Math.max(1, Math.round(meta.fileSize / 1024));

  const transcriptHtml =
    meta.messages && meta.messages.length > 0
      ? `<section class="transcript">
          <h2>Nội dung cuộc trò chuyện (${meta.messages.length} lượt)</h2>
          <div class="chat-list">
            ${meta.messages
              .map(
                (m) => `<div class="bubble ${m.sender === 'user' ? 'user' : 'xiaoyu'}">
                <div class="who">${m.sender === 'user' ? 'Bạn · 你' : 'AI Tiểu Ngữ · 小语'}${m.timestamp ? ` <span>${escapeHtml(m.timestamp)}</span>` : ''}</div>
                <div class="cn">${escapeHtml(m.chinese)}</div>
                ${m.pinyin ? `<div class="py">${escapeHtml(m.pinyin)}</div>` : ''}
                ${m.vietnamese ? `<div class="vi">${escapeHtml(m.vietnamese)}</div>` : ''}
              </div>`
              )
              .join('')}
          </div>
        </section>`
      : '';

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.send(`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bản ghi âm ${escapeHtml(meta.lessonTitle)} · AI Tiểu Ngữ HSK 1</title>
  <style>
    * { box-sizing: border-box; }
    body { margin:0; font-family: 'Be Vietnam Pro', system-ui, -apple-system, sans-serif; background: linear-gradient(155deg, #FFF7FA 0%, #F9EAEF 55%, #F2C7D4 100%); color:#4A1315; min-height:100vh; padding:1.5rem 1rem 3rem; }
    .wrap { max-width: 44rem; margin: 0 auto; display:flex; flex-direction:column; gap:1.15rem; }
    .card { background:#FFFDF9; border:2px solid rgba(139,30,31,0.22); border-radius:1.35rem; overflow:hidden; box-shadow:0 14px 32px rgba(94,17,19,0.12); }
    .head { background: linear-gradient(135deg, #8B1E1F, #5E1113); color:#FFFDF9; padding:1.35rem 1.5rem; border-bottom:3px solid #F2C7D4; }
    .badge { display:inline-block; font-size:0.72rem; font-weight:700; letter-spacing:0.05em; text-transform:uppercase; padding:0.25rem 0.7rem; border-radius:0.5rem; background:rgba(249,234,239,0.18); border:1px solid rgba(242,199,212,0.45); color:#FBCFE8; }
    h1 { margin:0.55rem 0 0.25rem; font-size:1.35rem; line-height:1.35; }
    .sub { margin:0; font-size:0.86rem; color:#FBCFE8; }
    .body { padding:1.35rem 1.5rem; display:flex; flex-direction:column; gap:1rem; }
    .meta-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(10.5rem, 1fr)); gap:0.65rem; }
    .meta-item { background:#F9EAEF; border:1px solid rgba(139,30,31,0.16); border-radius:0.8rem; padding:0.65rem 0.85rem; }
    .meta-k { font-size:0.7rem; text-transform:uppercase; font-weight:700; color:#8B1E1F; opacity:0.8; }
    .meta-v { font-size:0.86rem; font-weight:700; color:#5E1113; margin-top:0.2rem; }
    .player-box { background:#FFF7FA; border:1.5px solid rgba(139,30,31,0.24); border-radius:1rem; padding:1rem; }
    audio { width:100%; height:44px; outline:none; }
    .actions { display:flex; flex-wrap:wrap; gap:0.65rem; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:0.45rem; padding:0.72rem 1.15rem; border-radius:0.8rem; font-size:0.85rem; font-weight:700; text-decoration:none; cursor:pointer; border:none; transition:transform 0.15s, opacity 0.15s; }
    .btn:active { transform:scale(0.98); }
    .btn-dl { background:linear-gradient(135deg, #15803D, #166534); color:#fff; flex:1; min-width:12rem; }
    .btn-copy { background:#8B1E1F; color:#FFFDF9; flex:1; min-width:12rem; }
    .btn-back { background:#F9EAEF; color:#8B1E1F; border:1px solid rgba(139,30,31,0.28); }
    .ttl-note { font-size:0.78rem; color:#5E1113; background:rgba(249,234,239,0.75); border-left:4px solid #8B1E1F; padding:0.65rem 0.85rem; border-radius:0.5rem; line-height:1.5; }
    .transcript { background:#FFFDF9; border:1.5px solid rgba(139,30,31,0.18); border-radius:1.25rem; padding:1.25rem 1.4rem; }
    .transcript h2 { margin:0 0 0.85rem; font-size:1rem; color:#8B1E1F; }
    .chat-list { display:flex; flex-direction:column; gap:0.7rem; }
    .bubble { padding:0.75rem 0.95rem; border-radius:0.95rem; max-width:90%; }
    .bubble.xiaoyu { align-self:flex-start; background:#F9EAEF; border:1px solid rgba(139,30,31,0.18); }
    .bubble.user { align-self:flex-end; background:#8B1E1F; color:#FFFDF9; }
    .who { font-size:0.7rem; font-weight:700; opacity:0.82; display:flex; justify-content:space-between; gap:0.75rem; }
    .cn { font-size:1.05rem; font-weight:700; margin-top:0.2rem; }
    .py { font-size:0.78rem; margin-top:0.15rem; opacity:0.9; color:#9A3412; }
    .bubble.user .py { color:#FDE68A; }
    .vi { font-size:0.76rem; font-style:italic; margin-top:0.12rem; opacity:0.86; }
    .foot { text-align:center; font-size:0.78rem; color:#8B1E1F; opacity:0.85; }
  </style>
</head>
<body>
  <main class="wrap">
    <article class="card">
      <header class="head">
        <span class="badge">AI Tiểu Ngữ · Bản ghi âm hội thoại HSK 1</span>
        <h1>${escapeHtml(meta.lessonTitle)}</h1>
        ${meta.lessonTitleCn ? `<p class="sub">${escapeHtml(meta.lessonTitleCn)} · “好好学习，天天向上”</p>` : ''}
      </header>
      <div class="body">
        <div class="meta-grid">
          <div class="meta-item"><div class="meta-k">Thời lượng</div><div class="meta-v">${mins}:${secs}</div></div>
          <div class="meta-item"><div class="meta-k">Dung lượng</div><div class="meta-v">${sizeKb} KB (${escapeHtml(meta.ext.toUpperCase())})</div></div>
          <div class="meta-item"><div class="meta-k">Ghi âm lúc</div><div class="meta-v">${escapeHtml(createdStr)}</div></div>
          <div class="meta-item"><div class="meta-k">Lưu giữ tối thiểu 72h</div><div class="meta-v">Còn ~${remainingHours} giờ</div></div>
        </div>

        <div class="player-box">
          <audio controls preload="metadata" src="/api/recordings/${escapeHtml(meta.id)}/audio"></audio>
        </div>

        <div class="actions">
          <a class="btn btn-dl" href="/api/recordings/${escapeHtml(meta.id)}/download">⬇ Tải xuống file audio</a>
          <button type="button" id="copy-btn" class="btn btn-copy">🔗 Sao chép link ghi âm</button>
          <a class="btn btn-back" href="/">← Về ứng dụng HSK 1</a>
        </div>

        <div class="ttl-note">
          Bản ghi âm và đường link này được hệ thống lưu giữ <strong>tối thiểu 72 giờ</strong> (đến <strong>${escapeHtml(expiresStr)}</strong>). Bạn có thể nghe trực tiếp hoặc tải file về máy để lưu trữ lâu dài.
        </div>
      </div>
    </article>

    ${transcriptHtml}

    <p class="foot">Như ý cát tường · 如意吉祥 · 好好学习，天天向上</p>
  </main>
  <script>
    const copyBtn = document.getElementById('copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          copyBtn.textContent = '✓ Đã sao chép link!';
          setTimeout(() => { copyBtn.textContent = '🔗 Sao chép link ghi âm'; }, 2400);
        } catch {
          copyBtn.textContent = 'Hãy sao chép link trên thanh địa chỉ';
        }
      });
    }
  </script>
</body>
</html>`);
});

// Setup Vite in Dev or tuned static asset serving in Production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        etag: true,
        lastModified: true,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (/[.-][A-Za-z0-9_-]{8,}\.(?:js|css|woff2?)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.(?:jpg|jpeg|png|webp|svg|mp4|woff2?|css|js)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const server = app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });

  // Cloud Run / reverse-proxy keep-alive tuning for stable high-concurrency connections
  server.keepAliveTimeout = 65_000;
  server.headersTimeout = 66_000;
}

startServer();
