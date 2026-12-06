import type { Emotion, ReadingStyle, VoiceConfig, VoicePersonality } from "../../types/domain";

/**
 * ITTSProvider — expressive Mandarin TTS.
 * speed 0.6–1.4, pitch ±20%, emotion, reading style, and voice persona.
 */

export interface TTSRequest {
  text: string;
  /** Tone-marked pinyin syllables (optional; lets providers/mocks shape prosody). */
  syllables?: string[];
  voice: VoiceConfig;
}

export interface TTSMark {
  /** Character offset into `text`. */
  charIndex: number;
  /** Start time of that character's syllable. */
  timeMs: number;
}

export interface TTSResult {
  audio: ArrayBuffer;
  mimeType: string;
  durationMs: number;
  /** Per-syllable timing marks for karaoke-style highlighting. */
  marks: TTSMark[];
  provider: string;
}

export interface VoiceInfo {
  id: VoicePersonality;
  labelVi: string;
  labelEn: string;
  gender: "female" | "male";
}

export interface ITTSProvider {
  readonly id: string;
  synthesize(req: TTSRequest): Promise<TTSResult>;
  listVoices(): VoiceInfo[];
}

export const VOICES: VoiceInfo[] = [
  { id: "f_storyteller", labelVi: "Nữ – Kể chuyện ấm áp", labelEn: "Warm Storyteller", gender: "female" },
  { id: "f_gentle", labelVi: "Nữ – Dịu dàng, tự nhiên", labelEn: "Gentle Conversational", gender: "female" },
  { id: "f_refined", labelVi: "Nữ – Thanh lịch, chuẩn mực", labelEn: "Refined & Crisp", gender: "female" },
  { id: "f_bright", labelVi: "Nữ – Trẻ trung, tươi sáng", labelEn: "Bright & Youthful", gender: "female" },
  { id: "m_narrator", labelVi: "Nam – Trầm ấm, truyền cảm", labelEn: "Deep Narrator", gender: "male" },
  { id: "m_calm", labelVi: "Nam – Điềm đạm, tự tin", labelEn: "Calm & Articulate", gender: "male" },
  { id: "m_casual", labelVi: "Nam – Tự nhiên, đời thường", labelEn: "Casual Conversational", gender: "male" },
];

export const VOICE_IDS = VOICES.map((v) => v.id) as [VoicePersonality, ...VoicePersonality[]];

const LEGACY: Record<string, VoicePersonality> = {
  warm_female: "f_storyteller",
  calm_male: "m_narrator",
  cheerful_narrator: "f_bright",
  storyteller: "m_calm",
};

/** Any stored persona id (old or new) → a current one. */
export function normalizePersonality(id: string | undefined): VoicePersonality {
  if (id && (VOICE_IDS as string[]).includes(id)) return id as VoicePersonality;
  return LEGACY[id ?? ""] ?? "f_storyteller";
}

export const SPEED_MIN = 0.6;
export const SPEED_MAX = 1.4;
export const PITCH_RANGE = 20;

export const EMOTIONS: Emotion[] = ["neutral", "happy", "curious", "sad", "excited", "soothing"];
export const STYLES: ReadingStyle[] = ["audiobook", "podcast", "conversational", "news"];

export const clampSpeed = (s: number) => Math.min(SPEED_MAX, Math.max(SPEED_MIN, s));
export const clampPitch = (p: number | undefined) => Math.min(PITCH_RANGE, Math.max(-PITCH_RANGE, Math.round(p ?? 0)));

/** Stable hash for the tts_assets cache key (sentence text + voice config). */
export function voiceConfigHash(text: string, v: VoiceConfig, provider: string): string {
  const s = `${provider}|${v.personality}|${v.speed.toFixed(2)}|${clampPitch(v.pitch)}|${v.emotion}|${v.style}|${text}`;
  // FNV-1a 32-bit ×2 (different seeds) -> 16 hex chars; fine for a cache key.
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193 ^ 0x5bd1e995;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ c, 0x5bd1e995) >>> 0;
  }
  return h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
}
