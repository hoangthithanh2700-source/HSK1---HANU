/**
 * Luyện nghe nói HSK1 — Complete Vanilla JavaScript Application
 * Slogan: 好好学习，天天向上 | Footer: Như ý cát tường
 */

import {
  HSK1_LESSONS,
  LESSON_HERO_MEDIA,
  PALACE_ASSETS,
  CALL_TOPICS,
  SPEAKING_TOPICS,
  SHADOWING_EXERCISES,
  LISTENING_QUESTIONS,
  LISTENING_TRANSLATIONS
} from './hsk1Data.js';
import { LESSON_EXERCISES } from './lessonExercisesData.js';
import { HSK1_RADICALS_LIST, getRadicalLiteralMeaning } from './radicalsData.js';
import { TRANSLATION_LESSONS, evaluateTranslationAnswer } from './translationLessonsData.js';
import {
  speakChinese,
  speakXiaoYuVoice,
  prefetchXiaoYuVoice,
  stopSpeech,
  onSpeechStop,
  playChime,
  stripSpeechFillers,
  isFillerOnlySpeech,
  ChineseSpeechRecognizer,
  CallConversationRecorder,
  blobToBase64,
  launchConfetti
} from './audio.js';
import { icon } from './icons.js';
import {
  LittlePrinceController,
  renderLittlePrinceStageMarkup,
  VISEME_PRACTICE_ITEMS
} from './littlePrinceAvatar.js';
import {
  extractHanziChars,
  isCharPracticed,
  mountVocabCharPractice,
  renderComprehensiveWritingShell,
  mountComprehensiveWritingStudio,
  unmountAllHanziWidgets
} from './hanziPractice.js';
import { initStarryBackdrop } from './starfield.js';
import {
  initFrogGuide,
  renderInlineFrogCoach,
  triggerFrogAnswerReaction,
  setFrogGuideContext
} from './frogGuide.js';

// ============================================================================
// UTILITY HELPERS
// ============================================================================
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTime(secs) {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function hydrateStaticIcons() {
  document.querySelectorAll('[data-icon]').forEach((el) => {
    const name = el.getAttribute('data-icon');
    const cls = el.getAttribute('data-icon-class') || 'icon';
    el.innerHTML = icon(name, cls);
  });
}

// ============================================================================
// APPLICATION STATE
// ============================================================================
const state = {
  activeTab: 'lessons',
  audioSpeed: 0.85,

  // Tab 1: Lessons
  selectedLessonId: 1,
  subTab: 'dialogue',
  showPinyin: true,
  showVietnamese: true,
  selectedTextId: 'all',
  tfAnswers: {},
  playingLineKey: null,
  playingSectionId: null,
  isPlayingFull: false,

  // Vocabulary inline stroke & writing practice
  activeVocabPracticeWordId: null,
  activeVocabPracticeChar: null,
  activeVocabPracticeMode: 'dual',
  vocabPracticeDismissed: false,

  // Flashcard
  currentCardIndex: 0,
  isFlipped: false,

  // Completion drill
  drillIndex: 0,
  selectedDrillOption: null,
  isDrillSubmitted: false,

  // Exercises
  exerciseFilter: 'all',
  reorderSelectedIndices: {},
  choiceAnswers: {},
  judgeAnswers: {},
  submittedExercises: {},

  // Radical Modal
  showRadicalModal: false,
  radicalSearchQuery: '',
  radicalStrokeFilter: 'all',

  // Tab 2: AI Xiao Yu Call (Hoàng Tử Bé)
  callTopicId: CALL_TOPICS[0].id,
  callState: 'idle', // idle | ringing | connected | ended
  callDuration: 0,
  callTurnIndex: 0,
  callMessages: [],
  suggestedReplies: [],
  pendingCorrection: null,
  callTextInput: '',
  coachingTip: '',
  isAiThinking: false,
  isXiaoYuSpeaking: false,
  autoListenEnabled: true,
  isCallListening: false,
  isUserSpeaking: false,
  interimSpeech: '',
  callMicError: '',
  consecutiveSilenceNudges: 0,
  lpSceneId: 'sunset-stars',
  autoRecordCall: true,
  isCallRecording: false,
  callRecordingSeconds: 0,
  callRecordingMicCaptured: true,
  callRecordingUploading: false,
  callRecordingError: '',
  latestCallRecording: null,
  savedCallRecordings: [],
  copiedRecordingId: null,

  // Tab 3: Themed Speaking (5 Topics: Video + Dialogue Q&A + Personal Monologue AI Grading)
  speakingTopicId: SPEAKING_TOPICS[0].id,
  speakingSubTab: 'dialogue', // dialogue | monologue
  speakingShowPinyin: true,
  speakingShowVi: true,
  speakingShowSampleSpeech: false,
  speakingOpenHintIds: {},
  speakingDialogueAnswers: {}, // { [qId]: { transcript, audioUrl, aiFeedback, isChecking, error } }
  speakingRecordingQId: null,
  speakingMonologue: {}, // { [topicId]: { transcript, audioUrl, isRecording, isGrading, result, error } }
  speakingError: '',

  // Tab 4: Shadowing & Listening
  shadowingSubTab: 'shadowing', // shadowing | listening
  selectedShadowingId: SHADOWING_EXERCISES[0].id,
  shadowingStep: 2,
  shadowingSpeed: 0.85,
  shadowingShowPinyin: true,
  shadowingShowVi: true,
  shadowingShowRhythm: true,
  shadowingPlayingIdx: null,
  isRecordingLearner: false,
  recordedAudioUrl: null,
  shadowingSpeechRecTarget: null, // null | number | 'full'
  shadowingSpeechTranscript: '',
  shadowingSpeechScore: null,
  shadowingQuizAnswers: {},

  // Listening Quiz
  listeningIdx: 0,
  listeningAnswers: {},
  listeningScore: 0,
  listeningFinished: false,

  // Tab 5: Translation Practice (13 Lessons: Bài 1-2-3 & Bài 4–15)
  translateLessonId: TRANSLATION_LESSONS[0].id,
  translateFilter: 'all', // all | cn2vi | vi2cn
  translateItemIdx: 0,
  translateInputs: {}, // { [itemId]: string }
  translateResults: {}, // { [itemId]: { checked: boolean, isCorrect: boolean, feedbackVi: string } }
  translateShowPinyin: true
};

let callTimer = null;
let callRecordTimer = null;
let callRecognizer = null;
let speakingRecognizer = null;
let shadowingSpeechRecognizer = null;
let mediaRecorder = null;
let mediaStream = null;
let audioChunks = [];
let speakingAudioRecorder = null;
let speakingAudioStream = null;
let speakingAudioChunks = [];
let lastRecordedBlob = null;
const callRecorder = new CallConversationRecorder();
const littlePrince = new LittlePrinceController();

const CALL_RECORDINGS_STORAGE_KEY = 'hsk1_call_recordings_72h_v1';

function loadSavedCallRecordings() {
  try {
    const raw = window.localStorage.getItem(CALL_RECORDINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const now = Date.now();
    const valid = parsed.filter((item) => item && item.id && (!item.expiresAt || item.expiresAt > now));
    if (valid.length !== parsed.length) {
      window.localStorage.setItem(CALL_RECORDINGS_STORAGE_KEY, JSON.stringify(valid));
    }
    return valid;
  } catch {
    return [];
  }
}

function persistSavedCallRecordings(list) {
  try {
    window.localStorage.setItem(CALL_RECORDINGS_STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
  } catch {
    // Ignore storage quota errors
  }
}

state.savedCallRecordings = typeof window !== 'undefined' ? loadSavedCallRecordings() : [];

function formatExpiryVietnamese(ts) {
  if (!ts) return 'ít nhất 72 giờ';
  try {
    return new Date(ts).toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour12: false
    });
  } catch {
    return '72 giờ';
  }
}

function formatRemainingHours(expiresAt) {
  if (!expiresAt) return '72 giờ';
  const diffMs = Math.max(0, expiresAt - Date.now());
  const hrs = Math.max(1, Math.ceil(diffMs / (60 * 60 * 1000)));
  return `${hrs} giờ`;
}

function formatFileSize(bytes) {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function updateCallRecordingTopbarBadge() {
  const badge = document.getElementById('call-rec-topbar-badge');
  if (!badge) return;
  if (state.isCallRecording) {
    badge.classList.remove('hidden');
    const tEl = document.getElementById('call-rec-topbar-time');
    if (tEl) tEl.textContent = formatTime(state.callRecordingSeconds);
  } else {
    badge.classList.add('hidden');
  }
}

function updateCallRecordingsHistorySection() {
  const container = document.getElementById('call-recordings-history-slot');
  if (!container) return;
  container.innerHTML = renderCallRecordingsHistory();
}

async function startCallRecording() {
  if (state.isCallRecording) return true;
  state.callRecordingError = '';
  const res = await callRecorder.start();
  if (!res.started) {
    state.callRecordingError = res.error || 'Chưa thể bắt đầu ghi âm trên trình duyệt này.';
    updateCallDynamicPanel();
    return false;
  }

  state.isCallRecording = true;
  state.callRecordingSeconds = 0;
  state.callRecordingMicCaptured = Boolean(res.micCaptured);
  if (callRecordTimer) clearInterval(callRecordTimer);
  callRecordTimer = setInterval(() => {
    if (state.isCallRecording) {
      state.callRecordingSeconds += 1;
      updateCallRecordingTopbarBadge();
    }
  }, 1000);
  updateCallRecordingTopbarBadge();
  updateCallDynamicPanel();
  return true;
}

async function uploadRecordingBlobToServer(blob, recordingObj, messagesSnapshot) {
  state.callRecordingUploading = true;
  state.callRecordingError = '';
  updateCallDynamicPanel();

  try {
    const audioBase64 = await blobToBase64(blob);
    const resp = await fetch('/api/recordings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        audioBase64,
        mimeType: recordingObj.mimeType,
        lessonId: recordingObj.lessonId,
        lessonTitle: recordingObj.lessonTitle,
        lessonTitleCn: recordingObj.lessonTitleCn,
        durationSeconds: recordingObj.durationSeconds,
        messages: messagesSnapshot
      })
    });
    const json = await resp.json();
    if (!resp.ok || !json?.success || !json?.data) {
      throw new Error(json?.error || 'Không thể tạo link lưu trữ lúc này.');
    }

    const d = json.data;
    const origin = window.location.origin;
    const finalized = {
      ...recordingObj,
      id: d.id,
      ext: d.ext || recordingObj.ext,
      mimeType: d.mimeType || recordingObj.mimeType,
      sizeBytes: d.fileSize || recordingObj.sizeBytes,
      createdAt: d.createdAt || recordingObj.createdAt,
      expiresAt: d.expiresAt || recordingObj.expiresAt,
      shareUrl: `${origin}${d.sharePath}`,
      audioUrl: `${origin}${d.audioUrl}`,
      downloadUrl: `${origin}${d.downloadUrl}`
    };

    state.latestCallRecording = finalized;
    state.callRecordingUploading = false;
    state.callRecordingError = '';

    // Persist in 72h local history (without ephemeral blob URL)
    const storable = {
      id: finalized.id,
      ext: finalized.ext,
      mimeType: finalized.mimeType,
      sizeBytes: finalized.sizeBytes,
      lessonId: finalized.lessonId,
      lessonTitle: finalized.lessonTitle,
      lessonTitleCn: finalized.lessonTitleCn,
      durationSeconds: finalized.durationSeconds,
      createdAt: finalized.createdAt,
      expiresAt: finalized.expiresAt,
      shareUrl: finalized.shareUrl,
      audioUrl: finalized.audioUrl,
      downloadUrl: finalized.downloadUrl,
      fileName: finalized.fileName,
      micCaptured: finalized.micCaptured
    };
    state.savedCallRecordings = [
      storable,
      ...state.savedCallRecordings.filter((item) => item.id !== storable.id && (!item.expiresAt || item.expiresAt > Date.now()))
    ].slice(0, 20);
    persistSavedCallRecordings(state.savedCallRecordings);

    updateCallDynamicPanel();
    updateCallRecordingsHistorySection();
    return finalized;
  } catch (err) {
    state.callRecordingUploading = false;
    state.callRecordingError =
      err?.message || 'Chưa tạo được link chia sẻ online, nhưng bạn vẫn có thể nghe lại và tải trực tiếp file audio về máy nhé!';
    updateCallDynamicPanel();
    return null;
  }
}

async function stopAndSaveCallRecording(topicSnapshot, messagesSnapshot) {
  if (callRecordTimer) {
    clearInterval(callRecordTimer);
    callRecordTimer = null;
  }
  if (!state.isCallRecording) return null;

  state.isCallRecording = false;
  updateCallRecordingTopbarBadge();

  const recorded = await callRecorder.stop();
  if (!recorded || !recorded.blob || recorded.blob.size < 128) {
    updateCallDynamicPanel();
    return null;
  }

  // Revoke previous temporary local blob URL if any
  if (state.latestCallRecording?.localUrl) {
    try {
      URL.revokeObjectURL(state.latestCallRecording.localUrl);
    } catch {
      // Ignore
    }
  }

  const now = Date.now();
  const dateTag = new Date(now).toISOString().slice(0, 10);
  const topic = topicSnapshot || CALL_TOPICS.find((t) => t.id === state.callTopicId) || CALL_TOPICS[0];
  const fileName = `TieuNgu_Bai${topic.lessonId}_${dateTag}.${recorded.ext}`;
  const messagesCopy = Array.isArray(messagesSnapshot) ? messagesSnapshot.map((m) => ({ ...m })) : [];

  lastRecordedBlob = { blob: recorded.blob, messages: messagesCopy };

  const draftRec = {
    id: null,
    localUrl: recorded.url,
    audioUrl: recorded.url,
    downloadUrl: recorded.url,
    shareUrl: '',
    ext: recorded.ext,
    mimeType: recorded.mimeType,
    durationSeconds: Math.max(recorded.durationSeconds, state.callRecordingSeconds || 1),
    sizeBytes: recorded.sizeBytes,
    lessonId: topic.lessonId,
    lessonTitle: topic.title,
    lessonTitleCn: topic.titleCn,
    createdAt: now,
    expiresAt: now + 72 * 60 * 60 * 1000,
    micCaptured: recorded.micCaptured,
    fileName
  };

  state.latestCallRecording = draftRec;
  updateCallDynamicPanel();

  return uploadRecordingBlobToServer(recorded.blob, draftRec, messagesCopy);
}

function triggerRecordingDownload(url, fileName) {
  if (!url) return;
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName || 'TieuNgu_GhiAm.webm';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => a.remove(), 120);
}

async function copyRecordingShareLink(url, recKey) {
  if (!url) return;
  let copied = false;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      copied = true;
    } catch {
      copied = false;
    }
  }
  if (!copied) {
    try {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand('copy');
      ta.remove();
    } catch {
      copied = false;
    }
  }

  state.copiedRecordingId = recKey || 'latest';
  playChime('click');
  updateCallDynamicPanel();
  updateCallRecordingsHistorySection();

  setTimeout(() => {
    if (state.copiedRecordingId === (recKey || 'latest')) {
      state.copiedRecordingId = null;
      updateCallDynamicPanel();
      updateCallRecordingsHistorySection();
    }
  }, 2400);
}

let autoListenTimer = null;

function stopCallListening(clearDraft = true) {
  if (autoListenTimer) {
    clearTimeout(autoListenTimer);
    autoListenTimer = null;
  }
  if (callRecognizer) {
    callRecognizer.stop();
  }
  state.isCallListening = false;
  state.isUserSpeaking = false;
  if (clearDraft) {
    state.interimSpeech = '';
  }
}

function handleCallSilenceAutoReply(rawFiller = '') {
  if (
    state.activeTab !== 'call' ||
    state.callState !== 'connected' ||
    state.isAiThinking ||
    state.isXiaoYuSpeaking
  ) {
    return;
  }

  state.isCallListening = false;
  state.isUserSpeaking = false;
  state.interimSpeech = '';
  const nudgeCount = state.consecutiveSilenceNudges || 0;
  state.consecutiveSilenceNudges = nudgeCount + 1;

  // Build a nimble, warm, Doubao-style auto-response after 3s of silence or "ờm/à" hesitation
  let reply;
  const suppressNextIdle = nudgeCount >= 1;

  if (state.pendingCorrection) {
    const intendedCn = state.pendingCorrection.chinese || '';
    if (nudgeCount === 0) {
      reply = {
        chinese: '没关系，如果对的话，说“对”就可以了！',
        pinyin: 'Méi guānxi, rúguǒ duì de huà, shuō “duì” jiù kěyǐ le!',
        vietnamese: 'Không sao đâu, nếu đúng ý bạn rồi thì chỉ cần nói “对” (duì) thôi nhé!',
        coachingTip: intendedCn
          ? `Bạn chỉ cần nói “对” (duì — đúng rồi) hoặc đọc theo “${intendedCn}” là mình sang câu tiếp theo ngay!`
          : 'Bạn chỉ cần nói “对” (duì — đúng rồi) là mình sang câu tiếp theo ngay!'
      };
    } else {
      reply = {
        chinese: '慢慢想，想好了随时跟我说“对”哦！',
        pinyin: 'Mànman xiǎng, xiǎng hǎo le suíshí gēn wǒ shuō “duì” o!',
        vietnamese: 'Cứ từ từ nghĩ nhé, sẵn sàng lúc nào thì nói “对” (duì) với mình nha!',
        coachingTip: 'Micro vẫn đang mở sẵn — bất cứ lúc nào bạn nói “对” (duì) hoặc gõ vào ô bên dưới, Tiểu Ngữ sẽ đáp ngay!'
      };
    }
  } else {
    const sample = Array.isArray(state.suggestedReplies) && state.suggestedReplies.length > 0
      ? state.suggestedReplies[0]
      : null;

    if (nudgeCount === 0) {
      if (sample?.chinese) {
        reply = {
          chinese: `没关系，你可以这样回答：“${sample.chinese}”`,
          pinyin: `Méi guānxi, nǐ kěyǐ zhèyàng huídá: “${sample.pinyin || sample.chinese}”`,
          vietnamese: `Không sao, bạn có thể trả lời như thế này: “${sample.vietnamese || sample.chinese}”`,
          coachingTip: `Không sao, bạn có thể trả lời như thế này: “${sample.chinese}” (${sample.pinyin || ''}).`
        };
      } else {
        reply = {
          chinese: '没关系，想到什么就说什么，小语听着呢！',
          pinyin: 'Méi guānxi, xiǎngdào shénme jiù shuō shénme, Xiǎoyǔ tīngzhe ne!',
          vietnamese: 'Không sao, bạn nghĩ ra gì cứ nói nhé, Tiểu Ngữ đang nghe đây!',
          coachingTip: 'Không sao, bạn cứ tự suy nghĩ và trả lời bằng tiếng Trung nhé!'
        };
      }
    } else {
      reply = {
        chinese: '没关系，你想好了随时开口说，小语一直在听呢！',
        pinyin: 'Méi guānxi, nǐ xiǎng hǎo le suíshí kāikǒu shuō, Xiǎoyǔ yìzhí zài tīng ne!',
        vietnamese: 'Không sao, nghĩ xong lúc nào bạn cứ mở lời nhé, Tiểu Ngữ vẫn luôn nghe đây!',
        coachingTip: 'Micro vẫn đang mở chờ bạn — lúc nào sẵn sàng bạn cứ nói hoặc gõ câu trả lời bên dưới nhé!'
      };
    }
  }

  state.callMessages.push({
    sender: 'xiaoyu',
    chinese: reply.chinese,
    pinyin: reply.pinyin,
    vietnamese: reply.vietnamese,
    coachingTip: reply.coachingTip,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });
  if (reply.coachingTip) {
    state.coachingTip = reply.coachingTip;
  }

  updateCallDynamicPanel();
  speakWithLittlePrince(reply.chinese, reply.pinyin, {
    celebrate: false,
    autoListenAfter: true,
    suppressIdleNudge: suppressNextIdle
  });
}

function startPatientCallListening(options = {}) {
  if (
    state.activeTab !== 'call' ||
    state.callState !== 'connected' ||
    state.isAiThinking ||
    state.isXiaoYuSpeaking
  ) {
    return;
  }

  if (!callRecognizer) callRecognizer = new ChineseSpeechRecognizer();
  if (!callRecognizer.isSupported) {
    state.autoListenEnabled = false;
    state.callMicError =
      'Trình duyệt này chưa hỗ trợ micro trực tiếp. Không sao đâu, bạn cứ gõ câu trả lời tiếng Trung vào ô bên dưới để trò chuyện cùng Tiểu Ngữ nhé!';
    updateCallDynamicPanel();
    return;
  }

  state.callMicError = '';
  state.interimSpeech = '';
  state.isUserSpeaking = false;
  state.isCallListening = true;
  littlePrince.setExpression('listening');
  updateCallDynamicPanel();

  const suppressIdleNudge = Boolean(options.suppressIdleNudge);

  callRecognizer.start(
    (transcript, isFinal) => {
      state.interimSpeech = transcript;
      if (isFinal) {
        state.isCallListening = false;
        state.isUserSpeaking = false;
        const cleaned = stripSpeechFillers(transcript);
        if (!cleaned && !isConfirmationReply(transcript)) {
          handleCallSilenceAutoReply(transcript);
        } else {
          state.consecutiveSilenceNudges = 0;
          sendCallMessage(cleaned || transcript);
        }
      } else {
        state.isUserSpeaking = true;
        const liveTextEl = document.getElementById('lp-live-transcript-text');
        if (liveTextEl) {
          liveTextEl.textContent = `“${transcript}”`;
        } else {
          updateCallDynamicPanel();
        }
      }
    },
    (errCode) => {
      state.isCallListening = false;
      state.isUserSpeaking = false;
      if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
        state.autoListenEnabled = false;
        state.callMicError =
          'Bạn hãy cho phép trình duyệt dùng micro nhé, hoặc gõ trực tiếp câu trả lời vào ô bên dưới — Tiểu Ngữ luôn sẵn sàng đợi bạn!';
      } else {
        state.callMicError =
          'Tiểu Ngữ chưa nghe rõ tín hiệu micro. Không sao đâu, bạn cứ nhấn biểu tượng Micro để thử lại hoặc gõ vào ô bên dưới nhé!';
      }
      littlePrince.setExpression('smile');
      updateCallDynamicPanel();
    },
    () => {
      state.isCallListening = false;
      state.isUserSpeaking = false;
      if (!state.isAiThinking && !state.isXiaoYuSpeaking) {
        littlePrince.setExpression('smile');
      }
      updateCallDynamicPanel();
    },
    {
      patientMode: true,
      ignoreFillers: true,
      silenceTimeoutMs: 3000,
      idleTimeoutMs: suppressIdleNudge ? 0 : 6000,
      onIdleTimeout: suppressIdleNudge ? null : (rawFiller) => handleCallSilenceAutoReply(rawFiller),
      onSpeechActivity: (speaking) => {
        const nextSpeaking = Boolean(speaking);
        if (state.isUserSpeaking === nextSpeaking) return;
        state.isUserSpeaking = nextSpeaking;
        const hintEl = document.getElementById('lp-mic-hint-text');
        if (hintEl && state.isCallListening && !state.isXiaoYuSpeaking) {
          hintEl.textContent = nextSpeaking
            ? 'Tiểu Ngữ đang chăm chú lắng nghe bạn nói… (đợi 3 giây sau khi bạn nói xong mới trả lời)'
            : state.pendingCorrection
              ? 'Micro đang mở — nếu đúng ý bạn, nói “对” (duì) nhé'
              : 'Micro đang mở sẵn — hãy tự suy nghĩ và trả lời nhé (sau 6 giây chưa trả lời, Tiểu Ngữ sẽ hướng dẫn nhẹ)';
        }
      }
    }
  );
}

function scheduleAutoCallListening(delayMs = 240, options = {}) {
  if (autoListenTimer) clearTimeout(autoListenTimer);
  autoListenTimer = setTimeout(() => {
    autoListenTimer = null;
    if (
      state.activeTab === 'call' &&
      state.callState === 'connected' &&
      state.autoListenEnabled &&
      !state.isAiThinking &&
      !state.isXiaoYuSpeaking &&
      !state.isCallListening
    ) {
      startPatientCallListening(options);
    }
  }, delayMs);
}

onSpeechStop(() => {
  state.isXiaoYuSpeaking = false;
  if (state.activeTab === 'call') {
    const restExpr = state.isCallListening
      ? 'listening'
      : state.isAiThinking
        ? 'thinking'
        : state.callState === 'ended'
          ? 'closed_eyes'
          : 'smile';
    littlePrince.stopLipSync(restExpr);
  }
});

function speakWithLittlePrince(hanzi, pinyin = '', options = {}) {
  const rate = options.rate || state.audioSpeed;
  const celebrateOnEnd = Boolean(options.celebrate);
  const autoListenAfter = options.autoListenAfter !== false;
  const suppressIdleNudge = Boolean(options.suppressIdleNudge);

  // Pause mic while Tiểu Ngữ speaks so she never hears her own voice
  if (state.isCallListening) {
    stopCallListening(true);
  }
  state.isXiaoYuSpeaking = true;
  if (state.activeTab === 'call' && state.callState === 'connected') {
    updateCallDynamicPanel();
  }

  return speakXiaoYuVoice(hanzi, rate, {
    voiceName: 'Zephyr',
    onStart: (meta = {}) => {
      state.isXiaoYuSpeaking = true;
      if (state.activeTab === 'call') {
        littlePrince.startLipSync({
          hanzi,
          pinyin,
          rate,
          totalDurationMs: meta?.totalDurationMs || 0
        });
      }
    },
    onEnd: () => {
      state.isXiaoYuSpeaking = false;
      if (state.activeTab === 'call') {
        if (state.callState === 'ended') {
          littlePrince.stopLipSync('closed_eyes');
        } else if (celebrateOnEnd) {
          littlePrince.stopLipSync(false);
          littlePrince.celebrateBriefly(state.autoListenEnabled && state.callState === 'connected' ? 'listening' : 'smile');
        } else {
          littlePrince.stopLipSync('smile');
        }

        if (autoListenAfter && state.callState === 'connected' && state.autoListenEnabled && !state.isAiThinking) {
          scheduleAutoCallListening(240, { suppressIdleNudge });
        } else if (state.callState === 'connected') {
          updateCallDynamicPanel();
        }
      }
    }
  });
}

// ============================================================================
// HEADER & NAVIGATION SYNC
// ============================================================================
const BREADCRUMBS = {
  lessons: 'Sách giáo trình HSK1: Bài khóa, Từ vựng & Ngữ pháp',
  call: 'AI Tiểu Ngữ: Gọi điện nói chuyện theo bài học',
  speaking: 'Luyện nói theo chủ đề giao tiếp',
  shadowing: 'Shadowing: Luyện nhại giọng phản xạ',
  translate: 'Luyện dịch: Luyện phản xạ biên dịch HSK 1'
};

function stopAllPracticeRecorders() {
  if (speakingRecognizer) {
    speakingRecognizer.stop();
  }
  if (shadowingSpeechRecognizer) {
    shadowingSpeechRecognizer.stop();
  }
  if (speakingAudioRecorder && speakingAudioRecorder.state !== 'inactive') {
    try {
      speakingAudioRecorder.onstop = null;
      speakingAudioRecorder.stop();
    } catch {
      // Ignore
    }
  }
  if (speakingAudioStream) {
    speakingAudioStream.getTracks().forEach((t) => t.stop());
    speakingAudioStream = null;
  }
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    try {
      mediaRecorder.onstop = null;
      mediaRecorder.stop();
    } catch {
      // Ignore
    }
  }
  if (mediaStream) {
    mediaStream.getTracks().forEach((t) => t.stop());
    mediaStream = null;
  }
  state.speakingRecordingQId = null;
  Object.keys(state.speakingMonologue).forEach((k) => {
    if (state.speakingMonologue[k]) state.speakingMonologue[k].isRecording = false;
  });
  state.isRecordingLearner = false;
  state.shadowingSpeechRecTarget = null;
}

function getMonologueState(topicId) {
  if (!state.speakingMonologue[topicId]) {
    state.speakingMonologue[topicId] = {
      transcript: '',
      audioUrl: null,
      isRecording: false,
      isGrading: false,
      result: null,
      error: ''
    };
  }
  return state.speakingMonologue[topicId];
}

function getDialogueAnswerState(qId) {
  if (!state.speakingDialogueAnswers[qId]) {
    state.speakingDialogueAnswers[qId] = {
      transcript: '',
      audioUrl: null,
      aiFeedback: null,
      isChecking: false,
      error: ''
    };
  }
  return state.speakingDialogueAnswers[qId];
}

function updateSpeakingPracticeSection() {
  const shell = document.getElementById('speaking-practice-shell');
  if (!shell) {
    render();
    return;
  }
  const topic = SPEAKING_TOPICS.find((t) => t.id === state.speakingTopicId) || SPEAKING_TOPICS[0];
  shell.innerHTML = renderSpeakingPracticeBody(topic);
}

function updateShadowingPracticeSection() {
  const shell = document.getElementById('shadowing-practice-shell');
  if (!shell) {
    render();
    return;
  }
  const ex = SHADOWING_EXERCISES.find((e) => e.id === state.selectedShadowingId) || SHADOWING_EXERCISES[0];
  shell.innerHTML = renderShadowingPracticeBody(ex);
}

function startSpeakingAudioCapture(onAudioUrl) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
    return;
  }
  navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then((stream) => {
      speakingAudioStream = stream;
      speakingAudioChunks = [];
      speakingAudioRecorder = new MediaRecorder(stream);
      speakingAudioRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) speakingAudioChunks.push(e.data);
      };
      speakingAudioRecorder.onstop = () => {
        const chunks = speakingAudioChunks;
        if (speakingAudioStream) {
          speakingAudioStream.getTracks().forEach((t) => t.stop());
          speakingAudioStream = null;
        }
        if (chunks.length > 0) {
          const blob = new Blob(chunks, { type: speakingAudioRecorder?.mimeType || 'audio/webm' });
          const url = URL.createObjectURL(blob);
          onAudioUrl(url);
        }
      };
      speakingAudioRecorder.start();
    })
    .catch(() => {
      // SpeechRecognition may still work or show permission error cleanly
    });
}

function stopSpeakingAudioCapture() {
  if (speakingAudioRecorder && speakingAudioRecorder.state !== 'inactive') {
    try {
      speakingAudioRecorder.stop();
    } catch {
      // Ignore
    }
  } else if (speakingAudioStream) {
    speakingAudioStream.getTracks().forEach((t) => t.stop());
    speakingAudioStream = null;
  }
}

async function checkDialogueAnswerWithAI(qObj) {
  const ansState = getDialogueAnswerState(qObj.id);
  const text = (ansState.transcript || '').trim();
  if (!text) {
    ansState.error = 'Vui lòng ghi âm hoặc nhập câu trả lời trước khi nhờ AI nhận xét.';
    updateSpeakingPracticeSection();
    return;
  }

  ansState.isChecking = true;
  ansState.error = '';
  updateSpeakingPracticeSection();

  try {
    const res = await fetch('/api/gemini/check-dialogue-answer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        questionCn: qObj.hanzi,
        questionVi: qObj.vietnamese,
        userAnswer: text,
        sampleAnswer: qObj.sampleAnswer?.hanzi || ''
      })
    });
    const json = await res.json();
    if (!res.ok || !json?.success || !json?.data) {
      throw new Error(json?.error || 'Không thể nhận xét câu trả lời lúc này.');
    }
    ansState.aiFeedback = json.data;
    if (json.data.isCorrect || (json.data.score ?? 0) >= 80) {
      playChime('success');
    } else {
      playChime('ding');
    }
  } catch (err) {
    ansState.error = err?.message || 'Lỗi kết nối AI nhận xét. Vui lòng thử lại.';
  } finally {
    ansState.isChecking = false;
    updateSpeakingPracticeSection();
  }
}

async function gradeMonologueWithAI(topic) {
  const mState = getMonologueState(topic.id);
  const text = (mState.transcript || '').trim();
  if (!text) {
    mState.error = 'Bạn hãy nhấn ghi âm bài nói (hoặc nhập nội dung tiếng Trung vào khung Transcript) trước khi chấm điểm nhé!';
    updateSpeakingPracticeSection();
    return;
  }

  mState.isGrading = true;
  mState.error = '';
  updateSpeakingPracticeSection();

  try {
    const res = await fetch('/api/gemini/grade-monologue', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        transcript: text,
        topicTitleVi: topic.monologue.titleVi,
        topicTitleCn: topic.monologue.titleCn,
        promptGuide: topic.monologue.promptGuide,
        expectedPoints: topic.monologue.outlinePoints
      })
    });
    const json = await res.json();
    if (!res.ok || !json?.success || !json?.data) {
      throw new Error(json?.error || 'Không thể chấm điểm bài nói lúc này.');
    }
    mState.result = json.data;
    if ((json.data.score ?? 0) >= 80) {
      playChime('success');
      launchConfetti({ particleCount: 65, origin: { y: 0.65 } });
    } else {
      playChime('ding');
    }
  } catch (err) {
    mState.error = err?.message || 'Không thể kết nối AI chấm điểm lúc này. Vui lòng thử lại.';
  } finally {
    mState.isGrading = false;
    updateSpeakingPracticeSection();
  }
}

function setActiveTab(tab) {
  stopDialoguePlayback(true);
  stopCallListening(true);
  stopAllPracticeRecorders();
  if (state.activeTab === 'call' && tab !== 'call') {
    if (state.isCallRecording) {
      const curTopic = CALL_TOPICS.find((t) => t.id === state.callTopicId) || CALL_TOPICS[0];
      stopAndSaveCallRecording(curTopic, [...state.callMessages]);
    }
    littlePrince.unmount();
  }
  state.activeTab = tab;

  if (tab === 'call') {
    const activeTopic = CALL_TOPICS.find((t) => t.id === state.callTopicId) || CALL_TOPICS[0];
    if (activeTopic?.openingMessage?.chinese) {
      prefetchXiaoYuVoice(activeTopic.openingMessage.chinese, { voiceName: 'Zephyr', rate: state.audioSpeed });
    }
  }

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });

  const bc = document.getElementById('breadcrumb-text');
  if (bc) bc.textContent = BREADCRUMBS[tab] || '';

  setFrogGuideContext(tab, state.subTab);
  playChime('click');
  render();
}

function updateSpeedButton() {
  const btn = document.getElementById('btn-audio-speed');
  if (!btn) return;
  btn.textContent = state.audioSpeed === 0.75 ? '🐢 Chậm 0.75x' : state.audioSpeed === 1.0 ? '🐇 Chuẩn 1.0x' : '🐢 Vừa 0.85x';
}

// ============================================================================
// RENDER: TAB 1 — LESSONS (SÁCH GIÁO TRÌNH HSK1)
// ============================================================================
function getSelectedLesson() {
  return HSK1_LESSONS.find((l) => l.id === state.selectedLessonId) || HSK1_LESSONS[0];
}

function ensureDefaultVocabPractice(lesson) {
  if (!lesson || state.vocabPracticeDismissed) return;
  const words = lesson.vocabulary || [];
  const existing = state.activeVocabPracticeWordId
    ? words.find((w) => w.id === state.activeVocabPracticeWordId)
    : null;
  if (existing) return;
  const firstWord = words.find((w) => extractHanziChars(w.hanzi).length > 0);
  if (firstWord) {
    state.activeVocabPracticeWordId = firstWord.id;
    state.activeVocabPracticeChar = extractHanziChars(firstWord.hanzi)[0] || null;
    state.activeVocabPracticeMode = 'dual';
  }
}

function renderLessonsTab() {
  const lesson = getSelectedLesson();
  const exercises = LESSON_EXERCISES[state.selectedLessonId] || [];

  const heroHtml = `
    <section class="hero-card">
      <div class="hero-left">
        <div class="stack-sm">
          <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
            <span class="badge-imperial font-calligraphy">故宫·春色</span>
            <span style="font-size:0.75rem;color:rgba(139,30,31,0.8);font-weight:500;">
              Giáo Trình Chuẩn HSK 1 Cho Người Mới Bắt Đầu
            </span>
          </div>
          <div>
            <h2 class="hero-title">${esc(lesson.titleVi)}: ${esc(lesson.titleCn)}</h2>
            <p class="hero-pinyin">Pinyin: ${esc(lesson.titlePinyin)}</p>
          </div>
          <p class="hero-desc">${esc(lesson.descriptionVi)}</p>
        </div>

        <div class="hero-actions">
          <button class="btn-primary ${state.isPlayingFull && state.playingSectionId === 'all' ? 'is-playing' : ''}" type="button" data-action="play-full-lesson-dialogue" data-full-play-btn>
            ${icon(state.isPlayingFull && state.playingSectionId === 'all' ? 'square' : 'play', 'icon-sm', true)}
            <span>${state.isPlayingFull && state.playingSectionId === 'all' ? 'Dừng nghe bài khóa' : 'Nghe toàn bộ bài khóa'}</span>
          </button>
          <button class="btn-outline" type="button" data-action="toggle-pinyin">
            ${icon(state.showPinyin ? 'eye' : 'eyeOff', 'icon-sm')}
            <span>${state.showPinyin ? 'Ẩn Pinyin' : 'Hiện Pinyin'}</span>
          </button>
          <button class="btn-outline" type="button" data-action="toggle-vi">
            ${icon(state.showVietnamese ? 'eye' : 'eyeOff', 'icon-sm')}
            <span>${state.showVietnamese ? 'Ẩn nghĩa Việt' : 'Hiện nghĩa Việt'}</span>
          </button>
        </div>
      </div>

      ${(() => {
        const media = LESSON_HERO_MEDIA[lesson.id] || {
          type: 'image',
          src: lesson.heroImage || PALACE_ASSETS.vermilionSpring,
          alt: lesson.heroAlt || 'Cảnh sắc Trung Hoa',
          objectPosition: 'center center'
        };
        const posStyle = `object-position:${esc(media.objectPosition || 'center center')};`;
        if (media.type === 'video') {
          return `
      <div class="hero-right hero-right-clean hero-right-video-wrap">
        <video
          class="hero-right-video"
          src="${esc(media.src)}"
          poster="${esc(media.poster || '')}"
          autoplay
          loop
          muted
          playsinline
          preload="auto"
          aria-label="${esc(media.alt)}"
          style="${posStyle}"
        ></video>
      </div>`;
        }
        return `
      <div class="hero-right hero-right-clean">
        <img
          src="${esc(media.src)}"
          alt="${esc(media.alt)}"
          referrerpolicy="no-referrer"
          style="${posStyle}"
        />
      </div>`;
      })()}
    </section>
  `;

  const lessonStripHtml = `
    <section class="lesson-strip-card">
      <div class="lesson-strip-head">
        <span style="font-weight:700;color:var(--imperial-red);text-transform:uppercase;letter-spacing:0.05em;">
          Chọn bài học HSK 1:
        </span>
        <span style="color:rgba(139,30,31,0.7);">15 bài học căn bản từ con số 0</span>
      </div>
      <div class="lesson-strip-scroll">
        ${HSK1_LESSONS.map(
          (l) => `
          <button type="button" class="lesson-pill ${l.id === state.selectedLessonId ? 'active' : ''}"
            data-action="select-lesson" data-lesson-id="${l.id}">
            <div style="font-size:0.7rem;font-weight:700;">Bài ${l.id}</div>
            <div class="font-serif-sc" style="margin-top:2px;">${esc(l.titleCn)}</div>
          </button>
        `
        ).join('')}
      </div>
    </section>
  `;

  const subTabsHtml = `
    <div class="subtabs-bar">
      <button type="button" class="subtab-btn ${state.subTab === 'dialogue' ? 'active' : ''}" data-action="set-subtab" data-subtab="dialogue">
        ${icon('bookOpen', 'icon')}
        <span>Bài khóa &amp; Hội thoại ${lesson.lessonTexts ? `(${lesson.lessonTexts.length})` : ''}</span>
      </button>
      <button type="button" class="subtab-btn ${state.subTab === 'vocabulary' ? 'active' : ''}" data-action="set-subtab" data-subtab="vocabulary">
        ${icon('layers', 'icon')}
        <span>Từ vựng (${lesson.vocabulary.length})</span>
      </button>
      <button type="button" class="subtab-btn ${state.subTab === 'writing' ? 'active' : ''}" data-action="set-subtab" data-subtab="writing">
        ${icon('edit3', 'icon')}
        <span>Tập viết &amp; Nét chữ</span>
      </button>
      <button type="button" class="subtab-btn ${state.subTab === 'flashcard' ? 'active' : ''}" data-action="set-subtab" data-subtab="flashcard">
        ${icon('rotateCw', 'icon')}
        <span>Thẻ Flashcard lật bài</span>
      </button>
      <button type="button" class="subtab-btn ${state.subTab === 'grammar' ? 'active' : ''}" data-action="set-subtab" data-subtab="grammar">
        ${icon('sparkles', 'icon')}
        <span>Cấu trúc ngữ pháp (${lesson.grammar.length})</span>
      </button>
      <button type="button" class="subtab-btn ${state.subTab === 'completion' ? 'active' : ''}" data-action="set-subtab" data-subtab="completion">
        ${icon('messageSquare', 'icon')}
        <span>Hoàn thành bài khóa (${lesson.completionDrills?.length || 0})</span>
      </button>
      <button type="button" class="subtab-btn ${state.subTab === 'exercises' ? 'active' : ''}" data-action="set-subtab" data-subtab="exercises">
        ${icon('penTool', 'icon')}
        <span>Bài tập bài học (${exercises.length})</span>
      </button>
    </div>
  `;

  let subContent = '';
  if (state.subTab === 'dialogue') subContent = renderLessonDialogue(lesson);
  else if (state.subTab === 'vocabulary') {
    ensureDefaultVocabPractice(lesson);
    subContent = renderLessonVocabulary(lesson);
  } else if (state.subTab === 'writing') subContent = `<div class="stack-md">${renderComprehensiveWritingShell(lesson)}</div>`;
  else if (state.subTab === 'flashcard') subContent = renderLessonFlashcard(lesson);
  else if (state.subTab === 'grammar') subContent = renderLessonGrammar(lesson);
  else if (state.subTab === 'completion') subContent = renderLessonCompletion(lesson);
  else if (state.subTab === 'exercises') subContent = renderLessonExercises(lesson, exercises);

  return `<div class="section-stack animate-fadeIn">${heroHtml}${lessonStripHtml}${subTabsHtml}${subContent}</div>`;
}

function renderLessonDialogue(lesson) {
  if (lesson.lessonTexts && lesson.lessonTexts.length > 0) {
    const texts = lesson.lessonTexts;
    const jumpStrip =
      texts.length > 1
        ? `
      <div class="text-jump-strip">
        <button type="button" class="jump-btn ${state.selectedTextId === 'all' ? 'active' : ''}"
          data-action="select-text-id" data-text-id="all">
          Tất cả bài khóa (${texts.length})
        </button>
        ${texts
          .map(
            (t) => `
          <button type="button" class="jump-btn ${state.selectedTextId === t.id ? 'active' : ''}"
            data-action="select-text-id" data-text-id="${esc(t.id)}">
            ${esc(t.title)}
          </button>
        `
          )
          .join('')}
      </div>
    `
        : '';

    const visibleTexts = texts.filter((t) => state.selectedTextId === 'all' || state.selectedTextId === t.id);

    return `
      <div class="stack-md">
        ${jumpStrip}
        ${visibleTexts
          .map(
            (text) => `
          <article class="dialogue-section-card">
            <div class="dialogue-section-head">
              <div>
                <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                  <span class="badge-imperial font-serif-sc" style="padding:0.25rem 0.75rem;">${esc(text.title)}</span>
                  ${
                    text.trueFalseQuestions && text.trueFalseQuestions.length > 0
                      ? `<span style="padding:0.18rem 0.65rem;border-radius:9999px;background:var(--warm-cream);color:var(--imperial-red);font-size:0.7rem;font-weight:600;border:1px solid rgba(139,30,31,0.2);">⚖️ ${text.trueFalseQuestions.length} câu phán đoán đúng sai</span>`
                      : ''
                  }
                </div>
                ${
                  text.scene
                    ? `<p style="margin:0.4rem 0 0;font-size:0.82rem;color:rgba(94,17,19,0.8);font-style:italic;">📍 Ngữ cảnh: ${esc(text.scene)}</p>`
                    : ''
                }
              </div>

              <button type="button" class="btn-outline ${state.isPlayingFull && state.playingSectionId === text.id ? 'is-playing' : ''}" style="background:var(--warm-cream);color:var(--imperial-red);"
                data-action="play-section-dialogue" data-section-id="${esc(text.id)}" data-section-play-btn="${esc(text.id)}">
                ${icon(state.isPlayingFull && state.playingSectionId === text.id ? 'square' : 'volume2', 'icon-sm', state.isPlayingFull && state.playingSectionId === text.id)}
                <span>${state.isPlayingFull && state.playingSectionId === text.id ? 'Dừng nghe' : 'Nghe bài khóa này'}</span>
              </button>
            </div>

            <div>
              ${text.lines
                .map((line, idx) => {
                  const key = `${text.id}-${idx}`;
                  const isSpeaking = state.playingLineKey === key;
                  return `
                  <div class="dialogue-line ${isSpeaking ? 'speaking' : ''}" data-line-key="${esc(key)}">
                    <div class="speaker-badge">${esc(line.speaker)}</div>
                    <div style="flex:1;">
                      <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
                        <span class="hanzi-line">${esc(line.hanzi)}</span>
                        <button type="button" class="btn-audio-sm ${isSpeaking ? 'is-speaking-btn' : ''}" title="Nghe câu này"
                          data-action="speak-text" data-text="${esc(line.hanzi)}" data-line-key="${esc(key)}">
                          ${icon('volume2', 'icon-sm')}
                        </button>
                      </div>
                      ${state.showPinyin ? `<p class="pinyin-text">${esc(line.pinyin)}</p>` : ''}
                      ${state.showVietnamese ? `<p class="vi-text">${esc(line.vietnamese)}</p>` : ''}
                    </div>
                  </div>
                `;
                })
                .join('')}
            </div>

            ${
              text.trueFalseQuestions && text.trueFalseQuestions.length > 0
                ? `
              <div class="tf-box">
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
                  <span style="font-weight:700;font-size:0.82rem;color:var(--imperial-red);display:flex;align-items:center;gap:0.4rem;">
                    ${icon('helpCircle', 'icon')}
                    Phán đoán Đúng / Sai theo bài khóa (${text.trueFalseQuestions.length} câu):
                  </span>
                  <span style="font-size:0.7rem;color:rgba(94,17,19,0.7);font-style:italic;">
                    Dựa vào nội dung bài khóa để phán đoán Đúng (对) hay Sai (错)
                  </span>
                </div>

                <div class="stack-sm">
                  ${text.trueFalseQuestions
                    .map((q, qIdx) => {
                      const userAns = state.tfAnswers[q.id];
                      const isAnswered = userAns !== undefined;
                      const isRight = isAnswered && userAns === q.isCorrect;

                      let trueCls = 'true-idle';
                      let falseCls = 'false-idle';
                      if (isAnswered) {
                        trueCls = q.isCorrect ? 'ans-correct' : userAns === true ? 'ans-wrong' : 'ans-dim';
                        falseCls = !q.isCorrect ? 'ans-correct' : userAns === false ? 'ans-wrong' : 'ans-dim';
                      }

                      return `
                      <div class="tf-item ${isAnswered ? (isRight ? 'correct' : 'wrong') : ''}">
                        <div class="tf-row">
                          <div style="flex:1;">
                            <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                              <span class="tf-num">${qIdx + 1}</span>
                              <span class="font-serif-sc" style="font-size:1.08rem;font-weight:700;">${esc(q.statementCn)}</span>
                              <button type="button" class="btn-audio-sm" title="Nghe câu phán đoán"
                                data-action="speak-text" data-text="${esc(q.statementCn)}">
                                ${icon('volume2', 'icon-sm')}
                              </button>
                            </div>
                            ${state.showPinyin ? `<p class="pinyin-text" style="padding-left:1.8rem;">${esc(q.statementPinyin)}</p>` : ''}
                            ${state.showVietnamese ? `<p class="vi-text" style="padding-left:1.8rem;">${esc(q.statementVi)}</p>` : ''}
                          </div>

                          <div class="tf-actions">
                            <button type="button" class="btn-tf ${trueCls}" ${isAnswered ? 'disabled' : ''}
                              data-action="answer-tf" data-qid="${esc(q.id)}" data-val="true" data-correct="${q.isCorrect}">
                              ${icon('check', 'icon-sm')}
                              <span>Đúng (对)</span>
                            </button>
                            <button type="button" class="btn-tf ${falseCls}" ${isAnswered ? 'disabled' : ''}
                              data-action="answer-tf" data-qid="${esc(q.id)}" data-val="false" data-correct="${q.isCorrect}">
                              ${icon('x', 'icon-sm')}
                              <span>Sai (错)</span>
                            </button>
                            ${
                              isAnswered
                                ? `<button type="button" class="btn-outline" style="padding:0.38rem;" title="Làm lại câu này"
                                    data-action="reset-tf" data-qid="${esc(q.id)}">
                                    ${icon('rotateCcw', 'icon-sm')}
                                  </button>`
                                : ''
                            }
                          </div>
                        </div>

                        ${
                          isAnswered
                            ? `
                          <div style="margin-top:0.75rem;padding-top:0.65rem;border-top:1px solid ${isRight ? '#A7F3D0' : '#FECDD3'};font-size:0.78rem;display:flex;align-items:flex-start;gap:0.5rem;color:${isRight ? '#065F46' : '#9F1239'};">
                            <span style="margin-top:2px;">${icon(isRight ? 'checkCircle2' : 'x', 'icon')}</span>
                            <div>
                              <strong>${isRight ? 'Tuyệt vời, bạn chọn rất đúng! ' : 'Gần đúng rồi — mình cùng xem lại nhẹ nhàng nhé, đáp án là ' + (q.isCorrect ? 'Đúng (对)' : 'Sai (错)') + ': '}</strong>
                              <span style="color:var(--ink-dark);">${esc(q.explanationVi)}</span>
                            </div>
                          </div>
                        `
                            : ''
                        }
                      </div>
                    `;
                    })
                    .join('')}
                </div>
              </div>
            `
                : ''
            }
          </article>
        `
          )
          .join('')}
      </div>
    `;
  }

  // Fallback single dialogue
  return `
    <div class="card card-padded">
      ${lesson.dialogue
        .map(
          (line, idx) => `
        <div class="dialogue-line ${state.playingLineKey === `single-${idx}` ? 'speaking' : ''}" data-line-key="single-${idx}">
          <div class="speaker-badge">${esc(line.speaker)}</div>
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:0.65rem;">
              <span class="hanzi-line">${esc(line.hanzi)}</span>
              <button type="button" class="btn-audio-round ${state.playingLineKey === `single-${idx}` ? 'is-speaking-btn' : ''}" data-action="speak-text" data-text="${esc(line.hanzi)}" data-line-key="single-${idx}">
                ${icon('volume2', 'icon-sm')}
              </button>
            </div>
            ${state.showPinyin ? `<p class="pinyin-text">${esc(line.pinyin)}</p>` : ''}
            ${state.showVietnamese ? `<p class="vi-text">${esc(line.vietnamese)}</p>` : ''}
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

function renderLessonVocabulary(lesson) {
  return `
    <div class="stack-md">
      <div class="vocab-header-card">
        <div>
          <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
            <span style="font-weight:700;color:var(--imperial-red);font-size:0.9rem;">
              📚 Danh sách từ vựng trọng tâm (${lesson.vocabulary.length} từ)
            </span>
            <span style="color:var(--palace-gold);font-weight:700;font-size:0.8rem;">
              • Bài ${lesson.id}: ${esc(lesson.titleCn)}
            </span>
          </div>
          <p style="margin:0.3rem 0 0;font-size:0.75rem;color:rgba(94,17,19,0.82);">
            Mỗi từ vựng đều có bộ thủ, <strong>ô nét chữ chạy mẫu</strong> song song <strong>ô tập viết tay theo từng nét</strong> (kèm mũi tên hướng nét &amp; sơ đồ thứ tự 1 → N). Cuối bài có phòng tập viết tổng hợp cho toàn bộ từ mới và câu học hôm nay.
          </p>
        </div>
        <div class="vocab-header-actions">
          <button type="button" class="btn-outline" data-action="scroll-to-writing-studio">
            ${icon('edit3', 'icon-sm')}
            <span>Phòng tập viết cuối bài</span>
          </button>
          <button type="button" class="btn-gradient" data-action="open-radical-modal">
            ${icon('bookOpen', 'icon')}
            <span>Tra cứu Bộ thủ (${HSK1_RADICALS_LIST.length} bộ)</span>
          </button>
        </div>
      </div>

      <div class="vocab-grid">
        ${lesson.vocabulary
          .map((w, idx) => {
            const wordChars = extractHanziChars(w.hanzi);
            const isOpen = state.activeVocabPracticeWordId === w.id;
            return `
          <div class="vocab-card ${isOpen ? 'is-writing-open' : ''}">
            <div>
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.75rem;">
                <div style="display:flex;align-items:flex-start;gap:0.75rem;">
                  <div class="vocab-ordinal">${idx + 1}</div>
                  <div>
                    <div style="display:flex;align-items:baseline;gap:0.65rem;flex-wrap:wrap;">
                      <span class="vocab-hanzi">${esc(w.hanzi)}</span>
                      <span style="font-size:0.88rem;font-weight:600;color:var(--palace-gold);">${esc(w.pinyin)}</span>
                      <span class="pos-tag">${esc(w.partOfSpeech)}</span>
                    </div>
                    <p style="margin:0.4rem 0 0;font-size:0.9rem;font-weight:600;">${esc(w.meaningVi)}</p>
                  </div>
                </div>
                <button type="button" class="btn-audio-round" title="Nghe phát âm từ vựng"
                  data-action="speak-text" data-text="${esc(w.hanzi)}">
                  ${icon('volume2', 'icon-sm')}
                </button>
              </div>

              <div class="radical-box">
                <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
                  <span style="color:var(--imperial-red);font-weight:700;font-size:0.72rem;">⛩️ Bộ thủ:</span>
                  <span class="radical-tag-white">${esc(w.radical)}</span>
                  <span class="radical-meaning-pill">👉 ${esc(getRadicalLiteralMeaning(w.radical))}</span>
                </div>
                <div style="margin-top:0.4rem;font-size:0.74rem;color:var(--imperial-red-deep);line-height:1.5;">
                  <strong style="color:var(--imperial-red);">💡 Ý nghĩa cấu thành:</strong>
                  <span>${esc(w.radicalMeaning)}</span>
                </div>
              </div>

              ${
                wordChars.length > 0
                  ? `
                <div class="vocab-write-strip">
                  <div class="vocab-char-chips">
                    <span class="vocab-write-label">Nét chạy &amp; tập viết:</span>
                    ${wordChars
                      .map((ch) => {
                        const practiced = isCharPracticed(lesson.id, ch);
                        const isCurChar = isOpen && (state.activeVocabPracticeChar === ch || (!state.activeVocabPracticeChar && wordChars[0] === ch));
                        return `
                          <button type="button" class="vocab-char-chip font-serif-sc ${isCurChar ? 'active' : ''} ${practiced ? 'done' : ''}"
                            title="Xem nét chạy &amp; tập viết tay chữ ${esc(ch)}"
                            data-action="open-vocab-practice" data-word-id="${esc(w.id)}" data-char="${esc(ch)}" data-mode="${isOpen ? esc(state.activeVocabPracticeMode) : 'dual'}">
                            <span>${esc(ch)}</span>
                            ${practiced ? `<span class="hw-done-mark">✓</span>` : ''}
                          </button>
                        `;
                      })
                      .join('')}
                  </div>
                  <div class="vocab-write-btns">
                    ${
                      isOpen
                        ? `
                      <button type="button" class="vocab-write-trigger is-open" data-action="close-vocab-practice">
                        ${icon('x', 'icon-sm')}
                        <span>Thu gọn</span>
                      </button>
                    `
                        : `
                      <button type="button" class="vocab-write-trigger is-primary" data-action="open-vocab-practice" data-word-id="${esc(w.id)}" data-char="${esc(wordChars[0])}" data-mode="dual">
                        ${icon('penTool', 'icon-sm')}
                        <span>Nét chạy &amp; Tập viết</span>
                      </button>
                      <button type="button" class="vocab-write-trigger" data-action="open-vocab-practice" data-word-id="${esc(w.id)}" data-char="${esc(wordChars[0])}" data-mode="freehand">
                        ${icon('edit3', 'icon-sm')}
                        <span>Viết tự do</span>
                      </button>
                    `
                    }
                  </div>
                </div>
                ${isOpen ? `<div class="hw-inline-mount" data-hw-word-id="${esc(w.id)}"></div>` : ''}
              `
                  : ''
              }
            </div>

            <div class="vocab-example-foot">
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <span style="font-size:0.68rem;font-weight:700;color:rgba(139,30,31,0.7);text-transform:uppercase;letter-spacing:0.05em;">
                  Câu ví dụ áp dụng:
                </span>
                <button type="button" style="font-size:0.72rem;color:var(--imperial-red);font-weight:600;display:inline-flex;align-items:center;gap:0.25rem;cursor:pointer;"
                  data-action="speak-text" data-text="${esc(w.exampleCn)}">
                  ${icon('volume2', 'icon-sm')}
                  <span>Nghe câu</span>
                </button>
              </div>
              <p class="font-serif-sc" style="margin:0.25rem 0 0;font-size:0.92rem;font-weight:600;">${esc(w.exampleCn)}</p>
              <p style="margin:0.1rem 0 0;font-size:0.76rem;color:var(--palace-gold);font-weight:600;">${esc(w.examplePinyin)}</p>
              <p style="margin:0.1rem 0 0;font-size:0.76rem;color:rgba(94,17,19,0.75);font-style:italic;">${esc(w.exampleVi)}</p>
            </div>
          </div>
        `;
          })
          .join('')}
      </div>

      ${renderComprehensiveWritingShell(lesson)}
    </div>
  `;
}

function renderLessonFlashcard(lesson) {
  const words = lesson.vocabulary;
  const idx = Math.min(state.currentCardIndex, Math.max(0, words.length - 1));
  const word = words[idx] || words[0];

  return `
    <div class="flashcard-wrap">
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.75rem;color:rgba(139,30,31,0.8);font-weight:500;padding:0 0.5rem;">
        <span>Thẻ ${idx + 1} / ${words.length}</span>
        <span>Chạm vào thẻ để lật xem bộ thủ, nghĩa &amp; phiên âm</span>
      </div>

      <div class="flashcard-box" data-action="flip-flashcard">
        <div class="font-serif-sc" style="position:absolute;top:1rem;right:1rem;font-size:0.75rem;color:rgba(139,30,31,0.45);font-weight:700;">
          HSK 1 · ${esc(lesson.titleCn)}
        </div>

        ${
          !state.isFlipped
            ? `
          <div class="stack-md" style="align-items:center;">
            <div class="flashcard-hanzi-lg">${esc(word.hanzi)}</div>
            <div style="display:inline-flex;align-items:center;gap:0.4rem;padding:0.3rem 0.75rem;border-radius:9999px;background:var(--warm-cream);border:1px solid rgba(139,30,31,0.2);font-size:0.75rem;color:var(--imperial-red);flex-wrap:wrap;justify-content:center;">
              <strong>Bộ thủ:</strong>
              <span style="font-weight:700;background:#fff;padding:0.1rem 0.5rem;border-radius:9999px;border:1px solid rgba(139,30,31,0.15);">${esc(word.radical)}</span>
              <span class="radical-meaning-pill">👉 ${esc(getRadicalLiteralMeaning(word.radical))}</span>
            </div>
            <p style="margin:0;font-size:0.75rem;color:rgba(139,30,31,0.65);font-style:italic;">
              (Nhấp để lật thẻ xem phiên âm &amp; ý nghĩa)
            </p>
            <button type="button" class="btn-primary" style="border-radius:9999px;padding:0.55rem 1.15rem;"
              data-action="speak-text-stop" data-text="${esc(word.hanzi)}">
              ${icon('volume2', 'icon')}
              <span>Nghe giọng đọc chuẩn</span>
            </button>
          </div>
        `
            : `
          <div class="stack-sm animate-fadeIn" style="align-items:center;width:100%;max-width:26rem;">
            <div class="font-serif-sc" style="font-size:2.35rem;font-weight:700;color:var(--imperial-red);">${esc(word.hanzi)}</div>
            <div style="font-size:1.2rem;font-weight:700;color:var(--palace-gold);">${esc(word.pinyin)}</div>
            <div style="font-size:1.08rem;font-weight:700;">${esc(word.meaningVi)}</div>

            <div class="radical-box" style="width:100%;text-align:left;margin-top:0.4rem;">
              <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
                <strong style="color:var(--imperial-red);">⛩️ Bộ thủ:</strong>
                <span class="radical-tag-white">${esc(word.radical)}</span>
                <span class="radical-meaning-pill">👉 ${esc(getRadicalLiteralMeaning(word.radical))}</span>
              </div>
              <p style="margin:0.35rem 0 0;font-size:0.74rem;color:var(--imperial-red-deep);">
                <strong style="color:var(--imperial-red);">💡 Giải nghĩa trong chữ: </strong>${esc(word.radicalMeaning)}
              </p>
            </div>

            <div style="width:100%;padding:0.75rem;border-radius:0.65rem;background:rgba(255,253,249,0.85);border:1px solid rgba(139,30,31,0.12);text-align:left;">
              <div style="font-size:0.72rem;font-weight:700;color:rgba(139,30,31,0.7);">Ví dụ câu:</div>
              <div class="font-serif-sc" style="font-size:0.9rem;font-weight:600;margin-top:0.2rem;">${esc(word.exampleCn)}</div>
              <div style="font-size:0.75rem;color:var(--palace-gold);font-weight:600;">${esc(word.examplePinyin)}</div>
              <div style="font-size:0.75rem;color:rgba(94,17,19,0.8);font-style:italic;">${esc(word.exampleVi)}</div>
            </div>

            <button type="button" class="btn-outline" style="border-radius:9999px;"
              data-action="speak-text-stop" data-text="${esc(word.exampleCn)}">
              ${icon('volume2', 'icon-sm')}
              <span>Nghe câu ví dụ</span>
            </button>
          </div>
        `
        }
      </div>

      <div style="display:flex;align-items:center;justify-content:center;gap:0.85rem;flex-wrap:wrap;">
        <button type="button" class="btn-outline" data-action="prev-flashcard">← Thẻ trước</button>
        <button type="button" class="btn-gradient" data-action="flip-flashcard">
          ${icon('rotateCw', 'icon-sm')}
          <span>${state.isFlipped ? 'Mặt trước' : 'Lật thẻ'}</span>
        </button>
        <button type="button" class="btn-outline" data-action="next-flashcard">Thẻ kế tiếp →</button>
      </div>
    </div>
  `;
}

function renderLessonGrammar(lesson) {
  return `
    <div class="stack-md">
      <div style="padding:0.85rem 1rem;border-radius:var(--radius-xl);background:var(--warm-cream);border:1px solid rgba(139,30,31,0.15);display:flex;align-items:center;justify-content:space-between;font-size:0.78rem;">
        <span style="font-weight:600;color:var(--imperial-red);">✨ Cấu trúc ngữ pháp trọng điểm cần nắm chắc của bài học:</span>
        <span style="color:var(--palace-gold);font-weight:700;">${lesson.grammar.length} điểm ngữ pháp</span>
      </div>

      ${lesson.grammar
        .map(
          (g) => `
        <article class="card card-padded stack-md">
          <div style="display:flex;align-items:center;gap:0.65rem;">
            <div style="width:0.55rem;height:1.5rem;background:var(--imperial-red);border-radius:9999px;"></div>
            <h3 class="font-serif-sc" style="margin:0;font-size:1.18rem;font-weight:700;color:var(--imperial-red);">
              ${esc(g.title)}
            </h3>
          </div>

          <div class="formula-card">
            <div style="display:flex;align-items:center;gap:0.45rem;font-size:0.72rem;font-weight:700;color:var(--imperial-red);text-transform:uppercase;letter-spacing:0.05em;">
              ${icon('sparkles', 'icon-sm')}
              <span>Cấu trúc ngữ pháp chính cần nắm:</span>
            </div>
            <div class="formula-code">${esc(g.formula)}</div>
          </div>

          <p style="margin:0;font-size:0.9rem;line-height:1.6;">${esc(g.explanation)}</p>

          <div class="stack-sm">
            <span style="font-size:0.72rem;font-weight:700;color:var(--imperial-red);text-transform:uppercase;letter-spacing:0.05em;">
              Câu ví dụ minh họa:
            </span>
            ${g.examples
              .map(
                (ex) => `
              <div class="example-row">
                <div>
                  <div class="font-serif-sc" style="font-size:1.05rem;font-weight:700;">${esc(ex.hanzi)}</div>
                  <div style="font-size:0.78rem;color:var(--palace-gold);font-weight:600;">${esc(ex.pinyin)}</div>
                  <div style="font-size:0.78rem;color:rgba(94,17,19,0.8);font-style:italic;">${esc(ex.vietnamese)}</div>
                </div>
                <button type="button" class="btn-audio-round" title="Nghe câu"
                  data-action="speak-text" data-text="${esc(ex.hanzi)}">
                  ${icon('volume2', 'icon-sm')}
                </button>
              </div>
            `
              )
              .join('')}
          </div>

          ${
            g.note
              ? `
            <div style="padding:0.75rem;border-radius:0.55rem;background:rgba(255,245,220,0.65);border:1px solid rgba(236,199,118,0.55);font-size:0.78rem;color:var(--imperial-red-deep);">
              <strong style="color:var(--palace-gold);">💡 Lưu ý quan trọng: </strong>${esc(g.note)}
            </div>
          `
              : ''
          }
        </article>
      `
        )
        .join('')}
    </div>
  `;
}

function renderLessonCompletion(lesson) {
  const drills = lesson.completionDrills || [];
  if (drills.length === 0) {
    return `<div class="card card-padded" style="text-align:center;color:var(--imperial-red-deep);">Đang chuẩn bị thêm bài tập hoàn thành bài khóa cho bài học này.</div>`;
  }

  const drill = drills[state.drillIndex] || drills[0];
  const isCorrect = state.selectedDrillOption === drill.correctAnswer;

  return `
    <div class="card card-padded stack-md">
      <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(139,30,31,0.12);padding-bottom:0.75rem;flex-wrap:wrap;gap:0.5rem;">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span class="badge-imperial">Hoàn thành bài khóa</span>
          <span style="font-size:0.78rem;color:var(--imperial-red);font-weight:600;">Câu ${state.drillIndex + 1} / ${drills.length}</span>
        </div>
        <div style="font-size:0.78rem;color:rgba(94,17,19,0.8);font-style:italic;">Ngữ cảnh: ${esc(drill.context)}</div>
      </div>

      <div style="background:var(--warm-cream);border-radius:var(--radius-xl);padding:1.25rem;border:1px solid rgba(139,30,31,0.15);" class="stack-md">
        <div style="display:flex;align-items:flex-start;gap:0.85rem;">
          <div class="speaker-badge">${esc(drill.promptSpeaker)}</div>
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
              <span class="hanzi-line">${esc(drill.promptText)}</span>
              <button type="button" class="btn-audio-round" data-action="speak-text" data-text="${esc(drill.promptText)}">
                ${icon('volume2', 'icon-sm')}
              </button>
            </div>
            <p class="pinyin-text">${esc(drill.promptPinyin)}</p>
            <p class="vi-text">${esc(drill.promptVi)}</p>
          </div>
        </div>

        <div style="display:flex;align-items:flex-start;gap:0.85rem;padding-top:0.85rem;border-top:1px solid rgba(139,30,31,0.12);">
          <div class="speaker-badge" style="background:var(--imperial-red-deep);">${esc(drill.responseSpeaker)}</div>
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
              ${
                state.selectedDrillOption
                  ? `<span class="hanzi-line" style="color:${isCorrect ? 'var(--emerald-text)' : 'var(--imperial-red)'};">${esc(state.selectedDrillOption)}</span>
                     <button type="button" class="btn-audio-round" data-action="speak-text" data-text="${esc(state.selectedDrillOption)}">${icon('volume2', 'icon-sm')}</button>`
                  : `<span class="hanzi-line" style="color:rgba(139,30,31,0.5);text-decoration:underline dashed 2px;">....... (Hãy chọn đáp án bên dưới)</span>`
              }
            </div>
            ${
              state.selectedDrillOption && isCorrect
                ? `<p class="pinyin-text">${esc(drill.expectedPinyin)}</p><p class="vi-text">${esc(drill.expectedVi)}</p>`
                : ''
            }
          </div>
        </div>
      </div>

      <div class="stack-sm">
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.75rem;flex-wrap:wrap;gap:0.4rem;">
          <strong style="color:var(--imperial-red);text-transform:uppercase;letter-spacing:0.04em;">Lựa chọn câu đáp lại phù hợp trong bài khóa:</strong>
          <span style="color:var(--palace-gold);">(Nhấp vào phương án để điền vào chỗ trống)</span>
        </div>

        <div class="options-grid-2">
          ${drill.options
            .map((opt) => {
              const isSel = state.selectedDrillOption === opt;
              const isAns = opt === drill.correctAnswer;
              let cls = '';
              if (state.isDrillSubmitted) {
                if (isAns) cls = 'opt-correct';
                else if (isSel) cls = 'opt-wrong';
                else cls = 'opt-dim';
              }
              return `
              <button type="button" class="option-btn ${cls}" ${state.isDrillSubmitted ? 'disabled' : ''}
                data-action="select-drill-option" data-option="${esc(opt)}">
                <span class="font-serif-sc" style="font-size:1.1rem;font-weight:700;">${esc(opt)}</span>
                ${state.isDrillSubmitted && isAns ? icon('check', 'icon') : ''}
                ${state.isDrillSubmitted && isSel && !isAns ? icon('x', 'icon') : ''}
              </button>
            `;
            })
            .join('')}
        </div>
      </div>

      ${
        state.isDrillSubmitted
          ? `
        <div class="feedback-banner ${isCorrect ? 'ok' : 'bad'} animate-fadeIn">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
            <div style="display:flex;align-items:center;gap:0.45rem;font-weight:700;font-size:0.88rem;">
              ${icon(isCorrect ? 'checkCircle2' : 'helpCircle', 'icon')}
              <span>${isCorrect ? 'Xuất sắc! Bạn đã hoàn thành câu hội thoại rất tự nhiên.' : `Không sao đâu, cùng xem câu chuẩn là “${esc(drill.correctAnswer)}” và nghe lại để nhớ sâu hơn nhé!`}</span>
            </div>
            <button type="button" class="btn-outline" data-action="play-drill-pair">
              ${icon('volume2', 'icon-sm')}
              <span>Nghe trọn vẹn A &amp; B</span>
            </button>
          </div>
          <p style="margin:0.55rem 0 0;font-size:0.82rem;color:var(--ink-dark);">
            <strong style="color:var(--imperial-red);">Giải thích ngữ cảnh: </strong>${esc(drill.explanation)}
          </p>
        </div>
      `
          : ''
      }

      <div style="display:flex;align-items:center;justify-content:space-between;padding-top:0.5rem;border-top:1px solid rgba(139,30,31,0.1);flex-wrap:wrap;gap:0.5rem;">
        <div style="display:flex;gap:0.5rem;">
          ${
            drills.length > 1
              ? `<button type="button" class="btn-outline" data-action="prev-drill">← Câu trước</button>
                 <button type="button" class="btn-outline" data-action="next-drill">Câu tiếp theo →</button>`
              : ''
          }
        </div>
        ${
          state.isDrillSubmitted
            ? `<button type="button" class="btn-primary" data-action="reset-drill">Làm lại câu này</button>`
            : ''
        }
      </div>
    </div>
  `;
}

function renderLessonExercises(lesson, exercises) {
  let correctCount = 0;
  let answeredCount = 0;
  exercises.forEach((ex) => {
    if (state.submittedExercises[ex.id]) {
      answeredCount++;
      if (isExerciseCorrect(ex)) correctCount++;
    }
  });

  const filtered = exercises.filter((ex) => state.exerciseFilter === 'all' || ex.type === state.exerciseFilter);

  return `
    <div class="stack-md">
      ${renderInlineFrogCoach('Làm bài tập cùng Ếch Siêu Nhân nào! Trả lời đúng mình sẽ cười oai phong lầm liệt, còn sai là mình buồn xỉu đó nha!')}
      <div class="card card-padded stack-md">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;border-bottom:1px solid rgba(139,30,31,0.12);padding-bottom:0.85rem;">
          <div>
            <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <span class="badge-imperial font-calligraphy">Bài tập củng cố</span>
              <h3 class="font-serif-sc" style="margin:0;font-size:1.15rem;font-weight:700;color:var(--imperial-red);">
                Luyện tập toàn diện: ${esc(lesson.titleVi)}
              </h3>
            </div>
            <p style="margin:0.3rem 0 0;font-size:0.78rem;color:rgba(94,17,19,0.8);">
              Thực hành đa dạng dạng bài: Sắp xếp câu, điền từ, phán đoán đúng/sai và trắc nghiệm phản xạ.
            </p>
          </div>

          <div style="display:flex;align-items:center;gap:0.65rem;">
            <div style="display:flex;align-items:center;gap:0.45rem;padding:0.4rem 0.85rem;border-radius:0.75rem;background:var(--warm-cream);border:1px solid rgba(236,199,118,0.55);font-size:0.76rem;">
              ${icon('award', 'icon')}
              <span>Hoàn thành: <strong style="color:var(--imperial-red);">${answeredCount}/${exercises.length}</strong> • Đúng: <strong style="color:var(--emerald-text);">${correctCount}/${exercises.length}</strong></span>
            </div>
            <button type="button" class="btn-outline" title="Làm lại toàn bộ bài tập" data-action="reset-all-exercises">
              ${icon('rotateCcw', 'icon-sm')}
            </button>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:0.45rem;overflow-x:auto;font-size:0.75rem;">
          <span style="font-weight:700;color:var(--imperial-red);text-transform:uppercase;flex-shrink:0;">Dạng bài:</span>
          ${[
            ['all', `Tất cả (${exercises.length})`],
            ['reorder', `🧩 Sắp xếp câu (${exercises.filter((e) => e.type === 'reorder').length})`],
            ['fill_blank', `📝 Điền từ vào câu (${exercises.filter((e) => e.type === 'fill_blank').length})`],
            ['judge_grammar', `⚖️ Đúng/Sai ngữ pháp (${exercises.filter((e) => e.type === 'judge_grammar').length})`],
            ['choice', `🎯 Trắc nghiệm (${exercises.filter((e) => e.type === 'choice').length})`]
          ]
            .map(
              ([val, label]) => `
            <button type="button" class="jump-btn ${state.exerciseFilter === val ? 'active' : ''}"
              data-action="set-ex-filter" data-filter="${val}">
              ${label}
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      ${filtered
        .map((ex, idx) => {
          const isSub = !!state.submittedExercises[ex.id];
          const isRight = isExerciseCorrect(ex);
          const typeLabel =
            ex.type === 'reorder'
              ? '🧩 Sắp xếp câu (连词成句)'
              : ex.type === 'fill_blank'
              ? '📝 Điền từ vào chỗ trống (选词填空)'
              : ex.type === 'judge_grammar'
              ? '⚖️ Phán đoán đúng/sai (判断正误)'
              : '🎯 Trắc nghiệm phản xạ (综合选择)';

          let bodyHtml = '';
          if (ex.type === 'reorder' && ex.words) {
            const picked = state.reorderSelectedIndices[ex.id] || [];
            bodyHtml = `
              <div class="stack-md">
                <div class="reorder-target">
                  ${
                    picked.length === 0
                      ? `<span style="font-size:0.76rem;color:rgba(139,30,31,0.55);font-style:italic;">(Nhấp chọn các từ bên dưới theo thứ tự để ghép thành câu hoàn chỉnh...)</span>`
                      : picked
                          .map(
                            (wordIdx, orderIdx) => `
                        <button type="button" class="word-chip-picked" ${isSub ? 'disabled' : ''}
                          data-action="unpick-word" data-ex-id="${esc(ex.id)}" data-order-idx="${orderIdx}">
                          <span>${esc(ex.words[wordIdx])}</span>
                          ${!isSub ? icon('x', 'icon-sm') : ''}
                        </button>
                      `
                          )
                          .join('')
                  }
                </div>

                <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
                  ${ex.words
                    .map((w, wIdx) => {
                      const isPicked = picked.includes(wIdx);
                      return `
                      <button type="button" class="word-chip-pool" ${isSub || isPicked ? 'disabled' : ''}
                        data-action="pick-word" data-ex-id="${esc(ex.id)}" data-word-idx="${wIdx}">
                        ${esc(w)}
                      </button>
                    `;
                    })
                    .join('')}
                </div>

                ${
                  !isSub
                    ? `
                  <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
                    <button type="button" class="btn-primary" ${picked.length !== ex.words.length ? 'disabled' : ''}
                      data-action="submit-reorder" data-ex-id="${esc(ex.id)}">
                      Kiểm tra trật tự câu
                    </button>
                    ${
                      picked.length > 0
                        ? `<button type="button" class="btn-outline" data-action="clear-reorder" data-ex-id="${esc(ex.id)}">Xóa chọn lại</button>`
                        : ''
                    }
                  </div>
                `
                    : ''
                }
              </div>
            `;
          } else if ((ex.type === 'fill_blank' || ex.type === 'choice') && ex.options) {
            bodyHtml = `
              <div class="stack-md">
                <div style="padding:0.95rem;border-radius:var(--radius-xl);background:var(--warm-cream);border:1px solid rgba(139,30,31,0.14);">
                  <div class="font-serif-sc" style="font-size:1.3rem;font-weight:700;white-space:pre-line;line-height:1.55;">${esc(ex.questionText)}</div>
                  ${ex.pinyinText ? `<div class="pinyin-text" style="white-space:pre-line;line-height:1.5;">${esc(ex.pinyinText)}</div>` : ''}
                </div>

                <div class="options-grid-2">
                  ${ex.options
                    .map((opt) => {
                      const isSel = state.choiceAnswers[ex.id] === opt;
                      const isAns = opt === ex.correctAnswer;
                      let cls = '';
                      if (isSub) {
                        if (isAns) cls = 'opt-correct';
                        else if (isSel) cls = 'opt-wrong';
                        else cls = 'opt-dim';
                      }
                      return `
                      <button type="button" class="option-btn ${cls}" ${isSub ? 'disabled' : ''}
                        data-action="answer-ex-choice" data-ex-id="${esc(ex.id)}" data-opt="${esc(opt)}">
                        <span class="font-serif-sc" style="font-size:1.1rem;font-weight:700;">${esc(opt)}</span>
                        ${isSub && isAns ? icon('check', 'icon') : ''}
                        ${isSub && isSel && !isAns ? icon('x', 'icon') : ''}
                      </button>
                    `;
                    })
                    .join('')}
                </div>
              </div>
            `;
          } else if (ex.type === 'judge_grammar') {
            const jAns = state.judgeAnswers[ex.id];
            bodyHtml = `
              <div class="stack-md">
                <div style="padding:0.95rem;border-radius:var(--radius-xl);background:var(--warm-cream);border:1px solid rgba(139,30,31,0.14);">
                  <div class="font-serif-sc" style="font-size:1.45rem;font-weight:700;color:var(--imperial-red);">${esc(ex.judgeSentence)}</div>
                  ${ex.judgePinyin ? `<div class="pinyin-text">${esc(ex.judgePinyin)}</div>` : ''}
                  ${ex.judgeMeaning ? `<div class="vi-text">Ý nghĩa theo đề bài: ${esc(ex.judgeMeaning)}</div>` : ''}
                </div>

                <div style="display:flex;gap:0.75rem;flex-wrap:wrap;max-width:28rem;">
                  <button type="button" class="btn-tf ${isSub ? (ex.isGrammarCorrect === true ? 'ans-correct' : jAns === true ? 'ans-wrong' : 'ans-dim') : 'true-idle'}"
                    style="flex:1;justify-content:center;padding:0.75rem 1rem;" ${isSub ? 'disabled' : ''}
                    data-action="answer-ex-judge" data-ex-id="${esc(ex.id)}" data-val="true">
                    ${icon('check', 'icon-sm')}
                    <span>✓ Đúng ngữ pháp</span>
                  </button>
                  <button type="button" class="btn-tf ${isSub ? (ex.isGrammarCorrect === false ? 'ans-correct' : jAns === false ? 'ans-wrong' : 'ans-dim') : 'false-idle'}"
                    style="flex:1;justify-content:center;padding:0.75rem 1rem;" ${isSub ? 'disabled' : ''}
                    data-action="answer-ex-judge" data-ex-id="${esc(ex.id)}" data-val="false">
                    ${icon('x', 'icon-sm')}
                    <span>✗ Sai ngữ pháp</span>
                  </button>
                </div>
              </div>
            `;
          }

          return `
          <article class="card card-padded stack-md">
            <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(139,30,31,0.1);padding-bottom:0.75rem;flex-wrap:wrap;gap:0.5rem;">
              <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
                <span style="display:inline-flex;align-items:center;justify-content:center;padding:0.22rem 0.7rem;border-radius:9999px;background:var(--imperial-red);color:#FFFDF9;font-size:0.76rem;font-weight:800;letter-spacing:0.01em;">
                  Câu ${idx + 1}
                </span>
                <span style="padding:0.2rem 0.65rem;border-radius:9999px;background:var(--warm-cream);border:1px solid rgba(139,30,31,0.2);font-size:0.7rem;font-weight:700;color:var(--imperial-red);">
                  ${typeLabel}
                </span>
                <h4 class="font-serif-sc" style="margin:0;font-size:1.05rem;font-weight:700;">${esc(ex.title)}</h4>
              </div>
              <span style="font-size:0.78rem;color:var(--imperial-red);font-weight:700;">Câu ${idx + 1} / ${filtered.length}</span>
            </div>

            <p style="margin:0;font-size:0.84rem;color:rgba(94,17,19,0.9);font-style:italic;">${esc(ex.instruction)}</p>
            ${bodyHtml}

            ${
              isSub
                ? `
              <div class="feedback-banner ${isRight ? 'ok' : 'bad'} animate-fadeIn">
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
                  <div style="display:flex;align-items:center;gap:0.45rem;font-weight:700;font-size:0.86rem;">
                    ${icon(isRight ? 'checkCircle2' : 'helpCircle', 'icon')}
                    <span>${isRight ? 'Rất giỏi! Bạn đã nắm vững cấu trúc bài học rồi đấy.' : 'Gần đúng rồi! Mình cùng xem lại câu chuẩn thật chậm để nhớ lâu hơn nhé:'}</span>
                  </div>
                  <button type="button" class="btn-outline" data-action="speak-text" data-text="${esc(ex.fullSentence)}">
                    ${icon('volume2', 'icon-sm')}
                    <span>Nghe giọng đọc câu chuẩn</span>
                  </button>
                </div>

                <div style="background:rgba(255,255,255,0.92);padding:0.85rem;border-radius:0.55rem;border:1px solid rgba(139,30,31,0.14);margin-top:0.65rem;">
                  <div class="font-serif-sc" style="font-size:1.2rem;font-weight:700;color:var(--ink-dark);">${esc(ex.fullSentence)}</div>
                  <div class="pinyin-text">${esc(ex.fullPinyin)}</div>
                  <div class="vi-text">Dịch nghĩa: ${esc(ex.vietnameseMeaning)}</div>
                </div>

                <p style="margin:0.65rem 0 0;font-size:0.82rem;color:var(--ink-dark);line-height:1.55;">
                  <strong style="color:var(--imperial-red);">💡 Giải thích ngữ pháp &amp; quy tắc: </strong>${esc(ex.explanation)}
                </p>

                <div style="display:flex;justify-content:flex-end;margin-top:0.5rem;">
                  <button type="button" class="btn-outline" data-action="retry-ex" data-ex-id="${esc(ex.id)}">Làm lại bài này</button>
                </div>
              </div>
            `
                : ''
            }
          </article>
        `;
        })
        .join('')}
    </div>
  `;
}

function isExerciseCorrect(ex) {
  if (ex.type === 'reorder') {
    const picked = state.reorderSelectedIndices[ex.id] || [];
    const joined = picked.map((i) => ex.words[i]).join('');
    if (joined === ex.correctOrder.join('')) return true;
    if (Array.isArray(ex.altCorrectOrders)) {
      return ex.altCorrectOrders.some((alt) => joined === alt.join(''));
    }
    return false;
  }
  if (ex.type === 'judge_grammar') {
    return state.judgeAnswers[ex.id] === ex.isGrammarCorrect;
  }
  return state.choiceAnswers[ex.id] === ex.correctAnswer;
}

// ============================================================================
// RENDER: TAB 2 — AI TIỂU NGỮ CALL (HOÀNG TỬ BÉ)
// ============================================================================
function renderCallDynamicPanel(topic) {
  if (state.callState === 'idle') {
    return `
      <div class="lp-panel-card stack-md">
        <div class="lp-situation-box">
          <div class="lp-situation-label">Tình huống luyện nói · Bài ${topic.lessonId} / ${CALL_TOPICS.length}</div>
          <h4 class="font-serif-sc lp-situation-title">${esc(topic.title)} · ${esc(topic.titleCn)}</h4>
          <p class="lp-situation-desc">“${esc(topic.situation)}”</p>
          ${
            topic.keyWords && topic.keyWords.length > 0
              ? `<div class="lp-keywords-wrap">
                  <span class="lp-keywords-label">Từ khóa trọng tâm:</span>
                  <div class="lp-keywords-list">
                    ${topic.keyWords.map((kw) => `<span class="lp-keyword-item font-serif-sc">${esc(kw)}</span>`).join('')}
                  </div>
                </div>`
              : ''
          }
        </div>

        <div class="stack-sm">
          <button type="button" class="btn-call-start" data-action="start-call">
            ${icon('phone', 'icon-lg', true)}
            <span>Bắt đầu gọi điện cho Tiểu Ngữ</span>
          </button>

          <button type="button" class="lp-autorec-toggle ${state.autoRecordCall ? 'is-on' : ''}" data-action="toggle-auto-record">
            <span class="lp-autorec-dot" aria-hidden="true"></span>
            <span class="lp-autorec-text">
              <strong>${state.autoRecordCall ? 'Đang bật tự động ghi âm cuộc trò chuyện' : 'Tự động ghi âm cuộc trò chuyện (đang tắt)'}</strong>
              <small>Ghi cả giọng Tiểu Ngữ &amp; giọng bạn • Tải audio hoặc lấy link lưu tối thiểu 72 giờ</small>
            </span>
          </button>

          <button
            type="button"
            class="lp-demo-greet-btn"
            data-action="lp-demo-greeting"
            data-text="${esc(topic.openingMessage.chinese)}"
            data-pinyin="${esc(topic.openingMessage.pinyin)}"
          >
            ${icon('volume2', 'icon-sm')}
            <span>Nghe thử Tiểu Ngữ chào hỏi &amp; xem khẩu hình</span>
          </button>
        </div>
      </div>
    `;
  }

  if (state.callState === 'ringing') {
    return `
      <div class="lp-panel-card lp-ringing-card">
        <div class="lp-ring-icon-wrap">${icon('phoneCall', 'icon-lg')}</div>
        <p class="lp-ring-title">Đang kết nối tới Tiểu Ngữ...</p>
        <p class="lp-ring-sub">Tiểu Ngữ đang mỉm cười đón bạn &amp; chuẩn bị sẵn micro</p>
      </div>
    `;
  }

  if (state.callState === 'connected') {
    return `
      <div class="lp-connected-panel stack-md">
        <div id="call-chat-scroll" class="chat-scroll">
          ${state.callMessages
            .map(
              (m) => `
            <div class="chat-bubble ${m.sender}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
                <span style="font-size:0.7rem;font-weight:700;opacity:0.8;">
                  ${m.sender === 'xiaoyu' ? 'Tiểu Ngữ · 小语' : 'Bạn · 你'}
                </span>
                ${
                  m.sender === 'xiaoyu'
                    ? `<button type="button" class="lp-replay-btn" title="Nghe lại và xem khẩu hình"
                        data-action="speak-xiaoyu-msg"
                        data-text="${esc(m.chinese)}"
                        data-pinyin="${esc(m.pinyin || '')}">
                        ${icon('volume2', 'icon-sm')}
                        <span>Nghe &amp; xem khẩu hình</span>
                      </button>`
                    : ''
                }
              </div>
              <div class="font-serif-sc" style="font-size:1.05rem;font-weight:700;margin-top:0.25rem;">${esc(m.chinese)}</div>
              ${m.pinyin ? `<div style="font-size:0.77rem;color:var(--palace-gold);font-weight:600;margin-top:0.15rem;">${esc(m.pinyin)}</div>` : ''}
              ${m.vietnamese ? `<div style="font-size:0.75rem;opacity:0.84;font-style:italic;margin-top:0.1rem;">${esc(m.vietnamese)}</div>` : ''}
            </div>
          `
            )
            .join('')}
        </div>

        ${
          state.coachingTip
            ? `<div class="lp-coaching-box">
                <span style="color:var(--imperial-red);margin-top:2px;flex-shrink:0;">${icon('sparkles', 'icon-sm')}</span>
                <div><strong style="color:var(--imperial-red);">Hướng dẫn nhẹ nhàng từ Tiểu Ngữ: </strong><span>${esc(state.coachingTip)}</span></div>
              </div>`
            : ''
        }

        ${
          state.interimSpeech
            ? `<div class="lp-live-box">
                <div class="lp-live-label">Tiểu Ngữ đang chăm chú lắng nghe bạn nói:</div>
                <div id="lp-live-transcript-text" class="lp-live-transcript font-serif-sc">“${esc(state.interimSpeech)}”</div>
                <div class="lp-patient-note">Cứ nói hết câu tự nhiên nhé — sau khi bạn nói xong, Tiểu Ngữ sẽ đợi 3 giây chắc chắn bạn không nói thêm gì mới trả lời!</div>
                <div class="lp-live-actions">
                  <button type="button" class="lp-live-send-btn" data-action="commit-call-speech">
                    ${icon('send', 'icon-sm')}
                    <span>Gửi ngay</span>
                  </button>
                  <button type="button" class="lp-live-clear-btn" data-action="clear-call-speech">
                    ${icon('refreshCw', 'icon-sm')}
                    <span>Nói lại</span>
                  </button>
                </div>
              </div>`
            : ''
        }
        ${state.callMicError ? `<div class="lp-error-banner">${esc(state.callMicError)}</div>` : ''}

        <form id="call-text-form" class="lp-text-input-row">
          <input
            id="call-text-input"
            type="text"
            class="lp-text-input"
            value="${esc(state.callTextInput)}"
            placeholder="${
              state.pendingCorrection
                ? 'Nói hoặc gõ “对 / dui / đúng” để xác nhận, hoặc gõ lại câu bạn muốn nói...'
                : 'Hoặc gõ câu trả lời tiếng Trung tại đây nếu bạn muốn luyện viết...'
            }"
            autocomplete="off"
          />
          <button type="submit" class="lp-text-send-btn" title="Gửi câu trả lời">
            ${icon('send', 'icon-sm')}
            <span>Gửi</span>
          </button>
        </form>

        <div class="lp-call-controls">
          <button type="button" class="btn-round-ctrl ${state.isCallListening ? 'is-recording' : 'is-mic-idle'}" data-action="toggle-call-mic"
            title="${state.isCallListening ? 'Tạm tắt Micro' : 'Bật Micro để trả lời trực tiếp'}">
            ${icon(state.isCallListening ? 'mic' : 'micOff', 'icon-lg')}
          </button>
          <span id="lp-mic-hint-text" class="lp-mic-hint">
            ${
              state.isXiaoYuSpeaking
                ? 'Tiểu Ngữ đang nói... nghe xong Micro tự bật ngay (hoặc nhấn Micro để nói xen luôn)'
                : state.isCallListening
                  ? state.isUserSpeaking || state.interimSpeech
                    ? 'Tiểu Ngữ đang chăm chú lắng nghe bạn nói… (đợi 3 giây sau khi bạn nói xong mới trả lời)'
                    : state.pendingCorrection
                      ? 'Micro đang mở — nếu đúng ý bạn, nói “对” (duì) nhé'
                      : 'Micro đang mở sẵn — hãy tự suy nghĩ và trả lời nhé (sau 6 giây chưa trả lời, Tiểu Ngữ sẽ hướng dẫn nhẹ)'
                  : 'Micro đang tạm nghỉ — nhấn biểu tượng Micro để nói hoặc gõ câu trả lời bên trên'
            }
          </span>
          <button type="button" class="btn-round-ctrl ${state.isCallRecording ? 'is-rec-active' : 'is-rec-idle'}" data-action="toggle-call-recording"
            title="${state.isCallRecording ? 'Dừng ghi âm & lưu audio + link 72h' : 'Bắt đầu ghi âm cuộc trò chuyện'}">
            ${icon(state.isCallRecording ? 'square' : 'disc', 'icon')}
          </button>
          <button type="button" class="btn-round-ctrl is-hangup" data-action="end-call" title="Gác máy">
            ${icon('phoneOff', 'icon-lg', true)}
          </button>
        </div>

        ${renderLatestRecordingBox({ compact: true })}
      </div>
    `;
  }

  const nextTopic = CALL_TOPICS.find((t) => t.lessonId === topic.lessonId + 1);
  return `
    <div class="lp-panel-card stack-md" style="text-align:center;">
      <div class="lp-situation-box">
        <p class="font-calligraphy" style="margin:0;font-size:1.7rem;color:#FBCFE8;">如意吉祥</p>
        <p style="margin:0.35rem 0 0;font-size:0.98rem;font-weight:700;color:#FFFDF9;">Cuộc gọi ${esc(topic.title)} đã hoàn thành</p>
        <p style="margin:0.25rem 0 0;font-size:0.8rem;color:#FBCFE8;">Thời lượng đàm thoại: ${formatTime(state.callDuration)}</p>
        <p style="margin:0.55rem 0 0;font-size:0.78rem;color:#FCE7F3;font-style:italic;line-height:1.5;">
          “好好学习，天天向上” — Tiểu Ngữ rất vui được trò chuyện cùng bạn!
        </p>
      </div>

      ${renderLatestRecordingBox({ compact: false })}

      <div class="stack-sm">
        <button type="button" class="btn-call-start" data-action="start-call">
          ${icon('phoneCall', 'icon')}
          <span>Gọi lại cho Tiểu Ngữ</span>
        </button>
        ${
          nextTopic
            ? `<button type="button" class="lp-demo-greet-btn" data-action="select-call-topic" data-topic-id="${esc(nextTopic.id)}">
                ${icon('chevronRight', 'icon-sm')}
                <span>Luyện tiếp ${esc(nextTopic.title)} (${esc(nextTopic.titleCn)})</span>
              </button>`
            : ''
        }
      </div>
    </div>
  `;
}

function renderLatestRecordingBox({ compact = false } = {}) {
  const rec = state.latestCallRecording;
  if (!rec && !state.callRecordingUploading && !state.callRecordingError) return '';

  const recKey = rec?.id || 'latest';
  const isCopied = state.copiedRecordingId === recKey;
  const audioSrc = rec?.localUrl || rec?.audioUrl || '';
  const dlSrc = rec?.downloadUrl || rec?.localUrl || '';

  return `
    <div class="lp-rec-card ${compact ? 'is-compact' : ''}">
      <div class="lp-rec-head">
        <div class="lp-rec-title-wrap">
          <span class="lp-rec-badge">${icon('disc', 'icon-sm')}<span>Bản ghi âm cuộc trò chuyện</span></span>
          ${
            rec
              ? `<span class="lp-rec-meta">${formatTime(rec.durationSeconds || 0)}${rec.sizeBytes ? ` • ${formatFileSize(rec.sizeBytes)}` : ''}</span>`
              : ''
          }
        </div>
        ${
          rec?.expiresAt
            ? `<span class="lp-rec-ttl-tag">Lưu tối thiểu 72h • Còn ~${formatRemainingHours(rec.expiresAt)}</span>`
            : ''
        }
      </div>

      ${
        audioSrc
          ? `<div class="lp-rec-player-wrap">
              <audio controls preload="metadata" src="${esc(audioSrc)}" class="lp-rec-audio"></audio>
            </div>`
          : ''
      }

      ${
        rec && !rec.micCaptured
          ? `<p class="lp-rec-note">Ghi chú: Trình duyệt chưa cấp quyền micro nên bản ghi hiện chỉ lưu giọng của Tiểu Ngữ.</p>`
          : ''
      }

      ${
        state.callRecordingUploading
          ? `<div class="lp-rec-uploading">
              <span class="animate-spin" style="display:flex;">${icon('refreshCw', 'icon-sm')}</span>
              <span>Đang tạo đường link chia sẻ lưu giữ tối thiểu 72 giờ...</span>
            </div>`
          : ''
      }

      ${
        state.callRecordingError
          ? `<div class="lp-rec-warn">
              <span>${esc(state.callRecordingError)}</span>
              ${
                lastRecordedBlob && rec && !rec.shareUrl
                  ? `<button type="button" class="lp-rec-retry-btn" data-action="retry-upload-recording">Thử tạo link lại</button>`
                  : ''
              }
            </div>`
          : ''
      }

      ${
        rec?.shareUrl
          ? `<div class="lp-rec-link-box">
              <input type="text" readonly class="lp-rec-link-input" value="${esc(rec.shareUrl)}" aria-label="Đường link ghi âm lưu giữ 72 giờ" />
              <button type="button" class="lp-rec-copy-btn ${isCopied ? 'is-copied' : ''}" data-action="copy-recording-link" data-url="${esc(rec.shareUrl)}" data-rec-key="${esc(recKey)}">
                ${icon(isCopied ? 'check' : 'copy', 'icon-sm')}
                <span>${isCopied ? 'Đã sao chép!' : 'Sao chép link'}</span>
              </button>
            </div>`
          : ''
      }

      ${
        rec
          ? `<div class="lp-rec-actions">
              <button type="button" class="lp-rec-dl-btn" data-action="download-recording" data-url="${esc(dlSrc)}" data-filename="${esc(rec.fileName || 'TieuNgu_GhiAm.webm')}">
                ${icon('download', 'icon-sm')}
                <span>Tải file audio (${esc((rec.ext || 'webm').toUpperCase())})</span>
              </button>
              ${
                rec.shareUrl
                  ? `<a class="lp-rec-open-btn" href="${esc(rec.shareUrl)}" target="_blank" rel="noopener noreferrer">
                      ${icon('link', 'icon-sm')}
                      <span>Mở trang link 72h</span>
                    </a>`
                  : ''
              }
            </div>
            <p class="lp-rec-expiry-foot">
              Link và audio được lưu giữ <strong>tối thiểu 72 giờ</strong> (đến ${esc(formatExpiryVietnamese(rec.expiresAt))}).
            </p>`
          : ''
      }
    </div>
  `;
}

function renderCallRecordingsHistory() {
  const now = Date.now();
  const list = (state.savedCallRecordings || []).filter((r) => !r.expiresAt || r.expiresAt > now);
  if (list.length === 0) return '';

  return `
    <section class="card card-padded lp-history-card stack-md">
      <div class="lp-history-head">
        <div>
          <span class="badge-blush">${icon('disc', 'icon-sm')}<span>Lưu trữ tối thiểu 72 giờ</span></span>
          <h3 class="font-serif-sc lp-history-title">Bản ghi âm cuộc trò chuyện gần đây (${list.length})</h3>
          <p class="lp-history-sub">Bạn có thể nghe lại, tải file audio về máy hoặc sao chép link gửi cho giáo viên / bạn bè trong vòng 72 giờ.</p>
        </div>
      </div>

      <div class="lp-history-list">
        ${list
          .map((item) => {
            const isCopied = state.copiedRecordingId === item.id;
            const createdStr = formatExpiryVietnamese(item.createdAt);
            const expiresStr = formatExpiryVietnamese(item.expiresAt);
            return `
            <article class="lp-history-item">
              <div class="lp-history-item-top">
                <div>
                  <div class="font-serif-sc lp-history-item-title">${esc(item.lessonTitle)} ${item.lessonTitleCn ? `· ${esc(item.lessonTitleCn)}` : ''}</div>
                  <div class="lp-history-item-meta">
                    Ghi lúc ${esc(createdStr)} • Thời lượng ${formatTime(item.durationSeconds || 0)}${item.sizeBytes ? ` • ${formatFileSize(item.sizeBytes)}` : ''} • Còn ~${formatRemainingHours(item.expiresAt)} (đến ${esc(expiresStr)})
                  </div>
                </div>
                <button type="button" class="lp-history-del-btn" title="Xóa khỏi danh sách hiển thị" data-action="remove-recording-history" data-rec-id="${esc(item.id)}">
                  ${icon('trash2', 'icon-sm')}
                </button>
              </div>

              <audio controls preload="none" src="${esc(item.audioUrl)}" class="lp-rec-audio"></audio>

              <div class="lp-history-item-actions">
                <button type="button" class="lp-rec-dl-btn" data-action="download-recording" data-url="${esc(item.downloadUrl)}" data-filename="${esc(item.fileName || `TieuNgu_Bai${item.lessonId}.webm`)}">
                  ${icon('download', 'icon-sm')}
                  <span>Tải audio</span>
                </button>
                <button type="button" class="lp-rec-copy-btn ${isCopied ? 'is-copied' : ''}" data-action="copy-recording-link" data-url="${esc(item.shareUrl)}" data-rec-key="${esc(item.id)}">
                  ${icon(isCopied ? 'check' : 'copy', 'icon-sm')}
                  <span>${isCopied ? 'Đã sao chép link!' : 'Sao chép link 72h'}</span>
                </button>
                <a class="lp-rec-open-btn" href="${esc(item.shareUrl)}" target="_blank" rel="noopener noreferrer">
                  ${icon('link', 'icon-sm')}
                  <span>Xem link</span>
                </a>
              </div>
            </article>
          `;
          })
          .join('')}
      </div>
    </section>
  `;
}

function selectCallTopic(topicId) {
  const topic = CALL_TOPICS.find((t) => t.id === topicId);
  if (!topic) return;

  stopSpeech();
  stopCallListening(true);
  if (state.isCallRecording) {
    const prevTopic = CALL_TOPICS.find((t) => t.id === state.callTopicId) || topic;
    stopAndSaveCallRecording(prevTopic, [...state.callMessages]);
  }
  if (callTimer) clearInterval(callTimer);

  state.callTopicId = topic.id;
  state.callState = 'idle';
  state.callDuration = 0;
  state.callTurnIndex = 0;
  state.callMessages = [];
  state.suggestedReplies = [];
  state.pendingCorrection = null;
  state.callTextInput = '';
  state.coachingTip = '';
  state.interimSpeech = '';
  state.callMicError = '';
  state.isAiThinking = false;
  state.isXiaoYuSpeaking = false;

  const durationDisp = document.getElementById('call-duration-display');
  if (durationDisp) durationDisp.textContent = formatTime(0);

  playChime('click');
  littlePrince.setExpression('smile');
  if (topic?.openingMessage?.chinese) {
    prefetchXiaoYuVoice(topic.openingMessage.chinese, { voiceName: 'Zephyr', rate: state.audioSpeed });
  }
  updateCallDynamicPanel();
}

function bindCallTextForm() {
  const form = document.getElementById('call-text-form');
  const input = document.getElementById('call-text-input');
  if (input) {
    input.addEventListener('input', (e) => {
      state.callTextInput = e.target.value;
    });
  }
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (input ? input.value : state.callTextInput).trim();
      if (!val) return;
      state.callTextInput = '';
      if (input) input.value = '';
      sendCallMessage(val, { fromSuggestion: false });
    });
  }
}

function updateCallDynamicPanel() {
  const topic = CALL_TOPICS.find((t) => t.id === state.callTopicId) || CALL_TOPICS[0];
  const panel = document.getElementById('call-dynamic-panel');
  if (!panel) {
    render();
    return;
  }
  panel.innerHTML = renderCallDynamicPanel(topic);
  bindCallTextForm();

  const statusText = document.getElementById('call-status-text');
  if (statusText) {
    statusText.textContent =
      state.callState === 'connected'
        ? 'ĐANG KẾT NỐI TRỰC TIẾP'
        : state.callState === 'ringing'
          ? 'ĐANG ĐỔ CHUÔNG'
          : state.callState === 'ended'
            ? 'ĐÃ KẾT THÚC'
            : 'SẴN SÀNG TRÒ CHUYỆN';
  }

  const callSelect = document.getElementById('select-call-topic');
  if (callSelect) {
    callSelect.value = topic.id;
  }

  const lessonCounter = document.getElementById('call-lesson-counter');
  if (lessonCounter) {
    lessonCounter.textContent = `Đang chọn: ${topic.title} (${topic.titleCn})`;
  }

  document.querySelectorAll('.call-lesson-pill').forEach((btn) => {
    const isActive = btn.dataset.topicId === topic.id;
    btn.classList.toggle('active', isActive);
  });

  const topicSub = document.getElementById('call-topic-subtitle');
  if (topicSub) {
    topicSub.textContent = `${topic.title} • ${topic.titleCn}`;
  }

  const chatScroll = document.getElementById('call-chat-scroll');
  if (chatScroll) {
    chatScroll.scrollTop = chatScroll.scrollHeight;
  }
}

function renderCallTab() {
  const topic = CALL_TOPICS.find((t) => t.id === state.callTopicId) || CALL_TOPICS[0];

  const headerCard = `
    <section class="card card-padded" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.25rem;">
      <div style="max-width:38rem;">
        <span class="badge-blush">${icon('sparkles', 'icon-sm')}<span>AI Tiểu Ngữ • 15 Bài Học HSK 1</span></span>
        <h2 class="font-serif-sc" style="margin:0.5rem 0 0;font-size:1.65rem;font-weight:700;color:var(--imperial-red);">
          AI小语: Gọi điện luyện nói 15 bài HSK 1
        </h2>
        <p style="margin:0.4rem 0 0;font-size:0.84rem;color:rgba(94,17,19,0.84);line-height:1.6;">
          Chọn bất kỳ bài học nào từ Bài 1 đến Bài 15 để gọi điện trực tiếp cho Tiểu Ngữ (小语) với giọng đọc chuẩn Bắc Kinh và khẩu hình miệng mô phỏng theo từng âm tiết.
        </p>
      </div>

      <div style="position:relative;min-width:17.5rem;">
        <select id="select-call-topic"
          style="width:100%;appearance:none;background:var(--warm-cream);border:1px solid rgba(139,30,31,0.22);border-radius:0.75rem;padding:0.65rem 2.25rem 0.65rem 1rem;font-size:0.82rem;font-weight:600;color:var(--imperial-red-deep);cursor:pointer;">
          ${CALL_TOPICS.map(
            (t) => `<option value="${esc(t.id)}" ${t.id === state.callTopicId ? 'selected' : ''}>${esc(t.title)} (${esc(t.titleCn)})</option>`
          ).join('')}
        </select>
        <span style="position:absolute;right:0.75rem;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--imperial-red);display:flex;">
          ${icon('chevronDown', 'icon')}
        </span>
      </div>
    </section>
  `;

  const callLessonStrip = `
    <section class="lesson-strip-card">
      <div class="lesson-strip-head">
        <span style="font-weight:700;color:var(--imperial-red);text-transform:uppercase;letter-spacing:0.05em;">
          Chọn bài gọi cho Tiểu Ngữ (15 bài HSK 1):
        </span>
        <span id="call-lesson-counter" style="color:rgba(139,30,31,0.78);font-weight:600;">
          Đang chọn: ${esc(topic.title)} (${esc(topic.titleCn)})
        </span>
      </div>
      <div class="lesson-strip-scroll">
        ${CALL_TOPICS.map(
          (t) => `
          <button type="button" class="lesson-pill call-lesson-pill ${t.id === state.callTopicId ? 'active' : ''}"
            data-action="select-call-topic" data-topic-id="${esc(t.id)}" title="${esc(t.title)}">
            <div style="font-size:0.7rem;font-weight:700;">Bài ${t.lessonId}</div>
            <div class="font-serif-sc" style="margin-top:2px;">${esc(t.titleCn)}</div>
          </button>
        `
        ).join('')}
      </div>
    </section>
  `;

  return `
    <div class="section-stack animate-fadeIn">
      ${headerCard}
      ${callLessonStrip}
      <section class="call-phone-shell lp-call-shell">
        <div class="call-topbar">
          <div style="display:flex;align-items:center;gap:0.55rem;">
            <span style="color:#FBCFE8;display:flex;">${icon('sparkles', 'icon-sm')}</span>
            <span id="call-status-text" style="font-size:0.75rem;font-weight:700;color:#F9EAEF;letter-spacing:0.06em;">
              ${
                state.callState === 'connected'
                  ? 'ĐANG KẾT NỐI TRỰC TIẾP'
                  : state.callState === 'ringing'
                    ? 'ĐANG ĐỔ CHUÔNG'
                    : state.callState === 'ended'
                      ? 'ĐÃ KẾT THÚC'
                      : 'SẴN SÀNG TRÒ CHUYỆN'
              }
            </span>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
            <span id="call-rec-topbar-badge" class="call-rec-pill ${state.isCallRecording ? '' : 'hidden'}">
              <span class="call-rec-dot"></span>
              <span>Ghi âm</span>
              <span id="call-rec-topbar-time">${formatTime(state.callRecordingSeconds)}</span>
            </span>
            <div style="display:flex;align-items:center;gap:0.4rem;font-size:0.76rem;font-family:monospace;background:rgba(249,234,239,0.14);border:1px solid rgba(242,199,212,0.34);padding:0.25rem 0.75rem;border-radius:0.5rem;">
              <span style="color:#FBCFE8;display:flex;">${icon('clock', 'icon-sm')}</span>
              <span id="call-duration-display">${formatTime(state.callDuration)}</span>
            </div>
          </div>
        </div>

        <div class="lp-studio-grid">
          <!-- Left Zone: Interactive Character Stage & Mouth-Shape Practice -->
          <div class="lp-character-column">
            ${renderLittlePrinceStageMarkup(state.lpSceneId)}

            <div class="lp-identity-bar">
              <div>
                <h3 class="font-serif-sc lp-identity-name">AI 小语 (Tiểu Ngữ)</h3>
                <p id="call-topic-subtitle" class="lp-identity-topic">${esc(topic.title)} • ${esc(topic.titleCn)}</p>
              </div>
              <span class="font-calligraphy lp-identity-slogan">“好好学习，天天向上”</span>
            </div>

            <!-- Mouth-Shape Practice Deck -->
            <div class="lp-control-deck">
              <div class="lp-deck-row">
                <span class="lp-deck-label">Thử khẩu hình phát âm (Chạm để nghe &amp; quan sát miệng)</span>
              </div>
              <div class="lp-viseme-grid">
                ${VISEME_PRACTICE_ITEMS.map(
                  (v) => `
                  <button
                    type="button"
                    class="lp-viseme-btn"
                    data-action="lp-preview-viseme"
                    data-viseme="${v.key}"
                    data-cn="${esc(v.cn)}"
                    data-pinyin="${esc(v.pinyin)}"
                    title="Nghe mẫu ${esc(v.cn)} (${esc(v.pinyin)}) - ${esc(v.hint)}"
                  >
                    <span class="lp-viseme-key">${esc(v.label)}</span>
                    <span class="lp-viseme-hint">${esc(v.hint)}</span>
                  </button>
                `
                ).join('')}
              </div>
            </div>
          </div>

          <!-- Right Zone: Call Dialogue, Coaching & Controls -->
          <div id="call-dynamic-panel" class="lp-dialogue-column">
            ${renderCallDynamicPanel(topic)}
          </div>
        </div>
      </section>

      <div id="call-recordings-history-slot">
        ${renderCallRecordingsHistory()}
      </div>
    </div>
  `;
}

// ============================================================================
// RENDER: TAB 3 — THEMED SPEAKING (LUYỆN NÓI 5 CHỦ ĐỀ: VIDEO + HỘI THOẠI + BÀI NÓI CÁ NHÂN)
// ============================================================================
function renderSpeakingPracticeBody(topic) {
  const questions = topic.dialogueQuestions || [];
  const answeredCount = questions.filter((q) => {
    const a = state.speakingDialogueAnswers[q.id];
    return a && ((a.transcript && a.transcript.trim()) || a.audioUrl);
  }).length;

  const modeBar = `
    <div class="sp-mode-bar">
      <div class="subtabs-bar" style="margin:0;">
        <button type="button" class="subtab-btn ${state.speakingSubTab === 'dialogue' ? 'active' : ''}"
          data-action="set-speaking-subtab" data-subtab="dialogue">
          ${icon('messageSquare', 'icon-sm')}
          <span>Phần 1: Hoàn thành hội thoại (${answeredCount}/${questions.length})</span>
        </button>
        <button type="button" class="subtab-btn ${state.speakingSubTab === 'monologue' ? 'active' : ''}"
          data-action="set-speaking-subtab" data-subtab="monologue">
          ${icon('award', 'icon-sm')}
          <span>Phần 2: Luyện nói cá nhân (${esc(topic.monologue.titleCn)})</span>
        </button>
      </div>

      <div class="sp-toggle-group">
        <button type="button" class="sp-toggle-btn ${state.speakingShowPinyin ? 'is-on' : ''}"
          data-action="toggle-speaking-pinyin">
          ${icon(state.speakingShowPinyin ? 'eye' : 'eyeOff', 'icon-sm')}
          <span>${state.speakingShowPinyin ? 'Đang hiện Phiên âm' : 'Đã ẩn Phiên âm'}</span>
        </button>
        <button type="button" class="sp-toggle-btn ${state.speakingShowVi ? 'is-on' : ''}"
          data-action="toggle-speaking-vi">
          ${icon(state.speakingShowVi ? 'eye' : 'eyeOff', 'icon-sm')}
          <span>${state.speakingShowVi ? 'Đang hiện Nghĩa Việt' : 'Đã ẩn Nghĩa Việt'}</span>
        </button>
      </div>
    </div>
  `;

  if (state.speakingSubTab === 'dialogue') {
    const pct = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;
    return `
      <div class="stack-md">
        ${modeBar}

        <div class="sp-qa-progress">
          <div>
            <strong style="color:var(--imperial-red);">Hoàn thành hội thoại — ${esc(topic.titleVi)}</strong>
            <span style="margin-left:0.5rem;font-size:0.78rem;color:rgba(94,17,19,0.78);">
              Nghe từng câu hỏi và nhấn ghi âm câu trả lời của riêng bạn bằng tiếng Trung.
            </span>
          </div>
          <div style="display:flex;align-items:center;gap:0.65rem;">
            <span class="badge-imperial" style="font-size:0.74rem;">${answeredCount} / ${questions.length} câu (${pct}%)</span>
            <button type="button" class="btn-outline" style="padding:0.35rem 0.7rem;font-size:0.74rem;"
              data-action="play-speaking-all-questions">
              ${icon('volume2', 'icon-sm')}
              <span>Nghe toàn bộ câu hỏi</span>
            </button>
          </div>
        </div>

        <div class="stack-sm">
          ${questions
            .map((q, idx) => {
              const ans = state.speakingDialogueAnswers[q.id] || {};
              const isRec = state.speakingRecordingQId === q.id;
              const isHintOpen = Boolean(state.speakingOpenHintIds[q.id]);
              const hasAnswer = Boolean((ans.transcript && ans.transcript.trim()) || ans.audioUrl);
              const fb = ans.aiFeedback;
              return `
                <article class="sp-qa-card ${hasAnswer ? 'is-answered' : ''} ${isRec ? 'is-recording' : ''}">
                  <div class="sp-qa-head">
                    <div style="flex:1;min-width:0;">
                      <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.25rem;flex-wrap:wrap;">
                        <span class="tf-num" style="background:rgba(139,30,31,0.12);color:var(--imperial-red);">${idx + 1}</span>
                        <span style="font-size:0.72rem;font-weight:700;color:rgba(139,30,31,0.75);text-transform:uppercase;">Câu hỏi ${idx + 1}</span>
                        ${
                          hasAnswer
                            ? `<span style="font-size:0.72rem;font-weight:700;color:#065F46;background:#ECFDF5;padding:0.12rem 0.5rem;border-radius:0.4rem;">✓ Đã trả lời</span>`
                            : ''
                        }
                      </div>
                      <div class="font-serif-sc sp-qa-qtext">${esc(q.hanzi)}</div>
                      ${state.speakingShowPinyin ? `<div class="pinyin-text" style="margin-top:0.2rem;font-size:0.9rem;">${esc(q.pinyin)}</div>` : ''}
                      ${state.speakingShowVi ? `<div class="vi-text" style="margin-top:0.15rem;font-size:0.84rem;">${esc(q.vietnamese)}</div>` : ''}
                    </div>

                    <div style="display:flex;align-items:center;gap:0.4rem;flex-shrink:0;">
                      <button type="button" class="btn-audio-round" title="Nghe câu hỏi (1.0x)"
                        data-action="speak-rate" data-text="${esc(q.hanzi)}" data-rate="1.0">
                        ${icon('volume2', 'icon-sm')}
                      </button>
                      <button type="button" class="btn-outline" style="padding:0.35rem 0.55rem;font-size:0.72rem;" title="Nghe chậm (0.75x)"
                        data-action="speak-rate" data-text="${esc(q.hanzi)}" data-rate="0.75">
                        0.75x
                      </button>
                    </div>
                  </div>

                  <div class="sp-qa-actions">
                    <button type="button" class="sp-rec-btn ${isRec ? 'is-active' : ''}"
                      data-action="toggle-dialogue-q-rec" data-qid="${esc(q.id)}">
                      ${icon(isRec ? 'square' : 'mic', 'icon-sm')}
                      <span>${isRec ? 'Đang ghi âm… Nhấn để dừng' : hasAnswer ? 'Ghi âm trả lời lại' : 'Ghi âm câu trả lời'}</span>
                    </button>

                    <button type="button" class="btn-outline" style="padding:0.48rem 0.8rem;font-size:0.76rem;"
                      data-action="toggle-dialogue-q-hint" data-qid="${esc(q.id)}">
                      ${icon('helpCircle', 'icon-sm')}
                      <span>${isHintOpen ? 'Ẩn gợi ý trả lời' : 'Xem gợi ý mẫu'}</span>
                    </button>

                    ${
                      ans.transcript && ans.transcript.trim()
                        ? `<button type="button" class="btn-outline" style="padding:0.48rem 0.85rem;font-size:0.76rem;border-color:var(--imperial-red);color:var(--imperial-red);"
                            ${ans.isChecking ? 'disabled' : ''}
                            data-action="check-dialogue-q-ai" data-qid="${esc(q.id)}">
                            ${icon(ans.isChecking ? 'refreshCw' : 'sparkles', ans.isChecking ? 'icon-sm animate-spin' : 'icon-sm')}
                            <span>${ans.isChecking ? 'AI đang chấm…' : 'AI nhận xét câu này'}</span>
                          </button>`
                        : ''
                    }
                  </div>

                  ${
                    isHintOpen
                      ? `<div class="sp-qa-hint-box animate-fadeIn">
                          <div><strong style="color:var(--imperial-red);">Cấu trúc gợi ý:</strong> <span class="font-serif-sc">${esc(q.answerPattern)}</span></div>
                          <div style="margin-top:0.35rem;display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
                            <div>
                              <strong style="color:var(--imperial-red);">Câu mẫu:</strong>
                              <span class="font-serif-sc" style="font-weight:700;margin-left:0.25rem;">${esc(q.sampleAnswer.hanzi)}</span>
                              ${state.speakingShowPinyin ? `<span style="color:var(--palace-gold);font-weight:600;margin-left:0.35rem;">(${esc(q.sampleAnswer.pinyin)})</span>` : ''}
                              ${state.speakingShowVi ? `<div style="font-style:italic;opacity:0.85;margin-top:0.1rem;">${esc(q.sampleAnswer.vietnamese)}</div>` : ''}
                            </div>
                            <button type="button" class="btn-audio-sm" title="Nghe câu trả lời mẫu"
                              data-action="speak-text" data-text="${esc(q.sampleAnswer.hanzi)}">
                              ${icon('volume2', 'icon-sm')}
                            </button>
                          </div>
                        </div>`
                      : ''
                  }

                  <div class="sp-qa-answer-box">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
                      <span style="font-size:0.73rem;font-weight:700;color:var(--imperial-red);text-transform:uppercase;">
                        ${isRec ? '🔴 Đang lắng nghe câu trả lời của bạn…' : 'Câu trả lời của bạn (Transcript):'}
                      </span>
                      ${ans.audioUrl ? `<audio controls src="${esc(ans.audioUrl)}" style="height:2rem;max-width:15rem;"></audio>` : ''}
                    </div>
                    <input
                      type="text"
                      class="lp-text-input font-serif-sc sp-qa-manual-input"
                      data-qid="${esc(q.id)}"
                      value="${esc(ans.transcript || '')}"
                      placeholder="Nhấn 'Ghi âm câu trả lời' để nói tiếng Trung (hoặc gõ chỉnh sửa trực tiếp tại đây)..."
                      autocomplete="off"
                    />
                  </div>

                  ${
                    ans.error
                      ? `<div class="lp-error-banner">${esc(ans.error)}</div>`
                      : ''
                  }

                  ${
                    fb
                      ? `<div class="sp-qa-ai-feedback ${fb.isCorrect ? '' : 'needs-fix'} animate-fadeIn">
                          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.25rem;">
                            <strong style="color:${fb.isCorrect ? '#065F46' : '#B45309'};">
                              ${fb.isCorrect ? '✓ Câu trả lời đạt chuẩn HSK 1' : '✎ Gợi ý chỉnh sửa nhẹ từ AI'}
                            </strong>
                            <span class="badge-imperial" style="font-size:0.72rem;">Điểm: ${esc(fb.score)}/100</span>
                          </div>
                          <div>${esc(fb.explanationVi)}</div>
                          ${
                            fb.correctedChinese
                              ? `<div style="margin-top:0.4rem;padding:0.45rem 0.65rem;border-radius:0.5rem;background:var(--warm-cream);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
                                  <div>
                                    <span style="font-size:0.72rem;font-weight:700;color:var(--imperial-red);">Câu chuẩn gợi ý: </span>
                                    <span class="font-serif-sc" style="font-weight:700;">${esc(fb.correctedChinese)}</span>
                                    ${fb.correctedPinyin ? `<span style="font-size:0.76rem;color:var(--palace-gold);margin-left:0.35rem;">(${esc(fb.correctedPinyin)})</span>` : ''}
                                  </div>
                                  <button type="button" class="btn-audio-sm" title="Nghe câu chuẩn"
                                    data-action="speak-text" data-text="${esc(fb.correctedChinese)}">
                                    ${icon('volume2', 'icon-sm')}
                                  </button>
                                </div>`
                              : ''
                          }
                        </div>`
                      : ''
                  }
                </article>
              `;
            })
            .join('')}
        </div>

        <div class="card card-padded" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;background:linear-gradient(135deg, var(--warm-cream), var(--magnolia-blush));">
          <div>
            <strong style="color:var(--imperial-red);font-size:0.92rem;">Sẵn sàng ghép thành bài nói hoàn chỉnh?</strong>
            <p style="margin:0.2rem 0 0;font-size:0.8rem;color:rgba(94,17,19,0.82);">
              Chuyển sang <strong>Phần 2: Luyện nói cá nhân (${esc(topic.monologue.titleCn)})</strong> để ghi âm trọn bài và nhận điểm thang 100 cùng giải thích sửa lỗi từ AI!
            </p>
          </div>
          <button type="button" class="btn-gradient" data-action="set-speaking-subtab" data-subtab="monologue">
            <span>Sang Phần 2: Luyện nói cá nhân →</span>
          </button>
        </div>
      </div>
    `;
  }

  // Phần 2: Luyện nói cá nhân (Monologue + Transcript + 100-Point AI Grading & Error Explanation)
  const m = getMonologueState(topic.id);
  const res = m.result;
  const scoreVal = res ? Math.max(0, Math.min(100, Number(res.score) || 0)) : null;

  return `
    <div class="stack-md">
      ${modeBar}

      <div class="card card-padded stack-md">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding-bottom:0.85rem;border-bottom:1px solid rgba(139,30,31,0.12);">
          <div>
            <span class="badge-blush">${icon('mic', 'icon-sm')}<span>Phần 2 · Luyện nói cá nhân (Chấm điểm thang 100)</span></span>
            <h3 class="font-serif-sc" style="margin:0.45rem 0 0;font-size:1.35rem;font-weight:700;color:var(--imperial-red);">
              ${esc(topic.monologue.titleVi)} · ${esc(topic.monologue.titleCn)}
            </h3>
            <p style="margin:0.35rem 0 0;font-size:0.84rem;color:rgba(94,17,19,0.84);line-height:1.55;">
              ${esc(topic.monologue.promptGuide)}
            </p>
          </div>
          <button type="button" class="btn-outline" style="font-size:0.78rem;"
            data-action="toggle-speaking-sample-speech">
            ${icon(state.speakingShowSampleSpeech ? 'eyeOff' : 'eye', 'icon-sm')}
            <span>${state.speakingShowSampleSpeech ? 'Ẩn bài nói mẫu' : 'Xem bài nói mẫu tham khảo'}</span>
          </button>
        </div>

        <div style="padding:0.9rem 1rem;border-radius:var(--radius-xl);background:var(--warm-cream);border:1px solid rgba(236,199,118,0.55);">
          <strong style="font-size:0.78rem;color:var(--imperial-red);text-transform:uppercase;display:block;margin-bottom:0.4rem;">
            Dàn ý gợi ý cho bài nói của bạn:
          </strong>
          <ul class="sp-outline-list">
            ${topic.monologue.outlinePoints.map((pt) => `<li>${esc(pt)}</li>`).join('')}
          </ul>
        </div>

        ${
          state.speakingShowSampleSpeech
            ? `<div style="padding:1rem;border-radius:var(--radius-xl);background:var(--magnolia-blush);border:1.5px solid rgba(139,30,31,0.22);" class="stack-sm animate-fadeIn">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
                  <strong style="font-size:0.8rem;color:var(--imperial-red);">Bài nói mẫu (${esc(topic.monologue.titleCn)}):</strong>
                  <div style="display:flex;gap:0.4rem;">
                    <button type="button" class="btn-primary" style="padding:0.35rem 0.7rem;font-size:0.74rem;"
                      data-action="speak-rate" data-text="${esc(topic.monologue.sampleSpeech.hanzi)}" data-rate="0.95">
                      ${icon('volume2', 'icon-sm')}<span>Nghe mẫu (1.0x)</span>
                    </button>
                    <button type="button" class="btn-outline" style="padding:0.35rem 0.7rem;font-size:0.74rem;"
                      data-action="speak-rate" data-text="${esc(topic.monologue.sampleSpeech.hanzi)}" data-rate="0.75">
                      <span>Nghe chậm (0.75x)</span>
                    </button>
                  </div>
                </div>
                <div class="font-serif-sc" style="font-size:1.08rem;font-weight:700;line-height:1.65;color:var(--imperial-red-deep);">
                  ${esc(topic.monologue.sampleSpeech.hanzi)}
                </div>
                ${state.speakingShowPinyin ? `<div class="pinyin-text" style="font-size:0.86rem;line-height:1.55;">${esc(topic.monologue.sampleSpeech.pinyin)}</div>` : ''}
                ${state.speakingShowVi ? `<div class="vi-text" style="font-size:0.82rem;line-height:1.5;">${esc(topic.monologue.sampleSpeech.vietnamese)}</div>` : ''}
              </div>`
            : ''
        }

        <div style="padding:1.15rem;border-radius:var(--radius-2xl);background:linear-gradient(135deg, var(--warm-cream), rgba(249,234,239,0.55));border:1.5px solid rgba(139,30,31,0.22);" class="stack-md">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.65rem;">
              <button type="button" class="sp-rec-btn ${m.isRecording ? 'is-active' : ''}"
                style="padding:0.72rem 1.25rem;font-size:0.86rem;"
                data-action="toggle-monologue-rec" data-topic-id="${esc(topic.id)}">
                ${icon(m.isRecording ? 'square' : 'mic', 'icon')}
                <span>${m.isRecording ? 'Đang ghi âm bài nói… Nhấn để dừng' : 'Bắt đầu ghi âm bài nói cá nhân'}</span>
              </button>

              ${
                answeredCount > 0 && !m.isRecording
                  ? `<button type="button" class="btn-outline" style="padding:0.58rem 0.9rem;font-size:0.78rem;"
                      data-action="fill-monologue-from-dialogue" data-topic-id="${esc(topic.id)}">
                      ${icon('copy', 'icon-sm')}
                      <span>Ghép từ câu trả lời Phần 1</span>
                    </button>`
                  : ''
              }
            </div>

            ${m.audioUrl ? `<audio controls src="${esc(m.audioUrl)}" style="height:2.2rem;max-width:16rem;"></audio>` : ''}
          </div>

          <div class="stack-sm">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
              <label for="speaking-monologue-transcript" style="font-size:0.76rem;font-weight:700;color:var(--imperial-red);text-transform:uppercase;">
                ${m.isRecording ? '🔴 Transcript trực tiếp đang ghi nhận bài nói của bạn:' : 'Transcript bài nói của bạn (có thể xem lại hoặc chỉnh sửa trước khi chấm):'}
              </label>
              ${
                m.transcript
                  ? `<button type="button" class="btn-outline" style="padding:0.25rem 0.6rem;font-size:0.72rem;"
                      data-action="clear-monologue-transcript" data-topic-id="${esc(topic.id)}">
                      ${icon('trash2', 'icon-sm')}<span>Xóa làm lại</span>
                    </button>`
                  : ''
              }
            </div>
            <textarea
              id="speaking-monologue-transcript"
              class="sp-transcript-area font-serif-sc"
              data-topic-id="${esc(topic.id)}"
              placeholder="Nhấn 'Bắt đầu ghi âm bài nói cá nhân' và nói trọn vẹn bài giới thiệu bằng tiếng Trung… Transcript sẽ hiện trực tiếp tại đây!"
            >${esc(m.transcript || '')}</textarea>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
            <span style="font-size:0.75rem;color:rgba(94,17,19,0.78);">
              Khi nói xong, bấm <strong>Dừng ghi âm</strong> rồi nhấn nút bên cạnh để AI chấm điểm thang 100 và sửa lỗi chi tiết.
            </span>
            <button type="button" class="btn-gradient" style="padding:0.75rem 1.35rem;font-size:0.88rem;"
              ${m.isGrading || m.isRecording ? 'disabled' : ''}
              data-action="grade-monologue" data-topic-id="${esc(topic.id)}">
              ${icon(m.isGrading ? 'refreshCw' : 'sparkles', m.isGrading ? 'icon animate-spin' : 'icon')}
              <span>${m.isGrading ? 'AI đang chấm điểm & phân tích lỗi…' : 'AI Chấm điểm (Thang 100) & Sửa lỗi'}</span>
            </button>
          </div>

          ${m.error ? `<div class="lp-error-banner">${esc(m.error)}</div>` : ''}
        </div>

        ${
          res
            ? `<section class="sp-scorecard animate-fadeIn">
                <div class="sp-score-header">
                  <div class="sp-score-ring">
                    <span class="sp-score-num">${scoreVal}</span>
                    <span class="sp-score-max">/ 100 điểm</span>
                  </div>
                  <div style="flex:1;min-width:14rem;">
                    <span class="badge-imperial" style="font-size:0.74rem;">${icon('award', 'icon-sm')}<span>${esc(res.levelLabel || 'Đánh giá AI HSK 1')}</span></span>
                    <h4 style="margin:0.4rem 0 0.25rem;font-size:1.05rem;color:var(--imperial-red);">Nhận xét tổng quan từ AI</h4>
                    <p style="margin:0;font-size:0.86rem;line-height:1.58;color:var(--imperial-red-deep);">${esc(res.overallFeedback || '')}</p>
                  </div>
                </div>

                ${
                  res.subScores
                    ? `<div class="sp-subscores-grid">
                        ${[
                          ['Nội dung & Đủ ý', res.subScores.content],
                          ['Ngữ pháp HSK 1', res.subScores.grammar],
                          ['Từ vựng & Diễn đạt', res.subScores.vocabulary],
                          ['Mạch lạc & Tự nhiên', res.subScores.fluency]
                        ]
                          .map(([label, val]) => {
                            const num = Math.max(0, Math.min(100, Number(val) || 0));
                            return `
                              <div class="sp-subscore-item">
                                <div style="display:flex;justify-content:space-between;font-size:0.76rem;font-weight:700;color:var(--imperial-red);">
                                  <span>${label}</span>
                                  <span>${num}/100</span>
                                </div>
                                <div class="sp-subscore-bar">
                                  <div class="sp-subscore-fill" style="width:${num}%;"></div>
                                </div>
                              </div>
                            `;
                          })
                          .join('')}
                      </div>`
                    : ''
                }

                ${
                  Array.isArray(res.strengths) && res.strengths.length > 0
                    ? `<div style="padding:0.85rem 1rem;border-radius:0.85rem;background:#ECFDF5;border:1px solid #A7F3D0;">
                        <strong style="font-size:0.78rem;color:#065F46;text-transform:uppercase;">Điểm làm tốt:</strong>
                        <ul style="margin:0.35rem 0 0;padding-left:1.15rem;font-size:0.82rem;color:#064E3B;display:flex;flex-direction:column;gap:0.25rem;">
                          ${res.strengths.map((s) => `<li>${esc(s)}</li>`).join('')}
                        </ul>
                      </div>`
                    : ''
                }

                <div class="stack-sm">
                  <strong style="font-size:0.82rem;color:var(--imperial-red);text-transform:uppercase;">
                    ${
                      Array.isArray(res.errors) && res.errors.length > 0
                        ? `Phân tích lỗi sai & Giải thích chi tiết (${res.errors.length} điểm cần sửa):`
                        : 'Kiểm tra lỗi sai:'
                    }
                  </strong>
                  ${
                    Array.isArray(res.errors) && res.errors.length > 0
                      ? res.errors
                          .map(
                            (errItem, i) => `
                          <div class="sp-error-card">
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
                              <span style="font-size:0.72rem;font-weight:700;color:#BE123C;text-transform:uppercase;">
                                Lỗi ${i + 1} · ${esc(errItem.errorType || 'Ngữ pháp / Diễn đạt')}
                              </span>
                              <button type="button" class="btn-audio-sm" title="Nghe câu đã sửa"
                                data-action="speak-text" data-text="${esc(errItem.corrected)}">
                                ${icon('volume2', 'icon-sm')}
                              </button>
                            </div>
                            <div class="sp-error-diff font-serif-sc">
                              <span class="sp-err-wrong">${esc(errItem.original)}</span>
                              <span style="font-weight:700;color:var(--imperial-red);">→</span>
                              <span class="sp-err-right">${esc(errItem.corrected)}</span>
                            </div>
                            ${errItem.pinyin ? `<div class="pinyin-text" style="font-size:0.8rem;">${esc(errItem.pinyin)}</div>` : ''}
                            <div style="font-size:0.82rem;color:var(--imperial-red-deep);line-height:1.55;">
                              <strong style="color:var(--imperial-red);">Giải thích: </strong>${esc(errItem.explanationVi)}
                            </div>
                          </div>
                        `
                          )
                          .join('')
                      : `<div style="padding:0.85rem 1rem;border-radius:0.85rem;background:#ECFDF5;border:1px solid #A7F3D0;font-size:0.84rem;color:#065F46;font-weight:600;">
                          ✓ Tuyệt vời! AI không phát hiện lỗi ngữ pháp hay từ vựng nào trong bài nói của bạn.
                        </div>`
                  }
                </div>

                ${
                  res.improvedVersion?.chinese
                    ? `<div style="padding:1rem;border-radius:0.95rem;background:#FFFDF9;border:1.5px solid rgba(236,199,118,0.75);" class="stack-sm">
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
                          <strong style="font-size:0.82rem;color:var(--imperial-red);">Phiên bản bài nói hoàn chỉnh gợi ý (dựa trên ý của bạn):</strong>
                          <button type="button" class="btn-primary" style="padding:0.38rem 0.78rem;font-size:0.76rem;"
                            data-action="speak-rate" data-text="${esc(res.improvedVersion.chinese)}" data-rate="0.9">
                            ${icon('volume2', 'icon-sm')}
                            <span>Nghe bản chuẩn &amp; đọc lại</span>
                          </button>
                        </div>
                        <div class="font-serif-sc" style="font-size:1.08rem;font-weight:700;line-height:1.65;color:var(--imperial-red-deep);">
                          ${esc(res.improvedVersion.chinese)}
                        </div>
                        ${res.improvedVersion.pinyin ? `<div class="pinyin-text" style="font-size:0.84rem;line-height:1.5;">${esc(res.improvedVersion.pinyin)}</div>` : ''}
                        ${res.improvedVersion.vietnamese ? `<div class="vi-text" style="font-size:0.82rem;line-height:1.5;">${esc(res.improvedVersion.vietnamese)}</div>` : ''}
                      </div>`
                    : ''
                }
              </section>`
            : ''
        }
      </div>
    </div>
  `;
}

function renderSpeakingTab() {
  const topic = SPEAKING_TOPICS.find((t) => t.id === state.speakingTopicId) || SPEAKING_TOPICS[0];

  return `
    <div class="section-stack animate-fadeIn">
      <section class="card card-padded" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.25rem;">
        <div>
          <span class="badge-blush">${icon('sparkles', 'icon-sm')}<span>5 Chủ đề HSK 1 • Video mẫu • Hội thoại &amp; Chấm điểm AI 100</span></span>
          <h2 class="font-serif-sc" style="margin:0.5rem 0 0;font-size:1.65rem;font-weight:700;color:var(--imperial-red);">
            Luyện nói theo chủ đề
          </h2>
          <p style="margin:0.4rem 0 0;font-size:0.84rem;color:rgba(94,17,19,0.82);max-width:40rem;">
            Mỗi chủ đề gồm Video YouTube hướng dẫn, Phần 1 hoàn thành hội thoại hỏi – đáp (ẩn/hiện Pinyin &amp; nghĩa) và Phần 2 luyện nói cá nhân hiện transcript, AI chấm điểm thang 100 &amp; sửa lỗi chi tiết.
          </p>
        </div>

        <div class="badge-imperial" style="padding:0.9rem 1.2rem;border-radius:0.85rem;flex-direction:column;border:1px solid rgba(236,199,118,0.5);">
          <span class="font-calligraphy" style="font-size:1.5rem;letter-spacing:0.15em;">天天向上</span>
          <span style="font-size:0.65rem;color:var(--palace-gold-light);letter-spacing:0.08em;">5 CHỦ ĐỀ THỰC HÀNH</span>
        </div>
      </section>

      <div class="sp-topic-grid">
        ${SPEAKING_TOPICS.map(
          (t) => `
          <button type="button" class="sp-topic-card ${t.id === topic.id ? 'active' : ''}"
            data-action="select-speaking-topic" data-topic-id="${esc(t.id)}">
            <span class="sp-topic-num">Chủ đề 0${t.order}</span>
            <span class="sp-topic-title">${esc(t.shortTitleVi.replace(/^\d+\.\s*/, ''))}</span>
            <span class="font-serif-sc sp-topic-cn">${esc(t.titleCn)}</span>
          </button>
        `
        ).join('')}
      </div>

      <section class="card card-padded yt-showcase-card ${topic.isYoutubeShort ? 'is-short-layout' : ''}">
        <div class="yt-frame-wrap ${topic.isYoutubeShort ? 'is-short' : ''}">
          <iframe
            src="https://www.youtube.com/embed/${esc(topic.youtubeId)}?rel=0"
            title="${esc(topic.titleVi)}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>

        <div class="yt-meta-col">
          <span class="badge-blush" style="width:fit-content;">${icon('play', 'icon-sm', true)}<span>Video YouTube tham khảo</span></span>
          <h3 class="font-serif-sc" style="margin:0;font-size:1.35rem;font-weight:700;color:var(--imperial-red);">
            ${esc(topic.titleVi)} (${esc(topic.titleCn)})
          </h3>
          <p style="margin:0;font-size:0.84rem;line-height:1.6;color:rgba(94,17,19,0.85);">
            ${esc(topic.description)}
          </p>
          <p style="margin:0;font-size:0.78rem;color:rgba(139,30,31,0.78);">
            ${esc(topic.videoCaption)}
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.6rem;margin-top:0.2rem;">
            <a class="yt-ext-link" href="${esc(topic.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
              ${icon('link', 'icon-sm')}
              <span>Mở video trên YouTube</span>
            </a>
          </div>
        </div>
      </section>

      <div id="speaking-practice-shell">
        ${renderSpeakingPracticeBody(topic)}
      </div>
    </div>
  `;
}

// ============================================================================
// RENDER: TAB 4 — SHADOWING & LISTENING (VIDEO YHS6Q3dHx-I + LUYỆN NHẠI GIỌNG)
// ============================================================================
function renderShadowingPracticeBody(ex) {
  const isFullSpeechRec = state.shadowingSpeechRecTarget === 'full';

  return `
    <div class="stack-md">
      <div class="steps-grid-3 stack-sm">
        ${[
          [1, 'Bước 1: Nghe bắt nhịp', 'Xem video và lắng nghe trọn vẹn ngữ điệu, chỗ ngắt hơi và cao độ thanh điệu của người bản xứ.'],
          [2, 'Bước 2: Nhại theo có chữ', 'Nói đuổi theo audio sau 0.5 giây, nhìn Hanzi, nhịp ngắt (/) và Pinyin để chỉnh khẩu hình chuẩn.'],
          [3, 'Bước 3: Nhại phản xạ tự nhiên', 'Ẩn toàn bộ Pinyin & nghĩa! Hoàn toàn dựa vào tai nghe để nhại lại tự nhiên như người bản xứ.']
        ]
          .map(
            ([step, title, desc]) => `
          <button type="button" class="sentence-list-item ${state.shadowingStep === step ? 'active' : ''}" style="text-align:left;"
            data-action="set-shadowing-step" data-step="${step}">
            <div style="font-size:0.75rem;font-weight:700;color:var(--imperial-red);text-transform:uppercase;margin-bottom:0.25rem;">${title}</div>
            <p style="margin:0;font-size:0.76rem;color:rgba(94,17,19,0.82);">${desc}</p>
          </button>
        `
          )
          .join('')}
      </div>

      <div class="card card-padded stack-md">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;padding-bottom:0.85rem;border-bottom:1px solid rgba(139,30,31,0.12);">
          <div>
            <h3 class="font-serif-sc" style="margin:0;font-size:1.25rem;font-weight:700;color:var(--imperial-red);">${esc(ex.title)}</h3>
            <p style="margin:0.2rem 0 0;font-size:0.76rem;color:rgba(94,17,19,0.75);">Chủ đề: ${esc(ex.theme)} • Độ khó: ${esc(ex.level)}</p>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:0.25rem;background:var(--warm-cream);padding:0.25rem;border-radius:0.5rem;border:1px solid rgba(139,30,31,0.16);font-size:0.75rem;font-weight:600;">
              <span style="padding:0 0.4rem;color:var(--imperial-red);">Tốc độ:</span>
              ${[0.75, 0.85, 1.0]
                .map(
                  (spd) => `
                <button type="button" style="padding:0.2rem 0.5rem;border-radius:0.35rem;cursor:pointer;${state.shadowingSpeed === spd ? 'background:var(--imperial-red);color:#fff;' : ''}"
                  data-action="set-shadowing-speed" data-speed="${spd}">${spd}x</button>
              `
                )
                .join('')}
            </div>
            <button type="button" class="sp-toggle-btn ${state.shadowingShowPinyin ? 'is-on' : ''}" data-action="toggle-shadowing-pinyin">
              ${icon(state.shadowingShowPinyin ? 'eye' : 'eyeOff', 'icon-sm')}
              <span>Pinyin</span>
            </button>
            <button type="button" class="sp-toggle-btn ${state.shadowingShowVi ? 'is-on' : ''}" data-action="toggle-shadowing-vi">
              ${icon(state.shadowingShowVi ? 'eye' : 'eyeOff', 'icon-sm')}
              <span>Nghĩa Việt</span>
            </button>
            <button type="button" class="sp-toggle-btn ${state.shadowingShowRhythm ? 'is-on' : ''}" data-action="toggle-shadowing-rhythm">
              <span>Nhịp ngắt (/)</span>
            </button>
          </div>
        </div>

        <div class="stack-sm">
          ${ex.lines
            .map((ln, idx) => {
              const isLineRec = state.shadowingSpeechRecTarget === idx;
              return `
              <div class="sentence-list-item ${state.shadowingPlayingIdx === idx ? 'active' : ''}" style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;cursor:default;">
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;align-items:center;gap:0.5rem;">
                    <span class="tf-num" style="background:rgba(139,30,31,0.12);color:var(--imperial-red);">${idx + 1}</span>
                    <span class="font-serif-sc" style="font-size:1.15rem;font-weight:700;">
                      ${state.shadowingStep === 3 && !state.shadowingShowPinyin ? '•••••• (Đang ở Bước 3: Nghe và nhại phản xạ không nhìn chữ)' : esc(ln.hanzi)}
                    </span>
                  </div>
                  ${state.shadowingShowRhythm && ln.rhythmGuide && state.shadowingStep !== 3 ? `<div class="sh-rhythm-text font-serif-sc">Nhịp hơi: ${esc(ln.rhythmGuide)}</div>` : ''}
                  ${state.shadowingShowPinyin ? `<p class="pinyin-text" style="padding-left:1.85rem;">${esc(ln.pinyin)}</p>` : ''}
                  ${state.shadowingShowVi ? `<p class="vi-text" style="padding-left:1.85rem;">${esc(ln.vietnamese)}</p>` : ''}
                </div>
                <div style="display:flex;align-items:center;gap:0.4rem;flex-shrink:0;">
                  <button type="button" class="btn-audio-round" title="Nghe câu này" data-action="play-shadowing-line" data-idx="${idx}" data-text="${esc(ln.hanzi)}">
                    ${icon('volume2', 'icon-sm')}
                  </button>
                  <button type="button" class="btn-outline" style="padding:0.4rem 0.65rem;font-size:0.74rem;${isLineRec ? 'background:#E11D48;color:#fff;border-color:#E11D48;' : ''}"
                    title="Nhại thử câu này và chấm độ khớp"
                    data-action="toggle-shadowing-speech-check" data-target="${idx}">
                    ${icon(isLineRec ? 'square' : 'mic', 'icon-sm')}
                    <span>${isLineRec ? 'Dừng' : 'Nhại thử'}</span>
                  </button>
                </div>
              </div>
            `;
            })
            .join('')}
        </div>

        <div style="padding:1rem;border-radius:var(--radius-xl);background:linear-gradient(to right, var(--warm-cream), rgba(249,234,239,0.45));border:1px solid rgba(139,30,31,0.16);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.85rem;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.6rem;">
            <button type="button" class="btn-primary" style="padding:0.65rem 1.15rem;" data-action="play-shadowing-passage">
              ${icon('play', 'icon', true)}
              <span>Phát toàn bộ đoạn để nói đuổi</span>
            </button>
            <button type="button" class="btn-outline" style="${isFullSpeechRec ? 'background:#E11D48;color:#fff;border-color:#E11D48;' : ''}"
              data-action="toggle-shadowing-speech-check" data-target="full">
              ${icon(isFullSpeechRec ? 'square' : 'sparkles', 'icon-sm')}
              <span>${isFullSpeechRec ? 'Đang nghe nhại… Nhấn dừng' : 'Nhại toàn đoạn & Chấm % khớp'}</span>
            </button>
          </div>
          <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;">
            <button type="button" class="btn-outline" style="${state.isRecordingLearner ? 'background:#E11D48;color:#fff;border-color:#E11D48;' : ''}"
              data-action="toggle-shadowing-record">
              ${icon('mic', 'icon-sm')}
              <span>${state.isRecordingLearner ? 'Đang thu… Nhấn dừng' : 'Ghi âm nghe lại giọng mình'}</span>
            </button>
            ${state.recordedAudioUrl ? `<audio controls src="${esc(state.recordedAudioUrl)}" style="height:2rem;max-width:13rem;"></audio>` : ''}
          </div>
        </div>

        ${
          state.shadowingSpeechTranscript || state.shadowingSpeechScore !== null
            ? `<div style="padding:0.95rem 1rem;border-radius:var(--radius-xl);background:var(--magnolia-blush);border:1.5px solid rgba(139,30,31,0.22);" class="stack-sm animate-fadeIn">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
                  <strong style="font-size:0.78rem;color:var(--imperial-red);text-transform:uppercase;">Kết quả nhại giọng Shadowing:</strong>
                  ${
                    state.shadowingSpeechScore !== null
                      ? `<span class="badge-imperial">${icon('award', 'icon-sm')}<span>Độ khớp: ${state.shadowingSpeechScore}/100</span></span>`
                      : ''
                  }
                </div>
                <div class="font-serif-sc" style="font-size:1.08rem;font-weight:700;color:var(--imperial-red-deep);">
                  “${esc(state.shadowingSpeechTranscript || 'Đang lắng nghe…')}”
                </div>
              </div>`
            : ''
        }
      </div>

      ${
        Array.isArray(ex.keyVocabulary) && ex.keyVocabulary.length > 0
          ? `<div class="card card-padded stack-sm">
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
                <h4 class="font-serif-sc" style="margin:0;font-size:1.05rem;color:var(--imperial-red);">
                  Từ vựng trọng tâm trong bài Shadowing (Chạm để nghe phát âm)
                </h4>
                <span style="font-size:0.74rem;color:rgba(94,17,19,0.75);">${ex.keyVocabulary.length} từ khóa</span>
              </div>
              <div class="sh-vocab-grid">
                ${ex.keyVocabulary
                  .map(
                    (v) => `
                  <button type="button" class="sh-vocab-chip" data-action="speak-text" data-text="${esc(v.hanzi.split('/')[0].trim())}">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.35rem;">
                      <span class="font-serif-sc" style="font-size:1.02rem;font-weight:700;color:var(--imperial-red);">${esc(v.hanzi)}</span>
                      <span style="color:var(--imperial-red);opacity:0.7;">${icon('volume2', 'icon-sm')}</span>
                    </div>
                    <span style="font-size:0.76rem;color:var(--palace-gold);font-weight:600;">${esc(v.pinyin)}</span>
                    <span style="font-size:0.75rem;color:rgba(94,17,19,0.85);">${esc(v.meaningVi)}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      ${
        Array.isArray(ex.quickQuiz) && ex.quickQuiz.length > 0
          ? `<div class="card card-padded stack-md">
              <div>
                <span class="badge-blush">${icon('checkCircle2', 'icon-sm')}<span>Kiểm tra nghe hiểu nhanh sau khi Shadowing</span></span>
                <h4 class="font-serif-sc" style="margin:0.4rem 0 0;font-size:1.08rem;color:var(--imperial-red);">
                  Bài tập củng cố nội dung đoạn văn “${esc(ex.theme)}”
                </h4>
              </div>
              <div class="stack-md">
                ${ex.quickQuiz
                  .map((qq) => {
                    const picked = state.shadowingQuizAnswers[qq.id];
                    const hasPicked = picked !== undefined;
                    return `
                      <div style="padding:0.95rem;border-radius:var(--radius-xl);background:var(--warm-cream);border:1px solid rgba(139,30,31,0.15);" class="stack-sm">
                        <div style="font-weight:700;font-size:0.88rem;color:var(--imperial-red-deep);">${esc(qq.questionVi)}</div>
                        <div style="display:flex;flex-direction:column;gap:0.45rem;">
                          ${qq.options
                            .map(
                              (opt) => `
                            <button type="button"
                              class="option-btn ${hasPicked ? (opt === qq.correct ? 'opt-correct' : picked === opt ? 'opt-wrong' : 'opt-dim') : ''}"
                              ${hasPicked ? 'disabled' : ''}
                              data-action="answer-shadowing-quiz" data-qid="${esc(qq.id)}" data-opt="${esc(opt)}">
                              <span style="font-size:0.84rem;font-weight:600;">${esc(opt)}</span>
                              ${hasPicked && opt === qq.correct ? icon('checkCircle2', 'icon-sm') : ''}
                              ${hasPicked && picked === opt && opt !== qq.correct ? icon('xCircle', 'icon-sm') : ''}
                            </button>
                          `
                            )
                            .join('')}
                        </div>
                        ${
                          hasPicked
                            ? `<div style="font-size:0.8rem;padding:0.6rem 0.75rem;border-radius:0.6rem;background:#FFFDF9;border-left:3px solid var(--imperial-red);">
                                <strong style="color:var(--imperial-red);">Giải thích: </strong>${esc(qq.explanation)}
                              </div>`
                            : ''
                        }
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>`
          : ''
      }
    </div>
  `;
}

function renderShadowingTab() {
  const ex = SHADOWING_EXERCISES.find((e) => e.id === state.selectedShadowingId) || SHADOWING_EXERCISES[0];
  const q = LISTENING_QUESTIONS[state.listeningIdx] || LISTENING_QUESTIONS[0];

  const headerBanner = `
    <section class="card card-padded" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.25rem;">
      <div>
        <span class="badge-blush">${icon('headphones', 'icon-sm')}<span>Kỹ Năng Nghe Hiểu &amp; Phản Xạ Đỉnh Cao</span></span>
        <h2 class="font-serif-sc" style="margin:0.5rem 0 0;font-size:1.65rem;font-weight:700;color:var(--imperial-red);">
          Shadowing: Luyện nhại giọng phản xạ
        </h2>
        <p style="margin:0.4rem 0 0;font-size:0.84rem;color:rgba(94,17,19,0.82);max-width:38rem;">
          Xem trực tiếp video luyện nghe Shadowing HSK 1, luyện nhại giọng 3 bước theo từng câu hoặc cả đoạn, so khớp phát âm và làm bài tập củng cố ngay.
        </p>
      </div>
      <div style="width:9rem;height:6rem;border-radius:0.75rem;overflow:hidden;border:1px solid rgba(236,199,118,0.55);position:relative;flex-shrink:0;">
        <img src="${esc(PALACE_ASSETS.windowMagnolia)}" alt="Cung đình mộc lan" style="width:100%;height:100%;object-fit:cover;" referrerpolicy="no-referrer" />
        <div style="position:absolute;inset:0;background:linear-gradient(to top, rgba(0,0,0,0.6), transparent);display:flex;align-items:flex-end;padding:0.45rem;">
          <span class="font-calligraphy" style="color:#fff;font-size:0.82rem;">静心聆听</span>
        </div>
      </div>
    </section>
  `;

  const switcher = `
    <div class="subtabs-bar" style="max-width:28rem;">
      <button type="button" class="subtab-btn ${state.shadowingSubTab === 'shadowing' ? 'active' : ''}" style="flex:1;justify-content:center;"
        data-action="set-shadowing-subtab" data-subtab="shadowing">
        1. Luyện Shadowing (Nhại giọng)
      </button>
      <button type="button" class="subtab-btn ${state.shadowingSubTab === 'listening' ? 'active' : ''}" style="flex:1;justify-content:center;"
        data-action="set-shadowing-subtab" data-subtab="listening">
        2. Bài tập Nghe hiểu HSK 1
      </button>
    </div>
  `;

  let body = '';
  if (state.shadowingSubTab === 'shadowing') {
    body = `
      <div class="stack-md">
        <div class="text-jump-strip">
          ${SHADOWING_EXERCISES.map(
            (item) => `
            <button type="button" class="jump-btn ${item.id === state.selectedShadowingId ? 'active' : ''}"
              data-action="select-shadowing-ex" data-id="${esc(item.id)}">
              ${esc(item.title)}
            </button>
          `
          ).join('')}
        </div>

        ${
          ex.youtubeId
            ? `<section class="card card-padded yt-showcase-card">
                <div class="yt-frame-wrap">
                  <iframe
                    src="https://www.youtube.com/embed/${esc(ex.youtubeId)}?rel=0"
                    title="${esc(ex.title)}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen
                  ></iframe>
                </div>
                <div class="yt-meta-col">
                  <span class="badge-blush" style="width:fit-content;">${icon('play', 'icon-sm', true)}<span>Video luyện Shadowing gốc</span></span>
                  <h3 class="font-serif-sc" style="margin:0;font-size:1.3rem;font-weight:700;color:var(--imperial-red);">
                    ${esc(ex.title)}
                  </h3>
                  <p style="margin:0;font-size:0.84rem;line-height:1.6;color:rgba(94,17,19,0.85);">
                    ${esc(ex.videoNote || '')}
                  </p>
                  <div style="font-size:0.78rem;padding:0.7rem 0.85rem;border-radius:0.75rem;background:var(--warm-cream);border:1px solid rgba(139,30,31,0.16);line-height:1.5;">
                    <strong style="color:var(--imperial-red);">Mẹo Shadowing hiệu quả:</strong> Nghe video lần 1 (nhìn chữ), lần 2 nói đuổi ngay sau giọng đọc trong video (trễ 0.5 giây), lần 3 chuyển sang <strong>Bước 3 (Ẩn chữ)</strong> và ghi âm để tự kiểm tra phát âm!
                  </div>
                  <a class="yt-ext-link" href="${esc(ex.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
                    ${icon('link', 'icon-sm')}
                    <span>Mở video gốc trên YouTube</span>
                  </a>
                </div>
              </section>`
            : ''
        }

        <div id="shadowing-practice-shell">
          ${renderShadowingPracticeBody(ex)}
        </div>
      </div>
    `;
  } else {
    if (!state.listeningFinished) {
      const answeredVal = state.listeningAnswers[q.id];
      const hasAns = answeredVal !== undefined;
      body = `
        <div style="max-width:42rem;margin:0 auto;" class="stack-md">
          <div class="card" style="padding:1rem;display:flex;align-items:center;justify-content:space-between;font-size:0.78rem;">
            <strong style="color:var(--imperial-red);">Câu hỏi: ${state.listeningIdx + 1} / ${LISTENING_QUESTIONS.length}</strong>
            <span>Số câu đúng: <span class="badge-imperial">${state.listeningScore} / ${LISTENING_QUESTIONS.length}</span></span>
          </div>

          <div class="card card-padded stack-md">
            <div style="padding:1.5rem;border-radius:var(--radius-2xl);background:linear-gradient(135deg, var(--warm-cream), var(--ivory-card), rgba(249,234,239,0.45));border:1px solid rgba(139,30,31,0.2);text-align:center;" class="stack-sm">
              <div style="width:3rem;height:3rem;border-radius:9999px;background:var(--imperial-red);color:var(--text-cream);margin:0 auto;display:flex;align-items:center;justify-content:center;">
                ${icon('headphones', 'icon-lg')}
              </div>
              <h4 style="margin:0;font-size:1rem;font-weight:700;color:var(--imperial-red);">${esc(q.promptVi)}</h4>
              <p style="margin:0;font-size:0.75rem;color:rgba(94,17,19,0.75);">(Nhấp vào nút bên dưới để nghe bản ghi âm giọng bản xứ)</p>
              <div>
                <button type="button" class="btn-primary" style="border-radius:9999px;padding:0.75rem 1.5rem;font-size:0.88rem;"
                  data-action="speak-text" data-text="${esc(q.audioText)}">
                  ${icon('volume2', 'icon-lg')}
                  <span>Phát âm thanh câu hỏi 🔊</span>
                </button>
              </div>
            </div>

            <div class="stack-sm">
              <strong style="font-size:0.75rem;color:var(--imperial-red);text-transform:uppercase;">Chọn câu trả lời của bạn:</strong>
              ${
                q.type === 'true_false'
                  ? `
                <div class="options-grid-2">
                  <button type="button" class="option-btn ${hasAns ? (q.correctAnswer === true ? 'opt-correct' : answeredVal === true ? 'opt-wrong' : 'opt-dim') : ''}"
                    style="justify-content:center;font-weight:700;" ${hasAns ? 'disabled' : ''}
                    data-action="answer-listening-tf" data-val="true">
                    ${icon('checkCircle2', 'icon')}
                    <span>ĐÚNG (对)</span>
                  </button>
                  <button type="button" class="option-btn ${hasAns ? (q.correctAnswer === false ? 'opt-correct' : answeredVal === false ? 'opt-wrong' : 'opt-dim') : ''}"
                    style="justify-content:center;font-weight:700;" ${hasAns ? 'disabled' : ''}
                    data-action="answer-listening-tf" data-val="false">
                    ${icon('xCircle', 'icon')}
                    <span>SAI (不对)</span>
                  </button>
                </div>
              `
                  : `
                <div class="options-grid-2">
                  ${(q.options || [])
                    .map(
                      (opt) => `
                    <button type="button" class="option-btn ${hasAns ? (opt === q.correctAnswer ? 'opt-correct' : answeredVal === opt ? 'opt-wrong' : 'opt-dim') : ''}"
                      ${hasAns ? 'disabled' : ''}
                      data-action="answer-listening-choice" data-opt="${esc(opt)}">
                      <span style="font-weight:600;font-size:0.85rem;">${esc(opt)}</span>
                      ${hasAns && opt === q.correctAnswer ? icon('checkCircle2', 'icon') : ''}
                      ${hasAns && answeredVal === opt && opt !== q.correctAnswer ? icon('xCircle', 'icon') : ''}
                    </button>
                  `
                    )
                    .join('')}
                </div>
              `
              }
            </div>

            ${
              hasAns
                ? `
              <div style="padding:1rem;border-radius:var(--radius-xl);background:var(--ivory-card);border:1px solid var(--palace-gold-light);" class="stack-sm animate-fadeIn">
                <div style="display:flex;align-items:center;gap:0.4rem;font-size:0.78rem;font-weight:700;color:var(--imperial-red);">
                  ${icon('sparkles', 'icon-sm')}
                  <span>Nội dung bài nghe &amp; Giải thích chi tiết:</span>
                </div>
                <div style="padding:0.65rem;border-radius:0.45rem;background:var(--warm-cream);">
                  <div class="font-serif-sc" style="font-weight:700;font-size:1rem;">${esc(q.audioText)}</div>
                  <div class="pinyin-text">${esc(q.pinyin)}</div>
                  <div class="vi-text">${esc(q.vietnamese)}</div>
                </div>
                <p style="margin:0;font-size:0.78rem;"><strong style="color:var(--imperial-red);">Lý do: </strong>${esc(q.explanation || '')}</p>
              </div>
              <div style="display:flex;justify-content:flex-end;">
                <button type="button" class="btn-gradient" data-action="next-listening">
                  ${state.listeningIdx < LISTENING_QUESTIONS.length - 1 ? 'Câu tiếp theo →' : 'Xem kết quả bài thi 🏆'}
                </button>
              </div>
            `
                : ''
            }
          </div>
        </div>
      `;
    } else {
      body = `
        <div class="card card-padded" style="max-width:34rem;margin:0 auto;text-align:center;" class="stack-md">
          <div style="width:4.5rem;height:4.5rem;border-radius:9999px;background:linear-gradient(135deg,var(--imperial-red),var(--imperial-red-deep));color:var(--palace-gold-light);margin:0 auto;display:flex;align-items:center;justify-content:center;border:2px solid var(--palace-gold-light);">
            ${icon('award', 'icon-2xl')}
          </div>
          <p class="font-calligraphy" style="margin:0.75rem 0 0;font-size:1.8rem;color:var(--imperial-red);">如意吉祥</p>
          <h3 class="font-serif-sc" style="margin:0.25rem 0 0;font-size:1.35rem;color:var(--imperial-red);">Chúc mừng bạn đã hoàn thành bài thi nghe!</h3>
          <p style="font-size:0.86rem;">Điểm số đạt được: <strong style="color:var(--imperial-red);">${state.listeningScore} / ${LISTENING_QUESTIONS.length}</strong> câu chính xác.</p>
          <div style="padding:1rem;border-radius:0.75rem;background:var(--warm-cream);border:1px solid rgba(236,199,118,0.5);font-size:0.78rem;font-style:italic;margin-bottom:1rem;">
            “好好学习，天天向上” - Bạn đã nắm rất vững các cấu trúc nghe hiểu căn bản của HSK 1. Hãy tiếp tục duy trì luyện tập mỗi ngày cùng Tiểu Ngữ nhé!
          </div>
          <button type="button" class="btn-primary" style="border-radius:9999px;padding:0.75rem 1.5rem;" data-action="reset-listening">
            ${icon('rotateCcw', 'icon')}
            <span>Luyện tập lại từ đầu</span>
          </button>
        </div>
      `;
    }
  }

  return `<div class="section-stack animate-fadeIn">${headerBanner}${switcher}${body}</div>`;
}

// ============================================================================
// RENDER: TAB 5 — TRANSLATION PRACTICE (LUYỆN DỊCH 13 BÀI HSK 1)
// ============================================================================
function getActiveTranslationLesson() {
  return TRANSLATION_LESSONS.find((l) => l.id === state.translateLessonId) || TRANSLATION_LESSONS[0];
}

function getFilteredTranslationItems(lesson) {
  if (!lesson) return [];
  if (state.translateFilter === 'cn2vi') {
    return lesson.items.filter((i) => i.direction === 'cn2vi');
  }
  if (state.translateFilter === 'vi2cn') {
    return lesson.items.filter((i) => i.direction === 'vi2cn');
  }
  return lesson.items;
}

function renderTranslateTab() {
  const lesson = getActiveTranslationLesson();
  const filteredItems = getFilteredTranslationItems(lesson);
  const safeIdx = Math.max(0, Math.min(state.translateItemIdx, Math.max(0, filteredItems.length - 1)));
  const item = filteredItems[safeIdx] || lesson.items[0];
  const itemInput = state.translateInputs[item.id] ?? '';
  const itemResult = state.translateResults[item.id] || null;
  const isChecked = Boolean(itemResult?.checked);
  const isCn2Vi = item.direction === 'cn2vi';

  const cn2viCount = lesson.items.filter((i) => i.direction === 'cn2vi').length;
  const vi2cnCount = lesson.items.filter((i) => i.direction === 'vi2cn').length;
  const lessonCorrectCount = lesson.items.filter((i) => state.translateResults[i.id]?.isCorrect).length;
  const lessonCheckedCount = lesson.items.filter((i) => state.translateResults[i.id]?.checked).length;

  const headerBanner = `
    <section class="card card-padded" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.25rem;">
      <div>
        <span class="badge-blush">${icon('languages', 'icon-sm')}<span>Luyện Dịch 13 Bài Chuẩn HSK 1 • 翻译练习</span></span>
        <h2 style="margin:0.5rem 0 0;font-size:1.6rem;font-weight:700;color:var(--imperial-red);">
          Luyện dịch Trung – Việt &amp; Việt – Trung (13 Bài)
        </h2>
        <p style="margin:0.4rem 0 0;font-size:0.86rem;color:rgba(74,51,57,0.88);max-width:40rem;">
          Chọn từng bài từ <strong>Bài 1-2-3</strong> đến <strong>Bài 15</strong>, tự nhập bản dịch của bạn rồi bấm <strong>Kiểm tra đáp án</strong> để xem đúng/sai, đối chiếu đáp án gợi ý và tự học trọn bộ từ vựng trong câu kèm phát âm chuẩn thanh 4.
        </p>
      </div>
      <div class="badge-imperial" style="padding:0.85rem 1.2rem;border-radius:0.95rem;flex-direction:column;border:1px solid rgba(255,255,255,0.45);">
        <span class="font-calligraphy" style="font-size:1.45rem;letter-spacing:0.15em;">如意吉祥</span>
        <span style="font-size:0.68rem;color:#FFF5F8;letter-spacing:0.06em;">13 BÀI LUYỆN DỊCH HSK 1</span>
      </div>
    </section>
  `;

  const inlineCoach = renderInlineFrogCoach(
    'translate',
    `${lesson.shortLabel} — Tự gõ bản dịch rồi bấm Kiểm tra nhé!`,
    'Bấm Kiểm tra xong, Ếch Siêu Nhân sẽ mở Đáp án gợi ý và bảng Từ vựng trong câu ngay bên dưới để bạn tự học từng chữ kèm loa phát âm chuẩn thanh 4 đó!'
  );

  const lessonStrip = `
    <section class="card card-padded" style="padding:1rem 1.15rem;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.6rem;">
        <strong style="font-size:0.82rem;color:var(--imperial-red);">
          📚 Chọn bài luyện dịch (13 bài: Bài 1-2-3 gộp &amp; Bài 4 đến Bài 15):
        </strong>
        <span style="font-size:0.76rem;font-weight:700;color:rgba(184,66,102,0.85);">
          Tiến độ ${esc(lesson.shortLabel)}: ${lessonCorrectCount}/${lesson.items.length} câu đúng
        </span>
      </div>
      <div class="tr-lesson-grid">
        ${TRANSLATION_LESSONS.map((l) => {
          const doneCorrect = l.items.filter((it) => state.translateResults[it.id]?.isCorrect).length;
          const allDone = doneCorrect === l.items.length && l.items.length > 0;
          const activeCls = l.id === lesson.id ? 'active' : '';
          return `
            <button type="button" class="tr-lesson-pill ${activeCls} ${allDone ? 'is-done' : ''}"
              data-action="select-translate-lesson" data-lesson-id="${esc(l.id)}">
              <span class="tr-lesson-pill-title">${esc(l.shortLabel)}</span>
              <span class="tr-lesson-pill-cn font-serif-sc">${esc(l.titleCn)}</span>
              <span class="tr-lesson-pill-meta">${doneCorrect}/${l.items.length} câu</span>
            </button>
          `;
        }).join('')}
      </div>
    </section>
  `;

  const lessonOverviewAndFilter = `
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.85rem;">
      <div>
        <h3 style="margin:0;font-size:1.12rem;font-weight:700;color:var(--ink-dark);">${esc(lesson.titleVi)}</h3>
        <p style="margin:0.2rem 0 0;font-size:0.8rem;color:rgba(74,51,57,0.78);">${esc(lesson.descriptionVi)}</p>
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;">
        <div class="subtabs-bar">
          <button type="button" class="subtab-btn ${state.translateFilter === 'all' ? 'active' : ''}"
            data-action="set-translate-filter" data-filter="all">
            Tất cả (${lesson.items.length})
          </button>
          <button type="button" class="subtab-btn ${state.translateFilter === 'cn2vi' ? 'active' : ''}"
            data-action="set-translate-filter" data-filter="cn2vi">
            Phần 1: Trung ➔ Việt (${cn2viCount})
          </button>
          <button type="button" class="subtab-btn ${state.translateFilter === 'vi2cn' ? 'active' : ''}"
            data-action="set-translate-filter" data-filter="vi2cn">
            Phần 2: Việt ➔ Trung (${vi2cnCount})
          </button>
        </div>
        ${
          lessonCheckedCount > 0
            ? `<button type="button" class="btn-outline" style="border-radius:9999px;font-size:0.75rem;padding:0.42rem 0.85rem;"
                data-action="reset-translate-lesson">
                ${icon('rotateCcw', 'icon-sm')}
                <span>Làm lại bài này</span>
              </button>`
            : ''
        }
      </div>
    </div>
  `;

  const jumpPills = `
    <div class="tr-jump-strip">
      ${filteredItems
        .map((it, idx) => {
          const res = state.translateResults[it.id];
          const statusCls = res?.checked ? (res.isCorrect ? 'is-correct' : 'is-wrong') : '';
          const statusMark = res?.checked ? (res.isCorrect ? '✓' : '✕') : '';
          const dirTag = it.direction === 'cn2vi' ? '中➔越' : '越➔中';
          return `
            <button type="button" class="tr-jump-pill ${idx === safeIdx ? 'active' : ''} ${statusCls}"
              data-action="select-translate-item" data-idx="${idx}">
              <span>Câu ${idx + 1}</span>
              <span style="font-size:0.66rem;opacity:0.82;">${dirTag}</span>
              ${statusMark ? `<span>${statusMark}</span>` : ''}
            </button>
          `;
        })
        .join('')}
    </div>
  `;

  const sourceBlock = isCn2Vi
    ? `
      <div class="tr-source-box">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span class="tr-direction-badge">
            ${icon('languages', 'icon-sm')}
            <span>Phần 1 • Dịch từ tiếng Trung sang tiếng Việt (Câu ${safeIdx + 1}/${filteredItems.length})</span>
          </span>
          <button type="button" class="btn-outline" style="border-radius:9999px;font-size:0.74rem;padding:0.3rem 0.72rem;"
            data-action="toggle-translate-pinyin">
            ${icon(state.translateShowPinyin ? 'eyeOff' : 'eye', 'icon-sm')}
            <span>${state.translateShowPinyin ? 'Ẩn Pinyin' : 'Hiện Pinyin'}</span>
          </button>
        </div>

        <p class="tr-source-hanzi">${esc(item.chinese)}</p>
        ${state.translateShowPinyin ? `<p class="tr-source-pinyin">${esc(item.pinyin)}</p>` : ''}

        <div style="display:flex;flex-wrap:wrap;gap:0.55rem;padding-top:0.2rem;">
          <button type="button" class="btn-primary" style="border-radius:9999px;padding:0.48rem 1.05rem;font-size:0.8rem;"
            data-action="speak-rate" data-text="${esc(item.chinese)}" data-rate="1.0">
            ${icon('volume2', 'icon-sm')}
            <span>Nghe phát âm chuẩn (1.0x)</span>
          </button>
          <button type="button" class="btn-outline" style="border-radius:9999px;padding:0.48rem 0.95rem;font-size:0.8rem;"
            data-action="speak-rate" data-text="${esc(item.chinese)}" data-rate="0.75">
            🐢 Nghe chậm từng thanh điệu (0.75x)
          </button>
        </div>
      </div>
    `
    : `
      <div class="tr-source-box">
        <span class="tr-direction-badge">
          ${icon('languages', 'icon-sm')}
          <span>Phần 2 • Dịch từ tiếng Việt sang tiếng Trung kèm Pinyin (Câu ${safeIdx + 1}/${filteredItems.length})</span>
        </span>
        <p class="tr-source-vi">“${esc(item.vietnamese)}”</p>
        <p style="margin:0;font-size:0.78rem;color:rgba(74,51,57,0.78);">
          💡 Bạn có thể nhập <strong>chữ Hán</strong> (ví dụ: 大家好，我叫小丽。) hoặc <strong>Pinyin</strong> vào ô bên dưới rồi bấm Kiểm tra nhé!
        </p>
      </div>
    `;

  const postCheckSection = isChecked
    ? `
      <div class="stack-md animate-fadeIn">
        <div class="tr-feedback-banner ${itemResult.isCorrect ? 'is-correct' : 'is-wrong'}">
          ${icon(itemResult.isCorrect ? 'checkCircle2' : 'xCircle', 'icon-lg')}
          <div>
            <div style="font-size:0.94rem;">${itemResult.isCorrect ? 'Chính xác! Rất giỏi!' : 'Chưa đúng rồi — xem đáp án gợi ý bên dưới nhé!'}</div>
            <div style="font-size:0.82rem;font-weight:600;margin-top:0.15rem;">${esc(itemResult.feedbackVi)}</div>
          </div>
        </div>

        <div class="tr-answer-box">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.6rem;">
            <span style="display:inline-flex;align-items:center;gap:0.38rem;font-size:0.78rem;font-weight:700;color:var(--imperial-red);text-transform:uppercase;">
              ${icon('sparkles', 'icon-sm')}
              <span>Đáp án gợi ý chuẩn HSK 1</span>
            </span>
            <div style="display:flex;gap:0.45rem;">
              <button type="button" class="btn-outline" style="border-radius:9999px;padding:0.32rem 0.78rem;font-size:0.75rem;"
                data-action="speak-rate" data-text="${esc(item.chinese)}" data-rate="1.0">
                ${icon('volume2', 'icon-sm')}
                <span>Nghe câu chuẩn</span>
              </button>
              <button type="button" class="btn-outline" style="border-radius:9999px;padding:0.32rem 0.75rem;font-size:0.75rem;"
                data-action="speak-rate" data-text="${esc(item.chinese)}" data-rate="0.75">
                🐢 0.75x
              </button>
            </div>
          </div>

          <div class="font-serif-sc" style="font-size:1.32rem;font-weight:700;color:var(--ink-dark);margin-top:0.2rem;">
            ${esc(item.chinese)}
          </div>
          <div style="font-size:0.88rem;font-weight:700;color:rgba(184,66,102,0.88);">
            ${esc(item.pinyin)}
          </div>
          <div style="font-size:0.92rem;font-weight:700;color:var(--emerald-text);margin-top:0.15rem;">
            Nghĩa tiếng Việt: ${esc(item.vietnamese)}
          </div>
        </div>

        <div class="tr-vocab-panel">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;">
            <strong style="font-size:0.84rem;color:var(--imperial-red);display:inline-flex;align-items:center;gap:0.4rem;">
              ${icon('bookOpen', 'icon-sm')}
              <span>Từ vựng trong câu để bạn tự học (${(item.vocab || []).length} từ)</span>
            </strong>
            <span style="font-size:0.74rem;color:rgba(74,51,57,0.72);">Nhấp biểu tượng loa ở từng từ để nghe phát âm chuẩn thanh 4</span>
          </div>

          <div class="tr-vocab-grid">
            ${(item.vocab || [])
              .map(
                (v) => `
              <div class="tr-vocab-card">
                <div class="tr-vocab-card-top">
                  <span class="tr-vocab-hanzi">${esc(v.hanzi)}</span>
                  <button type="button" class="btn-audio-round" style="width:1.95rem;height:1.95rem;"
                    title="Nghe phát âm ${esc(v.hanzi)}"
                    data-action="speak-rate" data-text="${esc(v.hanzi)}" data-rate="${state.audioSpeed}">
                    ${icon('volume2', 'icon-sm')}
                  </button>
                </div>
                <span class="tr-vocab-pinyin">${esc(v.pinyin)}</span>
                <span class="tr-vocab-meaning">${esc(v.meaning)}</span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `
    : '';

  const workspace = `
    <div class="card card-padded stack-md" style="max-width:56rem;margin:0 auto;width:100%;">
      ${lessonOverviewAndFilter}
      ${jumpPills}
      ${sourceBlock}

      <div class="stack-sm">
        <label for="translate-answer-box" style="font-size:0.82rem;font-weight:700;color:var(--imperial-red);">
          ${isCn2Vi ? '✍️ Nhập bản dịch tiếng Việt của bạn:' : '✍️ Nhập bản dịch tiếng Trung (Chữ Hán hoặc Pinyin) của bạn:'}
        </label>
        <textarea id="translate-answer-box" class="tr-textarea translate-answer-input" rows="3"
          data-item-id="${esc(item.id)}"
          placeholder="${
            isCn2Vi
              ? 'Gõ bản dịch tiếng Việt của bạn vào đây rồi bấm Kiểm tra đáp án... (Ctrl + Enter để kiểm tra nhanh)'
              : 'Gõ câu tiếng Trung (chữ Hán hoặc Pinyin) vào đây rồi bấm Kiểm tra đáp án... (Ctrl + Enter để kiểm tra nhanh)'
          }">${esc(itemInput)}</textarea>

        <div class="tr-actions-row">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.6rem;">
            <button type="button" class="btn-primary" style="border-radius:9999px;padding:0.65rem 1.4rem;font-size:0.88rem;"
              data-action="check-translate-answer" data-item-id="${esc(item.id)}">
              ${icon('checkCircle2', 'icon-sm')}
              <span>${isChecked ? 'Kiểm tra lại' : 'Kiểm tra đáp án'}</span>
            </button>
            ${
              isChecked
                ? `<button type="button" class="btn-outline" style="border-radius:9999px;padding:0.55rem 1.05rem;font-size:0.82rem;"
                    data-action="retry-translate-item" data-item-id="${esc(item.id)}">
                    ${icon('rotateCcw', 'icon-sm')}
                    <span>Xóa làm lại câu này</span>
                  </button>`
                : ''
            }
          </div>

          <div style="display:flex;align-items:center;gap:0.5rem;">
            <button type="button" class="btn-outline" style="border-radius:9999px;padding:0.52rem 0.95rem;font-size:0.82rem;"
              ${safeIdx === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed;border-radius:9999px;padding:0.52rem 0.95rem;font-size:0.82rem;"' : ''}
              data-action="prev-translate-item">
              ${icon('chevronLeft', 'icon-sm')}
              <span>Câu trước</span>
            </button>
            <button type="button" class="btn-gradient" style="border-radius:9999px;padding:0.55rem 1.15rem;font-size:0.82rem;"
              ${safeIdx >= filteredItems.length - 1 ? 'disabled style="opacity:0.45;cursor:not-allowed;border-radius:9999px;padding:0.55rem 1.15rem;font-size:0.82rem;"' : ''}
              data-action="next-translate-item">
              <span>Câu tiếp theo</span>
              ${icon('chevronRight', 'icon-sm')}
            </button>
          </div>
        </div>
      </div>

      ${postCheckSection}
    </div>
  `;

  return `<div class="section-stack animate-fadeIn">${headerBanner}${inlineCoach}${lessonStrip}${workspace}</div>`;
}

// ============================================================================
// RENDER: RADICAL LOOKUP MODAL
// ============================================================================
function renderRadicalModal() {
  const modal = document.getElementById('radical-modal');
  if (!modal) return;
  modal.classList.toggle('hidden', !state.showRadicalModal);
  if (!state.showRadicalModal) return;

  const filtersEl = document.getElementById('radical-stroke-filters');
  if (filtersEl) {
    filtersEl.innerHTML = `
      <span style="font-size:0.7rem;font-weight:700;color:var(--imperial-red);text-transform:uppercase;flex-shrink:0;margin-right:0.25rem;">Số nét:</span>
      ${[
        ['all', `Tất cả (${HSK1_RADICALS_LIST.length})`],
        [1, '1 - 2 nét'],
        [3, '3 nét'],
        [4, '4 nét'],
        [5, '5+ nét']
      ]
        .map(
          ([val, label]) => `
        <button type="button" class="jump-btn ${String(state.radicalStrokeFilter) === String(val) ? 'active' : ''}"
          data-action="set-radical-stroke" data-stroke="${val}">${label}</button>
      `
        )
        .join('')}
    `;
  }

  const bodyEl = document.getElementById('radical-modal-body');
  if (!bodyEl) return;

  const q = state.radicalSearchQuery.trim().toLowerCase();
  const filtered = HSK1_RADICALS_LIST.filter((r) => {
    if (state.radicalStrokeFilter !== 'all') {
      const f = Number(state.radicalStrokeFilter);
      if (f === 1 && r.strokes > 2) return false;
      if (f === 3 && r.strokes !== 3) return false;
      if (f === 4 && r.strokes !== 4) return false;
      if (f === 5 && r.strokes < 5) return false;
    }
    if (q) {
      return (
        r.symbol.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        r.meaning.toLowerCase().includes(q) ||
        r.pinyin.toLowerCase().includes(q) ||
        r.explanation.toLowerCase().includes(q) ||
        r.hsk1Examples.some(
          (ex) =>
            ex.hanzi.toLowerCase().includes(q) ||
            ex.pinyin.toLowerCase().includes(q) ||
            ex.meaningVi.toLowerCase().includes(q)
        )
      );
    }
    return true;
  });

  if (filtered.length === 0) {
    bodyEl.innerHTML = `
      <div style="padding:3rem 1rem;text-align:center;">
        <p class="font-serif-sc" style="color:var(--imperial-red);font-weight:700;">
          Không tìm thấy bộ thủ phù hợp với từ khóa "${esc(state.radicalSearchQuery)}"
        </p>
        <p style="font-size:0.78rem;color:rgba(94,17,19,0.75);">
          Thử tìm với từ khóa khác như: con người, miệng, nước, lửa, phụ nữ, mái nhà...
        </p>
      </div>
    `;
    return;
  }

  bodyEl.innerHTML = `
    <div class="radicals-grid">
      ${filtered
        .map(
          (item) => `
        <div class="card" style="padding:1rem;background:#fff;display:flex;flex-direction:column;justify-content:space-between;gap:0.75rem;">
          <div class="stack-sm">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.5rem;">
              <div style="display:flex;align-items:center;gap:0.65rem;">
                <span class="font-serif-sc" style="font-size:1.75rem;font-weight:700;color:var(--imperial-red);">${esc(item.symbol)}</span>
                <div>
                  <div class="font-serif-sc" style="font-size:0.86rem;font-weight:700;">${esc(item.name)}</div>
                  <div style="font-size:0.74rem;color:var(--palace-gold);font-weight:600;">${esc(item.pinyin)}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:0.3rem;">
                <button type="button" class="btn-audio-sm" title="Nghe phát âm bộ thủ"
                  data-action="speak-text" data-text="${esc(item.symbol.split('/')[0].trim())}">
                  ${icon('volume2', 'icon-sm')}
                </button>
                <span class="pos-tag">${item.strokes} nét</span>
              </div>
            </div>

            <div style="padding:0.4rem 0.65rem;border-radius:0.5rem;background:linear-gradient(to right,var(--imperial-red),var(--imperial-red-deep));color:var(--text-cream);font-size:0.75rem;font-weight:700;display:flex;justify-content:space-between;gap:0.4rem;">
              <span>👉 Ý nghĩa:</span>
              <span style="color:var(--palace-gold-light);text-transform:capitalize;text-align:right;">${esc(item.meaning)}</span>
            </div>

            <p style="margin:0;font-size:0.74rem;color:rgba(94,17,19,0.85);line-height:1.5;">${esc(item.explanation)}</p>
          </div>

          ${
            item.hsk1Examples && item.hsk1Examples.length > 0
              ? `
            <div style="padding-top:0.5rem;border-top:1px solid rgba(139,30,31,0.1);">
              <span style="font-size:0.65rem;font-weight:700;color:rgba(139,30,31,0.8);text-transform:uppercase;display:block;margin-bottom:0.35rem;">Chữ HSK 1 chứa bộ này:</span>
              <div style="display:flex;flex-wrap:wrap;gap:0.3rem;">
                ${item.hsk1Examples
                  .map(
                    (ex) => `
                  <span class="font-serif-sc" style="font-size:0.7rem;padding:0.15rem 0.45rem;border-radius:0.3rem;background:var(--warm-cream);border:1px solid rgba(139,30,31,0.15);">
                    <strong>${esc(ex.hanzi)}</strong> <span style="color:var(--palace-gold);">(${esc(ex.meaningVi)})</span>
                  </span>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

// ============================================================================
// MAIN RENDER & INTERACTIVE ACTIONS
// ============================================================================
function render() {
  const root = document.getElementById('app-view');
  if (!root) return;

  // Clean up any active HanziWriter / Canvas instances before re-rendering DOM
  unmountAllHanziWidgets();

  if (state.activeTab === 'lessons') {
    root.innerHTML = renderLessonsTab();
    root.querySelectorAll('.hero-right-video').forEach((videoEl) => {
      videoEl.muted = true;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    });
  }
  else if (state.activeTab === 'call') root.innerHTML = renderCallTab();
  else if (state.activeTab === 'speaking') root.innerHTML = renderSpeakingTab();
  else if (state.activeTab === 'shadowing') root.innerHTML = renderShadowingTab();
  else if (state.activeTab === 'translate') root.innerHTML = renderTranslateTab();

  // Mount per-character stroke & handwriting widgets and comprehensive writing studio
  if (state.activeTab === 'lessons' && (state.subTab === 'vocabulary' || state.subTab === 'writing')) {
    const currentLesson = getSelectedLesson();
    if (state.subTab === 'vocabulary') {
      const inlineMount = root.querySelector('[data-hw-word-id]');
      if (inlineMount && state.activeVocabPracticeWordId) {
        const targetWord = currentLesson.vocabulary.find((w) => w.id === state.activeVocabPracticeWordId);
        if (targetWord) {
          mountVocabCharPractice(inlineMount, {
            lessonId: currentLesson.id,
            word: targetWord,
            initialChar: state.activeVocabPracticeChar,
            initialMode: state.activeVocabPracticeMode,
            playChime,
            speakChinese,
            audioSpeed: state.audioSpeed
          });
        }
      }
    }

    const studioMount = document.getElementById('writing-studio-mount');
    if (studioMount) {
      mountComprehensiveWritingStudio(studioMount, currentLesson, {
        playChime,
        speakChinese,
        launchConfetti,
        audioSpeed: state.audioSpeed
      });
    }
  }

  // Mount or unmount Little Prince interactive character cleanly
  if (state.activeTab === 'call') {
    const lpRoot = document.getElementById('lp-stage-root');
    if (lpRoot) {
      littlePrince.mount(lpRoot, state.lpSceneId);
      if (state.isCallListening) littlePrince.setExpression('listening');
      else if (state.isAiThinking) littlePrince.setExpression('thinking');
      else if (state.callState === 'ended') littlePrince.setExpression('closed_eyes');
    }
  } else {
    littlePrince.unmount();
  }

  // Keep call chat scrolled to bottom
  const chatScroll = document.getElementById('call-chat-scroll');
  if (chatScroll) {
    chatScroll.scrollTop = chatScroll.scrollHeight;
  }

  // Bind select change for AI call topic
  const callSelect = document.getElementById('select-call-topic');
  if (callSelect) {
    callSelect.addEventListener('change', (e) => {
      selectCallTopic(e.target.value);
    });
  }

  // Bind optional text reply input inside connected call panel
  bindCallTextForm();

  // Bind textarea for self translation
  const selfInput = document.getElementById('self-translate-input');
  if (selfInput) {
    selfInput.addEventListener('input', (e) => {
      state.userTranslationText = e.target.value;
    });
  }

  renderRadicalModal();
}

let dialoguePlaybackToken = 0;

function syncDialoguePlaybackUI(shouldAutoScroll = false) {
  const root = document.getElementById('app-view');
  if (!root) return;

  let activeLineEl = null;
  root.querySelectorAll('.dialogue-line[data-line-key]').forEach((lineEl) => {
    const isActive = Boolean(state.playingLineKey) && lineEl.dataset.lineKey === state.playingLineKey;
    lineEl.classList.toggle('speaking', isActive);
    const btn = lineEl.querySelector('.btn-audio-sm, .btn-audio-round');
    if (btn) btn.classList.toggle('is-speaking-btn', isActive);
    if (isActive) activeLineEl = lineEl;
  });

  const fullBtn = root.querySelector('[data-full-play-btn]');
  if (fullBtn) {
    const isFullActive = state.isPlayingFull && state.playingSectionId === 'all';
    fullBtn.classList.toggle('is-playing', isFullActive);
    fullBtn.innerHTML = `${icon(isFullActive ? 'square' : 'play', 'icon-sm', true)}<span>${
      isFullActive ? 'Dừng nghe bài khóa' : 'Nghe toàn bộ bài khóa'
    }</span>`;
  }

  root.querySelectorAll('[data-section-play-btn]').forEach((secBtn) => {
    const secId = secBtn.getAttribute('data-section-play-btn');
    const isSecActive = state.isPlayingFull && state.playingSectionId === secId;
    secBtn.classList.toggle('is-playing', isSecActive);
    secBtn.innerHTML = `${icon(isSecActive ? 'square' : 'volume2', 'icon-sm', isSecActive)}<span>${
      isSecActive ? 'Dừng nghe' : 'Nghe bài khóa này'
    }</span>`;
  });

  if (shouldAutoScroll && activeLineEl) {
    const rect = activeLineEl.getBoundingClientRect();
    const viewH = window.innerHeight || document.documentElement.clientHeight || 800;
    const isComfortable = rect.top >= 96 && rect.bottom <= viewH - 84;
    if (!isComfortable) {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const targetTop = Math.max(0, window.scrollY + rect.top - Math.round(viewH * 0.34));
      window.scrollTo({
        top: targetTop,
        behavior: reduced ? 'auto' : 'smooth'
      });
    }
  }
}

function stopDialoguePlayback(silent = false) {
  dialoguePlaybackToken += 1;
  state.playingLineKey = null;
  state.playingSectionId = null;
  state.isPlayingFull = false;
  stopSpeech();
  if (!silent) {
    syncDialoguePlaybackUI(false);
  }
}

function waitDialoguePause(ms, token) {
  return new Promise((resolve) => {
    const start = performance.now();
    const tick = () => {
      if (token !== dialoguePlaybackToken || !state.isPlayingFull) {
        resolve(false);
        return;
      }
      if (performance.now() - start >= ms) {
        resolve(true);
        return;
      }
      setTimeout(tick, 45);
    };
    setTimeout(tick, Math.min(45, ms));
  });
}

async function playDialogueEntries(entries, sectionId) {
  if (!Array.isArray(entries) || entries.length === 0) return;

  // Toggle stop cleanly when clicking the currently playing button again
  if (state.isPlayingFull && state.playingSectionId === sectionId) {
    stopDialoguePlayback(false);
    return;
  }

  dialoguePlaybackToken += 1;
  const myToken = dialoguePlaybackToken;
  stopSpeech();

  // If user pressed play from another subTab or filtered text, switch cleanly once before playback starts
  let needsInitialRender = false;
  if (state.subTab !== 'dialogue') {
    state.subTab = 'dialogue';
    needsInitialRender = true;
  }
  if (sectionId === 'all' && state.selectedTextId !== 'all') {
    state.selectedTextId = 'all';
    needsInitialRender = true;
  }

  state.isPlayingFull = true;
  state.playingSectionId = sectionId;
  state.playingLineKey = entries[0].key;

  if (needsInitialRender) {
    render();
  }

  // Warm up look-ahead prefetch for the first upcoming sentences
  const prefetchUpcoming = (fromIdx) => {
    for (let offset = 1; offset <= 2; offset++) {
      const next = entries[fromIdx + offset];
      if (next && next.hanzi) {
        prefetchXiaoYuVoice(next.hanzi, { rate: state.audioSpeed, mode: 'dialogue' });
      }
    }
  };
  prefetchUpcoming(-1);

  for (let i = 0; i < entries.length; i++) {
    if (myToken !== dialoguePlaybackToken || !state.isPlayingFull) return;

    const entry = entries[i];
    state.playingLineKey = entry.key;

    // Update active highlight & gentle scroll IN-PLACE (zero DOM rebuild, zero flicker)
    syncDialoguePlaybackUI(true);
    prefetchUpcoming(i);

    await speakChinese(entry.hanzi, state.audioSpeed, {
      mode: 'dialogue',
      onStart: () => {
        if (myToken === dialoguePlaybackToken) {
          prefetchUpcoming(i);
        }
      }
    });

    if (myToken !== dialoguePlaybackToken || !state.isPlayingFull) return;

    const nextEntry = entries[i + 1];
    if (nextEntry) {
      const pauseMs = nextEntry.sectionBreakBefore ? 560 : 340;
      const keepGoing = await waitDialoguePause(pauseMs, myToken);
      if (!keepGoing) return;
    }
  }

  if (myToken === dialoguePlaybackToken) {
    state.playingLineKey = null;
    state.playingSectionId = null;
    state.isPlayingFull = false;
    syncDialoguePlaybackUI(false);
  }
}

function getLessonFollowUpReply(topic) {
  const turns = topic.followUpTurns && topic.followUpTurns.length > 0 ? topic.followUpTurns : null;
  if (turns) {
    const turn = turns[state.callTurnIndex % turns.length];
    state.callTurnIndex += 1;
    return turn;
  }
  return {
    chinese: '你汉语说得真好！“好好学习，天天向上”！',
    pinyin: 'Nǐ Hànyǔ shuō de zhēn hǎo! “Hǎohǎo xuéxí, tiāntiān xiàngshàng”!',
    vietnamese: 'Bạn nói tiếng Trung hay quá! "Chăm chỉ học tập, ngày ngày tiến bộ"!',
    coachingTip: 'Hãy chú ý phát âm rõ thanh điệu và quan sát khẩu hình của Tiểu Ngữ nhé!',
    suggestedReplies: topic.sampleReplies
  };
}

function isConfirmationReply(text, pendingChinese = '') {
  const raw = String(text || '').trim();
  const lower = raw.toLowerCase().replace(/[!！?？.,。，\s]+/g, ' ').trim();
  const compact = lower.replace(/\s+/g, '');

  // Flexible confirmation words in Chinese, Pinyin, Vietnamese & English
  const confirmPatterns = [
    /^对/,
    /对的|对呀|对啊|对啦|对了|没错|是的|正是/,
    /^是[的啊呀吧]?$/,
    /^嗯+$/,
    /^好[的啊呀]?$/,
    /^(dui|duì|duide|duiya|duia|shi|shide|yes|ok|oke|okay|uh|um)$/,
    /^(đúng|dung|đúngrồi|dungrồi|dungroi|đúngvậy|đúngạ|đúngđó|đúngthế|chuẩn|ừ|ừa|vâng|dạ|dạđúng|phải)$/
  ];
  if (confirmPatterns.some((re) => re.test(lower) || re.test(compact))) {
    return true;
  }

  // Also accept when learner repeats the suggested corrected sentence to practice it!
  if (pendingChinese) {
    const score = evaluateSpeech(raw, pendingChinese);
    if (score >= 60) return true;
  }
  return false;
}

function isRetryOrDenyReply(text) {
  const lower = String(text || '').trim().toLowerCase();
  const compact = lower.replace(/[!！?？.,。，\s]+/g, '');
  return /(不是|不对|没有|再说一次|重说|错了|bushi|budui|^no$|khôngphải|khongphai|^không$|^khong$|nóilại|noilai|sairồi|chưađúng)/.test(
    compact
  );
}

function evaluateCallReplyLocally(userText, expectedExamples = []) {
  const clean = String(userText || '').trim();
  const fallbackExample = expectedExamples[0] || {
    chinese: '好的，小语。',
    pinyin: 'Hǎo de, Xiǎoyǔ.',
    vietnamese: 'Được rồi, Tiểu Ngữ.'
  };

  const hanziOnly = clean.replace(/[^\u4e00-\u9fa5]/g, '');

  // Common HSK 1 slip fixes
  if (/不有/.test(clean)) {
    const fixed = clean.replace(/不有/g, '没有');
    return {
      isAcceptable: false,
      intendedChinese: fixed,
      intendedPinyin: fallbackExample.pinyin,
      intendedVietnamese: fallbackExample.vietnamese,
      promptStyle: 'yisi',
      gentleTip: "Phủ định của '有' (có) luôn là '没有' (méiyǒu) chứ không dùng '不有' nhé! Nếu đúng ý bạn, hãy nói “对” (duì) để mình tiếp tục."
    };
  }
  if (/二个/.test(clean)) {
    return {
      isAcceptable: false,
      intendedChinese: clean.replace(/二个/g, '两个'),
      intendedPinyin: fallbackExample.pinyin,
      intendedVietnamese: fallbackExample.vietnamese,
      promptStyle: 'xiangshuo',
      gentleTip: "Trước lượng từ '个' ta dùng '两' (liǎng) thay cho '二' nhé! Bạn nói “对” (duì) hoặc đọc lại câu chuẩn là mình sang câu tiếp theo ngay."
    };
  }
  if (/我人越南|我越南人/.test(hanziOnly)) {
    return {
      isAcceptable: false,
      intendedChinese: '我是越南人。',
      intendedPinyin: 'Wǒ shì Yuènán rén.',
      intendedVietnamese: 'Tôi là người Việt Nam.',
      promptStyle: 'yisi',
      gentleTip: "Nhớ thêm chữ '是' (shì — là) vào giữa: 我 + 是 + 越南人 nhé! Nếu đúng ý bạn, hãy nói “对” (duì) nào."
    };
  }

  // Non-Chinese input (e.g. Vietnamese / random Latin) or very short unclear fragment
  const allowedSingleChars = new Set(['好', '对', '是', '忙', '嗯', '不']);
  if (!hanziOnly || (hanziOnly.length === 1 && !allowedSingleChars.has(hanziOnly))) {
    return {
      isAcceptable: false,
      intendedChinese: fallbackExample.chinese,
      intendedPinyin: fallbackExample.pinyin,
      intendedVietnamese: fallbackExample.vietnamese,
      promptStyle: 'xiangshuo',
      gentleTip: 'Không sao đâu, bạn cứ nghe chậm lại câu mẫu rồi nói “对” (duì — đúng rồi) hoặc đọc theo câu chuẩn nhé!'
    };
  }

  return { isAcceptable: true };
}

function isFastPathAcceptableReply(cleanedText, expectedExamples = []) {
  const hanziOnly = String(cleanedText || '').replace(/[^\u4e00-\u9fa5]/g, '');
  if (!hanziOnly) return false;

  // Never fast-pass obvious HSK 1 grammar errors — let gentle correction catch them!
  if (/不有|二个|我人越南|我越南人|我是名字/.test(hanziOnly)) {
    return false;
  }

  // 1. Direct or high-similarity match against any suggested reply -> 0ms instant pass!
  for (const ex of expectedExamples || []) {
    const exHanzi = String(ex?.chinese || '').replace(/[^\u4e00-\u9fa5]/g, '');
    if (!exHanzi) continue;
    if (hanziOnly === exHanzi) return true;
    const score = evaluateSpeech(hanziOnly, exHanzi);
    if (score >= 66 && hanziOnly.length >= Math.max(2, Math.floor(exHanzi.length * 0.55))) {
      return true;
    }
  }

  return false;
}

async function evaluateCallReply(userText, topic, currentQuestionMsg, expectedExamples = []) {
  // Fast local check first (0ms Doubao-like turn-taking when learner matches expected HSK 1 patterns)
  if (isFastPathAcceptableReply(userText, expectedExamples)) {
    return { isAcceptable: true };
  }

  try {
    const res = await fetch('/api/gemini/evaluate-reply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userMessage: userText,
        currentQuestion: currentQuestionMsg?.chinese || topic.openingMessage.chinese,
        currentQuestionVi: currentQuestionMsg?.vietnamese || topic.openingMessage.vietnamese,
        lessonTopic: `${topic.title} (${topic.titleCn})`,
        expectedExamples: (expectedExamples || []).map((r) => ({
          chinese: r.chinese,
          pinyin: r.pinyin,
          vietnamese: r.vietnamese
        })),
        keyWords: topic.keyWords || []
      })
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data && typeof json.data.isAcceptable === 'boolean') {
        return json.data;
      }
    }
  } catch {
    // Fall back gracefully to local HSK 1 evaluator
  }
  return evaluateCallReplyLocally(userText, expectedExamples);
}

function buildGentleConfirmationTurn(evalResult) {
  const intendedCn = evalResult.intendedChinese || '好的。';
  const intendedPy = evalResult.intendedPinyin || '';
  const intendedVi = evalResult.intendedVietnamese || '';
  const useXiangShuo = evalResult.promptStyle === 'xiangshuo';

  const chinese = useXiangShuo
    ? `你想说“${intendedCn}”，对吗？`
    : `你的意思是“${intendedCn}”，对吗？`;
  const pinyin = useXiangShuo
    ? `Nǐ xiǎng shuō “${intendedPy}”, duì ma?`
    : `Nǐ de yìsi shì “${intendedPy}”, duì ma?`;
  const vietnamese = useXiangShuo
    ? `Bạn muốn nói “${intendedVi}”, đúng không?`
    : `Ý bạn là “${intendedVi}”, đúng không?`;

  const coachingTip =
    evalResult.gentleTip ||
    'Nếu đúng ý bạn muốn nói, hãy nói “对” (duì — đúng rồi) hoặc đọc lại câu chuẩn nhé, sau đó mình cùng sang câu tiếp theo!';

  return {
    chinese,
    pinyin,
    vietnamese,
    coachingTip,
    suggestedReplies: [
      { chinese: '对！', pinyin: 'Duì!', vietnamese: 'Đúng rồi!' },
      {
        chinese: `对，${intendedCn}`,
        pinyin: intendedPy ? `Duì, ${intendedPy}` : `Duì, ${intendedCn}`,
        vietnamese: intendedVi ? `Đúng rồi, ${intendedVi}` : 'Đúng rồi!'
      },
      {
        chinese: '不是，我想再说一次。',
        pinyin: 'Bú shì, wǒ xiǎng zài shuō yí cì.',
        vietnamese: 'Không phải, mình muốn nói lại một lần nữa.'
      }
    ]
  };
}

function prefetchUpcomingCallTurns(topic, startIndex) {
  if (!topic?.strictScript || !Array.isArray(topic.followUpTurns)) return;
  for (let offset = 0; offset < 2; offset++) {
    const turn = topic.followUpTurns[startIndex + offset];
    if (turn?.chinese) {
      prefetchXiaoYuVoice(turn.chinese, { voiceName: 'Zephyr', rate: state.audioSpeed });
    }
  }
}

async function sendCallMessage(textToSend, options = {}) {
  const rawTrimmed = String(textToSend || '').trim();
  if (!rawTrimmed || state.isAiThinking) return;

  // Strip pure hesitation fillers ("ờm", "à", "嗯", "呃") unless confirming with a short word
  const cleanedSpeech = stripSpeechFillers(rawTrimmed);
  const trimmed = cleanedSpeech || rawTrimmed;
  if (!cleanedSpeech && !isConfirmationReply(rawTrimmed) && !options.fromSuggestion) {
    handleCallSilenceAutoReply(rawTrimmed);
    return;
  }

  // Allow natural Doubao-style barge-in if learner replies while Tiểu Ngữ is still speaking
  if (state.isXiaoYuSpeaking) {
    stopSpeech();
  }

  const topic = CALL_TOPICS.find((t) => t.id === state.callTopicId) || CALL_TOPICS[0];
  const fromSuggestion = Boolean(options.fromSuggestion);

  stopCallListening(true);
  state.consecutiveSilenceNudges = 0;

  state.callMessages.push({
    sender: 'user',
    chinese: trimmed,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });
  state.interimSpeech = '';
  state.isAiThinking = true;
  playChime('click');
  littlePrince.setExpression('thinking');
  updateCallDynamicPanel();

  const applyXiaoYuReply = (reply, celebrate = true) => {
    state.callMessages.push({
      sender: 'xiaoyu',
      chinese: reply.chinese,
      pinyin: reply.pinyin,
      vietnamese: reply.vietnamese,
      coachingTip: reply.coachingTip,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    if (reply.suggestedReplies && reply.suggestedReplies.length > 0) {
      state.suggestedReplies = reply.suggestedReplies;
    }
    if (reply.coachingTip) {
      state.coachingTip = reply.coachingTip;
    }
    speakWithLittlePrince(reply.chinese, reply.pinyin, { celebrate });
  };

  let effectiveMessage = trimmed;
  let justConfirmedCorrection = false;

  // 1. Handle flexible confirmation when Tiểu Ngữ previously asked "Ý bạn là ... đúng không?"
  if (state.pendingCorrection) {
    const pending = state.pendingCorrection;
    if (isConfirmationReply(trimmed, pending.chinese)) {
      justConfirmedCorrection = true;
      effectiveMessage = pending.chinese;
      state.pendingCorrection = null;
      playChime('success');
    } else if (isRetryOrDenyReply(trimmed)) {
      state.pendingCorrection = null;
      state.isAiThinking = false;
      applyXiaoYuReply(
        {
          chinese: '没关系！你慢慢再说一次，小语认真听着呢。',
          pinyin: 'Méi guānxi! Nǐ mànman zài shuō yí cì, Xiǎoyǔ rènzhēn tīngzhe ne.',
          vietnamese: 'Không sao đâu! Bạn cứ từ từ nói lại một lần nữa nhé, Tiểu Ngữ đang chăm chú lắng nghe bạn đây.',
          coachingTip: 'Bạn cứ thả lỏng và trả lời lại câu hỏi vừa rồi nhé — mình chưa chuyển câu đâu, cứ từ từ nào!',
          suggestedReplies: pending.savedReplies && pending.savedReplies.length > 0 ? pending.savedReplies : topic.sampleReplies
        },
        false
      );
      updateCallDynamicPanel();
      return;
    } else {
      // Learner flexibly spoke a brand-new attempt; clear pending and evaluate their new attempt!
      state.pendingCorrection = null;
    }
  }

  // 2. Flexibly check learner's spoken/typed answer (0ms fast-path or ultra-fast Flash-Lite MINIMAL)
  if (!fromSuggestion && !justConfirmedCorrection) {
    const lastXiaoYuMsg = [...state.callMessages].reverse().find((m) => m.sender === 'xiaoyu');
    const evalResult = await evaluateCallReply(trimmed, topic, lastXiaoYuMsg, state.suggestedReplies);

    if (evalResult && evalResult.isAcceptable === false && evalResult.intendedChinese) {
      const savedReplies = [...state.suggestedReplies];
      state.pendingCorrection = {
        chinese: evalResult.intendedChinese,
        pinyin: evalResult.intendedPinyin || '',
        vietnamese: evalResult.intendedVietnamese || '',
        savedReplies,
        originalQuestion: lastXiaoYuMsg
      };
      const confirmTurn = buildGentleConfirmationTurn(evalResult);
      state.isAiThinking = false;
      applyXiaoYuReply(confirmTurn, false);
      updateCallDynamicPanel();
      return;
    }
  }

  // 3. Learner answered well (or confirmed with 对/dui/đúng) -> instant zero-lag handoff to next question!
  if (topic.strictScript && Array.isArray(topic.followUpTurns) && state.callTurnIndex < topic.followUpTurns.length) {
    const scriptedTurn = topic.followUpTurns[state.callTurnIndex];
    state.callTurnIndex += 1;

    // Aggressively prefetch the next 2 turns so Beijing HD voice always plays in ~0ms
    prefetchUpcomingCallTurns(topic, state.callTurnIndex);

    const turnToSend = justConfirmedCorrection
      ? {
          ...scriptedTurn,
          chinese: `太好了！${scriptedTurn.chinese}`,
          pinyin: `Tài hǎo le! ${scriptedTurn.pinyin}`,
          vietnamese: `Tuyệt quá! ${scriptedTurn.vietnamese}`,
          coachingTip: `Bạn xác nhận rất chuẩn! Bây giờ mình cùng sang câu tiếp theo nhé: ${scriptedTurn.coachingTip || ''}`
        }
      : scriptedTurn;

    state.isAiThinking = false;
    applyXiaoYuReply(turnToSend, true);
    updateCallDynamicPanel();
    return;
  }

  try {
    const res = await fetch('/api/gemini/call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: effectiveMessage,
        lessonId: topic.lessonId,
        lessonTopic: `${topic.title} (${topic.titleCn})`,
        keyWords: topic.keyWords || [],
        history: state.callMessages.slice(-4).map((m) => ({
          role: m.sender === 'xiaoyu' ? 'model' : 'user',
          text: m.chinese
        }))
      })
    });
    const json = await res.json();
    if (json.success && json.data && json.note !== 'demo_mode' && json.note !== 'fallback_handled') {
      applyXiaoYuReply(json.data, true);
    } else {
      applyXiaoYuReply(getLessonFollowUpReply(topic), true);
    }
  } catch {
    applyXiaoYuReply(getLessonFollowUpReply(topic), true);
  } finally {
    state.isAiThinking = false;
    updateCallDynamicPanel();
  }
}

function evaluateSpeech(spoken, target) {
  const cleanSpoken = spoken.replace(/[^\u4e00-\u9fa5]/g, '');
  const cleanTarget = target.replace(/[^\u4e00-\u9fa5]/g, '');
  if (!cleanSpoken || !cleanTarget) return 0;
  let matched = 0;
  for (const ch of cleanSpoken) {
    if (cleanTarget.includes(ch)) matched++;
  }
  return Math.min(100, Math.round((matched / cleanTarget.length) * 100));
}

// ============================================================================
// DELEGATED ACTION HANDLER
// ============================================================================
function handleAction(el, event) {
  const action = el.dataset.action;
  if (!action) return;

  const lesson = HSK1_LESSONS.find((l) => l.id === state.selectedLessonId) || HSK1_LESSONS[0];
  const exercises = LESSON_EXERCISES[state.selectedLessonId] || [];

  switch (action) {
    case 'speak-text-stop':
      event.stopPropagation();
    // fallthrough
    case 'speak-text': {
      const lineKey = el.dataset.lineKey || null;
      const textToSpeak = el.dataset.text || '';
      if (lineKey) {
        dialoguePlaybackToken += 1;
        const myToken = dialoguePlaybackToken;
        state.isPlayingFull = false;
        state.playingSectionId = null;
        state.playingLineKey = lineKey;
        syncDialoguePlaybackUI(false);
        speakChinese(textToSpeak, state.audioSpeed, {
          mode: 'dialogue',
          onEnd: () => {
            if (myToken === dialoguePlaybackToken && state.playingLineKey === lineKey) {
              state.playingLineKey = null;
              syncDialoguePlaybackUI(false);
            }
          }
        });
      } else {
        if (state.isPlayingFull || state.playingLineKey) {
          stopDialoguePlayback(false);
        }
        speakChinese(textToSpeak, state.audioSpeed);
      }
      break;
    }

    case 'speak-rate':
      if (state.isPlayingFull || state.playingLineKey) {
        stopDialoguePlayback(false);
      }
      speakChinese(el.dataset.text || '', Number(el.dataset.rate) || state.audioSpeed);
      break;

    case 'select-lesson':
      stopDialoguePlayback(true);
      state.selectedLessonId = Number(el.dataset.lessonId);
      state.activeVocabPracticeWordId = null;
      state.activeVocabPracticeChar = null;
      state.activeVocabPracticeMode = 'dual';
      state.vocabPracticeDismissed = false;
      state.currentCardIndex = 0;
      state.isFlipped = false;
      state.drillIndex = 0;
      state.selectedDrillOption = null;
      state.isDrillSubmitted = false;
      state.reorderSelectedIndices = {};
      state.choiceAnswers = {};
      state.judgeAnswers = {};
      state.submittedExercises = {};
      state.selectedTextId = 'all';
      state.tfAnswers = {};
      playChime('click');
      render();
      break;

    case 'open-vocab-practice': {
      const wid = el.dataset.wordId || null;
      const ch = el.dataset.char || null;
      const mode = el.dataset.mode || 'dual';
      state.vocabPracticeDismissed = false;
      state.activeVocabPracticeWordId = wid;
      state.activeVocabPracticeChar = ch;
      state.activeVocabPracticeMode = mode;
      playChime('click');
      render();
      break;
    }

    case 'close-vocab-practice':
      state.vocabPracticeDismissed = true;
      state.activeVocabPracticeWordId = null;
      state.activeVocabPracticeChar = null;
      playChime('click');
      render();
      break;

    case 'scroll-to-writing-studio': {
      const studio = document.getElementById('lesson-writing-studio');
      if (studio) {
        studio.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      playChime('click');
      break;
    }

    case 'set-subtab':
      stopDialoguePlayback(true);
      state.subTab = el.dataset.subtab;
      state.selectedDrillOption = null;
      state.isDrillSubmitted = false;
      setFrogGuideContext(state.activeTab, state.subTab);
      playChime('click');
      render();
      break;

    case 'toggle-pinyin':
      state.showPinyin = !state.showPinyin;
      render();
      break;

    case 'toggle-vi':
      state.showVietnamese = !state.showVietnamese;
      render();
      break;

    case 'select-text-id':
      stopDialoguePlayback(true);
      state.selectedTextId = el.dataset.textId;
      playChime('click');
      render();
      break;

    case 'play-full-lesson-dialogue': {
      const entries = [];
      if (lesson.lessonTexts && lesson.lessonTexts.length > 0) {
        lesson.lessonTexts.forEach((sec, secIdx) => {
          (sec.lines || []).forEach((line, lineIdx) => {
            entries.push({
              key: `${sec.id}-${lineIdx}`,
              hanzi: line.hanzi,
              sectionBreakBefore: secIdx > 0 && lineIdx === 0
            });
          });
        });
      } else {
        (lesson.dialogue || []).forEach((line, lineIdx) => {
          entries.push({
            key: `single-${lineIdx}`,
            hanzi: line.hanzi,
            sectionBreakBefore: false
          });
        });
      }
      playDialogueEntries(entries, 'all');
      break;
    }

    case 'play-section-dialogue': {
      const sec = (lesson.lessonTexts || []).find((t) => t.id === el.dataset.sectionId);
      if (sec) {
        const entries = (sec.lines || []).map((line, lineIdx) => ({
          key: `${sec.id}-${lineIdx}`,
          hanzi: line.hanzi,
          sectionBreakBefore: false
        }));
        playDialogueEntries(entries, sec.id);
      }
      break;
    }

    case 'answer-tf': {
      const qid = el.dataset.qid;
      const val = el.dataset.val === 'true';
      const isRight = el.dataset.correct === 'true';
      state.tfAnswers[qid] = val;
      if (val === isRight) {
        playChime('success');
        launchConfetti({ particleCount: 28, origin: { y: 0.78 } });
        triggerFrogAnswerReaction('correct');
      } else {
        playChime('error');
        triggerFrogAnswerReaction('wrong');
      }
      render();
      break;
    }

    case 'reset-tf':
      delete state.tfAnswers[el.dataset.qid];
      playChime('click');
      render();
      break;

    case 'open-radical-modal':
      state.showRadicalModal = true;
      playChime('click');
      renderRadicalModal();
      break;

    case 'set-radical-stroke':
      state.radicalStrokeFilter = el.dataset.stroke;
      renderRadicalModal();
      break;

    case 'flip-flashcard':
      state.isFlipped = !state.isFlipped;
      playChime('click');
      render();
      break;

    case 'prev-flashcard':
      state.isFlipped = false;
      state.currentCardIndex = (state.currentCardIndex - 1 + lesson.vocabulary.length) % lesson.vocabulary.length;
      playChime('click');
      render();
      break;

    case 'next-flashcard':
      state.isFlipped = false;
      state.currentCardIndex = (state.currentCardIndex + 1) % lesson.vocabulary.length;
      playChime('click');
      render();
      break;

    case 'select-drill-option': {
      const drill = lesson.completionDrills[state.drillIndex] || lesson.completionDrills[0];
      state.selectedDrillOption = el.dataset.option;
      state.isDrillSubmitted = true;
      const isOk = el.dataset.option === drill.correctAnswer;
      playChime(isOk ? 'success' : 'error');
      triggerFrogAnswerReaction(isOk ? 'correct' : 'wrong');
      render();
      break;
    }

    case 'play-drill-pair': {
      const drill = lesson.completionDrills[state.drillIndex] || lesson.completionDrills[0];
      (async () => {
        await speakChinese(drill.promptText, state.audioSpeed);
        await new Promise((r) => setTimeout(r, 450));
        await speakChinese(drill.correctAnswer, state.audioSpeed);
      })();
      break;
    }

    case 'prev-drill':
      state.drillIndex = (state.drillIndex - 1 + lesson.completionDrills.length) % lesson.completionDrills.length;
      state.selectedDrillOption = null;
      state.isDrillSubmitted = false;
      playChime('click');
      render();
      break;

    case 'next-drill':
      state.drillIndex = (state.drillIndex + 1) % lesson.completionDrills.length;
      state.selectedDrillOption = null;
      state.isDrillSubmitted = false;
      playChime('click');
      render();
      break;

    case 'reset-drill':
      state.selectedDrillOption = null;
      state.isDrillSubmitted = false;
      playChime('click');
      render();
      break;

    case 'set-ex-filter':
      state.exerciseFilter = el.dataset.filter;
      render();
      break;

    case 'reset-all-exercises':
      state.reorderSelectedIndices = {};
      state.choiceAnswers = {};
      state.judgeAnswers = {};
      state.submittedExercises = {};
      playChime('click');
      render();
      break;

    case 'pick-word': {
      const exId = el.dataset.exId;
      const wIdx = Number(el.dataset.wordIdx);
      const list = state.reorderSelectedIndices[exId] || [];
      if (!list.includes(wIdx)) {
        state.reorderSelectedIndices[exId] = [...list, wIdx];
        playChime('click');
        render();
      }
      break;
    }

    case 'unpick-word': {
      const exId = el.dataset.exId;
      const orderIdx = Number(el.dataset.orderIdx);
      state.reorderSelectedIndices[exId] = (state.reorderSelectedIndices[exId] || []).filter((_, i) => i !== orderIdx);
      playChime('click');
      render();
      break;
    }

    case 'clear-reorder':
      state.reorderSelectedIndices[el.dataset.exId] = [];
      playChime('click');
      render();
      break;

    case 'submit-reorder': {
      const ex = exercises.find((item) => item.id === el.dataset.exId);
      if (ex) {
        state.submittedExercises[ex.id] = true;
        if (isExerciseCorrect(ex)) {
          playChime('success');
          launchConfetti({ particleCount: 40, origin: { y: 0.7 } });
          triggerFrogAnswerReaction('correct');
        } else {
          playChime('error');
          triggerFrogAnswerReaction('wrong');
        }
        render();
      }
      break;
    }

    case 'answer-ex-choice': {
      const ex = exercises.find((item) => item.id === el.dataset.exId);
      if (ex) {
        state.choiceAnswers[ex.id] = el.dataset.opt;
        state.submittedExercises[ex.id] = true;
        const isOk = el.dataset.opt === ex.correctAnswer;
        playChime(isOk ? 'success' : 'error');
        triggerFrogAnswerReaction(isOk ? 'correct' : 'wrong');
        render();
      }
      break;
    }

    case 'answer-ex-judge': {
      const ex = exercises.find((item) => item.id === el.dataset.exId);
      if (ex) {
        const val = el.dataset.val === 'true';
        state.judgeAnswers[ex.id] = val;
        state.submittedExercises[ex.id] = true;
        const isOk = val === ex.isGrammarCorrect;
        playChime(isOk ? 'success' : 'error');
        triggerFrogAnswerReaction(isOk ? 'correct' : 'wrong');
        render();
      }
      break;
    }

    case 'retry-ex': {
      const exId = el.dataset.exId;
      delete state.submittedExercises[exId];
      delete state.reorderSelectedIndices[exId];
      delete state.choiceAnswers[exId];
      delete state.judgeAnswers[exId];
      playChime('click');
      render();
      break;
    }

    // ---- AI Call & Little Prince Character Controls ----
    case 'switch-lp-scene': {
      const nextScene = el.dataset.sceneId || 'sunset-stars';
      state.lpSceneId = nextScene;
      littlePrince.applyScene(nextScene);
      playChime('click');
      break;
    }

    case 'lp-set-expression': {
      const expr = el.dataset.expr || 'smile';
      stopSpeech();
      littlePrince.setExpression(expr);
      playChime('click');
      break;
    }

    case 'lp-blink-once': {
      if (littlePrince.expression === 'closed_eyes' || littlePrince.expression === 'praise') {
        littlePrince.setExpression('smile');
      }
      littlePrince.blinkOnce(true);
      playChime('click');
      break;
    }

    case 'lp-preview-viseme': {
      const visemeKey = el.dataset.viseme || 'a';
      const cn = el.dataset.cn || '妈';
      const py = el.dataset.pinyin || 'mā';
      stopSpeech();
      // Hold and emphasize the chosen mouth shape while speaking the sample syllable
      speakChinese(cn, 0.72, {
        onStart: () => {
          littlePrince.setExpression('talking');
          littlePrince.setViseme(visemeKey, `${cn} (${py})`);
        },
        onEnd: () => {
          setTimeout(() => {
            if (!littlePrince._isSpeaking && state.activeTab === 'call') {
              littlePrince.setExpression('smile');
            }
          }, 420);
        }
      });
      break;
    }

    case 'lp-demo-greeting':
    case 'speak-xiaoyu-msg': {
      const text = el.dataset.text || '';
      const pinyin = el.dataset.pinyin || '';
      speakWithLittlePrince(text, pinyin, { celebrate: false });
      break;
    }

    case 'select-call-topic':
      selectCallTopic(el.dataset.topicId);
      break;

    case 'toggle-auto-record':
      state.autoRecordCall = !state.autoRecordCall;
      playChime('click');
      updateCallDynamicPanel();
      break;

    case 'toggle-call-recording': {
      const topic = CALL_TOPICS.find((t) => t.id === state.callTopicId) || CALL_TOPICS[0];
      if (state.isCallRecording) {
        playChime('click');
        stopAndSaveCallRecording(topic, [...state.callMessages]);
      } else {
        playChime('click');
        startCallRecording();
      }
      break;
    }

    case 'download-recording':
      triggerRecordingDownload(el.dataset.url || '', el.dataset.filename || 'TieuNgu_GhiAm.webm');
      playChime('click');
      break;

    case 'copy-recording-link':
      copyRecordingShareLink(el.dataset.url || '', el.dataset.recKey || 'latest');
      break;

    case 'retry-upload-recording':
      if (lastRecordedBlob && state.latestCallRecording) {
        uploadRecordingBlobToServer(lastRecordedBlob.blob, state.latestCallRecording, lastRecordedBlob.messages);
      }
      break;

    case 'remove-recording-history': {
      const recId = el.dataset.recId;
      state.savedCallRecordings = (state.savedCallRecordings || []).filter((item) => item.id !== recId);
      persistSavedCallRecordings(state.savedCallRecordings);
      playChime('click');
      updateCallRecordingsHistorySection();
      break;
    }

    case 'start-call': {
      const topic = CALL_TOPICS.find((t) => t.id === state.callTopicId) || CALL_TOPICS[0];
      stopSpeech();
      stopCallListening(true);
      if (state.isCallRecording) {
        callRecorder.cancel();
        state.isCallRecording = false;
        if (callRecordTimer) clearInterval(callRecordTimer);
      }
      state.callState = 'ringing';
      state.callDuration = 0;
      state.callTurnIndex = 0;
      state.callMessages = [];
      state.pendingCorrection = null;
      state.consecutiveSilenceNudges = 0;
      state.callTextInput = '';
      state.callMicError = '';
      state.callRecordingError = '';
      state.callRecordingUploading = false;
      state.latestCallRecording = null;
      state.autoListenEnabled = true;
      playChime('call_ring');
      littlePrince.setExpression('smile');
      littlePrince.blinkOnce(true);

      // Start dual-channel call recording on user gesture (also unlocks mic permission cleanly)
      if (state.autoRecordCall) {
        startCallRecording();
      } else if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices
          .getUserMedia({ audio: true })
          .then((stream) => {
            stream.getTracks().forEach((t) => t.stop());
          })
          .catch(() => {
            // Permission prompt declined or unavailable; handled kindly when auto-listen activates
          });
      }

      if (topic?.openingMessage?.chinese) {
        prefetchXiaoYuVoice(topic.openingMessage.chinese, { voiceName: 'Zephyr', rate: state.audioSpeed });
      }
      prefetchUpcomingCallTurns(topic, 0);
      updateCallDynamicPanel();

      setTimeout(() => {
        if (state.callState !== 'ringing') return;
        playChime('success');
        state.callState = 'connected';
        state.callMessages = [
          {
            sender: 'xiaoyu',
            chinese: topic.openingMessage.chinese,
            pinyin: topic.openingMessage.pinyin,
            vietnamese: topic.openingMessage.vietnamese,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ];
        state.suggestedReplies = topic.sampleReplies;
        state.coachingTip = `Đang luyện ${topic.title}: hãy lắng nghe Tiểu Ngữ và tự suy nghĩ câu trả lời bằng tiếng Trung nhé!`;
        updateCallDynamicPanel();
        speakWithLittlePrince(topic.openingMessage.chinese, topic.openingMessage.pinyin, { celebrate: false });
        prefetchUpcomingCallTurns(topic, 0);

        if (callTimer) clearInterval(callTimer);
        callTimer = setInterval(() => {
          if (state.callState === 'connected') {
            state.callDuration++;
            const disp = document.getElementById('call-duration-display');
            if (disp) disp.textContent = formatTime(state.callDuration);
          }
        }, 1000);
      }, 650);
      break;
    }

    case 'end-call': {
      const topic = CALL_TOPICS.find((t) => t.id === state.callTopicId) || CALL_TOPICS[0];
      const msgsSnapshot = [...state.callMessages];
      stopSpeech();
      stopCallListening(true);
      if (callTimer) clearInterval(callTimer);
      state.callState = 'ended';
      state.pendingCorrection = null;
      state.callTextInput = '';
      playChime('click');
      littlePrince.setExpression('closed_eyes');
      if (state.isCallRecording) {
        stopAndSaveCallRecording(topic, msgsSnapshot);
      } else {
        updateCallDynamicPanel();
      }
      break;
    }

    case 'send-call-reply':
      sendCallMessage(el.dataset.text || '', { fromSuggestion: el.dataset.suggestion === 'true' });
      break;

    case 'commit-call-speech':
      if (callRecognizer && state.isCallListening) {
        callRecognizer.commitNow();
      } else if (state.interimSpeech.trim()) {
        sendCallMessage(state.interimSpeech);
      }
      break;

    case 'clear-call-speech':
      state.interimSpeech = '';
      state.isUserSpeaking = false;
      if (callRecognizer && state.isCallListening) {
        callRecognizer.clearBuffer();
      }
      playChime('click');
      updateCallDynamicPanel();
      break;

    case 'toggle-call-mic': {
      if (state.isCallListening) {
        state.autoListenEnabled = false;
        stopCallListening(true);
        littlePrince.setExpression('smile');
        updateCallDynamicPanel();
      } else {
        stopSpeech();
        state.consecutiveSilenceNudges = 0;
        state.autoListenEnabled = true;
        startPatientCallListening();
      }
      break;
    }

    // ---- Themed Speaking (5 Topics: Video + Dialogue Q&A + Personal Monologue) ----
    case 'select-speaking-topic': {
      stopSpeech();
      stopAllPracticeRecorders();
      const t = SPEAKING_TOPICS.find((x) => x.id === el.dataset.topicId) || SPEAKING_TOPICS[0];
      state.speakingTopicId = t.id;
      state.speakingShowSampleSpeech = false;
      state.speakingError = '';
      playChime('click');
      render();
      break;
    }

    case 'set-speaking-subtab':
      stopAllPracticeRecorders();
      state.speakingSubTab = el.dataset.subtab === 'monologue' ? 'monologue' : 'dialogue';
      playChime('click');
      updateSpeakingPracticeSection();
      break;

    case 'toggle-speaking-pinyin':
      state.speakingShowPinyin = !state.speakingShowPinyin;
      playChime('click');
      updateSpeakingPracticeSection();
      break;

    case 'toggle-speaking-vi':
      state.speakingShowVi = !state.speakingShowVi;
      playChime('click');
      updateSpeakingPracticeSection();
      break;

    case 'toggle-speaking-sample-speech':
      state.speakingShowSampleSpeech = !state.speakingShowSampleSpeech;
      playChime('click');
      updateSpeakingPracticeSection();
      break;

    case 'toggle-dialogue-q-hint': {
      const qid = el.dataset.qid;
      state.speakingOpenHintIds[qid] = !state.speakingOpenHintIds[qid];
      playChime('click');
      updateSpeakingPracticeSection();
      break;
    }

    case 'play-speaking-all-questions': {
      const topic = SPEAKING_TOPICS.find((t) => t.id === state.speakingTopicId) || SPEAKING_TOPICS[0];
      stopSpeech();
      (async () => {
        for (let i = 0; i < topic.dialogueQuestions.length; i++) {
          await speakChinese(topic.dialogueQuestions[i].hanzi, state.audioSpeed);
          await new Promise((r) => setTimeout(r, 700));
        }
      })();
      break;
    }

    case 'toggle-dialogue-q-rec': {
      const qid = el.dataset.qid;
      const topic = SPEAKING_TOPICS.find((t) => t.id === state.speakingTopicId) || SPEAKING_TOPICS[0];
      const qObj = topic.dialogueQuestions.find((q) => q.id === qid);
      if (!qObj) break;

      if (state.speakingRecordingQId === qid) {
        stopSpeakingAudioCapture();
        if (speakingRecognizer && speakingRecognizer.getCurrentTranscript()) {
          speakingRecognizer.commitNow();
        } else {
          if (speakingRecognizer) speakingRecognizer.stop();
          state.speakingRecordingQId = null;
          updateSpeakingPracticeSection();
        }
        break;
      }

      stopSpeech();
      stopAllPracticeRecorders();
      const ansState = getDialogueAnswerState(qid);
      ansState.error = '';
      ansState.aiFeedback = null;
      state.speakingRecordingQId = qid;
      playChime('click');
      updateSpeakingPracticeSection();

      startSpeakingAudioCapture((audioUrl) => {
        ansState.audioUrl = audioUrl;
        updateSpeakingPracticeSection();
      });

      if (!speakingRecognizer) speakingRecognizer = new ChineseSpeechRecognizer();
      if (!speakingRecognizer.isSupported) {
        ansState.error = 'Trình duyệt chưa hỗ trợ nhận diện giọng nói trực tiếp, nhưng bản ghi âm vẫn được lưu! Bạn có thể gõ thêm chữ Hán vào ô bên dưới để AI nhận xét.';
        updateSpeakingPracticeSection();
        break;
      }

      speakingRecognizer.start(
        (transcript, isFinal) => {
          ansState.transcript = transcript;
          if (isFinal) {
            state.speakingRecordingQId = null;
            stopSpeakingAudioCapture();
            updateSpeakingPracticeSection();
            if (transcript.trim()) {
              checkDialogueAnswerWithAI(qObj);
            }
          } else {
            const inputEl = document.querySelector(`.sp-qa-manual-input[data-qid="${qid}"]`);
            if (inputEl) {
              inputEl.value = transcript;
            } else {
              updateSpeakingPracticeSection();
            }
          }
        },
        () => {
          ansState.error = 'Micro đang chờ cấp quyền hoặc chưa nghe rõ âm thanh. Bạn hãy thử nhấn ghi âm lại hoặc gõ câu trả lời trực tiếp nhé!';
          state.speakingRecordingQId = null;
          stopSpeakingAudioCapture();
          updateSpeakingPracticeSection();
        },
        () => {
          state.speakingRecordingQId = null;
          stopSpeakingAudioCapture();
          updateSpeakingPracticeSection();
        },
        { patientMode: true, silenceTimeoutMs: 4200 }
      );
      break;
    }

    case 'check-dialogue-q-ai': {
      const qid = el.dataset.qid;
      const topic = SPEAKING_TOPICS.find((t) => t.id === state.speakingTopicId) || SPEAKING_TOPICS[0];
      const qObj = topic.dialogueQuestions.find((q) => q.id === qid);
      if (qObj) {
        checkDialogueAnswerWithAI(qObj);
      }
      break;
    }

    case 'toggle-monologue-rec': {
      const topicId = el.dataset.topicId || state.speakingTopicId;
      const mState = getMonologueState(topicId);

      if (mState.isRecording) {
        mState.isRecording = false;
        stopSpeakingAudioCapture();
        if (speakingRecognizer) {
          const live = speakingRecognizer.getCurrentTranscript();
          if (live) {
            mState.transcript = mState._prefixTranscript
              ? `${mState._prefixTranscript} ${live}`.trim()
              : live;
          }
          speakingRecognizer.stop();
        }
        delete mState._prefixTranscript;
        playChime('ding');
        updateSpeakingPracticeSection();
        break;
      }

      stopSpeech();
      stopAllPracticeRecorders();
      mState.isRecording = true;
      mState.error = '';
      mState._prefixTranscript = (mState.transcript || '').trim();
      playChime('click');
      updateSpeakingPracticeSection();

      startSpeakingAudioCapture((audioUrl) => {
        mState.audioUrl = audioUrl;
        updateSpeakingPracticeSection();
      });

      if (!speakingRecognizer) speakingRecognizer = new ChineseSpeechRecognizer();
      if (!speakingRecognizer.isSupported) {
        mState.error = 'Trình duyệt này chưa hỗ trợ chuyển giọng nói thành chữ tự động — âm thanh vẫn đang được ghi âm, và bạn có thể gõ nội dung bài nói vào khung Transcript để AI chấm điểm thang 100!';
        updateSpeakingPracticeSection();
        break;
      }

      speakingRecognizer.start(
        (transcript, isFinal) => {
          const combined = mState._prefixTranscript
            ? `${mState._prefixTranscript} ${transcript}`.trim()
            : transcript;
          mState.transcript = combined;
          if (isFinal) {
            mState.isRecording = false;
            delete mState._prefixTranscript;
            stopSpeakingAudioCapture();
            updateSpeakingPracticeSection();
          } else {
            const ta = document.getElementById('speaking-monologue-transcript');
            if (ta) {
              ta.value = combined;
            }
          }
        },
        () => {
          mState.error = 'Micro đang chờ cấp quyền hoặc tín hiệu yếu. Bạn hãy thử nhấn ghi âm lại hoặc nhập nội dung vào khung Transcript để AI chấm điểm nhé!';
          mState.isRecording = false;
          delete mState._prefixTranscript;
          stopSpeakingAudioCapture();
          updateSpeakingPracticeSection();
        },
        () => {
          mState.isRecording = false;
          delete mState._prefixTranscript;
          stopSpeakingAudioCapture();
          updateSpeakingPracticeSection();
        },
        { patientMode: true, ignoreFillers: false, silenceTimeoutMs: 60000 }
      );
      break;
    }

    case 'fill-monologue-from-dialogue': {
      const topic = SPEAKING_TOPICS.find((t) => t.id === (el.dataset.topicId || state.speakingTopicId)) || SPEAKING_TOPICS[0];
      const mState = getMonologueState(topic.id);
      const joined = topic.dialogueQuestions
        .map((q) => (state.speakingDialogueAnswers[q.id]?.transcript || '').trim())
        .filter(Boolean)
        .join('。');
      if (joined) {
        mState.transcript = joined.endsWith('。') ? joined : `${joined}。`;
        mState.error = '';
        playChime('click');
        updateSpeakingPracticeSection();
      }
      break;
    }

    case 'clear-monologue-transcript': {
      const mState = getMonologueState(el.dataset.topicId || state.speakingTopicId);
      mState.transcript = '';
      mState.result = null;
      mState.error = '';
      playChime('click');
      updateSpeakingPracticeSection();
      break;
    }

    case 'grade-monologue': {
      const topic = SPEAKING_TOPICS.find((t) => t.id === (el.dataset.topicId || state.speakingTopicId)) || SPEAKING_TOPICS[0];
      gradeMonologueWithAI(topic);
      break;
    }

    // ---- Shadowing & Listening ----
    case 'set-shadowing-subtab':
      stopAllPracticeRecorders();
      state.shadowingSubTab = el.dataset.subtab;
      stopSpeech();
      playChime('click');
      render();
      break;

    case 'set-shadowing-step': {
      const step = Number(el.dataset.step);
      state.shadowingStep = step;
      state.shadowingShowPinyin = step !== 3;
      state.shadowingShowVi = step !== 3;
      playChime('click');
      updateShadowingPracticeSection();
      break;
    }

    case 'select-shadowing-ex':
      stopSpeech();
      stopAllPracticeRecorders();
      state.selectedShadowingId = el.dataset.id;
      state.recordedAudioUrl = null;
      state.shadowingSpeechTranscript = '';
      state.shadowingSpeechScore = null;
      playChime('click');
      render();
      break;

    case 'set-shadowing-speed':
      state.shadowingSpeed = Number(el.dataset.speed);
      updateShadowingPracticeSection();
      break;

    case 'toggle-shadowing-pinyin':
      state.shadowingShowPinyin = !state.shadowingShowPinyin;
      updateShadowingPracticeSection();
      break;

    case 'toggle-shadowing-vi':
      state.shadowingShowVi = !state.shadowingShowVi;
      updateShadowingPracticeSection();
      break;

    case 'toggle-shadowing-rhythm':
      state.shadowingShowRhythm = !state.shadowingShowRhythm;
      updateShadowingPracticeSection();
      break;

    case 'play-shadowing-line': {
      const idx = Number(el.dataset.idx);
      state.shadowingPlayingIdx = idx;
      updateShadowingPracticeSection();
      speakChinese(el.dataset.text || '', state.shadowingSpeed, () => {
        state.shadowingPlayingIdx = null;
        updateShadowingPracticeSection();
      });
      break;
    }

    case 'play-shadowing-passage': {
      const ex = SHADOWING_EXERCISES.find((e) => e.id === state.selectedShadowingId) || SHADOWING_EXERCISES[0];
      stopSpeech();
      (async () => {
        for (let i = 0; i < ex.lines.length; i++) {
          state.shadowingPlayingIdx = i;
          updateShadowingPracticeSection();
          await speakChinese(ex.lines[i].hanzi, state.shadowingSpeed);
          await new Promise((r) => setTimeout(r, 600));
        }
        state.shadowingPlayingIdx = null;
        updateShadowingPracticeSection();
      })();
      break;
    }

    case 'toggle-shadowing-speech-check': {
      const rawTarget = el.dataset.target;
      const target = rawTarget === 'full' ? 'full' : Number(rawTarget);
      const ex = SHADOWING_EXERCISES.find((e) => e.id === state.selectedShadowingId) || SHADOWING_EXERCISES[0];
      const expectedText =
        target === 'full'
          ? ex.lines.map((l) => l.hanzi).join('')
          : ex.lines[target]?.hanzi || '';

      if (state.shadowingSpeechRecTarget === target) {
        if (shadowingSpeechRecognizer && shadowingSpeechRecognizer.getCurrentTranscript()) {
          shadowingSpeechRecognizer.commitNow();
        } else {
          if (shadowingSpeechRecognizer) shadowingSpeechRecognizer.stop();
          state.shadowingSpeechRecTarget = null;
          updateShadowingPracticeSection();
        }
        break;
      }

      stopSpeech();
      stopAllPracticeRecorders();
      state.shadowingSpeechRecTarget = target;
      state.shadowingSpeechTranscript = '';
      state.shadowingSpeechScore = null;
      playChime('click');
      updateShadowingPracticeSection();

      if (!shadowingSpeechRecognizer) shadowingSpeechRecognizer = new ChineseSpeechRecognizer();
      shadowingSpeechRecognizer.start(
        (transcript, isFinal) => {
          state.shadowingSpeechTranscript = transcript;
          if (isFinal) {
            state.shadowingSpeechRecTarget = null;
            const score = evaluateSpeech(transcript, expectedText);
            state.shadowingSpeechScore = score;
            if (score >= 80) {
              playChime('success');
              launchConfetti({ particleCount: 45, origin: { y: 0.7 } });
            } else {
              playChime('ding');
            }
          }
          updateShadowingPracticeSection();
        },
        () => {
          state.shadowingSpeechRecTarget = null;
          updateShadowingPracticeSection();
        },
        () => {
          state.shadowingSpeechRecTarget = null;
          updateShadowingPracticeSection();
        },
        { patientMode: true, silenceTimeoutMs: target === 'full' ? 6000 : 3500 }
      );
      break;
    }

    case 'answer-shadowing-quiz': {
      const qid = el.dataset.qid;
      const opt = el.dataset.opt;
      if (state.shadowingQuizAnswers[qid] !== undefined) break;
      const ex = SHADOWING_EXERCISES.find((e) => e.id === state.selectedShadowingId) || SHADOWING_EXERCISES[0];
      const qq = (ex.quickQuiz || []).find((x) => x.id === qid);
      state.shadowingQuizAnswers[qid] = opt;
      if (qq && opt === qq.correct) {
        playChime('success');
        triggerFrogAnswerReaction('correct');
      } else {
        playChime('click');
        triggerFrogAnswerReaction('wrong');
      }
      updateShadowingPracticeSection();
      break;
    }

    case 'toggle-shadowing-record':
      if (state.isRecordingLearner) {
        if (mediaRecorder && mediaRecorder.state !== 'inactive') {
          mediaRecorder.stop();
        }
        state.isRecordingLearner = false;
        playChime('ding');
        updateShadowingPracticeSection();
      } else {
        navigator.mediaDevices
          .getUserMedia({ audio: true })
          .then((stream) => {
            mediaStream = stream;
            mediaRecorder = new MediaRecorder(stream);
            audioChunks = [];
            mediaRecorder.ondataavailable = (e) => {
              if (e.data.size > 0) audioChunks.push(e.data);
            };
            mediaRecorder.onstop = () => {
              if (mediaStream) {
                mediaStream.getTracks().forEach((t) => t.stop());
                mediaStream = null;
              }
              const blob = new Blob(audioChunks, { type: 'audio/webm' });
              state.recordedAudioUrl = URL.createObjectURL(blob);
              updateShadowingPracticeSection();
            };
            mediaRecorder.start();
            state.isRecordingLearner = true;
            playChime('click');
            updateShadowingPracticeSection();
          })
          .catch(() => {});
      }
      break;

    case 'answer-listening-tf':
    case 'answer-listening-choice': {
      const q = LISTENING_QUESTIONS[state.listeningIdx];
      if (!q || state.listeningAnswers[q.id] !== undefined) break;
      const ans = action === 'answer-listening-tf' ? el.dataset.val === 'true' : el.dataset.opt;
      state.listeningAnswers[q.id] = ans;
      if (ans === q.correctAnswer) {
        state.listeningScore++;
        playChime('success');
        triggerFrogAnswerReaction('correct');
      } else {
        playChime('click');
        triggerFrogAnswerReaction('wrong');
      }
      render();
      break;
    }

    case 'next-listening':
      if (state.listeningIdx < LISTENING_QUESTIONS.length - 1) {
        state.listeningIdx++;
        playChime('click');
      } else {
        state.listeningFinished = true;
        playChime('success');
        launchConfetti({ particleCount: 70, origin: { y: 0.6 } });
      }
      render();
      break;

    case 'reset-listening':
      state.listeningIdx = 0;
      state.listeningAnswers = {};
      state.listeningScore = 0;
      state.listeningFinished = false;
      render();
      break;

    // ---- Translation Practice (13 Lessons) ----
    case 'select-translate-lesson':
      state.translateLessonId = el.dataset.lessonId || TRANSLATION_LESSONS[0].id;
      state.translateFilter = 'all';
      state.translateItemIdx = 0;
      stopSpeech();
      playChime('click');
      render();
      break;

    case 'set-translate-filter':
      state.translateFilter = el.dataset.filter || 'all';
      state.translateItemIdx = 0;
      playChime('click');
      render();
      break;

    case 'select-translate-item':
      state.translateItemIdx = Number(el.dataset.idx) || 0;
      playChime('click');
      render();
      break;

    case 'toggle-translate-pinyin':
      state.translateShowPinyin = !state.translateShowPinyin;
      playChime('click');
      render();
      break;

    case 'check-translate-answer': {
      const lesson = getActiveTranslationLesson();
      const filteredItems = getFilteredTranslationItems(lesson);
      const itemId = el.dataset.itemId;
      const item =
        lesson.items.find((i) => i.id === itemId) ||
        filteredItems[state.translateItemIdx] ||
        lesson.items[0];
      const box = document.getElementById('translate-answer-box');
      const rawInput = box ? box.value : state.translateInputs[item.id] || '';
      state.translateInputs[item.id] = rawInput;

      const evalRes = evaluateTranslationAnswer(item, rawInput);
      state.translateResults[item.id] = {
        checked: true,
        isCorrect: evalRes.isCorrect,
        feedbackVi: evalRes.feedbackVi
      };

      if (evalRes.isCorrect) {
        playChime('success');
        triggerFrogAnswerReaction('correct');
        const allDone = lesson.items.every((it) => state.translateResults[it.id]?.isCorrect);
        if (allDone) {
          launchConfetti({ particleCount: 75, origin: { y: 0.6 } });
        }
      } else {
        playChime('click');
        triggerFrogAnswerReaction('wrong');
      }
      render();
      break;
    }

    case 'retry-translate-item': {
      const itemId = el.dataset.itemId;
      if (itemId) {
        state.translateInputs[itemId] = '';
        delete state.translateResults[itemId];
      }
      playChime('click');
      render();
      const box = document.getElementById('translate-answer-box');
      if (box) box.focus();
      break;
    }

    case 'prev-translate-item':
      if (state.translateItemIdx > 0) {
        state.translateItemIdx--;
        playChime('click');
        render();
      }
      break;

    case 'next-translate-item': {
      const lesson = getActiveTranslationLesson();
      const filteredItems = getFilteredTranslationItems(lesson);
      if (state.translateItemIdx < filteredItems.length - 1) {
        state.translateItemIdx++;
        playChime('click');
        render();
      }
      break;
    }

    case 'reset-translate-lesson': {
      const lesson = getActiveTranslationLesson();
      lesson.items.forEach((it) => {
        delete state.translateInputs[it.id];
        delete state.translateResults[it.id];
      });
      state.translateItemIdx = 0;
      playChime('click');
      render();
      break;
    }
  }
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initStarryBackdrop();
  initFrogGuide();
  hydrateStaticIcons();
  updateSpeedButton();

  // Header navigation
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
  });

  document.getElementById('btn-brand-home')?.addEventListener('click', () => setActiveTab('lessons'));
  document.getElementById('btn-header-call')?.addEventListener('click', () => setActiveTab('call'));

  document.getElementById('btn-audio-speed')?.addEventListener('click', () => {
    state.audioSpeed = state.audioSpeed === 1.0 ? 0.75 : state.audioSpeed === 0.75 ? 0.85 : 1.0;
    updateSpeedButton();
    playChime('click');
  });

  // Modal controls
  const closeModal = () => {
    state.showRadicalModal = false;
    renderRadicalModal();
  };
  document.getElementById('btn-close-radical-modal')?.addEventListener('click', closeModal);
  document.getElementById('btn-close-radical-modal-foot')?.addEventListener('click', closeModal);
  document.getElementById('radical-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'radical-modal') closeModal();
    const actionEl = e.target.closest('[data-action]');
    if (actionEl) handleAction(actionEl, e);
  });

  document.getElementById('radical-search-input')?.addEventListener('input', (e) => {
    state.radicalSearchQuery = e.target.value;
    renderRadicalModal();
  });

  // Delegated click listener for main workspace
  const appView = document.getElementById('app-view');
  appView?.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      handleAction(actionEl, e);
    }
  });

  // Delegated input listener for live editing (Speaking Q&A, Monologue, Translation Practice)
  appView?.addEventListener('input', (e) => {
    const target = e.target;
    if (!target) return;
    if (target.id === 'speaking-monologue-transcript') {
      const topicId = target.dataset.topicId || state.speakingTopicId;
      const mState = getMonologueState(topicId);
      mState.transcript = target.value;
    } else if (target.classList?.contains('sp-qa-manual-input')) {
      const qid = target.dataset.qid;
      if (qid) {
        const ansState = getDialogueAnswerState(qid);
        ansState.transcript = target.value;
      }
    } else if (target.classList?.contains('translate-answer-input')) {
      const itemId = target.dataset.itemId;
      if (itemId) {
        state.translateInputs[itemId] = target.value;
      }
    }
  });

  // Ctrl+Enter / Cmd+Enter shortcut to check translation immediately
  appView?.addEventListener('keydown', (e) => {
    const target = e.target;
    if (target?.classList?.contains('translate-answer-input') && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      const checkBtn = appView.querySelector('[data-action="check-translate-answer"]');
      if (checkBtn) handleAction(checkBtn, e);
    }
  });

  render();
});
