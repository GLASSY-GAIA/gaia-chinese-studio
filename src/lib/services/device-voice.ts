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
// ── Device voice chosen ahead of time ──────────────────────────────────────────────────────────
// getVoices() and the scoring above run at startup, on `voiceschanged` and when the voice setting
// changes — never inside a Play or word click, so a cold start never waits on the voice list.

let preparedKey = "";
let prepared: SpeechSynthesisVoice | undefined;
let listening = false;
let voicesKnown = false;

const keyOf = (cfg: Pick<VoiceConfig, "personality">) => `${cfg.personality}|${(cfg as { accent?: string }).accent ?? ""}`;

function prepare(cfg: Pick<VoiceConfig, "personality">) {
  voicesKnown = window.speechSynthesis.getVoices().length > 0;
  prepared = deviceVoiceFor(cfg);
  preparedKey = keyOf(cfg);
}

/** The best device voice for `cfg`, from the cache (re-chosen only when the voice list or setting changes). */
export function preparedDeviceVoice(cfg: Pick<VoiceConfig, "personality">): SpeechSynthesisVoice | undefined {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return undefined;
  if (!listening) {
    listening = true;
    window.speechSynthesis.addEventListener?.("voiceschanged", () => {
      preparedKey = "";
    });
  }
  if (preparedKey !== keyOf(cfg) || !voicesKnown) prepare(cfg);
  return prepared;
}

/**
 * Whether an utterance may start without an explicit voice. Vietnamese: no — the browser's default vi-VN
 * voice is often the robotic "Microsoft An", so without a clean voice the device stays silent.
 */
export const deviceDefaultVoiceOk = () => String(EDITION.target) !== "vi";

/**
 * A device voice good enough to bridge a cold start (Play on a sentence whose HD audio isn't cached
 * yet): neural / natural / online / Google / Apple premium-enhanced voices that fit the persona.
 */
export function bridgeDeviceVoice(cfg: Pick<VoiceConfig, "personality">): SpeechSynthesisVoice | undefined {
  const v = preparedDeviceVoice(cfg);
  if (!v) return undefined;
  const neural = /natural|neural|online|premium|enhanced|google|siri/i.test(`${v.name} ${v.voiceURI ?? ""}`);
  return neural ? v : undefined;
}

/** Test hook. */
export function _resetPreparedDeviceVoice() {
  preparedKey = "";
  prepared = undefined;
  voicesKnown = false;
}
