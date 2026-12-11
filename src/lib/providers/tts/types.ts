import { EDITION } from "@/config/appEdition";
import { L } from "@/i18n/messages";
import type { Emotion, ReadingStyle, VoiceConfig, VoicePersonality } from "../../types/domain";

/**
 * ITTSProvider — expressive Mandarin TTS.
 * speed 0.5–2.0, pitch ±20%, emotion, reading style, and voice persona.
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

const ZH_VOICES: VoiceInfo[] = [
  { id: "xiaoxiao", labelVi: L("Hiểu Hiểu · Nữ ấm áp kể chuyện", "Warm Storyteller"), labelEn: "Warm Storyteller", gender: "female" },
  { id: "xiaoyi", labelVi: L("Hiểu Nghệ · Nữ trẻ trung tự nhiên", "Bright Conversational Youth"), labelEn: "Bright Conversational Youth", gender: "female" },
  { id: "xiaomeng", labelVi: L("Hiểu Mộng · Nữ dịu dàng podcast", "Soft Late-Night Podcast Host"), labelEn: "Soft Late-Night Podcast Host", gender: "female" },
  { id: "xiaorui", labelVi: L("Hiểu Duệ · Nữ trầm tĩnh sách nói", "Mature Calm Audiobook Narrator"), labelEn: "Mature Calm Audiobook Narrator", gender: "female" },
  { id: "yunxi", labelVi: L("Vân Hy · Nam thanh niên truyền cảm", "Expressive Young Male"), labelEn: "Expressive Young Male", gender: "male" },
  { id: "yunjian", labelVi: L("Vân Kiện · Nam trầm ấm điềm đạm", "Deep Calm Male Narrator"), labelEn: "Deep Calm Male Narrator", gender: "male" },
  { id: "yunyang", labelVi: L("Vân Dương · Nam phát thanh viên chuẩn mực", "Crisp Broadcast Male"), labelEn: "Crisp Broadcast Male", gender: "male" },
  { id: "yunxia", labelVi: L("Vân Hạ · Thiếu niên trong trẻo", "Clear Youthful Voice"), labelEn: "Clear Youthful Voice", gender: "male" },
];

/** Outside the Chinese app the personas keep their character names only (no Chinese voice names). */
export const VOICES: VoiceInfo[] =
  EDITION.target === "zh" ? ZH_VOICES : ZH_VOICES.map((v) => ({ ...v, labelVi: v.labelVi.replace(/^[^·]+·\s*/, "").replace(/^./, (c) => c.toUpperCase()) }));

export const VOICE_IDS = VOICES.map((v) => v.id) as [VoicePersonality, ...VoicePersonality[]];

const LEGACY: Record<string, VoicePersonality> = {
  warm_female: "xiaoxiao",
  calm_male: "yunjian",
  cheerful_narrator: "xiaoyi",
  storyteller: "yunxi",
  f_storyteller: "xiaoxiao",
  f_gentle: "xiaomeng",
  f_refined: "xiaorui",
  f_bright: "xiaoyi",
  m_narrator: "yunxi",
  m_calm: "yunjian",
  m_casual: "yunyang",
};

/** Any stored persona id (old or new) → a current one. */
export function normalizePersonality(id: string | undefined): VoicePersonality {
  if (id && (VOICE_IDS as string[]).includes(id)) return id as VoicePersonality;
  return LEGACY[id ?? ""] ?? "xiaoxiao";
}

export const SPEED_MIN = 0.5;
export const SPEED_MAX = 2;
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
