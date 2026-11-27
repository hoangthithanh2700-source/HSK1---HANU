/**
 * Hoàng Tử Bé (AI Tiểu Ngữ) — Interactive Animated Character & Chinese Viseme Engine
 * Pure Vanilla JavaScript + Layered SVG Rig
 * Features:
 *  - Storybook Little Prince visual design (golden tousled hair, emerald tunic, red sash,
 *    flowing golden-orange scarf, glowing red rose under glass dome on starry asteroid).
 *  - Autonomous natural blinking + full closed-eyes mode (nhắm mắt).
 *  - Expressive states: smile, talking, listening, thinking, closed_eyes, praise.
 *  - Real-time Pinyin-to-Viseme mouth-shape lip-sync (khẩu hình chuẩn tiếng Trung).
 */

export const LITTLE_PRINCE_SCENES = [
  {
    id: 'sunset-stars',
    label: 'Hoàng hôn sao trời',
    src: '/assets/aistudio/HTB_-_Tiktok_f81e3e25.jpg',
    alt: 'Khung cảnh hoàng hôn sao trời'
  },
  {
    id: 'moon-rose',
    label: 'Đêm trăng & hoa hồng',
    src: '/assets/aistudio/Hoa_ng_tu___be__YT_1f71dbf5.jpg',
    alt: 'Khung cảnh đêm trăng và hoa hồng'
  }
];

export const EXPRESSION_META = {
  smile: {
    label: 'Cười tươi',
    subtitle: 'Vui vẻ, sẵn sàng trò chuyện cùng bạn',
    defaultMouth: 'smile'
  },
  talking: {
    label: 'Đang nói chuyện',
    subtitle: 'Mô phỏng khẩu hình theo âm tiết Pinyin',
    defaultMouth: 'a'
  },
  listening: {
    label: 'Đang lắng nghe',
    subtitle: 'Chăm chú nghe giọng phát âm của bạn',
    defaultMouth: 'rest'
  },
  thinking: {
    label: 'Đang suy nghĩ',
    subtitle: 'Đang chuẩn bị câu trả lời phù hợp HSK 1',
    defaultMouth: 'rest'
  },
  closed_eyes: {
    label: 'Nhắm mắt mỉm cười',
    subtitle: 'Thư thái dưới bầu trời sao B-612',
    defaultMouth: 'rest'
  },
  praise: {
    label: 'Khen ngợi rạng rỡ',
    subtitle: 'Tuyệt vời! 好好学习，天天向上',
    defaultMouth: 'smile'
  }
};

export const VISEME_GUIDE = {
  rest: {
    code: 'Nghỉ',
    cue: 'Môi khép nhẹ mỉm cười tự nhiên',
    sampleCn: '好',
    samplePinyin: 'hǎo'
  },
  smile: {
    code: 'Cười',
    cue: 'Khóe môi nâng cao rạng rỡ',
    sampleCn: '你好',
    samplePinyin: 'nǐ hǎo'
  },
  a: {
    code: 'a / ai / ao',
    cue: 'Mở rộng miệng tự nhiên, hạ hàm dưới',
    sampleCn: '爸爸',
    samplePinyin: 'bàba'
  },
  o: {
    code: 'o / ou / ong',
    cue: 'Môi mở tròn vừa, khoang miệng sâu',
    sampleCn: '我',
    samplePinyin: 'wǒ'
  },
  u: {
    code: 'u / wu / uo',
    cue: 'Chu môi tròn nhỏ đẩy nhẹ về trước',
    sampleCn: '不客气',
    samplePinyin: 'bú kèqi'
  },
  yu: {
    code: 'ü / yu / ju',
    cue: 'Chúm môi tròn khít như huýt sáo nhẹ',
    sampleCn: '女儿',
    samplePinyin: 'nǚ’ér'
  },
  ie: {
    code: 'i / e / ei',
    cue: 'Kéo ngang khóe miệng như đang mỉm cười',
    sampleCn: '谢谢',
    samplePinyin: 'xièxie'
  },
  bp: {
    code: 'b / p / m',
    cue: 'Mím chặt hai môi rồi bật hơi ra',
    sampleCn: '妈妈',
    samplePinyin: 'māma'
  },
  f: {
    code: 'f',
    cue: 'Răng trên chạm nhẹ môi dưới đẩy hơi',
    sampleCn: '吃饭',
    samplePinyin: 'chīfàn'
  },
  teeth: {
    code: 'z / c / s / zh / sh',
    cue: 'Hai hàm răng khép hờ, đầu lưỡi đặt chuẩn',
    sampleCn: '老师',
    samplePinyin: 'lǎoshī'
  }
};

export const VISEME_PRACTICE_ITEMS = [
  { key: 'a', label: 'a', hint: 'Mở rộng', cn: '妈', pinyin: 'mā' },
  { key: 'o', label: 'o', hint: 'Tròn vừa', cn: '我', pinyin: 'wǒ' },
  { key: 'u', label: 'u', hint: 'Chu môi', cn: '五', pinyin: 'wǔ' },
  { key: 'yu', label: 'ü', hint: 'Chúm khít', cn: '雨', pinyin: 'yǔ' },
  { key: 'ie', label: 'i / e', hint: 'Kéo ngang', cn: '你', pinyin: 'nǐ' },
  { key: 'bp', label: 'b / p / m', hint: 'Mím môi', cn: '爸', pinyin: 'bà' },
  { key: 'f', label: 'f', hint: 'Răng-môi', cn: '饭', pinyin: 'fàn' },
  { key: 'teeth', label: 'sh / s', hint: 'Khép răng', cn: '是', pinyin: 'shì' }
];

// ============================================================================
// PINYIN TO VISEME TIMELINE ENGINE
// ============================================================================
function normalizePinyinToken(token) {
  // Preserve ü before stripping tone marks
  const withPlaceholder = token
    .toLowerCase()
    .replace(/[ǖǘǚǜü]/g, 'v');
  return withPlaceholder
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function syllableToVisemeSteps(rawToken) {
  const clean = normalizePinyinToken(rawToken);
  if (!clean) return [];

  const steps = [];
  let rest = clean;

  // 1. Initial consonant viseme (brief onset)
  if (/^(b|p|m)/.test(rest)) {
    steps.push({ viseme: 'bp', weight: 0.42 });
    rest = rest.slice(1);
  } else if (/^f/.test(rest)) {
    steps.push({ viseme: 'f', weight: 0.48 });
    rest = rest.slice(1);
  } else if (/^(zh|ch|sh)/.test(rest)) {
    steps.push({ viseme: 'teeth', weight: 0.45 });
    rest = rest.slice(2);
  } else if (/^(z|c|s|r|d|t|n|l|j|q|x)/.test(rest)) {
    const initial = rest[0];
    steps.push({ viseme: 'teeth', weight: 0.34 });
    rest = rest.slice(1);
    // In Pinyin, ju/qu/xu actually pronounce the ü sound!
    if ((initial === 'j' || initial === 'q' || initial === 'x') && rest.startsWith('u')) {
      rest = 'v' + rest.slice(1);
    }
  } else if (/^y/.test(rest)) {
    if (rest.startsWith('yu')) {
      rest = 'v' + rest.slice(2);
    } else {
      steps.push({ viseme: 'ie', weight: 0.35 });
      rest = rest.slice(1);
    }
  } else if (/^w/.test(rest)) {
    steps.push({ viseme: 'u', weight: 0.42 });
    rest = rest.slice(1);
  } else if (/^(g|k|h)/.test(rest)) {
    rest = rest.slice(1);
  }

  // 2. Final (vowel nucleus & glide)
  if (!rest) {
    if (steps.length === 0) steps.push({ viseme: 'ie', weight: 0.9 });
    return steps;
  }

  if (rest.includes('v')) {
    steps.push({ viseme: 'yu', weight: 0.95 });
    if (rest.includes('e')) steps.push({ viseme: 'ie', weight: 0.55 });
    else if (rest.includes('a')) steps.push({ viseme: 'a', weight: 0.55 });
  } else if (rest.startsWith('ao') || rest.startsWith('iao')) {
    if (rest.startsWith('i')) steps.push({ viseme: 'ie', weight: 0.35 });
    steps.push({ viseme: 'a', weight: 0.72 });
    steps.push({ viseme: 'o', weight: 0.58 });
  } else if (rest.startsWith('ai') || rest.startsWith('uai')) {
    if (rest.startsWith('u')) steps.push({ viseme: 'u', weight: 0.38 });
    steps.push({ viseme: 'a', weight: 0.72 });
    steps.push({ viseme: 'ie', weight: 0.55 });
  } else if (rest.startsWith('ou') || rest.startsWith('iu')) {
    if (rest.startsWith('i')) steps.push({ viseme: 'ie', weight: 0.38 });
    steps.push({ viseme: 'o', weight: 0.6 });
    steps.push({ viseme: 'u', weight: 0.62 });
  } else if (rest.startsWith('uo')) {
    steps.push({ viseme: 'u', weight: 0.5 });
    steps.push({ viseme: 'o', weight: 0.75 });
  } else if (rest.startsWith('ua')) {
    steps.push({ viseme: 'u', weight: 0.45 });
    steps.push({ viseme: 'a', weight: 0.78 });
  } else if (rest.startsWith('ui') || rest.startsWith('ue')) {
    steps.push({ viseme: 'u', weight: 0.48 });
    steps.push({ viseme: 'ie', weight: 0.68 });
  } else if (rest.startsWith('ia')) {
    steps.push({ viseme: 'ie', weight: 0.38 });
    steps.push({ viseme: 'a', weight: 0.8 });
  } else if (rest.includes('a')) {
    steps.push({ viseme: 'a', weight: 1.0 });
  } else if (rest.includes('o')) {
    steps.push({ viseme: 'o', weight: 0.95 });
  } else if (rest.includes('u')) {
    steps.push({ viseme: 'u', weight: 0.95 });
  } else if (rest.includes('i') || rest.includes('e')) {
    steps.push({ viseme: 'ie', weight: 0.92 });
  } else {
    steps.push({ viseme: 'teeth', weight: 0.7 });
  }

  return steps;
}

/**
 * Build an array of timed mouth frames from pinyin (preferred) or Chinese characters
 */
export function buildVisemeTimeline(hanzi = '', pinyin = '', rate = 0.85) {
  const speedScale = Math.max(0.65, Math.min(1.4, rate || 0.85));
  const baseUnitMs = Math.round(175 / speedScale);
  const timeline = [];

  const cleanPinyin = String(pinyin || '').trim();
  if (cleanPinyin) {
    // Split keeping punctuation pauses
    const tokens = cleanPinyin.match(/[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+|[,.!?，。！？、；;：:]/g) || [];

    for (const tok of tokens) {
      if (/^[,.!?，。！？、；;：:]$/.test(tok)) {
        const isMajor = /^[.!?。！？]$/.test(tok);
        timeline.push({
          viseme: 'rest',
          syllable: '',
          durationMs: Math.round((isMajor ? 290 : 165) / speedScale)
        });
        continue;
      }

      const steps = syllableToVisemeSteps(tok);
      for (const st of steps) {
        timeline.push({
          viseme: st.viseme,
          syllable: tok,
          durationMs: Math.max(62, Math.round(baseUnitMs * st.weight))
        });
      }
      // Subtle brief release between syllables
      timeline.push({
        viseme: 'rest',
        syllable: tok,
        durationMs: Math.round(35 / speedScale)
      });
    }
  } else {
    // Fallback rhythmic viseme sequence when only Hanzi is available
    const chars = Array.from(String(hanzi || ''));
    const fallbackCycle = ['a', 'ie', 'o', 'u', 'teeth', 'a', 'bp', 'ie', 'yu'];
    let idx = 0;
    for (const ch of chars) {
      if (/[，。！？,.!?、；;]/.test(ch)) {
        timeline.push({
          viseme: 'rest',
          syllable: '',
          durationMs: Math.round(210 / speedScale)
        });
      } else if (/[\u4e00-\u9fa5]/.test(ch)) {
        const vis = fallbackCycle[idx % fallbackCycle.length];
        idx++;
        timeline.push({
          viseme: vis,
          syllable: ch,
          durationMs: Math.round(215 / speedScale)
        });
        timeline.push({
          viseme: 'rest',
          syllable: ch,
          durationMs: Math.round(45 / speedScale)
        });
      }
    }
  }

  return timeline;
}

// ============================================================================
// LITTLE PRINCE SVG CHARACTER MARKUP
// ============================================================================
export function renderLittlePrinceStageMarkup(sceneId = 'sunset-stars') {
  const scene = LITTLE_PRINCE_SCENES.find((s) => s.id === sceneId) || LITTLE_PRINCE_SCENES[0];

  return `
    <div id="lp-stage-root" class="lp-stage" data-expression="smile" data-viseme="smile" data-scene="${scene.id}">
      <!-- User-Uploaded Reference Artwork Backdrop -->
      <img
        id="lp-scene-bg-img"
        class="lp-stage-bg"
        src="${scene.src}"
        alt="${scene.alt}"
      />
      <div class="lp-stage-scrim"></div>

      <!-- Scene Switcher (Top-Right corner inside stage) -->
      <div class="lp-scene-switch" role="group" aria-label="Chọn khung cảnh nền">
        ${LITTLE_PRINCE_SCENES.map(
          (s) => `
          <button
            type="button"
            class="lp-scene-btn ${s.id === scene.id ? 'active' : ''}"
            data-action="switch-lp-scene"
            data-scene-id="${s.id}"
            title="${s.label}"
          >
            ${s.label}
          </button>
        `
        ).join('')}
      </div>

      <!-- Interactive Layered SVG Character -->
      <div class="lp-svg-wrap">
        <svg
          id="lp-character-svg"
          class="lp-character-svg"
          viewBox="0 0 360 310"
          role="img"
          aria-label="Nhân vật AI Tiểu Ngữ"
        >
          <defs>
            <!-- Golden Hair Gradients -->
            <linearGradient id="lpHairMain" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stop-color="#FFF099" />
              <stop offset="45%" stop-color="#F7C242" />
              <stop offset="100%" stop-color="#D97B18" />
            </linearGradient>
            <linearGradient id="lpHairHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFF8C9" />
              <stop offset="100%" stop-color="#F6B93B" />
            </linearGradient>
            <linearGradient id="lpHairShadow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#DE8A1E" />
              <stop offset="100%" stop-color="#A8550A" />
            </linearGradient>

            <!-- Skin Gradients -->
            <radialGradient id="lpSkinGrad" cx="46%" cy="38%" r="60%">
              <stop offset="0%" stop-color="#FFE8D6" />
              <stop offset="72%" stop-color="#FAD0B1" />
              <stop offset="100%" stop-color="#E7AC86" />
            </radialGradient>
            <linearGradient id="lpNeckGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#DF9E77" />
              <stop offset="100%" stop-color="#F3BE9A" />
            </linearGradient>

            <!-- Eye Iris -->
            <radialGradient id="lpIrisGrad" cx="42%" cy="36%" r="60%">
              <stop offset="0%" stop-color="#C87A2B" />
              <stop offset="55%" stop-color="#6B3710" />
              <stop offset="100%" stop-color="#2D1506" />
            </radialGradient>

            <!-- Cheek Blush -->
            <radialGradient id="lpBlushGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#F4728A" stop-opacity="0.72" />
              <stop offset="100%" stop-color="#F4728A" stop-opacity="0" />
            </radialGradient>

            <!-- Green Prince Tunic & Red Sash -->
            <linearGradient id="lpTunicGrad" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stop-color="#63964E" />
              <stop offset="55%" stop-color="#447338" />
              <stop offset="100%" stop-color="#274720" />
            </linearGradient>
            <linearGradient id="lpSashGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#991B1B" />
              <stop offset="50%" stop-color="#DC2626" />
              <stop offset="100%" stop-color="#991B1B" />
            </linearGradient>

            <!-- Flowing Orange-Gold Scarf -->
            <linearGradient id="lpScarfGrad" x1="0%" y1="0%" x2="100%" y2="25%">
              <stop offset="0%" stop-color="#FDE047" />
              <stop offset="45%" stop-color="#F59E0B" />
              <stop offset="100%" stop-color="#EA580C" />
            </linearGradient>
            <linearGradient id="lpScarfShadow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#EA580C" />
              <stop offset="100%" stop-color="#B45309" />
            </linearGradient>

            <!-- Rose & Glass Cloche -->
            <radialGradient id="lpRoseAura" cx="50%" cy="55%" r="55%">
              <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.52" />
              <stop offset="55%" stop-color="#FB7185" stop-opacity="0.18" />
              <stop offset="100%" stop-color="#FB7185" stop-opacity="0" />
            </radialGradient>
            <linearGradient id="lpGlassDome" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.48" />
              <stop offset="45%" stop-color="#E0F2FE" stop-opacity="0.12" />
              <stop offset="100%" stop-color="#FDE68A" stop-opacity="0.28" />
            </linearGradient>
            <linearGradient id="lpAsteroidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#3E496B" />
              <stop offset="50%" stop-color="#232B45" />
              <stop offset="100%" stop-color="#13182B" />
            </linearGradient>
            <linearGradient id="lpMouthInside" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#5B1420" />
              <stop offset="100%" stop-color="#9A2639" />
            </linearGradient>
          </defs>

          <!-- Twinkling Background Stars -->
          <g class="lp-stars-layer" aria-hidden="true">
            <path class="lp-star lp-star-1" d="M46 42 L49 50 L57 53 L49 56 L46 64 L43 56 L35 53 L43 50 Z" fill="#FFF7CC" />
            <path class="lp-star lp-star-2" d="M312 34 L314.5 41 L321 43.5 L314.5 46 L312 53 L309.5 46 L303 43.5 L309.5 41 Z" fill="#E0F2FE" />
            <path class="lp-star lp-star-3" d="M74 110 L76 115 L81 117 L76 119 L74 124 L72 119 L67 117 L72 115 Z" fill="#FDE68A" />
            <circle class="lp-star lp-star-2" cx="288" cy="96" r="2.2" fill="#FFFBEB" />
            <circle class="lp-star lp-star-1" cx="102" cy="36" r="2" fill="#BAE6FD" />
            <circle class="lp-star lp-star-3" cx="262" cy="40" r="1.8" fill="#FDE68A" />
          </g>

          <!-- Curved Asteroid B-612 Horizon -->
          <path d="M-20 315 Q180 242 380 315 L380 325 L-20 325 Z" fill="url(#lpAsteroidGrad)" />
          <path d="M-20 315 Q180 242 380 315" fill="none" stroke="#FDE68A" stroke-opacity="0.32" stroke-width="2" />
          <!-- Subtle Asteroid Craters -->
          <ellipse cx="76" cy="296" rx="18" ry="6" fill="#1A2036" opacity="0.6" />
          <ellipse cx="260" cy="292" rx="14" ry="5" fill="#1A2036" opacity="0.55" />

          <!-- Red Rose Inside Crystal Glass Cloche (Right Side) -->
          <g class="lp-rose-cloche" transform="translate(264, 186)">
            <ellipse cx="30" cy="64" rx="34" ry="36" fill="url(#lpRoseAura)" />
            <!-- Wooden/stone base -->
            <ellipse cx="30" cy="90" rx="26" ry="6" fill="#3B2520" stroke="#F59E0B" stroke-opacity="0.4" stroke-width="1" />
            <!-- Stem & leaves -->
            <path d="M30 88 Q27 72 31 54" fill="none" stroke="#3F7D3B" stroke-width="2.6" stroke-linecap="round" />
            <path d="M29 74 Q19 70 17 63 Q25 65 29 70 Z" fill="#4D9146" />
            <path d="M30 68 Q40 64 42 57 Q34 59 30 64 Z" fill="#3F7D3B" />
            <!-- Rose blossom -->
            <g transform="translate(31, 49)">
              <circle cx="0" cy="0" r="9.5" fill="#BE123C" />
              <path d="M-7 -2 C-7 -9 4 -10 7 -3 C9 2 4 8 -2 8 C-8 7 -10 1 -7 -2 Z" fill="#E11D48" />
              <path d="M-4 -2 C-3 -7 4 -6 4 -1 C4 3 -1 4 -4 1 Z" fill="#FB7185" />
              <path d="M-1 -2 C1 -4 3 -1 1 1 C-1 2 -2 0 -1 -2 Z" fill="#FFE4E6" opacity="0.8" />
            </g>
            <!-- Glass Dome -->
            <path d="M8 89 L8 46 C8 22 52 22 52 46 L52 89 Z" fill="url(#lpGlassDome)" stroke="#FFFBEB" stroke-opacity="0.55" stroke-width="1.3" />
            <!-- Glass highlight reflection -->
            <path d="M15 78 L15 47 C15 35 23 30 28 30" fill="none" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="2.2" stroke-linecap="round" />
          </g>

          <!-- Flowing Golden-Orange Scarf Tails (Behind Body, Animated Sway) -->
          <g class="lp-scarf-tail-group">
            <path
              d="M152 192 C118 190 88 202 52 194 C36 190 22 184 14 176 C28 196 52 214 82 214 C110 214 132 206 154 205 Z"
              fill="url(#lpScarfGrad)"
            />
            <path
              d="M148 198 C122 204 94 214 64 212 C84 220 116 218 148 209 Z"
              fill="url(#lpScarfShadow)"
              opacity="0.7"
            />
          </g>

          <!-- Little Prince Body Group (Gentle Breathing Motion) -->
          <g class="lp-body-group">
            <!-- Green Royal Tunic / Coat -->
            <path
              d="M126 206 C128 196 144 190 176 190 C208 190 224 196 226 206 L239 278 C218 286 136 286 113 278 Z"
              fill="url(#lpTunicGrad)"
            />
            <!-- Left & Right Sleeves -->
            <path d="M128 204 L106 258 C111 264 121 265 128 260 L138 224 Z" fill="#3D6933" />
            <path d="M224 204 L245 258 C240 264 230 265 223 260 L214 224 Z" fill="#3D6933" />
            <!-- Golden Tunic Lapel Trim -->
            <path d="M176 205 L176 281" stroke="#FDE68A" stroke-opacity="0.45" stroke-width="1.6" />
            <circle cx="168" cy="224" r="2.2" fill="#FDE047" opacity="0.85" />
            <circle cx="168" cy="238" r="2.2" fill="#FDE047" opacity="0.85" />
            <!-- Red Waist Sash / Belt -->
            <path d="M121 249 Q176 258 231 249 L233 263 Q176 272 119 263 Z" fill="url(#lpSashGrad)" />
            <path d="M121 250 Q176 258 231 250" fill="none" stroke="#FCA5A5" stroke-opacity="0.5" stroke-width="1" />

            <!-- Neck & Scarf Collar Wrap -->
            <rect x="164" y="168" width="24" height="28" rx="10" fill="url(#lpNeckGrad)" />
            <path
              d="M142 187 C150 180 202 180 210 187 C214 193 211 205 203 208 C186 213 166 213 149 208 C141 205 138 193 142 187 Z"
              fill="url(#lpScarfGrad)"
            />
            <path
              d="M148 196 Q176 204 204 196"
              fill="none"
              stroke="#C2410C"
              stroke-opacity="0.4"
              stroke-width="2"
              stroke-linecap="round"
            />
            <!-- Short front scarf drape -->
            <path
              d="M149 203 C145 216 144 230 149 239 C156 239 163 235 166 226 C168 218 167 210 165 205 Z"
              fill="url(#lpScarfGrad)"
            />

            <!-- HEAD GROUP (Expressive Tilt & Gentle Nod) -->
            <g id="lp-head-group" class="lp-head-group">
              <!-- Back Spiky Golden Hair Silhouette -->
              <path
                d="M116 122 C104 106 106 84 120 72 C118 56 132 42 150 44 C160 28 184 26 198 40 C216 32 234 46 232 64 C248 70 250 92 238 108 C244 118 240 132 228 136 L124 136 Z"
                fill="url(#lpHairShadow)"
              />

              <!-- Ears -->
              <ellipse cx="122" cy="126" rx="9" ry="12" fill="#F2B893" />
              <path d="M120 121 C117 124 117 129 121 131" fill="none" stroke="#C98762" stroke-width="1.5" stroke-linecap="round" />
              <ellipse cx="230" cy="126" rx="9" ry="12" fill="#F2B893" />
              <path d="M232 121 C235 124 235 129 231 131" fill="none" stroke="#C98762" stroke-width="1.5" stroke-linecap="round" />

              <!-- Face Contour -->
              <path
                d="M125 110 C125 76 147 58 176 58 C205 58 227 76 227 110 C227 148 206 178 176 178 C146 178 125 148 125 110 Z"
                fill="url(#lpSkinGrad)"
              />

              <!-- Soft Cheek Blushes -->
              <ellipse class="lp-blush lp-blush-l" cx="143" cy="140" rx="14" ry="8.5" fill="url(#lpBlushGrad)" />
              <ellipse class="lp-blush lp-blush-r" cx="209" cy="140" rx="14" ry="8.5" fill="url(#lpBlushGrad)" />

              <!-- Cute Little Nose -->
              <path d="M175 124 C173 130 173 134 177 135" fill="none" stroke="#C98762" stroke-width="2" stroke-linecap="round" />

              <!-- EYEBROWS -->
              <g class="lp-brows">
                <path id="lp-brow-l" class="lp-brow lp-brow-l" d="M140 100 Q152 94 164 99" fill="none" stroke="#B46212" stroke-width="3.2" stroke-linecap="round" />
                <path id="lp-brow-r" class="lp-brow lp-brow-r" d="M188 99 Q200 94 212 100" fill="none" stroke="#B46212" stroke-width="3.2" stroke-linecap="round" />
              </g>

              <!-- OPEN EYES GROUP (With Pupils, Catchlights & Smooth Eyelids for Blinking) -->
              <g id="lp-eyes-open" class="lp-eyes-open">
                <!-- Left Eye -->
                <g class="lp-eye-socket">
                  <ellipse cx="152" cy="118" rx="12.5" ry="13.5" fill="#FFFDF9" />
                  <g class="lp-pupil-group">
                    <circle cx="153" cy="119" r="8.2" fill="url(#lpIrisGrad)" />
                    <circle cx="153" cy="119" r="4.4" fill="#1F0D04" />
                    <!-- Starry glossy catchlights -->
                    <circle cx="156.5" cy="115" r="2.7" fill="#FFFFFF" />
                    <circle cx="149.5" cy="123" r="1.4" fill="#FEF3C7" opacity="0.9" />
                  </g>
                  <!-- Upper Lash Line -->
                  <path d="M139 116 C143 103 161 103 165 116" fill="none" stroke="#3B1D0A" stroke-width="2.6" stroke-linecap="round" />
                  <!-- Animated Eyelid Shutter (closes down on blink) -->
                  <rect class="lp-eyelid-shutter" x="137" y="102" width="30" height="32" rx="12" fill="#F6C8A6" />
                </g>

                <!-- Right Eye -->
                <g class="lp-eye-socket">
                  <ellipse cx="200" cy="118" rx="12.5" ry="13.5" fill="#FFFDF9" />
                  <g class="lp-pupil-group">
                    <circle cx="199" cy="119" r="8.2" fill="url(#lpIrisGrad)" />
                    <circle cx="199" cy="119" r="4.4" fill="#1F0D04" />
                    <circle cx="202.5" cy="115" r="2.7" fill="#FFFFFF" />
                    <circle cx="195.5" cy="123" r="1.4" fill="#FEF3C7" opacity="0.9" />
                  </g>
                  <path d="M187 116 C191 103 209 103 213 116" fill="none" stroke="#3B1D0A" stroke-width="2.6" stroke-linecap="round" />
                  <rect class="lp-eyelid-shutter" x="185" y="102" width="30" height="32" rx="12" fill="#F6C8A6" />
                </g>
              </g>

              <!-- CLOSED EYES (Serene downward eyelashes for 'closed_eyes' mode) -->
              <g id="lp-eyes-closed" class="lp-eyes-closed" aria-hidden="true">
                <path d="M140 120 Q152 128 164 119" fill="none" stroke="#45210B" stroke-width="3" stroke-linecap="round" />
                <path d="M144 124 L141 128 M152 125 L152 129 M160 123 L163 127" stroke="#45210B" stroke-width="1.6" stroke-linecap="round" />
                <path d="M188 119 Q200 128 212 120" fill="none" stroke="#45210B" stroke-width="3" stroke-linecap="round" />
                <path d="M192 123 L189 127 M200 125 L200 129 M208 124 L211 128" stroke="#45210B" stroke-width="1.6" stroke-linecap="round" />
              </g>

              <!-- HAPPY CRESCENT EYES (^ ^ for joyful 'praise' expression) -->
              <g id="lp-eyes-happy" class="lp-eyes-happy" aria-hidden="true">
                <path d="M140 121 Q152 109 164 121" fill="none" stroke="#45210B" stroke-width="3.2" stroke-linecap="round" />
                <path d="M188 121 Q200 109 212 121" fill="none" stroke="#45210B" stroke-width="3.2" stroke-linecap="round" />
              </g>

              <!-- MOUTH & PRONUNCIATION VISEME RIG (Centered at 176, 154) -->
              <g id="lp-mouth-rig" class="lp-mouth-rig" transform="translate(176, 154)">
                <!-- 1. REST: Gentle warm closed smile -->
                <g class="lp-viseme lp-v-rest">
                  <path d="M-12 -1 Q0 7 12 -1" fill="none" stroke="#9B4138" stroke-width="2.6" stroke-linecap="round" />
                  <path d="M-5 5 Q0 7.2 5 5" fill="none" stroke="#D99B78" stroke-width="1.2" stroke-linecap="round" />
                </g>

                <!-- 2. SMILE: Cheerful open smile showing teeth -->
                <g class="lp-viseme lp-v-smile">
                  <path d="M-15 -3 Q0 1 15 -3 C14 9 7 13 0 13 C-7 13 -14 9 -15 -3 Z" fill="url(#lpMouthInside)" stroke="#9B4138" stroke-width="2" />
                  <path d="M-12 -2 Q0 1 12 -2 L10 3 Q0 5 -10 3 Z" fill="#FFFDF9" />
                  <ellipse cx="0" cy="9.5" rx="7" ry="3.2" fill="#F07B8B" />
                </g>

                <!-- 3. A (a/ai/ao/an/ang): Wide open vertical oval -->
                <g class="lp-viseme lp-v-a">
                  <path d="M-13 -5 C-8 -8 8 -8 13 -5 C15 6 10 17 0 17 C-10 17 -15 6 -13 -5 Z" fill="url(#lpMouthInside)" stroke="#9B4138" stroke-width="2.2" />
                  <path d="M-10 -5 Q0 -3 10 -5 L9 0 Q0 1 -9 0 Z" fill="#FFFDF9" />
                  <path d="M-8 10 Q0 6 8 10 C6 15 -6 15 -8 10 Z" fill="#F07B8B" />
                </g>

                <!-- 4. O (o/ou/ong): Medium rounded O-shape -->
                <g class="lp-viseme lp-v-o">
                  <ellipse cx="0" cy="4" rx="9.5" ry="11.5" fill="url(#lpMouthInside)" stroke="#9B4138" stroke-width="2.4" />
                  <path d="M-6 -4 Q0 -2 6 -4 L5 -1 Q0 0 -5 -1 Z" fill="#FFFDF9" opacity="0.85" />
                  <ellipse cx="0" cy="11" rx="5" ry="3" fill="#F07B8B" />
                </g>

                <!-- 5. U (u/wu/uo): Compact puckered circle -->
                <g class="lp-viseme lp-v-u">
                  <circle cx="0" cy="4" r="6.8" fill="url(#lpMouthInside)" stroke="#9B4138" stroke-width="2.8" />
                  <path d="M-9 2 Q-11 4 -9 6 M9 2 Q11 4 9 6" fill="none" stroke="#C98762" stroke-width="1.3" stroke-linecap="round" />
                </g>

                <!-- 6. YU (ü/yu/ju/qu/xu): Tight small pursed lips -->
                <g class="lp-viseme lp-v-yu">
                  <ellipse cx="0" cy="4" rx="4.8" ry="5.6" fill="url(#lpMouthInside)" stroke="#9B4138" stroke-width="3" />
                  <path d="M-8 1 Q-10 4 -8 7 M8 1 Q10 4 8 7" fill="none" stroke="#C98762" stroke-width="1.5" stroke-linecap="round" />
                </g>

                <!-- 7. IE (i/e/ei/ie/en/eng): Wide horizontal stretched aperture -->
                <g class="lp-viseme lp-v-ie">
                  <path d="M-16 0 Q0 -4 16 0 C16 6 10 9 0 9 C-10 9 -16 6 -16 0 Z" fill="url(#lpMouthInside)" stroke="#9B4138" stroke-width="2" />
                  <rect x="-12" y="-1" width="24" height="4.2" rx="1.8" fill="#FFFDF9" />
                  <path d="M-10 6 Q0 8 10 6" fill="none" stroke="#F07B8B" stroke-width="2" stroke-linecap="round" />
                </g>

                <!-- 8. BP (b/p/m): Pressed closed bilabial lips -->
                <g class="lp-viseme lp-v-bp">
                  <path d="M-13 2 Q0 1 13 2" fill="none" stroke="#9B4138" stroke-width="3.2" stroke-linecap="round" />
                  <path d="M-14 0 L-13 4 M14 0 L13 4" stroke="#C98762" stroke-width="1.3" stroke-linecap="round" />
                </g>

                <!-- 9. F (f): Upper teeth resting lightly on lower lip -->
                <g class="lp-viseme lp-v-f">
                  <path d="M-12 0 Q0 -2 12 0 L11 4 Q0 6 -11 4 Z" fill="#FFFDF9" stroke="#9B4138" stroke-width="1.8" />
                  <path d="M-13 5 Q0 9 13 5" fill="none" stroke="#9B4138" stroke-width="2.6" stroke-linecap="round" />
                </g>

                <!-- 10. TEETH (z/c/s/zh/ch/sh/d/t/n/l): Narrow toothy gap with tongue tip -->
                <g class="lp-viseme lp-v-teeth">
                  <rect x="-13" y="-2" width="26" height="8.5" rx="4" fill="url(#lpMouthInside)" stroke="#9B4138" stroke-width="2" />
                  <rect x="-11" y="-1.5" width="22" height="3.2" rx="1.2" fill="#FFFDF9" />
                  <rect x="-9" y="3.6" width="18" height="2.4" rx="1" fill="#FFFDF9" opacity="0.92" />
                </g>
              </g>

              <!-- Iconic Golden Spiky / Fluffy Front Hair (Layered like both reference images) -->
              <g class="lp-hair-front">
                <!-- Crown voluminous golden tufts -->
                <path
                  d="M119 108 C113 78 128 48 158 42 C164 26 184 22 195 36 C209 28 228 38 232 58 C246 66 247 88 233 106 C230 92 222 80 212 75 C208 86 198 92 188 94 C190 83 185 74 176 70 C168 83 156 91 144 92 C145 84 142 78 138 75 C128 84 124 96 119 108 Z"
                  fill="url(#lpHairMain)"
                />
                <!-- Swept Forehead Spiky Bangs -->
                <path
                  d="M142 66 C135 80 132 95 135 106 C141 96 149 87 158 83 C154 94 156 102 162 106 C165 95 174 84 184 79 C185 90 191 98 200 102 C199 91 203 82 211 78 C218 88 223 97 224 107 C231 94 232 78 224 66 C208 51 162 50 142 66 Z"
                  fill="url(#lpHairHighlight)"
                />
                <!-- Iconic Crown Cowlick Tufts (Le Petit Prince signature silhouette) -->
                <path d="M167 40 C169 24 182 18 190 28 C182 30 177 36 176 43 Z" fill="#FFF2A6" />
                <path d="M138 56 C125 46 125 35 138 35 C135 42 139 48 146 53 Z" fill="#F9C74F" />
                <path d="M214 50 C228 42 239 47 238 58 C231 54 223 55 216 58 Z" fill="#F5A623" />
                <!-- Warm golden rim highlight strokes -->
                <path d="M146 54 Q176 42 208 55" fill="none" stroke="#FFFBEB" stroke-opacity="0.65" stroke-width="2.2" stroke-linecap="round" />
              </g>
            </g>

            <!-- Praise Sparkles (visible in 'praise' expression) -->
            <g class="lp-praise-sparkles" aria-hidden="true">
              <path d="M98 76 L101 84 L109 87 L101 90 L98 98 L95 90 L87 87 L95 84 Z" fill="#FDE047" />
              <path d="M256 72 L258.5 79 L265 81.5 L258.5 84 L256 91 L253.5 84 L247 81.5 L253.5 79 Z" fill="#FDE047" />
              <circle cx="248" cy="114" r="3" fill="#FFF7CC" />
            </g>

            <!-- Listening Sound Wave Arcs (visible in 'listening' expression) -->
            <g class="lp-listen-waves" aria-hidden="true">
              <path d="M244 116 Q252 126 244 136" fill="none" stroke="#6EE7B7" stroke-width="2.4" stroke-linecap="round" />
              <path d="M252 110 Q263 126 252 142" fill="none" stroke="#34D399" stroke-width="2" stroke-linecap="round" opacity="0.78" />
            </g>

            <!-- Thinking Star Dots (visible in 'thinking' expression) -->
            <g class="lp-think-dots" aria-hidden="true">
              <circle cx="242" cy="98" r="3" fill="#FDE68A" />
              <circle cx="254" cy="85" r="4.5" fill="#FDE68A" opacity="0.88" />
              <circle cx="268" cy="69" r="6" fill="#FFF7CC" opacity="0.78" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  `;
}

// ============================================================================
// DOM-STABLE CHARACTER CONTROLLER (60fps animations without full re-renders)
// ============================================================================
export class LittlePrinceController {
  constructor() {
    this.root = null;
    this.expression = 'smile';
    this.viseme = 'smile';
    this.sceneId = 'sunset-stars';

    this._blinkTimer = null;
    this._blinkResetTimer = null;
    this._lipSyncTimers = [];
    this._praiseResetTimer = null;
    this._isSpeaking = false;
  }

  mount(rootEl, initialSceneId) {
    this.unmount();
    this.root = rootEl;
    if (!this.root) return;

    if (initialSceneId) this.sceneId = initialSceneId;
    this.applyScene(this.sceneId);
    this.setExpression(this.expression);
    this.scheduleNextBlink();
  }

  unmount() {
    this.stopLipSync(false);
    if (this._blinkTimer) clearTimeout(this._blinkTimer);
    if (this._blinkResetTimer) clearTimeout(this._blinkResetTimer);
    if (this._praiseResetTimer) clearTimeout(this._praiseResetTimer);
    this._blinkTimer = null;
    this._blinkResetTimer = null;
    this._praiseResetTimer = null;
    this.root = null;
  }

  applyScene(sceneId) {
    this.sceneId = sceneId;
    if (!this.root) return;
    const scene = LITTLE_PRINCE_SCENES.find((s) => s.id === sceneId) || LITTLE_PRINCE_SCENES[0];
    this.root.dataset.scene = scene.id;

    const img = this.root.querySelector('#lp-scene-bg-img');
    if (img) {
      img.src = scene.src;
      img.alt = scene.alt;
    }

    this.root.querySelectorAll('.lp-scene-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sceneId === scene.id);
    });
  }

  setExpression(expr, customSubtitle = '') {
    const validExpr = EXPRESSION_META[expr] ? expr : 'smile';
    this.expression = validExpr;

    if (!this.root) return;
    this.root.dataset.expression = validExpr;

    if (!this._isSpeaking) {
      const defaultMouth = EXPRESSION_META[validExpr].defaultMouth || 'rest';
      this.setViseme(defaultMouth, '', customSubtitle || EXPRESSION_META[validExpr].subtitle);
    } else {
      this._updateCaption(EXPRESSION_META[validExpr].label, customSubtitle || EXPRESSION_META[validExpr].subtitle);
    }

    // Highlight active expression button in control bar if present
    document.querySelectorAll('[data-action="lp-set-expression"]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.expr === validExpr);
    });
  }

  setViseme(visemeKey, syllable = '', customCue = '') {
    const key = VISEME_GUIDE[visemeKey] ? visemeKey : 'rest';
    this.viseme = key;
    if (!this.root) return;

    this.root.dataset.viseme = key;

    const meta = EXPRESSION_META[this.expression] || EXPRESSION_META.smile;
    const vInfo = VISEME_GUIDE[key];

    const cueText = customCue || (this._isSpeaking || syllable ? `${vInfo.code} — ${vInfo.cue}` : meta.subtitle);
    const badgeText = syllable
      ? `${syllable} · ${vInfo.code}`
      : this._isSpeaking
        ? vInfo.code
        : '小语 · B-612';

    this._updateCaption(meta.label, cueText, badgeText);
  }

  _updateCaption(title, cue, syllableBadge) {
    if (!this.root) return;
    const titleEl = this.root.querySelector('#lp-expr-label');
    const cueEl = this.root.querySelector('#lp-viseme-cue');
    const sylEl = this.root.querySelector('#lp-syllable-text');

    if (titleEl && title) titleEl.textContent = title;
    if (cueEl && cue) cueEl.textContent = cue;
    if (sylEl && syllableBadge) sylEl.textContent = syllableBadge;
  }

  blinkOnce(isDouble = false) {
    if (!this.root) return;
    // Skip blink if eyes are already closed or happy-crescent
    if (this.expression === 'closed_eyes' || this.expression === 'praise') return;

    this.root.classList.add('is-blinking');
    if (this._blinkResetTimer) clearTimeout(this._blinkResetTimer);

    this._blinkResetTimer = setTimeout(() => {
      if (!this.root) return;
      this.root.classList.remove('is-blinking');
      if (isDouble) {
        setTimeout(() => {
          if (!this.root || this.expression === 'closed_eyes' || this.expression === 'praise') return;
          this.root.classList.add('is-blinking');
          setTimeout(() => this.root && this.root.classList.remove('is-blinking'), 135);
        }, 120);
      }
    }, 150);
  }

  scheduleNextBlink() {
    if (this._blinkTimer) clearTimeout(this._blinkTimer);
    const delay = 2600 + Math.random() * 2600;
    this._blinkTimer = setTimeout(() => {
      if (!this.root) return;
      const doubleBlink = Math.random() < 0.22;
      this.blinkOnce(doubleBlink);
      this.scheduleNextBlink();
    }, delay);
  }

  startLipSync({ hanzi = '', pinyin = '', rate = 0.85, totalDurationMs = 0 } = {}) {
    this.stopLipSync(false);
    if (!this.root) return;

    if (this._praiseResetTimer) {
      clearTimeout(this._praiseResetTimer);
      this._praiseResetTimer = null;
    }

    this._isSpeaking = true;
    this.expression = 'talking';
    this.root.dataset.expression = 'talking';
    this.root.classList.add('is-speaking');

    const timeline = buildVisemeTimeline(hanzi, pinyin, rate);
    if (timeline.length === 0) {
      this.setViseme('a', '小语');
      return;
    }

    // When real Studio HD audio duration is known, proportionally align mouth frames to the exact voice length
    let scaleFactor = 1;
    if (totalDurationMs > 250) {
      const estimatedTotal = timeline.reduce((sum, f) => sum + (f.durationMs || 0), 0);
      if (estimatedTotal > 0) {
        const targetTotal = Math.max(220, totalDurationMs * 0.93);
        scaleFactor = Math.max(0.55, Math.min(2.1, targetTotal / estimatedTotal));
      }
    }

    let elapsed = 0;
    for (const frame of timeline) {
      const t = setTimeout(() => {
        if (!this._isSpeaking || !this.root) return;
        this.setViseme(frame.viseme, frame.syllable);
      }, elapsed);
      this._lipSyncTimers.push(t);
      elapsed += Math.max(45, Math.round(frame.durationMs * scaleFactor));
    }

    // If audio runs slightly longer than estimated timeline, gently loop subtle vowel motion until onEnd fires
    const tailLoopTimer = setTimeout(() => {
      if (!this._isSpeaking || !this.root) return;
      const gentleCycle = ['ie', 'a', 'o', 'rest'];
      let i = 0;
      const iv = setInterval(() => {
        if (!this._isSpeaking || !this.root) {
          clearInterval(iv);
          return;
        }
        this.setViseme(gentleCycle[i % gentleCycle.length], '...');
        i++;
      }, 180);
      this._lipSyncTimers.push(iv);
    }, elapsed + 40);
    this._lipSyncTimers.push(tailLoopTimer);
  }

  stopLipSync(returnToExpression = 'smile') {
    this._isSpeaking = false;
    this._lipSyncTimers.forEach((id) => {
      clearTimeout(id);
      clearInterval(id);
    });
    this._lipSyncTimers = [];

    if (!this.root) return;
    this.root.classList.remove('is-speaking');

    if (returnToExpression && returnToExpression !== false) {
      this.setExpression(returnToExpression);
    }
  }

  celebrateBriefly(nextExpr = 'smile') {
    if (!this.root) return;
    this.setExpression('praise');
    if (this._praiseResetTimer) clearTimeout(this._praiseResetTimer);
    this._praiseResetTimer = setTimeout(() => {
      if (!this._isSpeaking && this.root && this.expression === 'praise') {
        this.setExpression(nextExpr);
      }
    }, 1700);
  }
}
