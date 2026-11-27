/**
 * Audio & Effects Utility for HSK 1 Listening & Speaking
 * Pure JavaScript using Web Speech API (speechSynthesis & SpeechRecognition),
 * Web Audio API for classical chimes, and Canvas for celebratory confetti.
 */

let audioCtx = null;
let callRecordingBus = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function getCallRecordingBus(ctx) {
  if (!callRecordingBus || callRecordingBus.context !== ctx) {
    callRecordingBus = ctx.createGain();
    callRecordingBus.gain.value = 1.0;
  }
  return callRecordingBus;
}

/**
 * Play a soothing classical Chinese chime
 */
export function playChime(type = 'ding') {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    if (type === 'success') {
      const freqs = [523.25, 659.25, 783.99, 1046.5];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.09);
        gain.gain.setValueAtTime(0.12, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.65);
      });
    } else if (type === 'error') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.setValueAtTime(220, now + 0.1);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === 'call_ring') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(480, now + 0.1);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (type === 'ding') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(659.25, now);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.85);
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  } catch (err) {
    // Gracefully ignore autoplay limitations
  }
}

/**
 * Get available Mainland Standard Beijing Mandarin (zh-CN) voices in browser
 * Explicitly prioritizes Beijing Putonghua neural voices and deprioritizes zh-TW/zh-HK
 */
export function getChineseVoice() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  const zhVoices = voices.filter((v) => v.lang.toLowerCase().includes('zh') || v.lang.toLowerCase().includes('cmn'));
  if (zhVoices.length === 0) return null;

  const scoreVoice = (v) => {
    const name = (v.name || '').toLowerCase();
    const lang = (v.lang || '').toLowerCase();
    let score = 0;

    // Strongly prefer Mainland Standard Mandarin (zh-CN / cmn-Hans-CN)
    if (lang === 'zh-cn' || lang === 'zh_cn' || lang.includes('hans') || lang.includes('cn')) score += 50;
    if (lang.includes('tw') || lang.includes('hk') || lang.includes('mo') || name.includes('cantonese') || name.includes('taiwan') || name.includes('hong kong')) {
      score -= 45;
    }

    // Top-tier neural / studio Beijing Mandarin voices
    if (name.includes('xiaoxiao')) score += 45; // Microsoft Xiaoxiao Online (Natural) - Beijing Putonghua
    if (name.includes('xiaoyi')) score += 42;   // Microsoft Xiaoyi Online (Natural) - Bright youthful Beijing
    if (name.includes('tingting')) score += 38; // Apple Tingting - Standard Beijing Mandarin
    if (name.includes('yunxi') || name.includes('yunjian')) score += 34;
    if (name.includes('google') && (name.includes('普通话') || lang.includes('cn'))) score += 36;
    if (name.includes('natural') || name.includes('neural') || name.includes('online')) score += 22;
    if (name.includes('enhanced') || name.includes('premium')) score += 20;
    if (name.includes('lili') || name.includes('huihui') || name.includes('yaoyao')) score += 16;

    return score;
  };

  const sorted = [...zhVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a));
  return sorted[0];
}

const speechStopListeners = new Set();

export function onSpeechStop(listener) {
  speechStopListeners.add(listener);
  return () => speechStopListeners.delete(listener);
}

function notifySpeechStop() {
  speechStopListeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // Ignore listener errors
    }
  });
}

let activeSpeechId = 0;
let activeXiaoYuSource = null;
let activeTtsAbortController = null;

// Client-side cache & in-flight deduplication for Studio Beijing Mandarin WAV clips
const XIAOYU_AUDIO_CACHE_MAX = 400;
const XIAOYU_BROWSER_CACHE_NAME = 'hsk1-studio-tts-v2';
const xiaoYuBase64Cache = new Map();
const xiaoYuDecodedBufferCache = new Map();
const inFlightTtsRequests = new Map();

// Limit background prefetches to max 2 concurrent so rapid browsing never floods the server
const PREFETCH_MAX_CONCURRENT = 2;
const prefetchQueue = [];
const prefetchQueuedKeys = new Set();
let activePrefetches = 0;

function stopActiveXiaoYuAudio() {
  if (activeTtsAbortController) {
    try {
      activeTtsAbortController.abort();
    } catch {
      // Ignore abort errors
    }
    activeTtsAbortController = null;
  }
  if (activeXiaoYuSource) {
    try {
      activeXiaoYuSource.onended = null;
      activeXiaoYuSource.stop();
      activeXiaoYuSource.disconnect();
    } catch {
      // Already stopped
    }
    activeXiaoYuSource = null;
  }
}

function base64ToArrayBuffer(base64) {
  const binaryStr = window.atob(base64);
  const len = binaryStr.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryStr.charCodeAt(i);
  }
  return bytes.buffer;
}

function paceBucketFromRate(rate = 0.85) {
  const r = Number(rate) || 0.85;
  return r <= 0.78 ? 'slow' : r >= 0.96 ? 'normal' : 'clear';
}

function inferTtsMode(cleanText, explicitMode) {
  if (explicitMode === 'word' || explicitMode === 'dialogue' || explicitMode === 'sentence') {
    return explicitMode;
  }
  return cleanText.length <= 6 ? 'word' : 'dialogue';
}

function browserCacheRequestUrl(cacheKey) {
  return `https://hsk1-local-tts.cache/${encodeURIComponent(cacheKey)}`;
}

async function readBrowserTtsCache(cacheKey) {
  try {
    if (typeof window === 'undefined' || !('caches' in window)) return null;
    const cache = await window.caches.open(XIAOYU_BROWSER_CACHE_NAME);
    const resp = await cache.match(browserCacheRequestUrl(cacheKey));
    if (!resp) return null;
    const text = await resp.text();
    return text && text.length > 0 ? text : null;
  } catch {
    return null;
  }
}

async function writeBrowserTtsCache(cacheKey, audioBase64) {
  try {
    if (typeof window === 'undefined' || !('caches' in window) || !audioBase64) return;
    const cache = await window.caches.open(XIAOYU_BROWSER_CACHE_NAME);
    await cache.put(
      browserCacheRequestUrl(cacheKey),
      new Response(audioBase64, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
    );
  } catch {
    // Gracefully ignore storage quota or iframe sandbox restrictions
  }
}

function storeMemoryBase64(cacheKey, audioBase64) {
  if (xiaoYuBase64Cache.size >= XIAOYU_AUDIO_CACHE_MAX) {
    const oldestKey = xiaoYuBase64Cache.keys().next().value;
    if (oldestKey !== undefined) xiaoYuBase64Cache.delete(oldestKey);
  }
  xiaoYuBase64Cache.set(cacheKey, audioBase64);
}

async function fetchXiaoYuAudioBase64(cleanText, { voiceName = 'Zephyr', rate = 0.85, mode, signal, isPrefetch = false } = {}) {
  const pace = paceBucketFromRate(rate);
  const resolvedMode = inferTtsMode(cleanText, mode);
  const cacheKey = `v2-t4|${voiceName}|${resolvedMode}|${pace}|${cleanText}`;

  if (xiaoYuBase64Cache.has(cacheKey)) {
    const hit = xiaoYuBase64Cache.get(cacheKey);
    xiaoYuBase64Cache.delete(cacheKey);
    xiaoYuBase64Cache.set(cacheKey, hit);
    return hit;
  }

  // Persistent browser Cache Storage hit -> instant playback, zero server load
  const browserHit = await readBrowserTtsCache(cacheKey);
  if (browserHit) {
    storeMemoryBase64(cacheKey, browserHit);
    return browserHit;
  }

  // Deduplicate concurrent fetches without letting one caller's AbortSignal poison shared fetches
  let sharedPromise = inFlightTtsRequests.get(cacheKey);
  if (!sharedPromise) {
    sharedPromise = (async () => {
      const maxAttempts = isPrefetch ? 1 : 2;
      let lastErr = null;
      for (let attempt = 0; attempt < maxAttempts; attempt++) {
        const reqCtrl = new AbortController();
        const timeoutId = setTimeout(() => reqCtrl.abort(), 9500);
        try {
          const res = await fetch('/api/gemini/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: cleanText, voiceName, speed: rate, mode: resolvedMode }),
            signal: reqCtrl.signal
          });
          clearTimeout(timeoutId);

          if ((res.status === 429 || res.status === 503) && attempt + 1 < maxAttempts) {
            await new Promise((r) => setTimeout(r, 320 + Math.floor(Math.random() * 200)));
            continue;
          }
          if (!res.ok) throw new Error(`TTS HTTP ${res.status}`);
          const json = await res.json();
          if (!json?.success || !json?.audioBase64) {
            throw new Error(json?.error || 'Missing TTS audio');
          }
          storeMemoryBase64(cacheKey, json.audioBase64);
          writeBrowserTtsCache(cacheKey, json.audioBase64);
          return json.audioBase64;
        } catch (err) {
          clearTimeout(timeoutId);
          lastErr = err;
          if (attempt + 1 < maxAttempts) {
            await new Promise((r) => setTimeout(r, 250));
          }
        }
      }
      throw lastErr || new Error('TTS request failed');
    })().finally(() => {
      inFlightTtsRequests.delete(cacheKey);
    });

    inFlightTtsRequests.set(cacheKey, sharedPromise);
  }

  // If the caller passes an AbortSignal, race it locally without cancelling the shared cache fill
  if (!signal) return sharedPromise;
  if (signal.aborted) {
    const abortErr = new Error('Aborted');
    abortErr.name = 'AbortError';
    throw abortErr;
  }
  return new Promise((resolve, reject) => {
    const onAbort = () => {
      const abortErr = new Error('Aborted');
      abortErr.name = 'AbortError';
      reject(abortErr);
    };
    signal.addEventListener('abort', onAbort, { once: true });
    sharedPromise.then(
      (val) => {
        signal.removeEventListener('abort', onAbort);
        resolve(val);
      },
      (err) => {
        signal.removeEventListener('abort', onAbort);
        reject(err);
      }
    );
  });
}

function getCachedDecodedBuffer(cacheKey) {
  if (!xiaoYuDecodedBufferCache.has(cacheKey)) return null;
  const hit = xiaoYuDecodedBufferCache.get(cacheKey);
  xiaoYuDecodedBufferCache.delete(cacheKey);
  xiaoYuDecodedBufferCache.set(cacheKey, hit);
  return hit;
}

function setCachedDecodedBuffer(cacheKey, audioBuffer) {
  if (xiaoYuDecodedBufferCache.size >= XIAOYU_AUDIO_CACHE_MAX) {
    const oldestKey = xiaoYuDecodedBufferCache.keys().next().value;
    if (oldestKey !== undefined) xiaoYuDecodedBufferCache.delete(oldestKey);
  }
  xiaoYuDecodedBufferCache.set(cacheKey, audioBuffer);
}

function pumpPrefetchQueue() {
  while (activePrefetches < PREFETCH_MAX_CONCURRENT && prefetchQueue.length > 0) {
    const job = prefetchQueue.shift();
    if (!job) break;
    activePrefetches += 1;
    fetchXiaoYuAudioBase64(job.cleanText, { ...job.options, mode: job.resolvedMode, isPrefetch: true })
      .then(async (base64Audio) => {
        if (!audioCtx || audioCtx.state !== 'running' || xiaoYuDecodedBufferCache.has(job.cacheKey)) return;
        try {
          const buf = await audioCtx.decodeAudioData(base64ToArrayBuffer(base64Audio));
          setCachedDecodedBuffer(job.cacheKey, buf);
        } catch {
          // Silent decode skip
        }
      })
      .catch(() => {
        // Silent background prefetch
      })
      .finally(() => {
        prefetchQueuedKeys.delete(job.cacheKey);
        activePrefetches = Math.max(0, activePrefetches - 1);
        pumpPrefetchQueue();
      });
  }
}

/**
 * Quietly prefetch & pre-decode a Studio Beijing Mandarin clip with bounded concurrency
 * so playback starts with zero latency without creating request bursts under high load
 */
export function prefetchXiaoYuVoice(text, options = {}) {
  const cleanText = String(text || '').trim();
  if (!cleanText || typeof window === 'undefined') return;
  const voiceName = options.voiceName || 'Zephyr';
  const rate = options.rate || 0.85;
  const resolvedMode = inferTtsMode(cleanText, options.mode);
  const cacheKey = `v2-t4|${voiceName}|${resolvedMode}|${paceBucketFromRate(rate)}|${cleanText}`;

  if (xiaoYuDecodedBufferCache.has(cacheKey) || prefetchQueuedKeys.has(cacheKey)) return;

  // Keep queue bounded so switching lessons rapidly drops stale prefetches
  if (prefetchQueue.length >= 6) {
    const dropped = prefetchQueue.shift();
    if (dropped) prefetchQueuedKeys.delete(dropped.cacheKey);
  }

  prefetchQueuedKeys.add(cacheKey);
  prefetchQueue.push({ cleanText, options, resolvedMode, cacheKey });
  pumpPrefetchQueue();
}

/**
 * Internal fallback using native zh-CN SpeechSynthesis when Studio TTS is unavailable
 */
function speakChineseBrowserFallback(cleanText, rate, callbacks, mySpeechId) {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.speechSynthesis || mySpeechId !== activeSpeechId) {
      if (mySpeechId === activeSpeechId && callbacks.onStart) callbacks.onStart();
      if (mySpeechId === activeSpeechId && callbacks.onEnd) callbacks.onEnd();
      resolve();
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'zh-CN';
    utterance.rate = rate;
    // Slightly grounded pitch (0.99) preserves crisp downward Tone 4 drop on synthetic voices
    utterance.pitch = 0.99;

    const voice = getChineseVoice();
    if (voice) {
      utterance.voice = voice;
    }

    let started = false;
    let finished = false;

    const triggerStart = () => {
      if (started || finished || mySpeechId !== activeSpeechId) return;
      started = true;
      if (callbacks.onStart) callbacks.onStart();
    };

    const triggerEnd = () => {
      if (finished) return;
      finished = true;
      if (mySpeechId === activeSpeechId && callbacks.onEnd) callbacks.onEnd();
      resolve();
    };

    utterance.onstart = triggerStart;
    utterance.onboundary = (event) => {
      triggerStart();
      if (callbacks.onBoundary) callbacks.onBoundary(event);
    };
    utterance.onend = triggerEnd;
    utterance.onerror = triggerEnd;

    window.speechSynthesis.speak(utterance);

    setTimeout(() => {
      if (!started && !finished && mySpeechId === activeSpeechId) {
        triggerStart();
      }
    }, 55);
  });
}

/**
 * Play Studio Beijing Mandarin HD voice (24kHz WAV via Gemini TTS with upgraded crisp Tone 4)
 * enhanced through a clean Web Audio vocal clarity chain, with automatic fallback to zh-CN SpeechSynthesis
 */
export function speakXiaoYuVoice(text, rate = 0.85, onEndOrOptions) {
  const callbacks =
    typeof onEndOrOptions === 'function'
      ? { onEnd: onEndOrOptions }
      : onEndOrOptions && typeof onEndOrOptions === 'object'
        ? onEndOrOptions
        : {};

  const voiceName = callbacks.voiceName || 'Zephyr';

  return new Promise(async (resolve) => {
    const cleanText = String(text || '').trim();
    const mySpeechId = ++activeSpeechId;

    if (typeof window === 'undefined') {
      if (callbacks.onEnd) callbacks.onEnd();
      resolve();
      return;
    }

    // Stop any previous browser speech or HD audio
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    stopActiveXiaoYuAudio();
    notifySpeechStop();

    if (!cleanText) {
      if (callbacks.onEnd) callbacks.onEnd();
      resolve();
      return;
    }

    const controller = new AbortController();
    activeTtsAbortController = controller;

    try {
      const pace = paceBucketFromRate(rate);
      const resolvedMode = inferTtsMode(cleanText, callbacks.mode);
      const cacheKey = `v2-t4|${voiceName}|${resolvedMode}|${pace}|${cleanText}`;

      const ctx = getAudioContext();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      let audioBuffer = getCachedDecodedBuffer(cacheKey);
      if (!audioBuffer) {
        const base64Audio = await fetchXiaoYuAudioBase64(cleanText, {
          voiceName,
          rate,
          mode: resolvedMode,
          signal: controller.signal
        });

        // Aborted or superseded by a newer speech call while fetching
        if (mySpeechId !== activeSpeechId) {
          resolve();
          return;
        }

        const arrayBuffer = base64ToArrayBuffer(base64Audio);
        audioBuffer = await ctx.decodeAudioData(arrayBuffer);
        setCachedDecodedBuffer(cacheKey, audioBuffer);
      }

      if (mySpeechId !== activeSpeechId) {
        resolve();
        return;
      }

      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;

      // Preserve exact canonical Beijing pitch contours & decisive Tone 4 fall without artificial speedup
      const subtleRate =
        resolvedMode === 'word'
          ? rate <= 0.78
            ? 0.94
            : rate >= 0.96
              ? 1.02
              : 0.98
          : rate <= 0.78
            ? 0.95
            : rate >= 0.96
              ? 1.05
              : 1.0;
      source.playbackRate.value = subtleRate;

      // Studio vocal clarity mastering chain: crisp Beijing articulation & authoritative Tone 4 clarity
      const highPass = ctx.createBiquadFilter();
      highPass.type = 'highpass';
      highPass.frequency.value = 85;
      highPass.Q.value = 0.7;

      const presenceEq = ctx.createBiquadFilter();
      presenceEq.type = 'peaking';
      presenceEq.frequency.value = 3200;
      presenceEq.Q.value = 1.1;
      presenceEq.gain.value = 2.2;

      const airShelf = ctx.createBiquadFilter();
      airShelf.type = 'highshelf';
      airShelf.frequency.value = 7500;
      airShelf.gain.value = 1.8;

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 16;
      compressor.ratio.value = 2.4;
      compressor.attack.value = 0.006;
      compressor.release.value = 0.14;

      const outputGain = ctx.createGain();
      const now = ctx.currentTime;
      const playDuration = audioBuffer.duration / subtleRate;
      const fadeInSec = Math.min(0.015, playDuration * 0.12);
      const fadeOutSec = Math.min(0.022, playDuration * 0.15);

      outputGain.gain.setValueAtTime(0.001, now);
      outputGain.gain.linearRampToValueAtTime(1.08, now + fadeInSec);
      if (playDuration > fadeInSec + fadeOutSec + 0.02) {
        outputGain.gain.setValueAtTime(1.08, now + playDuration - fadeOutSec);
        outputGain.gain.linearRampToValueAtTime(0.001, now + playDuration);
      }

      source.connect(highPass);
      highPass.connect(presenceEq);
      presenceEq.connect(airShelf);
      airShelf.connect(compressor);
      compressor.connect(outputGain);
      outputGain.connect(ctx.destination);
      // Tap clean Studio voice into the shared call-recording mix bus
      outputGain.connect(getCallRecordingBus(ctx));

      activeXiaoYuSource = source;

      const totalDurationMs = Math.round((audioBuffer.duration / subtleRate) * 1000);
      let finished = false;
      const finishPlayback = () => {
        if (finished) return;
        finished = true;
        if (activeXiaoYuSource === source) activeXiaoYuSource = null;
        if (mySpeechId === activeSpeechId && callbacks.onEnd) {
          callbacks.onEnd();
        }
        resolve();
      };

      source.onended = finishPlayback;
      source.start(0);

      if (callbacks.onStart) {
        callbacks.onStart({ totalDurationMs, studioHd: true });
      }
    } catch (err) {
      if (mySpeechId !== activeSpeechId || err?.name === 'AbortError') {
        resolve();
        return;
      }
      // Graceful fallback to upgraded Mainland Beijing zh-CN browser voice
      await speakChineseBrowserFallback(cleanText, rate, callbacks, mySpeechId);
      resolve();
    }
  });
}

/**
 * Speak Chinese text site-wide (lesson dialogues, vocabulary words, flashcards, exercises, shadowing, translation)
 * Upgraded to use Studio Beijing Mandarin HD audio with razor-sharp Tone 4 (去声 51) articulation,
 * seamlessly falling back to native zh-CN SpeechSynthesis if offline/unavailable.
 */
export function speakChinese(text, rate = 0.85, onEndOrOptions) {
  const cleanText = String(text || '').trim();
  const baseOptions =
    typeof onEndOrOptions === 'function'
      ? { onEnd: onEndOrOptions }
      : onEndOrOptions && typeof onEndOrOptions === 'object'
        ? { ...onEndOrOptions }
        : {};

  if (!baseOptions.mode) {
    baseOptions.mode = cleanText.length <= 6 ? 'word' : 'dialogue';
  }
  return speakXiaoYuVoice(cleanText, rate, baseOptions);
}

/**
 * Stop any current speech playback (both Studio HD audio and browser SpeechSynthesis)
 */
export function stopSpeech() {
  activeSpeechId++;
  stopActiveXiaoYuAudio();
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  notifySpeechStop();
}

// Hesitation / filler sounds in Chinese, Vietnamese & English (ờm, à, 嗯, 呃, 额, 啊, um, uh...)
const PURE_FILLER_ONLY_RE =
  /^[\s,，。、…~!?！？.\-]*(?:(?:[嗯呃额唔唉哎哦噢啊]+|ờm+|ừm+|ờ+|à+|ơ+|ư+|ầm+|ừ+|um+|uh+|er+|erm+|ah+|oh+|hmm+|mm+|mhm+)[\s,，。、…~!?！？.\-]*)+$/i;

const LEADING_FILLER_RE =
  /^[\s,，。、…~!?！？.\-]*(?:[嗯呃额唔唉]+|ờm+|ừm+|ờ+|à+|ơ+|ư+|ầm+|um+|uh+|er+|erm+|hmm+|mm+|mhm+)(?:[\s,，。、…~!?！？.\-]+|(?=[\u4e00-\u9fa5]))/i;

const TRAILING_FILLER_RE =
  /(?:[\s,，。、…~!?！？.\-]+|(?<=[\u4e00-\u9fa5]))(?:[嗯呃额唔]+|ờm+|ừm+|ờ+|à+|ơ+|ư+|ầm+|um+|uh+|er+|erm+|hmm+|mm+|mhm+)[\s,，。、…~!?！？.\-]*$/i;

/**
 * Return true if the utterance contains nothing but silence or filler/hesitation sounds ("ờm", "à", "嗯", "呃"...)
 */
export function isFillerOnlySpeech(text) {
  const raw = String(text || '').trim();
  if (!raw) return true;
  if (PURE_FILLER_ONLY_RE.test(raw)) return true;
  const cleaned = stripSpeechFillers(raw);
  return !cleaned || PURE_FILLER_ONLY_RE.test(cleaned);
}

/**
 * Strip leading/trailing pure hesitation fillers ("ờm", "à", "嗯", "呃"...) while keeping natural Chinese meaning intact
 */
export function stripSpeechFillers(text) {
  let out = String(text || '').trim();
  if (!out) return '';
  if (PURE_FILLER_ONLY_RE.test(out)) return '';

  for (let i = 0; i < 4; i++) {
    const prev = out;
    out = out.replace(LEADING_FILLER_RE, '').replace(TRAILING_FILLER_RE, '').trim();
    if (out === prev) break;
  }

  return PURE_FILLER_ONLY_RE.test(out) ? '' : out;
}

function meaningfulTranscriptKey(text) {
  return stripSpeechFillers(text)
    .replace(/[\s,，。、！？!?…~.\-]+/g, '')
    .toLowerCase();
}

/**
 * Patient, Attentive Speech Recognition Wrapper for Chinese practice
 * - Waits at least `idleTimeoutMs` (e.g. 5000ms) AFTER the mic is live before firing `onIdleTimeout`
 * - Listens attentively via `onspeechstart` / `onspeechend` and interim results so learners preparing
 *   to speak or hesitating briefly are NEVER interrupted mid-thought
 * - After the learner finishes speaking meaningful content, waits a full `silenceTimeoutMs` (3000ms)
 *   of confirmed quiet before committing and letting Tiểu Ngữ reply
 */
export class ChineseSpeechRecognizer {
  constructor() {
    this.SpeechRecognitionClass = null;
    this.recognition = null;
    this.isSupported = false;
    this._active = false;
    this._sessionId = 0;
    this._accumulatedFinal = '';
    this._currentSegmentFinal = '';
    this._currentInterim = '';
    this._lastMeaningfulKey = '';
    this._lastInterimText = '';
    this._lastFinalLength = 0;
    this._isSpeechActive = false;
    this._idleArmedForSession = false;
    this._silenceTimer = null;
    this._idleTimer = null;
    this._speechGuardTimer = null;
    this._startFallbackTimer = null;
    this._restartTimer = null;
    this._hasCommitted = false;
    this._callbacks = null;
    this._options = {};

    if (typeof window !== 'undefined') {
      const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognitionClass) {
        this.SpeechRecognitionClass = SpeechRecognitionClass;
        this.isSupported = true;
      }
    }
  }

  _clearTimers() {
    if (this._silenceTimer) {
      clearTimeout(this._silenceTimer);
      this._silenceTimer = null;
    }
    if (this._idleTimer) {
      clearTimeout(this._idleTimer);
      this._idleTimer = null;
    }
    if (this._speechGuardTimer) {
      clearTimeout(this._speechGuardTimer);
      this._speechGuardTimer = null;
    }
    if (this._startFallbackTimer) {
      clearTimeout(this._startFallbackTimer);
      this._startFallbackTimer = null;
    }
    if (this._restartTimer) {
      clearTimeout(this._restartTimer);
      this._restartTimer = null;
    }
  }

  _cancelIdleTimer() {
    if (this._idleTimer) {
      clearTimeout(this._idleTimer);
      this._idleTimer = null;
    }
  }

  _cancelSpeechGuardTimer() {
    if (this._speechGuardTimer) {
      clearTimeout(this._speechGuardTimer);
      this._speechGuardTimer = null;
    }
  }

  _notifySpeechActivity(active) {
    if (typeof this._options.onSpeechActivity === 'function') {
      this._options.onSpeechActivity(Boolean(active));
    }
  }

  _detachRecognition(rec) {
    if (!rec) return;
    try {
      rec.onstart = null;
      rec.onspeechstart = null;
      rec.onspeechend = null;
      rec.onend = null;
      rec.onerror = null;
      rec.onresult = null;
    } catch {
      // Ignore
    }
  }

  getCurrentTranscript() {
    return `${this._accumulatedFinal}${this._currentSegmentFinal}${this._currentInterim}`.trim();
  }

  getMeaningfulTranscript() {
    const raw = this.getCurrentTranscript();
    if (this._options.ignoreFillers === false) return raw;
    return stripSpeechFillers(raw);
  }

  _scheduleSilenceCommit(sessionId) {
    if (this._silenceTimer) clearTimeout(this._silenceTimer);
    const waitMs = this._options.silenceTimeoutMs ?? 3000;
    this._silenceTimer = setTimeout(() => {
      this._silenceTimer = null;
      if (!this._active || sessionId !== this._sessionId || this._hasCommitted) return;
      const meaningful = this.getMeaningfulTranscript();
      if (meaningful) {
        this.commitNow();
      }
    }, waitMs);
  }

  _scheduleIdleTimeout(sessionId, customMs = null) {
    this._cancelIdleTimer();
    const idleMs = customMs !== null ? Number(customMs) || 0 : Number(this._options.idleTimeoutMs) || 0;
    if (idleMs <= 0 || typeof this._options.onIdleTimeout !== 'function') return;

    this._idleTimer = setTimeout(() => {
      this._idleTimer = null;
      if (!this._active || sessionId !== this._sessionId || this._hasCommitted) return;
      // Never interrupt if learner is currently speaking or already has meaningful speech
      if (this._isSpeechActive || this.getMeaningfulTranscript()) return;

      const rawFiller = this.getCurrentTranscript();
      const cb = this._options.onIdleTimeout;
      this._hasCommitted = true;
      this._active = false;
      this._isSpeechActive = false;
      this._clearTimers();

      if (this.recognition) {
        try {
          this._detachRecognition(this.recognition);
          this.recognition.stop();
        } catch {
          // Ignore
        }
        this.recognition = null;
      }

      cb(rawFiller);
    }, idleMs);
  }

  _armInitialIdleOnce(sessionId) {
    if (this._idleArmedForSession) return;
    if (!this._active || sessionId !== this._sessionId || this._hasCommitted) return;
    if (this._isSpeechActive || this.getMeaningfulTranscript()) return;
    this._idleArmedForSession = true;
    this._scheduleIdleTimeout(sessionId);
  }

  _spawnRecognition(sessionId) {
    if (!this.SpeechRecognitionClass || !this._active || sessionId !== this._sessionId) return;

    const rec = new this.SpeechRecognitionClass();
    rec.lang = 'zh-CN';
    rec.continuous = Boolean(this._options.patientMode !== false);
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    this.recognition = rec;

    this._currentSegmentFinal = '';
    this._currentInterim = '';

    rec.onstart = () => {
      if (!this._active || sessionId !== this._sessionId || this._hasCommitted) return;
      if (this._startFallbackTimer) {
        clearTimeout(this._startFallbackTimer);
        this._startFallbackTimer = null;
      }
      // Arm the initial >= 5s idle wait only once the microphone is genuinely open
      this._armInitialIdleOnce(sessionId);
    };

    rec.onspeechstart = () => {
      if (!this._active || sessionId !== this._sessionId || this._hasCommitted) return;
      this._isSpeechActive = true;
      // Learner is preparing/starting to speak -> cancel idle prompt immediately and listen attentively
      this._cancelIdleTimer();
      this._notifySpeechActivity(true);

      // If learner had paused mid-sentence and started speaking again, pause the 3s commit countdown
      if (this._silenceTimer) {
        clearTimeout(this._silenceTimer);
        this._silenceTimer = null;
      }

      // Guard in case onspeechstart triggered on a brief non-word sound and ASR never emits onresult/onspeechend
      this._cancelSpeechGuardTimer();
      this._speechGuardTimer = setTimeout(() => {
        this._speechGuardTimer = null;
        if (!this._active || sessionId !== this._sessionId || this._hasCommitted) return;
        if (!this.getMeaningfulTranscript() && !this._currentInterim.trim()) {
          this._isSpeechActive = false;
          this._notifySpeechActivity(false);
          this._scheduleIdleTimeout(sessionId);
        }
      }, 4500);
    };

    rec.onspeechend = () => {
      if (!this._active || sessionId !== this._sessionId || this._hasCommitted) return;
      this._isSpeechActive = false;
      this._cancelSpeechGuardTimer();

      if (this.getMeaningfulTranscript()) {
        // Learner finished speaking -> ensure we wait a full 3s of silence before replying
        if (!this._silenceTimer) {
          this._scheduleSilenceCommit(sessionId);
        }
      } else {
        this._notifySpeechActivity(false);
        // No words captured yet -> gently re-arm full idle wait instead of interrupting immediately
        if (!this._idleTimer) {
          this._scheduleIdleTimeout(sessionId);
        }
      }
    };

    rec.onresult = (event) => {
      if (!this._active || sessionId !== this._sessionId || this._hasCommitted) return;

      let segFinal = '';
      let segInterim = '';
      for (let i = 0; i < event.results.length; ++i) {
        const res = event.results[i];
        const piece = res[0]?.transcript || '';
        if (res.isFinal) {
          segFinal += piece;
        } else {
          segInterim += piece;
        }
      }

      this._currentSegmentFinal = segFinal;
      this._currentInterim = segInterim;
      this._cancelSpeechGuardTimer();

      const combined = this.getCurrentTranscript();
      if (!combined) return;

      const ignoreFillers = this._options.ignoreFillers !== false;
      const meaningful = ignoreFillers ? stripSpeechFillers(combined) : combined;
      const mKey = ignoreFillers ? meaningfulTranscriptKey(combined) : combined;
      const trimmedInterim = segInterim.trim();
      const totalFinalLen = this._accumulatedFinal.length + segFinal.length;

      // Any recognized speech/hesitation means the learner is preparing/speaking -> never fire idle nudge immediately
      this._cancelIdleTimer();
      this._notifySpeechActivity(true);

      if (this._options.patientMode === false && segFinal && meaningful) {
        this.commitNow();
        return;
      }

      if (meaningful) {
        const contentChanged = mKey !== this._lastMeaningfulKey;
        const interimChanged = Boolean(trimmedInterim) && trimmedInterim !== this._lastInterimText;
        const justFinalized = totalFinalLen > this._lastFinalLength;

        if (contentChanged || interimChanged || justFinalized || !this._silenceTimer) {
          this._lastMeaningfulKey = mKey;
          this._lastInterimText = trimmedInterim;
          this._lastFinalLength = totalFinalLen;
          // Always reset to a full 3s quiet window after the latest speech activity / finalization
          this._scheduleSilenceCommit(sessionId);
        }
      } else {
        // Pure hesitation/prep sound (e.g., "ờm...", "嗯...") — listen patiently instead of interrupting
        this._lastInterimText = trimmedInterim;
        this._isSpeechActive = false;
        this._scheduleIdleTimeout(sessionId);
      }

      if (this._callbacks?.onResult) {
        this._callbacks.onResult(meaningful || combined, false);
      }
    };

    rec.onerror = (event) => {
      if (!this._active || sessionId !== this._sessionId || this._hasCommitted) return;
      const errCode = event?.error || 'unknown';

      // Benign events while learner is thinking or taking a breath — keep timers running smoothly
      if (errCode === 'no-speech' || errCode === 'aborted') {
        this._isSpeechActive = false;
        return;
      }

      // Real permission / hardware error
      this._active = false;
      this._isSpeechActive = false;
      this._clearTimers();
      if (this._callbacks?.onError) {
        this._callbacks.onError(errCode);
      }
    };

    rec.onend = () => {
      if (sessionId !== this._sessionId) return;
      this._isSpeechActive = false;
      this._cancelSpeechGuardTimer();

      // Save any completed text from this engine segment before restarting
      if (this._currentSegmentFinal) {
        this._accumulatedFinal += this._currentSegmentFinal;
        this._currentSegmentFinal = '';
      }

      if (this._active && !this._hasCommitted && this._options.patientMode !== false) {
        // If meaningful text exists and silence timer was paused by onspeechstart, start the 3s wait now
        if (this.getMeaningfulTranscript() && !this._silenceTimer) {
          this._scheduleSilenceCommit(sessionId);
        }
        // Browser speech engine pauses periodically; restart seamlessly
        this._restartTimer = setTimeout(() => {
          if (this._active && sessionId === this._sessionId && !this._hasCommitted) {
            this._spawnRecognition(sessionId);
          }
        }, 160);
        return;
      }

      if (!this._hasCommitted && this._callbacks?.onEnd) {
        this._callbacks.onEnd();
      }
    };

    try {
      rec.start();
    } catch {
      this._restartTimer = setTimeout(() => {
        if (this._active && sessionId === this._sessionId && !this._hasCommitted) {
          try {
            rec.start();
          } catch {
            // Ignore duplicate start
          }
        }
      }, 200);
    }
  }

  start(onResult, onError, onEnd, options = {}) {
    if (!this.isSupported) {
      if (onError) onError('not-supported');
      return;
    }

    this.stop();

    this._sessionId += 1;
    const sessionId = this._sessionId;
    this._active = true;
    this._hasCommitted = false;
    this._accumulatedFinal = '';
    this._currentSegmentFinal = '';
    this._currentInterim = '';
    this._lastMeaningfulKey = '';
    this._lastInterimText = '';
    this._lastFinalLength = 0;
    this._isSpeechActive = false;
    this._idleArmedForSession = false;
    this._callbacks = { onResult, onError, onEnd };
    this._options = {
      patientMode: options.patientMode !== false,
      ignoreFillers: options.ignoreFillers !== false,
      silenceTimeoutMs: options.silenceTimeoutMs ?? 3000,
      idleTimeoutMs: options.idleTimeoutMs ?? 0,
      onIdleTimeout: options.onIdleTimeout || null,
      onSpeechActivity: options.onSpeechActivity || null
    };

    this._spawnRecognition(sessionId);
    // Fallback arming if a browser delays or skips rec.onstart
    this._startFallbackTimer = setTimeout(() => {
      this._startFallbackTimer = null;
      this._armInitialIdleOnce(sessionId);
    }, 600);
  }

  /**
   * Immediately finalize and submit what the learner has spoken so far
   */
  commitNow() {
    if (this._hasCommitted) return;
    const finalTranscript = this.getMeaningfulTranscript() || this.getCurrentTranscript();
    this._hasCommitted = true;
    this._active = false;
    this._isSpeechActive = false;
    this._clearTimers();

    if (this.recognition) {
      try {
        this._detachRecognition(this.recognition);
        this.recognition.stop();
      } catch {
        // Ignore
      }
      this.recognition = null;
    }

    if (finalTranscript && this._callbacks?.onResult) {
      this._callbacks.onResult(finalTranscript, true);
    } else if (this._callbacks?.onEnd) {
      this._callbacks.onEnd();
    }
  }

  /**
   * Clear spoken draft so the learner can calmly try saying the sentence again
   */
  clearBuffer() {
    this._accumulatedFinal = '';
    this._currentSegmentFinal = '';
    this._currentInterim = '';
    this._lastMeaningfulKey = '';
    this._lastInterimText = '';
    this._lastFinalLength = 0;
    this._isSpeechActive = false;
    this._cancelSpeechGuardTimer();
    if (this._silenceTimer) {
      clearTimeout(this._silenceTimer);
      this._silenceTimer = null;
    }
    this._notifySpeechActivity(false);
    if (this._active && !this._hasCommitted) {
      const sessionId = this._sessionId;
      this._idleArmedForSession = true;
      this._scheduleIdleTimeout(sessionId);
      if (this.recognition) {
        try {
          this._detachRecognition(this.recognition);
          this.recognition.stop();
        } catch {
          // Ignore
        }
        this.recognition = null;
      }
      this._restartTimer = setTimeout(() => {
        if (this._active && sessionId === this._sessionId && !this._hasCommitted) {
          this._spawnRecognition(sessionId);
        }
      }, 150);
    }
  }

  stop() {
    this._sessionId += 1;
    this._active = false;
    this._hasCommitted = true;
    this._isSpeechActive = false;
    this._idleArmedForSession = false;
    this._clearTimers();
    this._accumulatedFinal = '';
    this._currentSegmentFinal = '';
    this._currentInterim = '';
    this._lastMeaningfulKey = '';
    this._lastInterimText = '';
    this._lastFinalLength = 0;

    if (this.recognition) {
      try {
        this._detachRecognition(this.recognition);
        this.recognition.stop();
      } catch {
        // Ignore
      }
      this.recognition = null;
    }
  }
}

/**
 * Convert a Blob to a raw base64 string (without data:... prefix)
 */
export function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(reader.error || new Error('Failed to read audio blob'));
    reader.readAsDataURL(blob);
  });
}

/**
 * Dual-channel Call Conversation Recorder
 * Mixes BOTH AI Tiểu Ngữ's Studio Beijing Mandarin audio bus AND the learner's live microphone
 * into a single continuous audio recording (WebM Opus / MP4 / Ogg) ready for playback, download, & 72h sharing.
 */
export class CallConversationRecorder {
  constructor() {
    this.isRecording = false;
    this.micCaptured = false;
    this.mediaRecorder = null;
    this.chunks = [];
    this.micStream = null;
    this.micSource = null;
    this.micGain = null;
    this.mixDest = null;
    this.keepAliveOsc = null;
    this.keepAliveGain = null;
    this.startedAt = 0;
    this.mimeType = 'audio/webm';
    this._stopPromise = null;
  }

  static isSupported() {
    return typeof window !== 'undefined' && typeof window.MediaRecorder !== 'undefined';
  }

  _pickMimeType() {
    const candidates = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4',
      'audio/ogg;codecs=opus',
      'audio/ogg'
    ];
    for (const type of candidates) {
      try {
        if (window.MediaRecorder.isTypeSupported && window.MediaRecorder.isTypeSupported(type)) {
          return type;
        }
      } catch {
        // Ignore unsupported check errors
      }
    }
    return '';
  }

  _extFromMime(mime) {
    const lower = (mime || '').toLowerCase();
    if (lower.includes('mp4') || lower.includes('m4a')) return 'm4a';
    if (lower.includes('ogg')) return 'ogg';
    if (lower.includes('wav')) return 'wav';
    return 'webm';
  }

  async start() {
    if (this.isRecording) {
      return { started: true, micCaptured: this.micCaptured, mimeType: this.mimeType };
    }
    if (!CallConversationRecorder.isSupported()) {
      return { started: false, error: 'Trình duyệt của bạn chưa hỗ trợ tính năng ghi âm audio.' };
    }

    const ctx = getAudioContext();
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Ignore resume errors
      }
    }

    const bus = getCallRecordingBus(ctx);
    const mixDest = ctx.createMediaStreamDestination();
    bus.connect(mixDest);

    // Near-silent keep-alive oscillator ensures continuous timeline even during silent thinking pauses
    const keepAliveOsc = ctx.createOscillator();
    const keepAliveGain = ctx.createGain();
    keepAliveOsc.frequency.value = 120;
    keepAliveGain.gain.value = 0.00001;
    keepAliveOsc.connect(keepAliveGain);
    keepAliveGain.connect(mixDest);
    keepAliveOsc.start();

    let micCaptured = false;
    let micStream = null;
    let micSource = null;
    let micGain = null;

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        micStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
        micSource = ctx.createMediaStreamSource(micStream);
        micGain = ctx.createGain();
        micGain.gain.value = 1.15;
        // Connect ONLY to mixDest (never ctx.destination) so there is zero local echo/feedback
        micSource.connect(micGain);
        micGain.connect(mixDest);
        micCaptured = true;
      } catch {
        // Learner declined mic or no mic present — still record Tiểu Ngữ's voice cleanly
        micCaptured = false;
      }
    }

    const chosenMime = this._pickMimeType();
    const options = chosenMime ? { mimeType: chosenMime, audioBitsPerSecond: 48000 } : {};
    let recorder;
    try {
      recorder = new MediaRecorder(mixDest.stream, options);
    } catch {
      recorder = new MediaRecorder(mixDest.stream);
    }

    this.chunks = [];
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        this.chunks.push(ev.data);
      }
    };

    this.mixDest = mixDest;
    this.keepAliveOsc = keepAliveOsc;
    this.keepAliveGain = keepAliveGain;
    this.micStream = micStream;
    this.micSource = micSource;
    this.micGain = micGain;
    this.mediaRecorder = recorder;
    this.micCaptured = micCaptured;
    this.mimeType = recorder.mimeType || chosenMime || 'audio/webm';
    this.startedAt = Date.now();
    this.isRecording = true;

    recorder.start(1000);
    return { started: true, micCaptured, mimeType: this.mimeType };
  }

  _cleanupNodes() {
    const ctx = audioCtx;
    if (ctx && callRecordingBus && this.mixDest) {
      try {
        callRecordingBus.disconnect(this.mixDest);
      } catch {
        // Already disconnected
      }
    }
    if (this.micSource) {
      try {
        this.micSource.disconnect();
      } catch {
        // Ignore
      }
      this.micSource = null;
    }
    if (this.micGain) {
      try {
        this.micGain.disconnect();
      } catch {
        // Ignore
      }
      this.micGain = null;
    }
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {
          // Ignore
        }
      });
      this.micStream = null;
    }
    if (this.keepAliveOsc) {
      try {
        this.keepAliveOsc.stop();
        this.keepAliveOsc.disconnect();
      } catch {
        // Ignore
      }
      this.keepAliveOsc = null;
    }
    if (this.keepAliveGain) {
      try {
        this.keepAliveGain.disconnect();
      } catch {
        // Ignore
      }
      this.keepAliveGain = null;
    }
    this.mixDest = null;
    this.mediaRecorder = null;
    this.isRecording = false;
  }

  stop() {
    if (!this.isRecording || !this.mediaRecorder) {
      return Promise.resolve(null);
    }
    if (this._stopPromise) return this._stopPromise;

    const recorder = this.mediaRecorder;
    const mimeType = this.mimeType || recorder.mimeType || 'audio/webm';
    const durationSeconds = Math.max(1, Math.round((Date.now() - this.startedAt) / 1000));
    const micCaptured = this.micCaptured;

    this._stopPromise = new Promise((resolve) => {
      recorder.onstop = () => {
        const blob = new Blob(this.chunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        const ext = this._extFromMime(mimeType);
        this.chunks = [];
        this._cleanupNodes();
        this._stopPromise = null;
        resolve({
          blob,
          url,
          mimeType,
          ext,
          durationSeconds,
          sizeBytes: blob.size,
          micCaptured
        });
      };

      try {
        if (recorder.state !== 'inactive') {
          recorder.stop();
        } else {
          this._cleanupNodes();
          this._stopPromise = null;
          resolve(null);
        }
      } catch {
        this._cleanupNodes();
        this._stopPromise = null;
        resolve(null);
      }
    });

    return this._stopPromise;
  }

  cancel() {
    if (!this.isRecording && !this.mediaRecorder) return;
    try {
      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        this.mediaRecorder.onstop = null;
        this.mediaRecorder.stop();
      }
    } catch {
      // Ignore
    }
    this.chunks = [];
    this._cleanupNodes();
    this._stopPromise = null;
  }
}

/**
 * Lightweight zero-dependency Canvas Confetti burst
 */
export function launchConfetti(options = {}) {
  const count = options.particleCount || 45;
  const colors = options.colors || ['#8B1E1F', '#ECC776', '#F2C7D4', '#C69238'];

  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const originY = (options.origin && typeof options.origin.y === 'number' ? options.origin.y : 0.7) * canvas.height;
  const originX = canvas.width / 2;

  const particles = Array.from({ length: count }, () => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
    const speed = 5 + Math.random() * 9;
    return {
      x: originX + (Math.random() - 0.5) * 60,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      alpha: 1
    };
  });

  let frame = 0;
  function tick() {
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.vx *= 0.99;
      p.rot += p.vRot;
      if (frame > 45) p.alpha -= 0.025;
      if (p.alpha > 0 && p.y < canvas.height + 30) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      }
    }

    if (alive && frame < 110) {
      requestAnimationFrame(tick);
    } else {
      canvas.remove();
    }
  }

  requestAnimationFrame(tick);
}
