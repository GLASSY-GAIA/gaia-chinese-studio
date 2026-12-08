import { EDITION } from "@/config/appEdition";
import { personaOf } from "../providers/tts/voices";
import type { VoiceConfig } from "../types/domain";

const premium = /natural|neural|online|premium|enhanced/i;
const maleName = /yunxi|yunjian|yunyang|yunxia|kangkang|keita|otoya|daichi|naoki|injoon|bongjin|gookmin|hyunsu|male|男|남/i;
const lang = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-").toLowerCase();

/**
 * Score of a Web Speech voice for Mandarin: Microsoft "Online (Natural)" neural voices first, then
 * Google 普通话, Apple's enhanced/premium Tingting · Meijia, then any zh-CN voice. Cantonese
 * (zh-HK / yue) voices are never chosen for Mandarin. −1 = not a Mandarin voice.
 */
export function mandarinVoiceScore(v: Pick<SpeechSynthesisVoice, "name" | "lang">, persona?: { device: RegExp; female: boolean }): number {
  const l = v.lang.replace("_", "-").toLowerCase();
  if (EDITION.target !== "zh") return editionVoiceScore(v, l, persona);
  if (!/^(zh|cmn)/.test(l) || /^(zh-hk|yue)/.test(l) || /cantonese|粤|粵/i.test(v.name)) return -1;
  let s = l === "zh-cn" || l.startsWith("cmn") ? 20 : l === "zh" ? 15 : 6;
  if (/microsoft/i.test(v.name) && /online|natural/i.test(v.name)) s += 50;
  else if (premium.test(v.name)) s += 30;
  if (/google/i.test(v.name) && /普通话|mandarin|中国大陆|zh-cn/i.test(v.name + v.lang)) s += 35;
  if (/tingting|meijia|婷婷|美佳/i.test(v.name)) s += 15;
  if (persona) {
    if (persona.device.test(v.name)) s += 25;
    if (maleName.test(v.name) === !persona.female) s += 8;
  }
  return s;
}

/** Japanese / Korean editions: any ja / ko voice, neural and Google ones first. */
function editionVoiceScore(v: Pick<SpeechSynthesisVoice, "name" | "lang">, l: string, persona?: { device: RegExp; female: boolean }): number {
  const t = EDITION.target;
  if (!l.startsWith(t)) return -1;
  let s = l === EDITION.locale.toLowerCase() ? 20 : 15;
  if (/microsoft/i.test(v.name) && /online|natural/i.test(v.name)) s += 50;
  else if (premium.test(v.name)) s += 30;
  if (/google/i.test(v.name)) s += 35;
  if (persona) {
    if (persona.device.test(v.name)) s += 25;
    if (maleName.test(v.name) === !persona.female) s += 8;
  }
  return s;
}

/** Best Web Speech voice for a persona, by score (never simply voices[0]). */
export function deviceVoiceFor(cfg: Pick<VoiceConfig, "personality">): SpeechSynthesisVoice | undefined {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return undefined;
  const voices = window.speechSynthesis.getVoices();
  const p = personaOf(cfg);
  let best: SpeechSynthesisVoice | undefined;
  let top = -1;
  for (const v of voices) {
    const sc = mandarinVoiceScore(v, p);
    if (sc > top) {
      top = sc;
      best = v;
    }
  }
  return best ?? voices.find((v) => lang(v).startsWith(EDITION.target));
}

/**
 * Web Speech pitch is 0–2 (1 = natural); our setting is ±20 %. The persona's own prosody is added, so
 * profiles stay subtly different even when the device has only one zh-CN voice.
 */
export const devicePitch = (pitch: number | undefined, cfg?: Pick<VoiceConfig, "personality">) =>
  Math.max(0.5, Math.min(1.5, 1 + ((pitch ?? 0) + (cfg ? personaOf(cfg).base.pitchPct * 1.5 : 0)) / 100));

/** Web Speech rate with the persona's own pace folded in. */
export const deviceRate = (speed: number, cfg?: Pick<VoiceConfig, "personality">) => Math.max(0.5, Math.min(2, speed * (1 + (cfg ? personaOf(cfg).base.ratePct : 0) / 100)));
