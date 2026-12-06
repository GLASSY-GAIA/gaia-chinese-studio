import { personaOf } from "../providers/tts/voices";
import type { VoiceConfig } from "../types/domain";

const isZhCn = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-").toLowerCase() === "zh-cn";
const premium = /natural|neural|online|premium|enhanced/i;
const maleName = /yunxi|yunjian|yunyang|yunxia|kangkang|male|男/i;

/**
 * Best Web Speech voice for a persona: its own named voice if the device has it, then a premium
 * (natural/neural) zh-CN voice of the right gender, then any zh-CN, then any Chinese voice.
 */
export function deviceVoiceFor(cfg: Pick<VoiceConfig, "personality">): SpeechSynthesisVoice | undefined {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return undefined;
  const voices = window.speechSynthesis.getVoices();
  const p = personaOf(cfg);
  const zh = voices.filter(isZhCn);
  const genderOk = (v: SpeechSynthesisVoice) => maleName.test(v.name) === !p.female;
  return (
    zh.find((v) => p.device.test(v.name) && premium.test(v.name)) ??
    zh.find((v) => premium.test(v.name) && genderOk(v)) ??
    zh.find((v) => p.device.test(v.name)) ??
    zh.find(genderOk) ??
    zh[0] ??
    voices.find((v) => v.lang.toLowerCase().startsWith("zh"))
  );
}

/**
 * Web Speech pitch is 0–2 (1 = natural); our setting is ±20 %. The persona's own prosody is added, so
 * profiles stay subtly different even when the device has only one zh-CN voice.
 */
export const devicePitch = (pitch: number | undefined, cfg?: Pick<VoiceConfig, "personality">) =>
  Math.max(0.5, Math.min(1.5, 1 + ((pitch ?? 0) + (cfg ? personaOf(cfg).base.pitchPct * 1.5 : 0)) / 100));

/** Web Speech rate with the persona's own pace folded in. */
export const deviceRate = (speed: number, cfg?: Pick<VoiceConfig, "personality">) => Math.max(0.5, Math.min(2, speed * (1 + (cfg ? personaOf(cfg).base.ratePct : 0) / 100)));
