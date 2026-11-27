/**
 * Hanzi Stroke-Order Animation & Interactive Handwriting Practice Engine
 * - Dual-Stage inline vocabulary widget: live animated strokes (笔顺) + stroke-by-stroke handwriting pad + step-by-step stroke breakdown strip
 * - End-of-lesson comprehensive writing studio for all lesson words & sentences
 * Powered by hanzi-writer + local /api/hanzi-data/:char + smooth HiDPI calligraphy canvas
 */

import HanziWriter from 'hanzi-writer';
import { icon } from './icons.js';

const STORAGE_KEY = 'hsk1_hanzi_writing_progress_v1';
const CJK_REGEX = /[\u4e00-\u9fff]/g;
const SINGLE_CJK_REGEX = /^[\u4e00-\u9fff]$/;

const charDataCache = new Map();
let activeCleanupCallbacks = [];

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function prefersReducedMotion() {
  try {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function extractHanziChars(text) {
  if (!text) return [];
  return String(text).match(CJK_REGEX) || [];
}

export function extractUniqueHanziChars(text) {
  const seen = new Set();
  const out = [];
  for (const ch of extractHanziChars(text)) {
    if (!seen.has(ch)) {
      seen.add(ch);
      out.push(ch);
    }
  }
  return out;
}

/**
 * Split a Chinese phrase/sentence into printable tokens for notebook grid cells.
 * Keeps CJK characters as writable cells and attaches Chinese punctuation gracefully.
 */
function extractNotebookCells(text) {
  const raw = String(text || '').trim();
  const cells = [];
  for (const ch of raw) {
    if (SINGLE_CJK_REGEX.test(ch)) {
      cells.push({ char: ch, isPunct: false });
    } else if (/^[，。？！、：；""''（）—…,.?!]$/.test(ch)) {
      if (cells.length > 0 && !cells[cells.length - 1].punctAfter) {
        cells[cells.length - 1].punctAfter = ch;
      }
    }
  }
  return cells;
}

/**
 * Build the curated list of sentences taught in a given lesson
 * (from lessonTexts dialogues, fallback dialogue, plus concise vocab example sentences if needed).
 */
export function getLessonWritingSentences(lesson) {
  if (!lesson) return [];
  const seen = new Set();
  const results = [];

  const pushSentence = (hanzi, pinyin, vietnamese, sourceLabel) => {
    const clean = String(hanzi || '').trim();
    const chars = extractHanziChars(clean);
    if (chars.length < 2) return;
    const key = chars.join('');
    if (seen.has(key)) return;
    seen.add(key);
    results.push({
      id: `l${lesson.id}-s-${results.length + 1}`,
      hanzi: clean,
      pinyin: pinyin || '',
      vietnamese: vietnamese || '',
      source: sourceLabel
    });
  };

  if (Array.isArray(lesson.lessonTexts) && lesson.lessonTexts.length > 0) {
    for (const txt of lesson.lessonTexts) {
      const label = txt.title ? txt.title.split('(')[0].trim() : 'Bài khóa';
      for (const ln of txt.lines || []) {
        pushSentence(ln.hanzi, ln.pinyin, ln.vietnamese, label);
      }
    }
  } else if (Array.isArray(lesson.dialogue)) {
    for (const ln of lesson.dialogue) {
      pushSentence(ln.hanzi, ln.pinyin, ln.vietnamese, 'Hội thoại bài khóa');
    }
  }

  if (results.length < 8 && Array.isArray(lesson.vocabulary)) {
    for (const w of lesson.vocabulary) {
      if (w.exampleCn) {
        pushSentence(w.exampleCn, w.examplePinyin, w.exampleVi, `Ví dụ từ "${w.hanzi}"`);
      }
      if (results.length >= 14) break;
    }
  }

  return results;
}

// ============================================================================
// PERSISTENT PROGRESS STORAGE (per lesson completed chars / words / sentences)
// ============================================================================
function readProgressStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { chars: {}, items: {} };
    const parsed = JSON.parse(raw);
    return {
      chars: parsed && typeof parsed.chars === 'object' ? parsed.chars : {},
      items: parsed && typeof parsed.items === 'object' ? parsed.items : {}
    };
  } catch {
    return { chars: {}, items: {} };
  }
}

function writeProgressStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

export function isCharPracticed(lessonId, char) {
  const store = readProgressStore();
  return Boolean(store.chars[`${lessonId}:${char}`]);
}

export function markCharPracticed(lessonId, char) {
  const store = readProgressStore();
  store.chars[`${lessonId}:${char}`] = true;
  writeProgressStore(store);
}

export function isWritingItemDone(itemKey) {
  const store = readProgressStore();
  return Boolean(store.items[itemKey]);
}

export function markWritingItemDone(itemKey, done = true) {
  const store = readProgressStore();
  if (done) store.items[itemKey] = true;
  else delete store.items[itemKey];
  writeProgressStore(store);
}

// ============================================================================
// STROKE DATA LOADER (Local Express endpoint + CDN fallback)
// ============================================================================
export async function loadCharStrokeData(char) {
  if (charDataCache.has(char)) {
    return charDataCache.get(char);
  }
  const encoded = encodeURIComponent(char);
  try {
    const res = await fetch(`/api/hanzi-data/${encoded}`);
    if (res.ok) {
      const data = await res.json();
      charDataCache.set(char, data);
      return data;
    }
  } catch {
    // Fallback to CDN below
  }
  const cdnRes = await fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encoded}.json`);
  if (!cdnRes.ok) {
    throw new Error(`Không tải được dữ liệu nét chữ cho "${char}"`);
  }
  const data = await cdnRes.json();
  charDataCache.set(char, data);
  return data;
}

function createWriterInstance(targetEl, char, opts = {}) {
  const speed = opts.speed || 1;
  return HanziWriter.create(targetEl, char, {
    width: opts.size || 204,
    height: opts.size || 204,
    padding: opts.padding ?? 14,
    showOutline: opts.showOutline !== false,
    showCharacter: opts.showCharacter !== false,
    strokeAnimationSpeed: speed,
    delayBetweenStrokes: Math.round(280 / speed),
    delayBetweenLoops: opts.delayBetweenLoops ?? 1450,
    strokeColor: '#2A1713',
    radicalColor: '#C69238',
    outlineColor: '#DAC8BC',
    drawingColor: '#9E1B24',
    drawingWidth: opts.drawingWidth || 18,
    highlightColor: '#D9536F',
    highlightCompleteColor: '#1E7E34',
    strokeHighlightSpeed: 1.5,
    showHintAfterMisses: opts.showHintAfterMisses ?? 2,
    leniency: opts.leniency ?? 1.25,
    charDataLoader: (ch, onComplete, onError) => {
      loadCharStrokeData(ch).then(onComplete).catch(onError);
    }
  });
}

// ============================================================================
// STROKE-BY-STROKE BREAKDOWN STRIP & DIRECTIONAL START-POINT GUIDE SVG
// ============================================================================

/**
 * Render miniature 米字格 SVG cards (Step 1..N) showing how each stroke builds the character.
 * Clicking any step replays that stroke in the demo box and highlights it on the writing pad.
 */
function buildStrokeBreakdownHtml(charData, activeStrokeIdx, completedCount) {
  if (!charData || !Array.isArray(charData.strokes) || charData.strokes.length === 0) {
    return `<div class="hw-breakdown-loading">Đang tải sơ đồ thứ tự từng nét…</div>`;
  }

  const strokes = charData.strokes;
  const medians = Array.isArray(charData.medians) ? charData.medians : [];
  const radSet = new Set(Array.isArray(charData.radStrokes) ? charData.radStrokes : []);
  const boxSize = 54;
  const { transform } = HanziWriter.getScalingTransform(boxSize, boxSize, 5);

  return strokes
    .map((_, stepIdx) => {
      const isCurrent = stepIdx === activeStrokeIdx;
      const isDone = stepIdx < completedCount;
      const isRad = radSet.has(stepIdx);
      const startPt = Array.isArray(medians[stepIdx]) && medians[stepIdx].length > 0 ? medians[stepIdx][0] : null;

      const pathsHtml = strokes
        .map((d, i) => {
          let fill = '#E8DBD2'; // future ghost stroke
          if (i < stepIdx) {
            fill = radSet.has(i) ? '#B98126' : '#2A1713';
          } else if (i === stepIdx) {
            fill = '#C81E2B'; // highlighted active step stroke
          }
          return `<path d="${d}" fill="${fill}" />`;
        })
        .join('');

      const startDotHtml = startPt
        ? `<circle cx="${startPt[0]}" cy="${startPt[1]}" r="58" fill="#FFFDF9" stroke="#C81E2B" stroke-width="30" />`
        : '';

      return `
        <button
          type="button"
          class="hw-stroke-card ${isCurrent ? 'is-current' : ''} ${isDone ? 'is-done' : ''}"
          data-stroke-step="${stepIdx}"
          title="Bấm để xem chạy nét số ${stepIdx + 1}${isRad ? ' (thuộc bộ thủ)' : ''}"
          aria-label="Nét số ${stepIdx + 1}"
        >
          <span class="hw-stroke-num">${stepIdx + 1}</span>
          ${isDone ? `<span class="hw-stroke-ok" aria-hidden="true">✓</span>` : ''}
          <svg class="hw-stroke-mini-svg" width="${boxSize}" height="${boxSize}" viewBox="0 0 ${boxSize} ${boxSize}" aria-hidden="true">
            <line x1="0" y1="${boxSize / 2}" x2="${boxSize}" y2="${boxSize / 2}" stroke="rgba(139,30,31,0.12)" stroke-width="1" stroke-dasharray="2 2" />
            <line x1="${boxSize / 2}" y1="0" x2="${boxSize / 2}" y2="${boxSize}" stroke="rgba(139,30,31,0.12)" stroke-width="1" stroke-dasharray="2 2" />
            <g transform="${transform}">
              ${pathsHtml}
              ${startDotHtml}
            </g>
          </svg>
        </button>
      `;
    })
    .join('');
}

/**
 * Render a pixel-exact non-blocking SVG overlay showing where to place the pen/finger
 * and the initial stroke direction for `strokeIdx`.
 */
function buildStartPointGuideSvg(charData, strokeIdx, size, padding, enabled) {
  if (!enabled || !charData || !Array.isArray(charData.medians)) return '';
  if (strokeIdx < 0 || strokeIdx >= charData.medians.length) return '';

  const median = charData.medians[strokeIdx];
  if (!Array.isArray(median) || median.length === 0) return '';

  const { transform } = HanziWriter.getScalingTransform(size, size, padding);
  const p0 = median[0];

  // Pick a point along the stroke median to show clear initial pull direction
  let targetPt = median[median.length - 1];
  for (let i = 1; i < median.length; i++) {
    const dist = Math.hypot(median[i][0] - p0[0], median[i][1] - p0[1]);
    if (dist >= 135) {
      targetPt = median[i];
      break;
    }
  }

  const dx = targetPt[0] - p0[0];
  const dy = targetPt[1] - p0[1];
  const rawDist = Math.hypot(dx, dy);

  let arrowHtml = '';
  if (rawDist >= 35) {
    const arrowLen = Math.min(rawDist * 0.85, 190);
    const ux = dx / rawDist;
    const uy = dy / rawDist;
    const ex = p0[0] + ux * arrowLen;
    const ey = p0[1] + uy * arrowLen;

    // Two wings for arrowhead
    const headLen = 58;
    const headAngle = Math.PI / 6;
    const baseAngle = Math.atan2(uy, ux);
    const lx = ex - headLen * Math.cos(baseAngle - headAngle);
    const ly = ey - headLen * Math.sin(baseAngle - headAngle);
    const rx = ex - headLen * Math.cos(baseAngle + headAngle);
    const ry = ey - headLen * Math.sin(baseAngle + headAngle);

    arrowHtml = `
      <line x1="${p0[0]}" y1="${p0[1]}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}"
        stroke="#C81E2B" stroke-width="24" stroke-linecap="round" stroke-dasharray="36 28" opacity="0.82" />
      <polyline points="${lx.toFixed(1)},${ly.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)}"
        fill="none" stroke="#C81E2B" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" opacity="0.92" />
    `;
  }

  return `
    <svg class="hw-guide-svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
      <g transform="${transform}">
        ${arrowHtml}
        <circle class="hw-start-pulse" cx="${p0[0]}" cy="${p0[1]}" r="64" fill="rgba(200, 30, 43, 0.22)" />
        <circle cx="${p0[0]}" cy="${p0[1]}" r="34" fill="#C81E2B" stroke="#FFFDF9" stroke-width="18" />
      </g>
    </svg>
  `;
}

// ============================================================================
// SMOOTH CALLIGRAPHY HANDWRITING CANVAS (Single box OR Multi-cell Notebook)
// ============================================================================
class FreehandNotebookCanvas {
  constructor(canvasEl, options = {}) {
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.cells = options.cells || []; // [{ char, punctAfter }]
    this.singleMode = Boolean(options.singleMode);
    this.singleSize = options.singleSize || 212;
    this.showGuide = options.showGuide !== false;
    this.inkColor = options.inkColor || '#2A1713';
    this.brushWidth = options.brushWidth || 5.5;
    this.onChange = options.onChange || null;

    this.strokes = [];
    this.currentStroke = null;
    this.activePointerId = null;

    this.logicalWidth = this.singleSize;
    this.logicalHeight = this.singleSize;
    this.cellSize = this.singleSize;
    this.cols = 1;
    this.rows = 1;
    this.pad = 0;
    this.gap = 0;

    this._onPointerDown = this._onPointerDown.bind(this);
    this._onPointerMove = this._onPointerMove.bind(this);
    this._onPointerUp = this._onPointerUp.bind(this);
    this._onResize = this._onResize.bind(this);

    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    this.canvas.addEventListener('pointermove', this._onPointerMove);
    this.canvas.addEventListener('pointerup', this._onPointerUp);
    this.canvas.addEventListener('pointercancel', this._onPointerUp);

    this._resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined' && this.canvas.parentElement) {
      this._resizeObserver = new ResizeObserver(() => this._onResize());
      this._resizeObserver.observe(this.canvas.parentElement);
    }

    this.layoutAndRedraw();
  }

  _onResize() {
    if (!this.singleMode) {
      this.layoutAndRedraw();
    }
  }

  setConfig({ cells, showGuide, inkColor, brushWidth, resetInk }) {
    if (cells !== undefined) this.cells = cells;
    if (showGuide !== undefined) this.showGuide = showGuide;
    if (inkColor !== undefined) this.inkColor = inkColor;
    if (brushWidth !== undefined) this.brushWidth = brushWidth;
    if (resetInk) this.strokes = [];
    this.layoutAndRedraw();
  }

  undo() {
    if (this.strokes.length === 0) return;
    this.strokes.pop();
    this.redraw();
    if (this.onChange) this.onChange(this.strokes.length);
  }

  clear() {
    this.strokes = [];
    this.currentStroke = null;
    this.redraw();
    if (this.onChange) this.onChange(0);
  }

  hasInk() {
    return this.strokes.length > 0;
  }

  layoutAndRedraw() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    if (this.singleMode) {
      this.logicalWidth = this.singleSize;
      this.logicalHeight = this.singleSize;
      this.cellSize = this.singleSize;
      this.cols = 1;
      this.rows = 1;
      this.pad = 0;
      this.gap = 0;
    } else {
      const parentWidth = Math.max(280, (this.canvas.parentElement?.clientWidth || 640) - 2);
      const count = Math.max(1, this.cells.length);
      this.pad = 12;
      this.gap = 10;

      let targetCell = parentWidth < 460 ? 86 : parentWidth < 720 ? 96 : 108;
      if (count <= 4 && parentWidth >= 520) {
        targetCell = Math.min(124, Math.floor((parentWidth - this.pad * 2 - this.gap * (count - 1)) / count));
        targetCell = Math.max(96, targetCell);
      }

      const maxCols = Math.max(2, Math.floor((parentWidth - this.pad * 2 + this.gap) / (targetCell + this.gap)));
      this.cols = Math.min(count, maxCols);
      this.rows = Math.ceil(count / this.cols);

      const computedCell = Math.floor((parentWidth - this.pad * 2 - this.gap * (this.cols - 1)) / this.cols);
      this.cellSize = Math.max(76, Math.min(132, count <= maxCols ? targetCell : computedCell));

      this.logicalWidth = parentWidth;
      this.logicalHeight = this.pad * 2 + this.rows * this.cellSize + (this.rows - 1) * this.gap;
    }

    this.canvas.style.width = `${this.logicalWidth}px`;
    this.canvas.style.height = `${this.logicalHeight}px`;
    this.canvas.width = Math.round(this.logicalWidth * dpr);
    this.canvas.height = Math.round(this.logicalHeight * dpr);

    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.redraw();
  }

  _drawMizigeCell(x, y, size, char, punctAfter) {
    const ctx = this.ctx;
    ctx.save();

    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(x, y, size, size);

    ctx.strokeStyle = 'rgba(139, 30, 31, 0.34)';
    ctx.lineWidth = 1.25;
    ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1);

    ctx.strokeStyle = 'rgba(139, 30, 31, 0.16)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);

    ctx.beginPath();
    ctx.moveTo(x, y + size / 2);
    ctx.lineTo(x + size, y + size / 2);
    ctx.moveTo(x + size / 2, y);
    ctx.lineTo(x + size / 2, y + size);
    ctx.moveTo(x, y);
    ctx.lineTo(x + size, y + size);
    ctx.moveTo(x + size, y);
    ctx.lineTo(x, y + size);
    ctx.stroke();
    ctx.setLineDash([]);

    if (this.showGuide && char) {
      ctx.fillStyle = 'rgba(139, 30, 31, 0.16)';
      ctx.font = `600 ${Math.round(size * 0.7)}px "Noto Serif SC", "Songti SC", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(char, x + size / 2, y + size / 2 + size * 0.03);
    }

    if (punctAfter) {
      ctx.fillStyle = 'rgba(139, 30, 31, 0.55)';
      ctx.font = `700 ${Math.max(13, Math.round(size * 0.18))}px "Noto Serif SC", serif`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText(punctAfter, x + size - 4, y + size - 3);
    }

    ctx.restore();
  }

  _drawSingleStroke(stroke) {
    const pts = stroke.points;
    if (!pts || pts.length === 0) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = stroke.color;
    ctx.fillStyle = stroke.color;

    if (pts.length === 1) {
      ctx.beginPath();
      ctx.arc(pts[0].x, pts[0].y, stroke.width * 0.52, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[i - 1];
      const p1 = pts[i];
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const dt = Math.max(1, p1.t - p0.t);
      const speed = Math.hypot(dx, dy) / dt;
      const widthFactor = Math.max(0.68, Math.min(1.18, 1.12 - speed * 0.22));
      ctx.lineWidth = stroke.width * widthFactor;

      ctx.beginPath();
      if (i === 1) {
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
      } else {
        const prev = pts[i - 2];
        const mid1x = (prev.x + p0.x) / 2;
        const mid1y = (prev.y + p0.y) / 2;
        const mid2x = (p0.x + p1.x) / 2;
        const mid2y = (p0.y + p1.y) / 2;
        ctx.moveTo(mid1x, mid1y);
        ctx.quadraticCurveTo(p0.x, p0.y, mid2x, mid2y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  redraw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.logicalWidth, this.logicalHeight);

    if (this.singleMode) {
      const first = this.cells[0] || { char: '' };
      this._drawMizigeCell(0, 0, this.cellSize, first.char, '');
    } else {
      ctx.fillStyle = '#FAF5F0';
      ctx.fillRect(0, 0, this.logicalWidth, this.logicalHeight);

      const rowWidth = this.cols * this.cellSize + (this.cols - 1) * this.gap;
      const startX = Math.max(this.pad, Math.floor((this.logicalWidth - rowWidth) / 2));

      this.cells.forEach((cell, idx) => {
        const col = idx % this.cols;
        const row = Math.floor(idx / this.cols);
        const x = startX + col * (this.cellSize + this.gap);
        const y = this.pad + row * (this.cellSize + this.gap);
        this._drawMizigeCell(x, y, this.cellSize, cell.char, cell.punctAfter);
      });
    }

    for (const stroke of this.strokes) {
      this._drawSingleStroke(stroke);
    }
    if (this.currentStroke) {
      this._drawSingleStroke(this.currentStroke);
    }
  }

  _getLocalPoint(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      t: performance.now()
    };
  }

  _onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    this.activePointerId = e.pointerId;
    if (this.canvas.setPointerCapture) {
      try {
        this.canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture error
      }
    }
    const pt = this._getLocalPoint(e);
    this.currentStroke = {
      color: this.inkColor,
      width: this.brushWidth,
      points: [pt]
    };
    this.redraw();
  }

  _onPointerMove(e) {
    if (!this.currentStroke || e.pointerId !== this.activePointerId) return;
    e.preventDefault();
    const pt = this._getLocalPoint(e);
    const pts = this.currentStroke.points;
    const last = pts[pts.length - 1];
    if (Math.hypot(pt.x - last.x, pt.y - last.y) < 1.5) return;
    pts.push(pt);
    this.redraw();
  }

  _onPointerUp(e) {
    if (!this.currentStroke || e.pointerId !== this.activePointerId) return;
    e.preventDefault();
    this.strokes.push(this.currentStroke);
    this.currentStroke = null;
    this.activePointerId = null;
    this.redraw();
    if (this.onChange) this.onChange(this.strokes.length);
  }

  destroy() {
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    this.canvas.removeEventListener('pointermove', this._onPointerMove);
    this.canvas.removeEventListener('pointerup', this._onPointerUp);
    this.canvas.removeEventListener('pointercancel', this._onPointerUp);
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
  }
}

// ============================================================================
// LIFECYCLE CLEANUP
// ============================================================================
export function unmountAllHanziWidgets() {
  for (const fn of activeCleanupCallbacks) {
    try {
      fn();
    } catch {
      // Ignore cleanup errors
    }
  }
  activeCleanupCallbacks = [];
}

// ============================================================================
// 1. INLINE DUAL-STAGE STROKE & HANDWRITING WIDGET (inside Vocabulary Cards)
// ============================================================================
export function mountVocabCharPractice(containerEl, opts) {
  if (!containerEl || !opts || !opts.word) return;
  const { lessonId, word, initialChar, initialMode, playChime, speakChinese, audioSpeed } = opts;
  const chars = extractHanziChars(word.hanzi);
  if (chars.length === 0) return;

  const normalizedMode = initialMode === 'freehand' ? 'freehand' : 'dual';

  const localState = {
    char: chars.includes(initialChar) ? initialChar : chars[0],
    mode: normalizedMode, // dual (animated strokes + stroke-by-stroke handwriting) | freehand
    speed: 1,
    showOutline: true,
    showStartGuide: true,
    isLooping: !prefersReducedMotion(),
    strokeTotal: null,
    charData: null,
    stepStrokeIdx: 0,
    quizStrokeNum: 0,
    quizMistakes: 0,
    quizCompleted: false,
    inkColor: '#2A1713',
    brushWidth: 7
  };

  let demoWriter = null;
  let quizWriter = null;
  let freehandCanvas = null;
  let disposed = false;

  const DEMO_SIZE = 186;
  const QUIZ_SIZE = 212;
  const QUIZ_PAD = 14;

  const destroyStage = () => {
    if (demoWriter) {
      try {
        demoWriter.pauseAnimation();
      } catch {
        // ignore
      }
      demoWriter = null;
    }
    if (quizWriter) {
      try {
        quizWriter.cancelQuiz();
      } catch {
        // ignore
      }
      quizWriter = null;
    }
    if (freehandCanvas) {
      freehandCanvas.destroy();
      freehandCanvas = null;
    }
  };

  const refreshBreakdownAndGuide = () => {
    if (disposed) return;
    const stripEl = containerEl.querySelector('[data-hw-breakdown]');
    if (stripEl) {
      const activeIdx = localState.quizCompleted ? -1 : localState.quizStrokeNum;
      stripEl.innerHTML = buildStrokeBreakdownHtml(localState.charData, activeIdx, localState.quizStrokeNum);
      bindBreakdownClicks();
    }

    const guideEl = containerEl.querySelector('[data-hw-guide-overlay]');
    if (guideEl) {
      const idx = localState.quizCompleted ? -1 : localState.quizStrokeNum;
      guideEl.innerHTML = buildStartPointGuideSvg(
        localState.charData,
        idx,
        QUIZ_SIZE,
        QUIZ_PAD,
        localState.showStartGuide && !localState.quizCompleted
      );
    }

    const total = localState.strokeTotal || 0;
    const pct = total > 0 ? Math.min(100, Math.round((localState.quizStrokeNum / total) * 100)) : 0;
    const progBar = containerEl.querySelector('[data-hw-prog-fill]');
    if (progBar) progBar.style.width = `${pct}%`;

    const progText = containerEl.querySelector('[data-hw-stroke-progress]');
    if (progText) progText.textContent = `${localState.quizStrokeNum} / ${total || '?'}`;

    const mistakesEl = containerEl.querySelector('[data-hw-mistakes]');
    if (mistakesEl) mistakesEl.textContent = String(localState.quizMistakes);
  };

  const updateDemoStatus = (html) => {
    const el = containerEl.querySelector('[data-hw-demo-status]');
    if (el) el.innerHTML = html;
  };

  const updateQuizStatus = (html) => {
    const el = containerEl.querySelector('[data-hw-quiz-status]');
    if (el) el.innerHTML = html;
  };

  const bindBreakdownClicks = () => {
    containerEl.querySelectorAll('[data-stroke-step]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const stepIdx = Number(btn.getAttribute('data-stroke-step'));
        if (Number.isNaN(stepIdx)) return;
        if (playChime) playChime('click');

        if (demoWriter) {
          localState.isLooping = false;
          const loopBtn = containerEl.querySelector('[data-hw-act="loop"]');
          if (loopBtn) {
            loopBtn.classList.remove('is-active');
            loopBtn.innerHTML = `${icon('refreshCw', 'icon-sm')}<span>Lặp nét</span>`;
          }
          demoWriter.animateStroke(stepIdx);
          localState.stepStrokeIdx = stepIdx + 1;
          updateDemoStatus(`Đang chạy <strong>nét số ${stepIdx + 1} / ${localState.strokeTotal || '?'}</strong>`);
        }

        if (quizWriter && !localState.quizCompleted) {
          quizWriter.highlightStroke(stepIdx);
        }
      });
    });
  };

  const renderWidget = () => {
    if (disposed) return;
    destroyStage();

    const strokeBadgeText = localState.strokeTotal ? `${localState.strokeTotal} nét` : 'Đang tải nét…';
    const currentIdx = chars.indexOf(localState.char);
    const nextChar = currentIdx >= 0 && currentIdx < chars.length - 1 ? chars[currentIdx + 1] : null;

    containerEl.innerHTML = `
      <div class="hw-inline-box animate-fadeIn">
        <!-- Top Header: Character Selector + Audio + Mode Switch -->
        <div class="hw-inline-topbar">
          <div class="hw-char-tabs" role="tablist" aria-label="Chọn chữ luyện viết">
            ${chars
              .map((ch) => {
                const done = isCharPracticed(lessonId, ch);
                const active = ch === localState.char;
                return `
                  <button type="button" class="hw-char-tab ${active ? 'active' : ''} ${done ? 'done' : ''}" data-hw-char="${esc(ch)}">
                    <span class="font-serif-sc">${esc(ch)}</span>
                    ${done ? `<span class="hw-done-mark" title="Đã luyện xong">✓</span>` : ''}
                  </button>
                `;
              })
              .join('')}
            <div class="hw-topbar-wordmeta">
              <span class="hw-meta-inline">${esc(strokeBadgeText)} · Chữ ${currentIdx + 1}/${chars.length}</span>
              <button type="button" class="hw-mini-audio" title="Nghe đọc từ ${esc(word.hanzi)}" data-hw-speak="${esc(localState.char)}">
                ${icon('volume2', 'icon-sm')}
                <span>Nghe chữ</span>
              </button>
            </div>
          </div>

          <div class="hw-mode-switch" role="tablist" aria-label="Chế độ luyện chữ">
            <button type="button" class="hw-mode-btn ${localState.mode === 'dual' ? 'active' : ''}" data-hw-mode="dual">
              ${icon('penTool', 'icon-sm')}
              <span>Nét chạy &amp; Viết theo nét</span>
            </button>
            <button type="button" class="hw-mode-btn ${localState.mode === 'freehand' ? 'active' : ''}" data-hw-mode="freehand">
              ${icon('edit3', 'icon-sm')}
              <span>Viết tự do</span>
            </button>
          </div>
        </div>

        ${
          localState.mode === 'dual'
            ? `
          <!-- DUAL-STAGE: Left Animated Strokes + Right Interactive Stroke-by-Stroke Handwriting -->
          <div class="hw-dual-stage">
            <!-- LEFT: Animated Stroke Order Demo -->
            <div class="hw-stage-panel">
              <div class="hw-panel-header">
                <span class="hw-panel-title">1. Xem nét chữ chạy mẫu</span>
                <span class="hw-panel-sub">Nét vàng = Bộ thủ</span>
              </div>

              <div class="hw-canvas-col">
                <div class="hw-mizige-frame hw-demo-frame">
                  <div class="hw-svg-grid-bg" aria-hidden="true"></div>
                  <div class="hw-writer-target" data-hw-demo-writer></div>
                </div>
                <div class="hw-status-line" data-hw-demo-status>
                  ${
                    localState.isLooping
                      ? `Đang tự chạy nét chữ <strong>${esc(localState.char)}</strong> theo thứ tự chuẩn`
                      : `Bấm "Chạy nét" hoặc "Từng nét" để quan sát`
                  }
                </div>
              </div>

              <div class="hw-compact-controls">
                <div class="hw-btn-row hw-btn-row-center">
                  <button type="button" class="btn-primary hw-ctrl-btn" data-hw-act="animate">
                    ${icon('play', 'icon-sm')}
                    <span>Chạy nét</span>
                  </button>
                  <button type="button" class="btn-outline hw-ctrl-btn ${localState.isLooping ? 'is-active' : ''}" data-hw-act="loop">
                    ${icon('refreshCw', 'icon-sm')}
                    <span>${localState.isLooping ? 'Đang lặp' : 'Lặp nét'}</span>
                  </button>
                  <button type="button" class="btn-outline hw-ctrl-btn" data-hw-act="step">
                    ${icon('stepForward', 'icon-sm')}
                    <span>Từng nét</span>
                  </button>
                </div>

                <div class="hw-speed-row hw-speed-row-center">
                  <span class="hw-ctrl-label">Tốc độ:</span>
                  <div class="hw-speed-group">
                    ${[
                      [0.6, 'Chậm'],
                      [1, 'Vừa'],
                      [1.6, 'Nhanh']
                    ]
                      .map(
                        ([spd, lbl]) => `
                      <button type="button" class="hw-speed-btn ${localState.speed === spd ? 'active' : ''}" data-hw-speed="${spd}">${lbl}</button>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              </div>
            </div>

            <!-- RIGHT: Interactive Stroke-by-Stroke Handwriting Practice -->
            <div class="hw-stage-panel hw-stage-panel-practice">
              <div class="hw-panel-header">
                <span class="hw-panel-title">2. Tập viết tay theo từng nét</span>
                <span class="hw-quiz-inline-stat">
                  <strong data-hw-stroke-progress>0 / ${localState.strokeTotal || '?'}</strong> nét
                  <span aria-hidden="true">·</span>
                  Lệch: <strong data-hw-mistakes>0</strong>
                </span>
              </div>

              <div class="hw-stroke-progress-bar" aria-hidden="true">
                <div class="hw-stroke-progress-fill" data-hw-prog-fill style="width: 0%"></div>
              </div>

              <div class="hw-canvas-col">
                <div class="hw-mizige-frame hw-quiz-frame ${localState.quizCompleted ? 'is-complete' : ''}" data-hw-quiz-frame>
                  <div class="hw-svg-grid-bg" aria-hidden="true"></div>
                  <div class="hw-writer-target" data-hw-quiz-writer></div>
                  <div class="hw-guide-overlay" data-hw-guide-overlay></div>
                </div>
                <div class="hw-status-line" data-hw-quiz-status>
                  Dùng tay, bút cảm ứng hoặc chuột tô nét số <strong>1</strong> theo mũi tên đỏ
                </div>
              </div>

              <div class="hw-compact-controls">
                <div class="hw-btn-row hw-btn-row-center">
                  <button type="button" class="btn-outline hw-ctrl-btn" data-hw-act="hint-stroke" title="Xem gợi ý đường đi của nét đang viết">
                    ${icon('helpCircle', 'icon-sm')}
                    <span>Gợi ý nét này</span>
                  </button>
                  <button type="button" class="btn-outline hw-ctrl-btn ${localState.showOutline ? 'is-active' : ''}" data-hw-act="toggle-outline">
                    ${icon(localState.showOutline ? 'eyeOff' : 'eye', 'icon-sm')}
                    <span>${localState.showOutline ? 'Ẩn chữ mờ' : 'Hiện chữ mờ'}</span>
                  </button>
                  <button type="button" class="btn-outline hw-ctrl-btn ${localState.showStartGuide ? 'is-active' : ''}" data-hw-act="toggle-start-guide" title="Bật/tắt mũi tên chỉ điểm đặt bút">
                    <span>${localState.showStartGuide ? 'Ẩn mũi tên' : 'Hiện mũi tên'}</span>
                  </button>
                  <button type="button" class="btn-outline hw-ctrl-btn" data-hw-act="restart-quiz">
                    ${icon('rotateCcw', 'icon-sm')}
                    <span>Viết lại</span>
                  </button>
                </div>

                ${
                  nextChar
                    ? `
                  <div class="hw-next-char-bar">
                    <span class="hw-next-hint">Từ <strong>${esc(word.hanzi)}</strong> (${esc(word.pinyin)})</span>
                    <button type="button" class="btn-primary hw-ctrl-btn" data-hw-char="${esc(nextChar)}">
                      <span>Chữ tiếp: ${esc(nextChar)} →</span>
                    </button>
                  </div>
                `
                    : ''
                }
              </div>
            </div>
          </div>

          <!-- STEP-BY-STEP STROKE ORDER BREAKDOWN STRIP (笔顺分解) -->
          <div class="hw-breakdown-section">
            <div class="hw-breakdown-head">
              <span class="hw-breakdown-title">Sơ đồ thứ tự từng nét chữ <strong class="font-serif-sc">${esc(localState.char)}</strong></span>
              <span class="hw-breakdown-hint">Bấm vào từng ô nét để xem chạy lại đúng nét đó</span>
            </div>
            <div class="hw-breakdown-strip" data-hw-breakdown>
              ${buildStrokeBreakdownHtml(localState.charData, localState.quizCompleted ? -1 : localState.quizStrokeNum, localState.quizStrokeNum)}
            </div>
          </div>
        `
            : `
          <!-- FREEHAND CALLIGRAPHY MODE -->
          <div class="hw-stage-grid">
            <div class="hw-canvas-col">
              <div class="hw-mizige-frame hw-quiz-frame">
                <canvas class="hw-freehand-canvas" data-hw-freehand></canvas>
              </div>
              <div class="hw-status-line" data-hw-quiz-status>
                Viết tự do chữ <strong>${esc(localState.char)}</strong> trên ô chữ điền 米字格
              </div>
            </div>

            <div class="hw-controls-col">
              <div class="hw-controls-head">
                <div>
                  <div class="hw-focus-char font-serif-sc">${esc(localState.char)}</div>
                  <div class="hw-focus-sub">${esc(word.pinyin)} · ${esc(word.meaningVi)}</div>
                </div>
                <div class="ws-ink-group" aria-label="Chọn màu mực">
                  ${[
                    ['#2A1713', 'Mực đen'],
                    ['#8B1E1F', 'Đỏ chu sa'],
                    ['#1E40AF', 'Xanh lam']
                  ]
                    .map(
                      ([hex, label]) => `
                    <button type="button" class="ws-ink-dot ${localState.inkColor === hex ? 'active' : ''}" data-hw-ink="${hex}" title="${label}" aria-label="${label}" style="background:${hex};"></button>
                  `
                    )
                    .join('')}
                </div>
              </div>

              <div class="hw-btn-row">
                <button type="button" class="btn-outline hw-ctrl-btn" data-hw-act="toggle-outline">
                  ${icon(localState.showOutline ? 'eyeOff' : 'eye', 'icon-sm')}
                  <span>${localState.showOutline ? 'Ẩn chữ mờ' : 'Hiện chữ mờ'}</span>
                </button>
                <button type="button" class="btn-outline hw-ctrl-btn" data-hw-act="free-undo">
                  ${icon('undo2', 'icon-sm')}
                  <span>Hoàn tác</span>
                </button>
                <button type="button" class="btn-outline hw-ctrl-btn" data-hw-act="free-clear">
                  ${icon('eraser', 'icon-sm')}
                  <span>Xóa</span>
                </button>
              </div>

              <div class="hw-btn-row">
                <button type="button" class="btn-primary hw-ctrl-btn" data-hw-act="free-done">
                  ${icon('check', 'icon-sm')}
                  <span>Đánh dấu đã viết xong</span>
                </button>
                ${
                  nextChar
                    ? `<button type="button" class="btn-outline hw-ctrl-btn" data-hw-char="${esc(nextChar)}">
                        <span>Chữ tiếp: ${esc(nextChar)} →</span>
                      </button>`
                    : ''
                }
              </div>

              <div class="hw-tip-note">
                Nét bút sẽ tự động thanh đậm theo tốc độ tay viết. Chuyển sang tab <strong>Nét chạy &amp; Viết theo nét</strong> để xem hướng dẫn chấm từng nét chuẩn.
              </div>
            </div>
          </div>
        `
        }
      </div>
    `;

    mountStageEngine();
    bindWidgetEvents();
  };

  const mountStageEngine = () => {
    const activeChar = localState.char;

    loadCharStrokeData(activeChar)
      .then((data) => {
        if (disposed || localState.char !== activeChar) return;
        localState.charData = data;
        const count = Array.isArray(data?.strokes) ? data.strokes.length : null;
        if (count) {
          localState.strokeTotal = count;
          const metaEl = containerEl.querySelector('.hw-meta-inline');
          const idx = chars.indexOf(activeChar);
          if (metaEl) metaEl.textContent = `${count} nét · Chữ ${idx + 1}/${chars.length}`;
        }
        refreshBreakdownAndGuide();
      })
      .catch(() => {
        if (disposed) return;
        const stripEl = containerEl.querySelector('[data-hw-breakdown]');
        if (stripEl) stripEl.innerHTML = `<div class="hw-breakdown-loading">Không có dữ liệu nét cho ký tự này.</div>`;
      });

    if (localState.mode === 'freehand') {
      const canvas = containerEl.querySelector('[data-hw-freehand]');
      if (!canvas) return;
      freehandCanvas = new FreehandNotebookCanvas(canvas, {
        singleMode: true,
        singleSize: QUIZ_SIZE,
        cells: [{ char: activeChar }],
        showGuide: localState.showOutline,
        inkColor: localState.inkColor,
        brushWidth: localState.brushWidth
      });
      return;
    }

    // 1. Mount Left Animated Stroke Demo Writer
    const demoTarget = containerEl.querySelector('[data-hw-demo-writer]');
    if (demoTarget) {
      demoWriter = createWriterInstance(demoTarget, activeChar, {
        size: DEMO_SIZE,
        padding: 12,
        speed: localState.speed,
        showOutline: true,
        showCharacter: true
      });
      localState.stepStrokeIdx = 0;
      if (localState.isLooping) {
        demoWriter.loopCharacterAnimation();
      } else {
        demoWriter.animateCharacter();
      }
    }

    // 2. Mount Right Interactive Stroke-by-Stroke Quiz Writer
    const quizTarget = containerEl.querySelector('[data-hw-quiz-writer]');
    if (quizTarget) {
      localState.quizStrokeNum = 0;
      localState.quizMistakes = 0;
      localState.quizCompleted = false;

      quizWriter = createWriterInstance(quizTarget, activeChar, {
        size: QUIZ_SIZE,
        padding: QUIZ_PAD,
        speed: localState.speed,
        showOutline: localState.showOutline,
        showCharacter: false,
        drawingWidth: 18
      });

      quizWriter.quiz({
        showHintAfterMisses: 2,
        leniency: 1.25,
        onMistake: (strokeData) => {
          if (disposed) return;
          localState.quizMistakes = strokeData.totalMistakes;
          const mEl = containerEl.querySelector('[data-hw-mistakes]');
          if (mEl) mEl.textContent = String(strokeData.totalMistakes);

          if (strokeData.isBackwards) {
            updateQuizStatus(
              `Nét số <strong>${strokeData.strokeNum + 1}</strong> bị ngược chiều — hãy đi từ chấm đỏ theo mũi tên nhé!`
            );
          } else {
            updateQuizStatus(
              `Nét số <strong>${strokeData.strokeNum + 1}</strong> hơi lệch — thử lại hoặc bấm "Gợi ý nét này"!`
            );
          }
        },
        onCorrectStroke: (strokeData) => {
          if (disposed) return;
          localState.quizStrokeNum = strokeData.strokeNum + 1;
          const total = strokeData.strokeNum + 1 + strokeData.strokesRemaining;
          localState.strokeTotal = total;
          if (playChime) playChime('click');
          refreshBreakdownAndGuide();

          if (strokeData.strokesRemaining > 0) {
            updateQuizStatus(
              `<span class="hw-ok-text">✓ Chuẩn nét ${localState.quizStrokeNum}!</span> Tiếp tục nét số <strong>${localState.quizStrokeNum + 1}</strong> (còn ${strokeData.strokesRemaining} nét)`
            );
          }
        },
        onComplete: () => {
          if (disposed) return;
          localState.quizCompleted = true;
          markCharPracticed(lessonId, activeChar);
          if (playChime) playChime('success');
          const frame = containerEl.querySelector('[data-hw-quiz-frame]');
          if (frame) frame.classList.add('is-complete');
          refreshBreakdownAndGuide();
          updateQuizStatus(`<span class="hw-ok-text">✓ Tuyệt vời! Bạn đã viết chuẩn toàn bộ chữ ${esc(activeChar)}!</span>`);

          const activeTab = containerEl.querySelector(`.hw-char-tab[data-hw-char="${CSS.escape(activeChar)}"]`);
          if (activeTab && !activeTab.classList.contains('done')) {
            activeTab.classList.add('done');
            activeTab.insertAdjacentHTML('beforeend', `<span class="hw-done-mark" title="Đã luyện xong">✓</span>`);
          }
        }
      });
    }
  };

  const bindWidgetEvents = () => {
    containerEl.querySelectorAll('[data-hw-char]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const ch = btn.getAttribute('data-hw-char');
        if (!ch) return;
        localState.char = ch;
        localState.charData = null;
        localState.strokeTotal = null;
        localState.quizStrokeNum = 0;
        localState.quizMistakes = 0;
        localState.quizCompleted = false;
        localState.stepStrokeIdx = 0;
        if (playChime) playChime('click');
        renderWidget();
      });
    });

    containerEl.querySelectorAll('[data-hw-mode]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const mode = btn.getAttribute('data-hw-mode');
        if (!mode || mode === localState.mode) return;
        localState.mode = mode;
        localState.quizStrokeNum = 0;
        localState.quizMistakes = 0;
        localState.quizCompleted = false;
        if (playChime) playChime('click');
        renderWidget();
      });
    });

    containerEl.querySelectorAll('[data-hw-speed]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const newSpeed = Number(btn.getAttribute('data-hw-speed')) || 1;
        if (newSpeed === localState.speed) return;
        localState.speed = newSpeed;
        if (playChime) playChime('click');

        // Update active speed button visually and recreate only the demo writer so quiz progress is preserved!
        containerEl.querySelectorAll('[data-hw-speed]').forEach((b) => b.classList.toggle('active', b === btn));
        const demoTarget = containerEl.querySelector('[data-hw-demo-writer]');
        if (demoTarget) {
          demoTarget.innerHTML = '';
          demoWriter = createWriterInstance(demoTarget, localState.char, {
            size: DEMO_SIZE,
            padding: 12,
            speed: localState.speed,
            showOutline: true,
            showCharacter: true
          });
          if (localState.isLooping) demoWriter.loopCharacterAnimation();
          else demoWriter.animateCharacter();
        }
      });
    });

    containerEl.querySelectorAll('[data-hw-ink]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        localState.inkColor = btn.getAttribute('data-hw-ink') || '#2A1713';
        if (freehandCanvas) freehandCanvas.setConfig({ inkColor: localState.inkColor });
        containerEl.querySelectorAll('[data-hw-ink]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    containerEl.querySelectorAll('[data-hw-speak]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (speakChinese) speakChinese(btn.getAttribute('data-hw-speak') || localState.char, audioSpeed || 0.85);
      });
    });

    containerEl.querySelectorAll('[data-hw-act]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const act = btn.getAttribute('data-hw-act');

        if (act === 'animate' && demoWriter) {
          localState.isLooping = false;
          const loopBtn = containerEl.querySelector('[data-hw-act="loop"]');
          if (loopBtn) {
            loopBtn.classList.remove('is-active');
            loopBtn.innerHTML = `${icon('refreshCw', 'icon-sm')}<span>Lặp nét</span>`;
          }
          demoWriter.animateCharacter();
          updateDemoStatus(`Đang chạy toàn bộ nét chữ <strong>${esc(localState.char)}</strong>`);
        } else if (act === 'loop') {
          localState.isLooping = !localState.isLooping;
          btn.classList.toggle('is-active', localState.isLooping);
          btn.innerHTML = `${icon('refreshCw', 'icon-sm')}<span>${localState.isLooping ? 'Đang lặp' : 'Lặp nét'}</span>`;
          if (demoWriter) {
            if (localState.isLooping) {
              demoWriter.loopCharacterAnimation();
              updateDemoStatus(`Đang tự lặp nét chữ <strong>${esc(localState.char)}</strong>`);
            } else {
              demoWriter.pauseAnimation();
              demoWriter.showCharacter();
              updateDemoStatus(`Đã tạm dừng lặp — bấm "Chạy nét" để xem lại`);
            }
          }
        } else if (act === 'step' && demoWriter) {
          localState.isLooping = false;
          const loopBtn = containerEl.querySelector('[data-hw-act="loop"]');
          if (loopBtn) {
            loopBtn.classList.remove('is-active');
            loopBtn.innerHTML = `${icon('refreshCw', 'icon-sm')}<span>Lặp nét</span>`;
          }
          const total = localState.strokeTotal || 1;
          if (localState.stepStrokeIdx >= total) {
            localState.stepStrokeIdx = 0;
          }
          if (localState.stepStrokeIdx === 0) {
            demoWriter.hideCharacter();
          }
          const sIdx = localState.stepStrokeIdx;
          demoWriter.animateStroke(sIdx);
          localState.stepStrokeIdx += 1;
          updateDemoStatus(`Nét <strong>${localState.stepStrokeIdx} / ${total}</strong> của chữ ${esc(localState.char)}`);
        } else if (act === 'hint-stroke') {
          if (quizWriter && !localState.quizCompleted) {
            const targetIdx = localState.quizStrokeNum;
            quizWriter.highlightStroke(targetIdx);
            if (demoWriter) {
              demoWriter.animateStroke(targetIdx);
            }
            updateQuizStatus(`Đang gợi ý nét số <strong>${targetIdx + 1}</strong> — hãy tô theo đường sáng màu hồng!`);
          }
        } else if (act === 'toggle-outline') {
          localState.showOutline = !localState.showOutline;
          btn.classList.toggle('is-active', localState.showOutline);
          btn.innerHTML = `${icon(localState.showOutline ? 'eyeOff' : 'eye', 'icon-sm')}<span>${localState.showOutline ? 'Ẩn chữ mờ' : 'Hiện chữ mờ'}</span>`;
          if (localState.mode === 'freehand' && freehandCanvas) {
            freehandCanvas.setConfig({ showGuide: localState.showOutline });
          } else if (quizWriter) {
            // Live outline toggle WITHOUT wiping user's drawn strokes!
            if (localState.showOutline) quizWriter.showOutline();
            else quizWriter.hideOutline();
          }
        } else if (act === 'toggle-start-guide') {
          localState.showStartGuide = !localState.showStartGuide;
          btn.classList.toggle('is-active', localState.showStartGuide);
          btn.innerHTML = `<span>${localState.showStartGuide ? 'Ẩn mũi tên' : 'Hiện mũi tên'}</span>`;
          refreshBreakdownAndGuide();
        } else if (act === 'restart-quiz') {
          localState.quizStrokeNum = 0;
          localState.quizMistakes = 0;
          localState.quizCompleted = false;
          if (playChime) playChime('click');
          renderWidget();
        } else if (act === 'free-undo' && freehandCanvas) {
          freehandCanvas.undo();
        } else if (act === 'free-clear' && freehandCanvas) {
          freehandCanvas.clear();
        } else if (act === 'free-done') {
          markCharPracticed(lessonId, localState.char);
          if (playChime) playChime('success');
          updateQuizStatus(`<span class="hw-ok-text">✓ Đã lưu hoàn thành chữ ${esc(localState.char)}!</span>`);
          const activeTab = containerEl.querySelector(`.hw-char-tab[data-hw-char="${CSS.escape(localState.char)}"]`);
          if (activeTab && !activeTab.classList.contains('done')) {
            activeTab.classList.add('done');
            activeTab.insertAdjacentHTML('beforeend', `<span class="hw-done-mark" title="Đã luyện xong">✓</span>`);
          }
        }
      });
    });

    bindBreakdownClicks();
  };

  renderWidget();

  activeCleanupCallbacks.push(() => {
    disposed = true;
    destroyStage();
  });
}

// ============================================================================
// 2. END-OF-LESSON COMPREHENSIVE HANDWRITING STUDIO (Words + Sentences)
// ============================================================================
const studioSessionByLesson = new Map();

export function renderComprehensiveWritingShell(lesson) {
  const sentences = getLessonWritingSentences(lesson);
  return `
    <section id="lesson-writing-studio" class="card writing-studio-card" aria-label="Luyện viết tay tổng hợp cuối bài">
      <div class="writing-studio-head">
        <div>
          <div class="writing-studio-kicker">
            <span>Phòng tập viết nét chạy &amp; Luyện viết tay cuối bài</span>
            <span aria-hidden="true">·</span>
            <span>Bài ${lesson.id}: ${esc(lesson.titleCn)}</span>
          </div>
          <h3 class="writing-studio-title font-serif-sc">
            Tập viết Từ mới &amp; Câu trọng tâm theo nét chạy chuẩn
          </h3>
          <p class="writing-studio-desc">
            Quan sát <strong>nét chữ chạy mẫu</strong> song song với <strong>ô luyện viết tay theo từng nét</strong> (kèm sơ đồ thứ tự từng nét 1 → N) cho toàn bộ <strong>${lesson.vocabulary.length} từ mới</strong> và <strong>${sentences.length} câu trọng tâm</strong>.
          </p>
        </div>
      </div>
      <div id="writing-studio-mount"></div>
    </section>
  `;
}

export function mountComprehensiveWritingStudio(mountEl, lesson, callbacks = {}) {
  if (!mountEl || !lesson) return;
  const { playChime, speakChinese, launchConfetti, audioSpeed } = callbacks;

  const wordItems = (lesson.vocabulary || []).map((w, idx) => ({
    key: `l${lesson.id}:word:${w.id || idx}`,
    kind: 'word',
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    vietnamese: w.meaningVi,
    meta: w.partOfSpeech || 'Từ mới'
  }));

  const sentenceItems = getLessonWritingSentences(lesson).map((s) => ({
    key: `l${lesson.id}:sent:${s.id}`,
    kind: 'sentence',
    hanzi: s.hanzi,
    pinyin: s.pinyin,
    vietnamese: s.vietnamese,
    meta: s.source || 'Câu bài học'
  }));

  let session = studioSessionByLesson.get(lesson.id);
  if (!session) {
    session = {
      category: 'words', // words | sentences
      wordIdx: 0,
      sentenceIdx: 0,
      writeMode: 'guided', // guided (Dual animated strokes + stroke-by-stroke quiz) | notebook (full word/sentence freehand)
      showGuide: true,
      showStartGuide: true,
      isLooping: !prefersReducedMotion(),
      speed: 1,
      dictationHideText: false,
      inkColor: '#2A1713',
      brushWidth: 5.5,
      guidedCharIdx: 0,
      peekChar: null
    };
    studioSessionByLesson.set(lesson.id, session);
  }

  let notebookCanvas = null;
  let guidedDemoWriter = null;
  let guidedQuizWriter = null;
  let peekWriter = null;
  let currentGuidedData = null;
  let currentGuidedStrokeNum = 0;
  let currentGuidedTotal = null;
  let currentGuidedMistakes = 0;
  let currentGuidedComplete = false;
  let currentDemoStepIdx = 0;
  let disposed = false;

  const STUDIO_DEMO_SIZE = 200;
  const STUDIO_QUIZ_SIZE = 224;
  const STUDIO_QUIZ_PAD = 15;

  const cleanupEngines = () => {
    if (notebookCanvas) {
      notebookCanvas.destroy();
      notebookCanvas = null;
    }
    if (guidedDemoWriter) {
      try {
        guidedDemoWriter.pauseAnimation();
      } catch {
        // ignore
      }
      guidedDemoWriter = null;
    }
    if (guidedQuizWriter) {
      try {
        guidedQuizWriter.cancelQuiz();
      } catch {
        // ignore
      }
      guidedQuizWriter = null;
    }
    if (peekWriter) {
      try {
        peekWriter.pauseAnimation();
      } catch {
        // ignore
      }
      peekWriter = null;
    }
  };

  const getCurrentList = () => (session.category === 'words' ? wordItems : sentenceItems);
  const getCurrentIdx = () => {
    const list = getCurrentList();
    const rawIdx = session.category === 'words' ? session.wordIdx : session.sentenceIdx;
    return Math.max(0, Math.min(rawIdx, Math.max(0, list.length - 1)));
  };
  const setCurrentIdx = (idx) => {
    const list = getCurrentList();
    const safe = Math.max(0, Math.min(idx, Math.max(0, list.length - 1)));
    if (session.category === 'words') session.wordIdx = safe;
    else session.sentenceIdx = safe;
    session.guidedCharIdx = 0;
    session.peekChar = null;
  };

  const refreshStudioBreakdownAndGuide = () => {
    if (disposed) return;
    const stripEl = mountEl.querySelector('[data-ws-breakdown]');
    if (stripEl) {
      const activeIdx = currentGuidedComplete ? -1 : currentGuidedStrokeNum;
      stripEl.innerHTML = buildStrokeBreakdownHtml(currentGuidedData, activeIdx, currentGuidedStrokeNum);
      bindStudioBreakdownClicks();
    }

    const guideEl = mountEl.querySelector('[data-ws-guide-overlay]');
    if (guideEl) {
      const idx = currentGuidedComplete ? -1 : currentGuidedStrokeNum;
      guideEl.innerHTML = buildStartPointGuideSvg(
        currentGuidedData,
        idx,
        STUDIO_QUIZ_SIZE,
        STUDIO_QUIZ_PAD,
        session.showStartGuide && !session.dictationHideText && !currentGuidedComplete
      );
    }

    const total = currentGuidedTotal || 0;
    const pct = total > 0 ? Math.min(100, Math.round((currentGuidedStrokeNum / total) * 100)) : 0;
    const bar = mountEl.querySelector('[data-ws-prog-fill]');
    if (bar) bar.style.width = `${pct}%`;

    const statEl = mountEl.querySelector('[data-ws-guided-stat]');
    if (statEl) {
      statEl.innerHTML = `<strong>${currentGuidedStrokeNum} / ${total || '?'}</strong> nét <span aria-hidden="true">·</span> Lệch: <strong>${currentGuidedMistakes}</strong>`;
    }
  };

  const bindStudioBreakdownClicks = () => {
    mountEl.querySelectorAll('[data-ws-breakdown] [data-stroke-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const stepIdx = Number(btn.getAttribute('data-stroke-step'));
        if (Number.isNaN(stepIdx)) return;
        if (playChime) playChime('click');
        if (guidedDemoWriter) {
          session.isLooping = false;
          const loopBtn = mountEl.querySelector('[data-ws-act="guided-loop"]');
          if (loopBtn) {
            loopBtn.classList.remove('is-active');
            loopBtn.innerHTML = `${icon('refreshCw', 'icon-sm')}<span>Lặp nét</span>`;
          }
          guidedDemoWriter.animateStroke(stepIdx);
          currentDemoStepIdx = stepIdx + 1;
        }
        if (guidedQuizWriter && !currentGuidedComplete) {
          guidedQuizWriter.highlightStroke(stepIdx);
        }
      });
    });
  };

  const renderStudio = () => {
    if (disposed) return;
    cleanupEngines();

    const list = getCurrentList();
    const idx = getCurrentIdx();
    const item = list[idx];
    if (!item) {
      mountEl.innerHTML = `<div style="padding:1.25rem;text-align:center;color:var(--imperial-red-deep);">Chưa có nội dung luyện viết cho bài học này.</div>`;
      return;
    }

    const totalAll = wordItems.length + sentenceItems.length;
    const doneWords = wordItems.filter((it) => isWritingItemDone(it.key)).length;
    const doneSents = sentenceItems.filter((it) => isWritingItemDone(it.key)).length;
    const doneAll = doneWords + doneSents;
    const pct = totalAll > 0 ? Math.round((doneAll / totalAll) * 100) : 0;

    const chars = extractHanziChars(item.hanzi);
    const safeCharIdx = Math.max(0, Math.min(session.guidedCharIdx, Math.max(0, chars.length - 1)));
    session.guidedCharIdx = safeCharIdx;
    const activeGuidedChar = chars[safeCharIdx] || '';
    const itemDone = isWritingItemDone(item.key);

    currentGuidedData = null;
    currentGuidedStrokeNum = 0;
    currentGuidedTotal = null;
    currentGuidedMistakes = 0;
    currentGuidedComplete = false;
    currentDemoStepIdx = 0;

    mountEl.innerHTML = `
      <div class="ws-body">
        <!-- Top progress & category switcher -->
        <div class="ws-toolbar-top">
          <div class="ws-seg-tabs" role="tablist" aria-label="Chọn bộ luyện viết">
            <button type="button" class="ws-seg-btn ${session.category === 'words' ? 'active' : ''}" data-ws-cat="words">
              <span>Từ mới của bài (${doneWords}/${wordItems.length})</span>
            </button>
            <button type="button" class="ws-seg-btn ${session.category === 'sentences' ? 'active' : ''}" data-ws-cat="sentences">
              <span>Câu học hôm nay (${doneSents}/${sentenceItems.length})</span>
            </button>
          </div>

          <div class="ws-progress-wrap">
            <span class="ws-progress-text">Đã luyện tay: <strong>${doneAll}/${totalAll}</strong> (${pct}%)</span>
            <div class="ws-progress-bar" aria-hidden="true">
              <div class="ws-progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
        </div>

        <!-- Horizontal item selector strip -->
        <div class="ws-item-strip" role="listbox" aria-label="Danh sách từ và câu luyện viết">
          ${list
            .map((entry, i) => {
              const isDone = isWritingItemDone(entry.key);
              const isCur = i === idx;
              const shortLabel = entry.hanzi.length > 10 ? `${entry.hanzi.slice(0, 10)}…` : entry.hanzi;
              return `
                <button type="button" class="ws-item-btn ${isCur ? 'active' : ''} ${isDone ? 'done' : ''}" data-ws-idx="${i}" title="${esc(entry.hanzi)} — ${esc(entry.vietnamese)}">
                  <span class="ws-item-num">${i + 1}</span>
                  <span class="font-serif-sc ws-item-hanzi">${esc(shortLabel)}</span>
                  ${isDone ? `<span class="ws-item-check">✓</span>` : ''}
                </button>
              `;
            })
            .join('')}
        </div>

        <!-- Active prompt card -->
        <div class="ws-prompt-panel">
          <div class="ws-prompt-main">
            <div class="ws-prompt-meta">
              <span>${session.category === 'words' ? 'Từ mới' : 'Câu trọng tâm'} ${idx + 1} / ${list.length}</span>
              <span aria-hidden="true">·</span>
              <span>${esc(item.meta)}</span>
              <span aria-hidden="true">·</span>
              <span>${chars.length} chữ Hán</span>
              ${itemDone ? `<span aria-hidden="true">·</span><span class="ws-done-label">✓ Đã hoàn thành</span>` : ''}
            </div>

            <div class="ws-prompt-hanzi font-serif-sc ${session.dictationHideText ? 'is-masked' : ''}">
              ${session.dictationHideText ? '（Đang ẩn chữ mẫu — Hãy nghe &amp; tự viết bằng tay）' : esc(item.hanzi)}
            </div>
            <div class="ws-prompt-pinyin">${session.dictationHideText ? 'Nghe âm thanh bên phải để chép lại' : esc(item.pinyin)}</div>
            <div class="ws-prompt-vi">${esc(item.vietnamese)}</div>
          </div>

          <div class="ws-prompt-actions">
            <button type="button" class="btn-primary ws-action-btn" data-ws-speak="${esc(item.hanzi)}">
              ${icon('volume2', 'icon-sm')}
              <span>Nghe đọc mẫu</span>
            </button>
            <button type="button" class="btn-outline ws-action-btn ${session.dictationHideText ? 'is-active' : ''}" data-ws-act="toggle-dictation">
              ${icon(session.dictationHideText ? 'eye' : 'eyeOff', 'icon-sm')}
              <span>${session.dictationHideText ? 'Hiện lại chữ mẫu' : 'Nghe - Tự viết'}</span>
            </button>
          </div>
        </div>

        <!-- Mode switcher: Dual Animated + Stroke-by-Stroke vs Full-word/sentence Freehand Notebook -->
        <div class="ws-mode-bar">
          <div class="ws-seg-tabs" role="tablist" aria-label="Kiểu luyện viết tay">
            <button type="button" class="ws-seg-btn ${session.writeMode === 'guided' ? 'active' : ''}" data-ws-mode="guided">
              ${icon('penTool', 'icon-sm')}
              <span>Nét chạy &amp; Viết tay từng nét</span>
            </button>
            <button type="button" class="ws-seg-btn ${session.writeMode === 'notebook' ? 'active' : ''}" data-ws-mode="notebook">
              ${icon('edit3', 'icon-sm')}
              <span>Vở ô ly viết tự do (Cả ${session.category === 'words' ? 'từ' : 'câu'})</span>
            </button>
          </div>

          ${
            session.writeMode === 'notebook'
              ? `
            <div class="ws-pen-controls">
              <div class="ws-ink-group" aria-label="Chọn màu mực">
                ${[
                  ['#2A1713', 'Mực đen'],
                  ['#8B1E1F', 'Đỏ chu sa'],
                  ['#1E40AF', 'Xanh lam']
                ]
                  .map(
                    ([hex, label]) => `
                  <button type="button" class="ws-ink-dot ${session.inkColor === hex ? 'active' : ''}" data-ws-ink="${hex}" title="${label}" aria-label="${label}" style="background:${hex};"></button>
                `
                  )
                  .join('')}
              </div>
              <div class="ws-size-group" aria-label="Chọn cỡ nét">
                ${[
                  [3.8, 'Mảnh'],
                  [5.5, 'Vừa'],
                  [7.8, 'Đậm']
                ]
                  .map(
                    ([sz, lbl]) => `
                  <button type="button" class="ws-size-btn ${session.brushWidth === sz ? 'active' : ''}" data-ws-brush="${sz}">${lbl}</button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }
        </div>

        ${
          session.writeMode === 'guided'
            ? `
          <!-- DUAL-STAGE GUIDED STROKE-BY-STROKE HANDWRITING AREA -->
          <div class="ws-guided-shell">
            <div class="ws-guided-seq-row">
              <div class="ws-guided-seq" role="tablist" aria-label="Chọn chữ trong ${session.category === 'words' ? 'từ' : 'câu'}">
                ${chars
                  .map((ch, ci) => {
                    const isCur = ci === safeCharIdx;
                    const isPrevDone = ci < safeCharIdx || isCharPracticed(lesson.id, ch);
                    return `
                      <button type="button" class="ws-seq-char font-serif-sc ${isCur ? 'active' : ''} ${isPrevDone ? 'done' : ''}" data-ws-guided-idx="${ci}">
                        <span>${session.dictationHideText && !isPrevDone ? '？' : esc(ch)}</span>
                        ${isPrevDone ? `<span class="hw-done-mark">✓</span>` : ''}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
              <span class="hw-meta-inline">Chữ ${safeCharIdx + 1} / ${chars.length}</span>
            </div>

            <div class="hw-dual-stage ws-dual-stage">
              <!-- LEFT: Live Animated Stroke Reference -->
              <div class="hw-stage-panel">
                <div class="hw-panel-header">
                  <span class="hw-panel-title">1. Ô nét chữ chạy mẫu</span>
                  <span class="hw-panel-sub">Nét vàng = Bộ thủ</span>
                </div>
                <div class="hw-canvas-col">
                  <div class="hw-mizige-frame ws-demo-frame">
                    <div class="hw-svg-grid-bg" aria-hidden="true"></div>
                    <div class="hw-writer-target" data-ws-demo-writer></div>
                  </div>
                  <div class="hw-status-line" data-ws-demo-status>
                    ${
                      session.dictationHideText
                        ? `Đang bật chế độ Nghe - Tự viết (bấm Hiện lại chữ mẫu để xem nét)`
                        : `Quan sát thứ tự chạy từng nét của chữ <strong class="font-serif-sc">${esc(activeGuidedChar)}</strong>`
                    }
                  </div>
                </div>
                <div class="hw-compact-controls">
                  <div class="hw-btn-row hw-btn-row-center">
                    <button type="button" class="btn-primary hw-ctrl-btn" data-ws-act="guided-animate">
                      ${icon('play', 'icon-sm')}
                      <span>Chạy nét</span>
                    </button>
                    <button type="button" class="btn-outline hw-ctrl-btn ${session.isLooping ? 'is-active' : ''}" data-ws-act="guided-loop">
                      ${icon('refreshCw', 'icon-sm')}
                      <span>${session.isLooping ? 'Đang lặp' : 'Lặp nét'}</span>
                    </button>
                    <button type="button" class="btn-outline hw-ctrl-btn" data-ws-act="guided-step">
                      ${icon('stepForward', 'icon-sm')}
                      <span>Từng nét</span>
                    </button>
                  </div>
                  <div class="hw-speed-row hw-speed-row-center">
                    <span class="hw-ctrl-label">Tốc độ:</span>
                    <div class="hw-speed-group">
                      ${[
                        [0.6, 'Chậm'],
                        [1, 'Vừa'],
                        [1.6, 'Nhanh']
                      ]
                        .map(
                          ([spd, lbl]) => `
                        <button type="button" class="hw-speed-btn ${session.speed === spd ? 'active' : ''}" data-ws-speed="${spd}">${lbl}</button>
                      `
                        )
                        .join('')}
                    </div>
                  </div>
                </div>
              </div>

              <!-- RIGHT: Stroke-by-Stroke Interactive Handwriting Pad -->
              <div class="hw-stage-panel hw-stage-panel-practice">
                <div class="hw-panel-header">
                  <span class="hw-panel-title">2. Luyện viết tay từng nét</span>
                  <span class="hw-quiz-inline-stat" data-ws-guided-stat>
                    <strong>0 / ?</strong> nét <span aria-hidden="true">·</span> Lệch: <strong>0</strong>
                  </span>
                </div>

                <div class="hw-stroke-progress-bar" aria-hidden="true">
                  <div class="hw-stroke-progress-fill" data-ws-prog-fill style="width: 0%"></div>
                </div>

                <div class="hw-canvas-col">
                  <div class="hw-mizige-frame ws-guided-frame" data-ws-guided-frame>
                    <div class="hw-svg-grid-bg" aria-hidden="true"></div>
                    <div class="hw-writer-target" data-ws-guided-writer></div>
                    <div class="hw-guide-overlay" data-ws-guide-overlay></div>
                  </div>
                  <div class="hw-status-line" data-ws-guided-status>
                    Dùng tay hoặc chuột tô từng nét cho chữ <strong class="font-serif-sc">${session.dictationHideText ? '？' : esc(activeGuidedChar)}</strong>
                  </div>
                </div>

                <div class="hw-compact-controls">
                  <div class="hw-btn-row hw-btn-row-center">
                    <button type="button" class="btn-outline hw-ctrl-btn" data-ws-act="guided-hint">
                      ${icon('helpCircle', 'icon-sm')}
                      <span>Gợi ý nét này</span>
                    </button>
                    <button type="button" class="btn-outline hw-ctrl-btn ${session.showGuide && !session.dictationHideText ? 'is-active' : ''}" data-ws-act="toggle-guide">
                      ${icon(session.showGuide && !session.dictationHideText ? 'eyeOff' : 'eye', 'icon-sm')}
                      <span>${session.showGuide && !session.dictationHideText ? 'Ẩn chữ mờ' : 'Hiện chữ mờ'}</span>
                    </button>
                    <button type="button" class="btn-outline hw-ctrl-btn ${session.showStartGuide ? 'is-active' : ''}" data-ws-act="toggle-start-guide">
                      <span>${session.showStartGuide ? 'Ẩn mũi tên' : 'Hiện mũi tên'}</span>
                    </button>
                    <button type="button" class="btn-outline hw-ctrl-btn" data-ws-act="guided-reset">
                      ${icon('rotateCcw', 'icon-sm')}
                      <span>Viết lại</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Interactive Stroke-Order Breakdown Strip -->
            ${
              !session.dictationHideText
                ? `
              <div class="hw-breakdown-section">
                <div class="hw-breakdown-head">
                  <span class="hw-breakdown-title">Thứ tự từng nét chữ <strong class="font-serif-sc">${esc(activeGuidedChar)}</strong></span>
                  <span class="hw-breakdown-hint">Bấm vào từng nét để xem chạy mẫu &amp; gợi ý viết</span>
                </div>
                <div class="hw-breakdown-strip" data-ws-breakdown>
                  <div class="hw-breakdown-loading">Đang tải sơ đồ nét chữ…</div>
                </div>
              </div>
            `
                : ''
            }

            <div class="ws-footer-bar">
              <div class="ws-footer-left">
                <button type="button" class="btn-outline ws-action-btn" data-ws-act="prev" ${idx === 0 ? 'disabled' : ''}>
                  ← ${session.category === 'words' ? 'Từ trước' : 'Câu trước'}
                </button>
              </div>
              <div class="ws-footer-right">
                <button type="button" class="btn-gradient ws-action-btn" data-ws-act="complete-next">
                  ${icon('checkCircle2', 'icon-sm')}
                  <span>${idx < list.length - 1 ? 'Đánh dấu xong &amp; Tiếp theo →' : 'Hoàn thành mục này ✓'}</span>
                </button>
              </div>
            </div>
          </div>
        `
            : `
          <!-- NOTEBOOK FREEHAND HANDWRITING AREA -->
          <div class="ws-notebook-shell">
            <div class="ws-notebook-canvas-wrap">
              <canvas class="ws-notebook-canvas" data-ws-notebook></canvas>
            </div>

            <div class="ws-peek-strip">
              <span class="ws-peek-label">Quên cách viết chữ nào? Bấm vào chữ để xem nét chạy:</span>
              <div class="ws-peek-chars">
                ${extractUniqueHanziChars(item.hanzi)
                  .map(
                    (ch) => `
                  <button type="button" class="ws-peek-btn font-serif-sc ${session.peekChar === ch ? 'active' : ''}" data-ws-peek="${esc(ch)}" title="Xem thứ tự nét chữ ${esc(ch)}">
                    ${esc(ch)}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>

            ${
              session.peekChar
                ? `
              <div class="ws-peek-drawer animate-fadeIn">
                <div class="ws-peek-stage-box">
                  <div class="hw-svg-grid-bg" aria-hidden="true"></div>
                  <div class="hw-writer-target" data-ws-peek-writer></div>
                </div>
                <div class="ws-peek-info">
                  <div class="ws-peek-title">Thứ tự nét chạy chuẩn của chữ <strong class="font-serif-sc">${esc(session.peekChar)}</strong></div>
                  <p class="ws-peek-sub">Quan sát chiều đi của từng nét rồi dùng tay viết lại vào ô chữ điền ở trên.</p>
                  <div class="hw-btn-row">
                    <button type="button" class="btn-primary hw-ctrl-btn" data-ws-act="replay-peek">
                      ${icon('play', 'icon-sm')}
                      <span>Chạy lại nét</span>
                    </button>
                    <button type="button" class="btn-outline hw-ctrl-btn" data-ws-act="close-peek">
                      ${icon('x', 'icon-sm')}
                      <span>Đóng gợi ý</span>
                    </button>
                  </div>
                </div>
              </div>
            `
                : ''
            }

            <div class="ws-footer-bar">
              <div class="ws-footer-left">
                <button type="button" class="btn-outline ws-action-btn" data-ws-act="toggle-guide">
                  ${icon(session.showGuide && !session.dictationHideText ? 'eyeOff' : 'eye', 'icon-sm')}
                  <span>${session.showGuide && !session.dictationHideText ? 'Ẩn nét mờ' : 'Hiện nét mờ'}</span>
                </button>
                <button type="button" class="btn-outline ws-action-btn" data-ws-act="undo">
                  ${icon('undo2', 'icon-sm')}
                  <span>Hoàn tác</span>
                </button>
                <button type="button" class="btn-outline ws-action-btn" data-ws-act="clear">
                  ${icon('eraser', 'icon-sm')}
                  <span>Xóa viết lại</span>
                </button>
              </div>

              <div class="ws-footer-right">
                <button type="button" class="btn-outline ws-action-btn" data-ws-act="prev" ${idx === 0 ? 'disabled' : ''}>
                  ← Trước
                </button>
                <button type="button" class="btn-gradient ws-action-btn" data-ws-act="complete-next">
                  ${icon('checkCircle2', 'icon-sm')}
                  <span>${idx < list.length - 1 ? 'Hoàn thành &amp; Tiếp theo →' : 'Hoàn thành mục này ✓'}</span>
                </button>
              </div>
            </div>
          </div>
        `
        }
      </div>
    `;

    // Mount active interactive canvas or Dual HanziWriter instances
    if (session.writeMode === 'notebook') {
      const canvas = mountEl.querySelector('[data-ws-notebook]');
      if (canvas) {
        notebookCanvas = new FreehandNotebookCanvas(canvas, {
          singleMode: false,
          cells: extractNotebookCells(item.hanzi),
          showGuide: session.showGuide && !session.dictationHideText,
          inkColor: session.inkColor,
          brushWidth: session.brushWidth
        });
      }

      if (session.peekChar) {
        const peekTarget = mountEl.querySelector('[data-ws-peek-writer]');
        if (peekTarget) {
          peekWriter = createWriterInstance(peekTarget, session.peekChar, {
            size: 132,
            padding: 10,
            speed: session.speed,
            showOutline: true,
            showCharacter: true
          });
          peekWriter.loopCharacterAnimation();
        }
      }
    } else if (activeGuidedChar) {
      // Load stroke JSON for breakdown strip & start-point arrow
      loadCharStrokeData(activeGuidedChar)
        .then((data) => {
          if (disposed) return;
          currentGuidedData = data;
          currentGuidedTotal = Array.isArray(data?.strokes) ? data.strokes.length : null;
          refreshStudioBreakdownAndGuide();
        })
        .catch(() => {});

      // 1. Mount Left Animated Stroke Demo Writer
      const demoTarget = mountEl.querySelector('[data-ws-demo-writer]');
      if (demoTarget && !session.dictationHideText) {
        guidedDemoWriter = createWriterInstance(demoTarget, activeGuidedChar, {
          size: STUDIO_DEMO_SIZE,
          padding: 13,
          speed: session.speed,
          showOutline: true,
          showCharacter: true
        });
        if (session.isLooping) {
          guidedDemoWriter.loopCharacterAnimation();
        } else {
          guidedDemoWriter.animateCharacter();
        }
      }

      // 2. Mount Right Stroke-by-Stroke Interactive Quiz Writer
      const guidedTarget = mountEl.querySelector('[data-ws-guided-writer]');
      if (guidedTarget) {
        guidedQuizWriter = createWriterInstance(guidedTarget, activeGuidedChar, {
          size: STUDIO_QUIZ_SIZE,
          padding: STUDIO_QUIZ_PAD,
          speed: session.speed,
          showOutline: session.showGuide && !session.dictationHideText,
          showCharacter: false,
          drawingWidth: 19
        });

        guidedQuizWriter.quiz({
          showHintAfterMisses: 2,
          leniency: 1.25,
          onMistake: (strokeData) => {
            if (disposed) return;
            currentGuidedMistakes = strokeData.totalMistakes;
            refreshStudioBreakdownAndGuide();
            const st = mountEl.querySelector('[data-ws-guided-status]');
            if (st) {
              st.innerHTML = strokeData.isBackwards
                ? `Nét số <strong>${strokeData.strokeNum + 1}</strong> bị ngược chiều — viết theo hướng mũi tên đỏ nhé!`
                : `Nét số <strong>${strokeData.strokeNum + 1}</strong> hơi lệch — thử lại hoặc bấm "Gợi ý nét này"!`;
            }
          },
          onCorrectStroke: (strokeData) => {
            if (disposed) return;
            currentGuidedStrokeNum = strokeData.strokeNum + 1;
            currentGuidedTotal = strokeData.strokeNum + 1 + strokeData.strokesRemaining;
            if (playChime) playChime('click');
            refreshStudioBreakdownAndGuide();
            const st = mountEl.querySelector('[data-ws-guided-status]');
            if (st && strokeData.strokesRemaining > 0) {
              st.innerHTML = `<span class="hw-ok-text">✓ Chuẩn nét ${currentGuidedStrokeNum}!</span> Còn <strong>${strokeData.strokesRemaining}</strong> nét nữa.`;
            }
          },
          onComplete: () => {
            if (disposed) return;
            currentGuidedComplete = true;
            markCharPracticed(lesson.id, activeGuidedChar);
            const frame = mountEl.querySelector('[data-ws-guided-frame]');
            if (frame) frame.classList.add('is-complete');
            if (playChime) playChime('success');
            refreshStudioBreakdownAndGuide();

            const st = mountEl.querySelector('[data-ws-guided-status]');
            if (safeCharIdx < chars.length - 1) {
              if (st) {
                st.innerHTML = `<span class="hw-ok-text">✓ Xong chữ ${esc(activeGuidedChar)}! Đang chuyển sang chữ ${esc(chars[safeCharIdx + 1])}…</span>`;
              }
              setTimeout(() => {
                if (disposed) return;
                session.guidedCharIdx = safeCharIdx + 1;
                renderStudio();
              }, 780);
            } else {
              markWritingItemDone(item.key, true);
              if (launchConfetti) launchConfetti({ particleCount: 30, origin: { y: 0.78 } });
              if (st) st.innerHTML = `<span class="hw-ok-text">🎉 Hoàn thành trọn vẹn: ${esc(item.hanzi)}!</span>`;
              setTimeout(() => {
                if (disposed) return;
                renderStudio();
              }, 950);
            }
          }
        });
      }
    }

    bindStudioEvents(list, idx, item, activeGuidedChar);
  };

  const bindStudioEvents = (list, idx, item, activeGuidedChar) => {
    mountEl.querySelectorAll('[data-ws-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-ws-cat');
        if (!cat || cat === session.category) return;
        session.category = cat;
        session.guidedCharIdx = 0;
        session.peekChar = null;
        if (playChime) playChime('click');
        renderStudio();
      });
    });

    mountEl.querySelectorAll('[data-ws-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setCurrentIdx(Number(btn.getAttribute('data-ws-idx')) || 0);
        if (playChime) playChime('click');
        renderStudio();
      });
    });

    mountEl.querySelectorAll('[data-ws-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-ws-mode');
        if (!mode || mode === session.writeMode) return;
        session.writeMode = mode;
        session.guidedCharIdx = 0;
        session.peekChar = null;
        if (playChime) playChime('click');
        renderStudio();
      });
    });

    mountEl.querySelectorAll('[data-ws-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const newSpeed = Number(btn.getAttribute('data-ws-speed')) || 1;
        if (newSpeed === session.speed) return;
        session.speed = newSpeed;
        if (playChime) playChime('click');
        mountEl.querySelectorAll('[data-ws-speed]').forEach((b) => b.classList.toggle('active', b === btn));

        const demoTarget = mountEl.querySelector('[data-ws-demo-writer]');
        if (demoTarget && activeGuidedChar && !session.dictationHideText) {
          demoTarget.innerHTML = '';
          guidedDemoWriter = createWriterInstance(demoTarget, activeGuidedChar, {
            size: STUDIO_DEMO_SIZE,
            padding: 13,
            speed: session.speed,
            showOutline: true,
            showCharacter: true
          });
          if (session.isLooping) guidedDemoWriter.loopCharacterAnimation();
          else guidedDemoWriter.animateCharacter();
        }
      });
    });

    mountEl.querySelectorAll('[data-ws-ink]').forEach((btn) => {
      btn.addEventListener('click', () => {
        session.inkColor = btn.getAttribute('data-ws-ink') || '#2A1713';
        if (notebookCanvas) notebookCanvas.setConfig({ inkColor: session.inkColor });
        mountEl.querySelectorAll('[data-ws-ink]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    mountEl.querySelectorAll('[data-ws-brush]').forEach((btn) => {
      btn.addEventListener('click', () => {
        session.brushWidth = Number(btn.getAttribute('data-ws-brush')) || 5.5;
        if (notebookCanvas) notebookCanvas.setConfig({ brushWidth: session.brushWidth });
        mountEl.querySelectorAll('[data-ws-brush]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    mountEl.querySelectorAll('[data-ws-speak]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (speakChinese) speakChinese(btn.getAttribute('data-ws-speak') || item.hanzi, audioSpeed || 0.85);
      });
    });

    mountEl.querySelectorAll('[data-ws-peek]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ch = btn.getAttribute('data-ws-peek');
        session.peekChar = session.peekChar === ch ? null : ch;
        if (playChime) playChime('click');
        renderStudio();
      });
    });

    mountEl.querySelectorAll('[data-ws-guided-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        session.guidedCharIdx = Number(btn.getAttribute('data-ws-guided-idx')) || 0;
        if (playChime) playChime('click');
        renderStudio();
      });
    });

    mountEl.querySelectorAll('[data-ws-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-ws-act');
        if (act === 'toggle-dictation') {
          session.dictationHideText = !session.dictationHideText;
          if (session.dictationHideText && speakChinese) {
            speakChinese(item.hanzi, audioSpeed || 0.85);
          }
          renderStudio();
        } else if (act === 'toggle-guide') {
          if (session.dictationHideText) {
            session.dictationHideText = false;
            session.showGuide = true;
            renderStudio();
            return;
          }
          session.showGuide = !session.showGuide;
          btn.classList.toggle('is-active', session.showGuide);
          btn.innerHTML = `${icon(session.showGuide ? 'eyeOff' : 'eye', 'icon-sm')}<span>${session.showGuide ? 'Ẩn chữ mờ' : 'Hiện chữ mờ'}</span>`;
          if (session.writeMode === 'notebook' && notebookCanvas) {
            notebookCanvas.setConfig({ showGuide: session.showGuide });
          } else if (guidedQuizWriter) {
            if (session.showGuide) guidedQuizWriter.showOutline();
            else guidedQuizWriter.hideOutline();
          }
        } else if (act === 'toggle-start-guide') {
          session.showStartGuide = !session.showStartGuide;
          btn.classList.toggle('is-active', session.showStartGuide);
          btn.innerHTML = `<span>${session.showStartGuide ? 'Ẩn mũi tên' : 'Hiện mũi tên'}</span>`;
          refreshStudioBreakdownAndGuide();
        } else if (act === 'undo' && notebookCanvas) {
          notebookCanvas.undo();
        } else if (act === 'clear' && notebookCanvas) {
          notebookCanvas.clear();
        } else if (act === 'replay-peek' && peekWriter) {
          peekWriter.animateCharacter();
        } else if (act === 'close-peek') {
          session.peekChar = null;
          renderStudio();
        } else if (act === 'guided-animate' && guidedDemoWriter) {
          session.isLooping = false;
          const loopBtn = mountEl.querySelector('[data-ws-act="guided-loop"]');
          if (loopBtn) {
            loopBtn.classList.remove('is-active');
            loopBtn.innerHTML = `${icon('refreshCw', 'icon-sm')}<span>Lặp nét</span>`;
          }
          guidedDemoWriter.animateCharacter();
        } else if (act === 'guided-loop') {
          session.isLooping = !session.isLooping;
          btn.classList.toggle('is-active', session.isLooping);
          btn.innerHTML = `${icon('refreshCw', 'icon-sm')}<span>${session.isLooping ? 'Đang lặp' : 'Lặp nét'}</span>`;
          if (guidedDemoWriter) {
            if (session.isLooping) guidedDemoWriter.loopCharacterAnimation();
            else {
              guidedDemoWriter.pauseAnimation();
              guidedDemoWriter.showCharacter();
            }
          }
        } else if (act === 'guided-step' && guidedDemoWriter) {
          session.isLooping = false;
          const loopBtn = mountEl.querySelector('[data-ws-act="guided-loop"]');
          if (loopBtn) {
            loopBtn.classList.remove('is-active');
            loopBtn.innerHTML = `${icon('refreshCw', 'icon-sm')}<span>Lặp nét</span>`;
          }
          const total = currentGuidedTotal || 1;
          if (currentDemoStepIdx >= total) currentDemoStepIdx = 0;
          if (currentDemoStepIdx === 0) guidedDemoWriter.hideCharacter();
          guidedDemoWriter.animateStroke(currentDemoStepIdx);
          currentDemoStepIdx += 1;
          const dst = mountEl.querySelector('[data-ws-demo-status]');
          if (dst) dst.innerHTML = `Đang chạy <strong>nét ${currentDemoStepIdx} / ${total}</strong>`;
        } else if (act === 'guided-hint') {
          if (guidedQuizWriter && !currentGuidedComplete) {
            guidedQuizWriter.highlightStroke(currentGuidedStrokeNum);
            if (guidedDemoWriter) guidedDemoWriter.animateStroke(currentGuidedStrokeNum);
            const st = mountEl.querySelector('[data-ws-guided-status]');
            if (st) st.innerHTML = `Đang gợi ý nét số <strong>${currentGuidedStrokeNum + 1}</strong> — tô theo đường sáng màu hồng nhé!`;
          }
        } else if (act === 'guided-reset') {
          if (playChime) playChime('click');
          renderStudio();
        } else if (act === 'prev' && idx > 0) {
          setCurrentIdx(idx - 1);
          if (playChime) playChime('click');
          renderStudio();
        } else if (act === 'next' && idx < list.length - 1) {
          setCurrentIdx(idx + 1);
          if (playChime) playChime('click');
          renderStudio();
        } else if (act === 'complete-next') {
          markWritingItemDone(item.key, true);
          for (const ch of extractUniqueHanziChars(item.hanzi)) {
            markCharPracticed(lesson.id, ch);
          }
          if (playChime) playChime('success');
          if (launchConfetti) launchConfetti({ particleCount: 24, origin: { y: 0.78 } });
          if (idx < list.length - 1) {
            setCurrentIdx(idx + 1);
          }
          renderStudio();
        }
      });
    });
  };

  renderStudio();

  activeCleanupCallbacks.push(() => {
    disposed = true;
    cleanupEngines();
  });
}
