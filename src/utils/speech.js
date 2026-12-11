// Native Swedish (sv-SE) Speech Engine for KlaraSFI
// 1. Primary: Plays pre-generated native Swedish MP3 audio clips (works on ALL devices/browsers with zero OS voice setup).
// 2. Fallback for custom text: Strictly selects sv-SE browser voices (never falls back to English/non-Swedish accents).

import audioManifest from '../data/audioManifest.json';

let _activeUtterance = null;
let _activeAudioEl = null;
const VOICE_PREF_KEY = 'klarasfi_sv_voice_uri';

export function getStudioAudioCount() {
  return Object.keys(audioManifest || {}).length;
}

export function isSpeechSupported() {
  return typeof window !== 'undefined' && (typeof Audio !== 'undefined' || 'speechSynthesis' in window);
}

function scoreSwedishVoice(voice) {
  const name = (voice.name || '').toLowerCase();
  const lang = (voice.lang || '').toLowerCase();
  let score = 0;

  if (lang === 'sv-se' || lang === 'sv_se') score += 50;
  else if (lang.startsWith('sv')) score += 20;

  if (name.includes('natural')) score += 40;
  if (name.includes('online')) score += 25;
  if (name.includes('google') && name.includes('svenska')) score += 35;
  if (name.includes('sofie') || name.includes('mattias') || name.includes('hillevi')) score += 30;
  if (name.includes('alva') || name.includes('klara') || name.includes('oskar') || name.includes('hedvig')) score += 25;
  if (name.includes('espeak') || name.includes('robot')) score -= 30;

  return score;
}

export function getSwedishVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  return voices
    .filter((v) => v.lang && v.lang.toLowerCase().startsWith('sv'))
    .sort((a, b) => scoreSwedishVoice(b) - scoreSwedishVoice(a));
}

export function getPreferredSwedishVoice() {
  const svVoices = getSwedishVoices();
  if (svVoices.length === 0) return null;

  try {
    const savedUri = localStorage.getItem(VOICE_PREF_KEY);
    if (savedUri) {
      const match = svVoices.find((v) => v.voiceURI === savedUri);
      if (match) return match;
    }
  } catch {
    // ignore storage errors
  }
  return svVoices[0];
}

export function setPreferredSwedishVoice(voiceURI) {
  try {
    localStorage.setItem(VOICE_PREF_KEY, voiceURI);
  } catch {
    // ignore
  }
}

export function subscribeVoicesChanged(callback) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return () => {};
  const handler = () => callback(getSwedishVoices());
  window.speechSynthesis.addEventListener?.('voiceschanged', handler);
  return () => {
    window.speechSynthesis.removeEventListener?.('voiceschanged', handler);
  };
}

/**
 * Normalizes Swedish abbreviations, clock times, and punctuation
 * so TTS speakers pronounce every sentence naturally without mistakes.
 */
export function normalizeSwedishForSpeech(rawText) {
  if (!rawText) return '';
  return rawText
    .replace(/\bt\.ex\./gi, 'till exempel')
    .replace(/\bo\.s\.v\.|\bosv\./gi, 'och så vidare')
    .replace(/\bp\.g\.a\.|\bpga\b/gi, 'på grund av')
    .replace(/\bbl\.a\./gi, 'bland annat')
    .replace(/\bkl\.\s*/gi, 'klockan ')
    .replace(/\bSFI\b/g, 'S F I')
    .replace(/\b1177\b/g, 'elva sjuttiosju')
    .replace(/(\d{2})\.(\d{2})\s*[–-]\s*(\d{2})\.(\d{2})/g, '$1 $2 till $3 $4')
    .replace(/(\d{2})\.(\d{2})/g, '$1 $2')
    .replace(/\s*\/\s*/g, ' eller ')
    .replace(/\.\.\./g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function hasStudioAudio(text) {
  const normalized = normalizeSwedishForSpeech(text);
  return Boolean(audioManifest[normalized]);
}

export function stopSpeaking() {
  if (_activeAudioEl) {
    try {
      _activeAudioEl.pause();
      _activeAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
    _activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  _activeUtterance = null;
}

export function speakSwedish(text, { rate = 0.94, onStart, onEnd, onError } = {}) {
  stopSpeaking();
  const normalized = normalizeSwedishForSpeech(text);
  const studioUrl = audioManifest[normalized];

  // 1. Primary path: Built-in native Swedish MP3 audio (100% reliable on every browser/phone)
  if (studioUrl && typeof Audio !== 'undefined') {
    try {
      const base = (import.meta.env.BASE_URL || './').replace(/\/?$/, '/');
      const resolvedUrl = studioUrl.startsWith('/') ? `${base}${studioUrl.slice(1)}` : studioUrl;
      const audio = new Audio(resolvedUrl);
      audio.playbackRate = rate;
      audio.onplay = () => {
        if (onStart) onStart({ name: 'Studio Swedish (sv-SE)', lang: 'sv-SE' });
      };
      audio.onended = () => {
        _activeAudioEl = null;
        if (onEnd) onEnd();
      };
      audio.onerror = () => {
        _activeAudioEl = null;
        if (onError) onError('Could not play Swedish audio file.');
      };
      _activeAudioEl = audio;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          _activeAudioEl = null;
          if (onError) onError(err?.message || 'Tap Play again to enable audio.');
        });
      }
      return true;
    } catch (err) {
      if (onError) onError(err?.message || 'Audio playback failed.');
      return false;
    }
  }

  // 2. Fallback for custom text: Strict browser sv-SE voice (never English accent)
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onError) onError('Speech synthesis is not supported in this browser.');
    return false;
  }

  const chosenVoice = getPreferredSwedishVoice();
  if (!chosenVoice) {
    if (onError) {
      onError('No native Swedish (sv-SE) voice is installed on this browser for custom text.');
    }
    return false;
  }

  try {
    const utterance = new SpeechSynthesisUtterance(normalized);
    utterance.voice = chosenVoice;
    utterance.lang = chosenVoice.lang || 'sv-SE';
    utterance.rate = rate;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      if (onStart) onStart(chosenVoice);
    };
    utterance.onend = () => {
      _activeUtterance = null;
      if (onEnd) onEnd();
    };
    utterance.onerror = (e) => {
      _activeUtterance = null;
      if (onError) onError(e?.error || 'Audio playback stopped.');
    };

    _activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch (err) {
    if (onError) onError(err?.message || 'Unable to play Swedish audio.');
    return false;
  }
}
