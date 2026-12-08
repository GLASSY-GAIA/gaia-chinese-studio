import * as OpenCC from "opencc-js/t2cn";
import { EDITION } from "@/config/appEdition";

/**
 * Traditional → Simplified Chinese, phrase-aware (OpenCC dictionaries: 頭髮 → 头发,
 * 裡面的東西 → 里面的东西, 什麼時候 → 什么时候). Hong Kong variants are normalized first, then
 * Taiwan ones. Characters only: regional vocabulary (計程車, 軟體) is kept, so the text still
 * matches what the speaker says.
 *
 * Detection is conservative: a text counts as Traditional only when enough of its Han characters
 * change, so Simplified text (where a stray 乾 or 著 is legitimate) is never rewritten.
 */

let conv: ((s: string) => string) | null = null;
function converter(): (s: string) => string {
  if (!conv) {
    const hk = OpenCC.Converter({ from: "hk", to: "cn" });
    const tw = OpenCC.Converter({ from: "tw", to: "cn" });
    conv = (s: string) => tw(hk(s));
  }
  return conv;
}

const HAN = /\p{Script=Han}/u;

/** Convert unconditionally (a track or file already known to be Traditional). */
export function toSimplified(s: string): string {
  return s && HAN.test(s) ? converter()(s) : s;
}

export interface ScriptStats {
  han: number;
  changed: number;
}

export function scriptStats(s: string): ScriptStats {
  const a = [...s];
  const b = [...toSimplified(s)];
  let han = 0;
  let changed = 0;
  // OpenCC maps character for character (same length), so positions line up.
  const same = a.length === b.length;
  a.forEach((c, i) => {
    if (!HAN.test(c)) return;
    han++;
    if (same && b[i] !== c) changed++;
  });
  if (!same) changed = Math.max(changed, 1);
  return { han, changed };
}

/** True when the text is written in Traditional characters (≥ 3 changed, or ≥ 4% of Han characters with at least 1). */
export function looksTraditional(s: string): boolean {
  const { han, changed } = scriptStats(s);
  if (!han || !changed) return false;
  return changed >= 3 || changed / han >= 0.04;
}

/** Convert only when the text looks Traditional. `converted` says whether anything changed. */
export function autoSimplify(s: string): { text: string; converted: boolean } {
  if (!looksTraditional(s)) return { text: s, converted: false };
  const text = toSimplified(s);
  return { text, converted: text !== s };
}

/** Subtitle cues: decide on the whole track (short lines alone are too small to judge). */
export function simplifyCues<T extends { text: string }>(cues: T[], force = false): { cues: T[]; converted: boolean } {
  // Japanese kanji (飲, 話) and Korean hanja look "Traditional" to OpenCC: only the Chinese app simplifies captions.
  if (EDITION.target !== "zh") return { cues, converted: false };
  if (!force && !looksTraditional(cues.map((c) => c.text).join("\n"))) return { cues, converted: false };
  let converted = false;
  const out = cues.map((c) => {
    const text = toSimplified(c.text);
    if (text !== c.text) converted = true;
    return text === c.text ? c : { ...c, text };
  });
  return { cues: out, converted };
}

/** zh-Hant / zh-TW / zh-HK / zh-MO / cmn-Hant / yue-Hant: a Traditional-script track. */
export const isTraditionalLang = (lang: string) => /^(zh|cmn|yue)[-_](hant|tw|hk|mo)\b/i.test(lang) || /hant/i.test(lang);
