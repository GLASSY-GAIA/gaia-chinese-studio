import type { Emotion, ReadingStyle, VoiceConfig, VoicePersonality } from "../../types/domain";

/**
 * ITTSProvider — expressive Mandarin TTS.
 * speed 0.6–1.5, emotion, reading style, and voice personality.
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
}

export interface ITTSProvider {
  readonly id: string;
  synthesize(req: TTSRequest): Promise<TTSResult>;
  listVoices(): VoiceInfo[];
}

export const VOICES: VoiceInfo[] = [
  { id: "warm_female", labelVi: "Nữ ấm áp", labelEn: "Warm Female" },
  { id: "calm_male", labelVi: "Nam điềm tĩnh", labelEn: "Calm Male" },
  { id: "cheerful_narrator", labelVi: "Người kể vui tươi", labelEn: "Cheerful Narrator" },
  { id: "storyteller", labelVi: "Người kể chuyện", labelEn: "Storyteller" },
];

export const EMOTIONS: Emotion[] = ["neutral", "happy", "curious", "sad", "excited", "soothing"];
export const STYLES: ReadingStyle[] = ["audiobook", "podcast", "conversational", "news"];

export const clampSpeed = (s: number) => Math.min(1.5, Math.max(0.6, s));

/** Stable hash for the tts_assets cache key (sentence text + voice config). */
export function voiceConfigHash(text: string, v: VoiceConfig, provider: string): string {
  const s = `${provider}|${v.personality}|${v.speed.toFixed(2)}|${v.emotion}|${v.style}|${text}`;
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
