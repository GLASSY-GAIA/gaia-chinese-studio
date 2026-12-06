import type { Emotion, ReadingStyle, VoiceConfig, VoicePersonality } from "../../types/domain";
import { clampPitch, clampSpeed, normalizePersonality } from "./types";

/**
 * Curated Mandarin voice roster. Each persona names the studio voice for every engine:
 *
 *   azure   Azure AI Speech neural voice (AZURE_SPEECH_KEY) — the full roster, with speaking styles
 *   edge    Edge "Read Aloud" neural voices (free, no key). Edge only serves a subset of zh-CN voices,
 *           so personas without their own Edge voice borrow the closest one plus a prosody tweak.
 *   gemini  Gemini TTS prebuilt voice (GEMINI_API_KEY), used when the Microsoft voices fail.
 *   device  name hints for the best Web Speech voice on the learner's device (last resort).
 */
export interface Persona {
  azure: string;
  edge: string;
  /** Extra prosody when Edge borrows another voice (percent). */
  edgeTweak?: { pitchPct?: number; ratePct?: number };
  gemini: string;
  /** Style prompt for Gemini TTS. */
  geminiStyle: string;
  device: RegExp;
  female: boolean;
}

export const PERSONAS: Record<VoicePersonality, Persona> = {
  f_storyteller: {
    azure: "zh-CN-XiaoxiaoNeural",
    edge: "zh-CN-XiaoxiaoNeural",
    gemini: "Sulafat",
    geminiStyle: "warm, unhurried storyteller",
    device: /xiaoxiao|tingting|natural/i,
    female: true,
  },
  f_gentle: {
    azure: "zh-CN-XiaoyiNeural",
    edge: "zh-CN-XiaoyiNeural",
    gemini: "Leda",
    geminiStyle: "gentle, natural and conversational",
    device: /xiaoyi|meijia|sinji/i,
    female: true,
  },
  f_refined: {
    azure: "zh-CN-XiaohanNeural",
    edge: "zh-CN-XiaoxiaoNeural",
    edgeTweak: { pitchPct: -4, ratePct: -3 },
    gemini: "Kore",
    geminiStyle: "refined, crisp standard Mandarin",
    device: /xiaohan|xiaoxiao|tingting/i,
    female: true,
  },
  f_bright: {
    azure: "zh-CN-XiaomengNeural",
    edge: "zh-CN-XiaoyiNeural",
    edgeTweak: { pitchPct: 6, ratePct: 4 },
    gemini: "Aoede",
    geminiStyle: "bright, youthful and cheerful",
    device: /xiaomeng|xiaoyi|meijia/i,
    female: true,
  },
  m_narrator: {
    azure: "zh-CN-YunxiNeural",
    edge: "zh-CN-YunxiNeural",
    gemini: "Charon",
    geminiStyle: "deep, warm and expressive narrator",
    device: /yunxi|kangkang|male/i,
    female: false,
  },
  m_calm: {
    azure: "zh-CN-YunjianNeural",
    edge: "zh-CN-YunjianNeural",
    gemini: "Fenrir",
    geminiStyle: "calm, articulate and confident",
    device: /yunjian|yunxi|male/i,
    female: false,
  },
  m_casual: {
    azure: "zh-CN-YunyangNeural",
    edge: "zh-CN-YunyangNeural",
    gemini: "Puck",
    geminiStyle: "relaxed, everyday conversational",
    device: /yunyang|yunxi|male/i,
    female: false,
  },
};

export const personaOf = (v: Pick<VoiceConfig, "personality">) => PERSONAS[normalizePersonality(v.personality)];

export const EMOTION_STYLE: Record<Emotion, { style?: string; degree?: number; pitchPct: number; ratePct: number }> = {
  neutral: { pitchPct: 0, ratePct: 0 },
  happy: { style: "cheerful", pitchPct: 4, ratePct: 3 },
  curious: { style: "chat", pitchPct: 3, ratePct: 0 },
  sad: { style: "sad", pitchPct: -6, ratePct: -8 },
  excited: { style: "cheerful", degree: 1.6, pitchPct: 8, ratePct: 8 },
  soothing: { style: "gentle", pitchPct: -3, ratePct: -6 },
};

export const READING_STYLE: Record<ReadingStyle, { style?: string; ratePct: number }> = {
  audiobook: { ratePct: -4 },
  podcast: { style: "chat", ratePct: 0 },
  conversational: { style: "friendly", ratePct: 2 },
  news: { style: "newscast", ratePct: 4 },
};

export interface VoicePlan {
  voice: string;
  /** e.g. "+12%" */
  rate: string;
  pitch: string;
  expressAs?: { style: string; degree?: number };
}

const pct = (n: number) => `${n >= 0 ? "+" : ""}${Math.round(n)}%`;

export function planVoice(v: VoiceConfig, engine: "azure" | "edge" = "azure"): VoicePlan {
  const persona = personaOf(v);
  const emo = EMOTION_STYLE[v.emotion] ?? EMOTION_STYLE.neutral;
  const rs = READING_STYLE[v.style] ?? READING_STYLE.audiobook;
  const speed = clampSpeed(v.speed);
  const tweak = engine === "edge" ? (persona.edgeTweak ?? {}) : {};
  const style = emo.style ?? rs.style;
  return {
    voice: engine === "edge" ? persona.edge : persona.azure,
    rate: pct((speed - 1) * 100 + emo.ratePct + rs.ratePct + (tweak.ratePct ?? 0)),
    pitch: pct(emo.pitchPct + clampPitch(v.pitch) + (tweak.pitchPct ?? 0)),
    expressAs: style ? { style, degree: emo.degree } : undefined,
  };
}
