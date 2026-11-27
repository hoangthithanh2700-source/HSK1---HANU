/**
 * Cute Pastel Milk-White Starry Backdrop with Reference-Inspired Motifs
 * Features soft pastel-pink double-outlined chubby stars, overlapping twin star clusters,
 * sweet floating pink hearts, glistening 4-point crystal sparkles, twinkling bright/dim
 * animations, and gliding HSK 1 Chinese words riding across the stars.
 */

const GLIDING_WORDS = [
  { hanzi: '你好', pinyin: 'nǐ hǎo', tone: 'berry', top: 10, duration: 35, delay: -4, size: 'lg', dir: 'ltr' },
  { hanzi: '好好学习', pinyin: 'hǎohǎo xuéxí', tone: 'rose', top: 19, duration: 43, delay: -19, size: 'md', dir: 'rtl' },
  { hanzi: '加油', pinyin: 'jiāyóu', tone: 'cocoa', top: 28, duration: 31, delay: -11, size: 'lg', dir: 'ltr' },
  { hanzi: '天天向上', pinyin: 'tiāntiān xiàngshàng', tone: 'berry', top: 37, duration: 44, delay: -28, size: 'md', dir: 'rtl' },
  { hanzi: '汉语', pinyin: 'Hànyǔ', tone: 'rose', top: 46, duration: 34, delay: -7, size: 'lg', dir: 'ltr' },
  { hanzi: '朋友', pinyin: 'péngyou', tone: 'cocoa', top: 55, duration: 38, delay: -22, size: 'md', dir: 'rtl' },
  { hanzi: '开心', pinyin: 'kāixīn', tone: 'berry', top: 64, duration: 32, delay: -15, size: 'lg', dir: 'ltr' },
  { hanzi: '谢谢', pinyin: 'xièxie', tone: 'rose', top: 73, duration: 39, delay: -3, size: 'md', dir: 'rtl' },
  { hanzi: '喜欢', pinyin: 'xǐhuan', tone: 'berry', top: 82, duration: 36, delay: -24, size: 'lg', dir: 'ltr' },
  { hanzi: '真棒', pinyin: 'zhēn bàng', tone: 'cocoa', top: 90, duration: 33, delay: -13, size: 'md', dir: 'rtl' },
  { hanzi: '星星', pinyin: 'xīngxing', tone: 'rose', top: 15, duration: 41, delay: -31, size: 'sm', dir: 'ltr' },
  { hanzi: '早安', pinyin: 'zǎo’ān', tone: 'berry', top: 50, duration: 37, delay: -17, size: 'sm', dir: 'rtl' }
];

// Deterministic PRNG so the pastel motifs are always harmoniously balanced
function mulberry32(seed) {
  let t = seed >>> 0;
  return function () {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Reference-accurate cute pastel motifs:
 * - 'chubbyStar': Soft pastel-pink filled rounded 5-point star with thicker blush outline + white glint
 * - 'twinStars': Overlapping pair of big + small pastel-pink outlined stars (signature motif from screenshot!)
 * - 'sparkle4': Delicate slender 4-point pastel pink crystal sparkle with bright white center
 * - 'heart': Sweet chubby pastel pink heart
 * - 'starHeartDuo': Tiny pastel outlined star paired with a soft floating heart
 * - 'crescent': Delicate pastel blush crescent moon with tiny sparkle
 */
function createCuteMotifSvg(size, variant) {
  switch (variant) {
    case 'twinStars':
      return `<svg width="${size}" height="${Math.round(size * 0.78)}" viewBox="0 0 64 50" fill="none" aria-hidden="true">
        <path d="M19 10L22.3 17.6L30.5 18.4L24.2 23.8L26.1 31.8L19 27.6L11.9 31.8L13.8 23.8L7.5 18.4L15.7 17.6L19 10Z" fill="#FCE5EE" stroke="#F4C2D4" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M39 5.5L43.6 15.8L54.8 17L46.3 24.4L48.8 35.4L39 29.7L29.2 35.4L31.7 24.4L23.2 17L34.4 15.8L39 5.5Z" fill="#FCEBF1" stroke="#F3BACF" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="39" cy="21" r="2.6" fill="#FFFFFF" opacity="0.92"/>
        <circle cx="52" cy="9" r="1.8" fill="#F8BBD0" opacity="0.85"/>
      </svg>`;

    case 'chubbyStar':
      return `<svg width="${size}" height="${size}" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d="M22 4.5L26.9 15.2L38.6 16.5L29.8 24.4L32.3 36L22 30.1L11.7 36L14.2 24.4L5.4 16.5L17.1 15.2L22 4.5Z" fill="#FCE9F0" stroke="#F3BCD0" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M22 11.5L24.2 17.6L30.5 19.5L24.2 21.4L22 27.5L19.8 21.4L13.5 19.5L19.8 17.6L22 11.5Z" fill="#FFFFFF" opacity="0.88"/>
        <circle cx="22" cy="19.5" r="2.1" fill="#FFFFFF"/>
      </svg>`;

    case 'starHeartDuo':
      return `<svg width="${size}" height="${size}" viewBox="0 0 48 44" fill="none" aria-hidden="true">
        <path d="M18 6L21.9 14.5L31.2 15.6L24.2 21.8L26.2 31L18 26.3L9.8 31L11.8 21.8L4.8 15.6L14.1 14.5L18 6Z" fill="#FCE9F0" stroke="#F3BCD0" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M35.5 23.5C33.8 21.8 31 22.1 29.8 24.1C28.6 22.1 25.8 21.8 24.1 23.5C22.2 25.4 22.4 28.5 24.5 30.4L29.8 35.2L35.1 30.4C37.2 28.5 37.4 25.4 35.5 23.5Z" fill="#F6C8D8"/>
        <circle cx="18" cy="18.5" r="2" fill="#FFFFFF"/>
      </svg>`;

    case 'heart':
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M22.2 7.4C19.9 5.1 16.1 5.4 14 8.2C11.9 5.4 8.1 5.1 5.8 7.4C3.3 9.9 3.5 14 6.3 16.6L14 23.5L21.7 16.6C24.5 14 24.7 9.9 22.2 7.4Z" fill="currentColor"/>
        <circle cx="9.8" cy="10.4" r="1.7" fill="#FFFFFF" opacity="0.72"/>
      </svg>`;

    case 'crescent':
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M24.8 23.6C18.5 23.6 13.4 18.5 13.4 12.2C13.4 9.5 14.3 7.1 15.9 5.2C10.2 6.2 5.9 11.2 5.9 17.2C5.9 23.9 11.3 29.3 18 29.3C22.7 29.3 26.8 26.6 28.8 22.7C27.5 23.3 26.2 23.6 24.8 23.6Z" fill="#FCE6EE" stroke="#F4C2D4" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M25.5 7.5L26.7 11.2L30.4 12.4L26.7 13.6L25.5 17.3L24.3 13.6L20.6 12.4L24.3 11.2L25.5 7.5Z" fill="#F4B2C8"/>
      </svg>`;

    case 'sparkle4':
    default:
      return `<svg width="${size}" height="${size}" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <circle cx="17" cy="17" r="9" fill="#FAD2E0" opacity="0.28"/>
        <path d="M17 1.5C18.4 10.6 23.4 15.6 32.5 17C23.4 18.4 18.4 23.4 17 32.5C15.6 23.4 10.6 18.4 1.5 17C10.6 15.6 15.6 10.6 17 1.5Z" fill="currentColor"/>
        <path d="M17 6.8C17.9 12.6 21.4 16.1 27.2 17C21.4 17.9 17.9 21.4 17 27.2C16.1 21.4 12.6 17.9 6.8 17C12.6 16.1 16.1 12.6 17 6.8Z" fill="#FFFFFF" opacity="0.92"/>
        <circle cx="17" cy="17" r="2.2" fill="#FFFFFF"/>
      </svg>`;
  }
}

export function initStarryBackdrop() {
  const container = document.getElementById('starry-sky-backdrop');
  if (!container || container.dataset.initialized === 'true') return;
  container.dataset.initialized = 'true';

  const frag = document.createDocumentFragment();
  const rand = mulberry32(20250529);

  // Layer 1: Ultra-delicate pastel blush glow clouds (keeps milk-white airy feeling)
  const auraLayer = document.createElement('div');
  auraLayer.className = 'starry-aura-layer';
  auraLayer.innerHTML = `
    <span class="sky-aura sky-aura-1"></span>
    <span class="sky-aura sky-aura-2"></span>
    <span class="sky-aura sky-aura-3"></span>
  `;
  frag.appendChild(auraLayer);

  // Layer 2: Cute Pastel Pink Stars, Twin Stars, Hearts & Sparkling 4-Point Glints
  const starsLayer = document.createElement('div');
  starsLayer.className = 'starry-stars-layer';

  const motifCycle = [
    'sparkle4',
    'chubbyStar',
    'heart',
    'sparkle4',
    'twinStars',
    'heart',
    'sparkle4',
    'starHeartDuo',
    'chubbyStar',
    'sparkle4',
    'heart',
    'crescent'
  ];

  const toneCycle = ['blush', 'rose', 'pearl', 'blush', 'berrySoft', 'pearl'];
  const totalMotifs = 68;

  for (let i = 0; i < totalMotifs; i++) {
    const el = document.createElement('span');
    const variant = motifCycle[i % motifCycle.length];
    const tone = toneCycle[i % toneCycle.length];

    let size;
    if (variant === 'twinStars') {
      size = Math.round(42 + rand() * 18);
    } else if (variant === 'chubbyStar' || variant === 'starHeartDuo') {
      size = Math.round(28 + rand() * 16);
    } else if (variant === 'heart') {
      size = Math.round(14 + rand() * 11);
    } else if (variant === 'crescent') {
      size = Math.round(26 + rand() * 12);
    } else {
      size = Math.round(18 + rand() * 18);
    }

    // Even grid + organic scatter
    const col = i % 10;
    const row = Math.floor(i / 10);
    const leftPct = Math.min(96.5, Math.max(1.5, col * 10 + rand() * 8.2));
    const topPct = Math.min(96.5, Math.max(2, (row / 7) * 95 + rand() * 11.5));

    const duration = (2.0 + rand() * 2.6).toFixed(2);
    const delay = (-rand() * 4.5).toFixed(2);
    const animName =
      variant === 'sparkle4'
        ? 'starCrystalGlint'
        : variant === 'heart'
          ? 'heartFloatTwinkle'
          : 'starTwinkleBright';

    const tiltDeg = Math.round(-16 + rand() * 32);

    el.className = `sky-star sky-star--${tone}${variant === 'sparkle4' ? ' sky-star--hero' : ''}`;
    el.style.left = `${leftPct.toFixed(1)}%`;
    el.style.top = `${topPct.toFixed(1)}%`;
    el.style.animationName = animName;
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `${delay}s`;
    el.style.setProperty('--motif-tilt', `${tiltDeg}deg`);
    el.innerHTML = createCuteMotifSvg(size, variant);
    starsLayer.appendChild(el);
  }
  frag.appendChild(starsLayer);

  // Layer 3: Gliding HSK 1 Chinese Words riding with tiny cute twinkling stars & hearts
  const wordsLayer = document.createElement('div');
  wordsLayer.className = 'starry-words-layer';

  GLIDING_WORDS.forEach((item, idx) => {
    const wordEl = document.createElement('div');
    wordEl.className = `sky-gliding-word sky-word--${item.tone} sky-word--${item.size} sky-word--${item.dir}`;
    wordEl.style.top = `${item.top}%`;
    wordEl.style.animationDuration = `${item.duration}s`;
    wordEl.style.animationDelay = `${item.delay}s`;

    const miniStarDelay = ((idx * 0.44) % 2.2).toFixed(2);
    const companion = idx % 2 === 0 ? createCuteMotifSvg(22, 'sparkle4') : createCuteMotifSvg(24, 'chubbyStar');
    wordEl.innerHTML = `
      <span class="sky-word-rider" style="animation-delay: -${miniStarDelay}s">
        <span class="sky-word-sparkle" style="animation-delay: -${miniStarDelay}s">${companion}</span>
        <span class="sky-word-hanzi">${item.hanzi}</span>
        <span class="sky-word-pinyin">${item.pinyin}</span>
      </span>
    `;
    wordsLayer.appendChild(wordEl);
  });
  frag.appendChild(wordsLayer);

  container.appendChild(frag);
}
