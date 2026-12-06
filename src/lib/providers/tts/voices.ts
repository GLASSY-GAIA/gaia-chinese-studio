import type { Emotion, ReadingStyle, VoiceConfig, VoicePersonality } from "../../types/domain";

/**
 * UI voice settings → real Mandarin (zh-CN) neural voices.
 *
 * Personality picks the voice. Emotion and reading style become an Azure `mstts:express-as` style
 * where the voice supports it, and are always also expressed as prosody (pitch/rate), which is
 * what the free Edge endpoint honours.
 */

export const ZH_VOICE: Record<VoicePersonality, string> = {
  warm_female: "zh-CN-XiaoxiaoNeural",
  calm_male: "zh-CN-YunxiNeural",
  cheerful_narrator: "zh-CN-XiaoyiNeural",
  storyteller: "zh-CN-YunjianNeural",
};
/** News style reads best with the broadcast voices. */
const NEWS_VOICE: Partial<Record<VoicePersonality, string>> = { calm_male: "zh-CN-YunyangNeural" };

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

export function planVoice(v: VoiceConfig): VoicePlan {
  const emo = EMOTION_STYLE[v.emotion] ?? EMOTION_STYLE.neutral;
  const rs = READING_STYLE[v.style] ?? READING_STYLE.audiobook;
  const speed = Math.min(1.5, Math.max(0.6, v.speed));
  const voice = (v.style === "news" && NEWS_VOICE[v.personality]) || ZH_VOICE[v.personality] || ZH_VOICE.warm_female;
  const style = emo.style ?? rs.style;
  return {
    voice,
    rate: pct((speed - 1) * 100 + emo.ratePct + rs.ratePct),
    pitch: pct(emo.pitchPct),
    expressAs: style ? { style, degree: emo.degree } : undefined,
  };
}
