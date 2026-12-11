import { autoSimplify, toSimplified } from "./t2sConverter";

/**
 * One sanitizer for every way Chinese text enters the app (READ textarea and OCR, video captions,
 * subtitle files, dictionary search, TTS).
 *
 * Text copied out of PDFs and some subtitle rips uses look-alike code points: Kangxi Radicals
 * (⼯ U+2F2F for 工, ⼤ U+2F24 for 大), CJK Radicals Supplement and CJK Compatibility
 * Ideographs. They render like the real character, but pinyin, the dictionary and TTS don't
 * know them, so a word loses its reading and the pinyin of its neighbours slides over. Zero-width
 * spaces, joiners, BOMs and soft hyphens cause the same drift.
 *
 * NFKC is applied character by character, only where the result is a standard Han character (or
 * an ASCII letter/digit for full-width ａ-ｚ / ０-９). Running NFKC over the whole string would
 * also turn Chinese punctuation (，。！？：；（）) into ASCII, which the reader relies on.
 */

/** Invisible format characters: zero-width space/joiners, bidi marks, word joiner, BOM, soft hyphen. */
const INVISIBLE = /[​-‏‪-‮⁠-⁤﻿­]/g;
/** Control characters other than tab / newline. */
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
/** Exotic spaces (NBSP, en/em spaces, ideographic space…). */
const ODD_SPACE = /[   -   　]/g;
/** Code points that NFKC may map onto a standard ideograph or ASCII alphanumeric. */
const COMPAT = /[⺀-⻿⼀-⿟豈-﫿０-９Ａ-Ｚａ-ｚ]|[\u{2F800}-\u{2FA1F}]/gu;
const HAN_CHAR = /^\p{Script=Han}$/u;
const ALNUM = /^[0-9A-Za-z]$/;

/**
 * CJK Radicals Supplement forms that NFKC leaves alone (only ⺟ and ⻳ have a decomposition), mapped
 * to the character they stand in for in PDF / OCR text: ⺠ → 民, ⻔ → 门, ⻅ → 见…
 */
const RADICAL_SUPPLEMENT: Record<string, string> = {
  "⺠": "民", "⻄": "西", "⻅": "见", "⻆": "角", "⻉": "贝", "⻋": "车", "⻓": "长", "⻔": "门", "⻘": "青", "⻙": "韦",
  "⻚": "页", "⻛": "风", "⻜": "飞", "⻝": "食", "⻢": "马", "⻣": "骨", "⻤": "鬼", "⻥": "鱼", "⻦": "鸟", "⻨": "麦",
  "⻩": "黄", "⻬": "齐", "⻮": "齿", "⻰": "龙",
};

function fixChar(c: string): string {
  if (RADICAL_SUPPLEMENT[c]) return RADICAL_SUPPLEMENT[c];
  const n = c.normalize("NFKC");
  return n !== c && (HAN_CHAR.test(n) || ALNUM.test(n)) ? n : c;
}

/** Kangxi / compatibility look-alikes → standard characters. */
export function fixCompatChars(s: string): string {
  return s.replace(COMPAT, fixChar);
}

/**
 * The same repair, keeping every UTF-16 offset in place: look-alikes are swapped 1 for 1 and
 * invisible characters become spaces. Used where offsets matter (stored tokens, TTS word marks).
 */
export function normalizeSameLength(s: string): string {
  if (!s) return s;
  return s
    .replace(COMPAT, (c) => {
      const n = fixChar(c);
      return n.length === c.length ? n : c;
    })
    .replace(INVISIBLE, " ")
    .replace(CONTROL, " ");
}

/** True when the text holds anything normalizeChineseText would repair. */
export function needsNormalizing(s: string): boolean {
  COMPAT.lastIndex = 0;
  INVISIBLE.lastIndex = 0;
  return COMPAT.test(s) || INVISIBLE.test(s) || /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(s);
}

export interface NormalizeOptions {
  /**
   * Traditional → Simplified. "auto" (default) converts only text that is clearly Traditional,
   * so a legitimate 乾 or 著 in Simplified text is left alone; "always" converts everything.
   */
  simplify?: "auto" | "always" | false;
  /** Drop spaces between Han characters / Chinese punctuation (OCR output, PDF copies). */
  joinHanSpaces?: boolean;
}

const HAN_OR_PUNCT = "\\p{Script=Han}，。！？、；：“”‘’「」『』《》（）【】…—";
const SPACE_BETWEEN_HAN = new RegExp(`(?<=[${HAN_OR_PUNCT}])[ \\t]+(?=[${HAN_OR_PUNCT}])`, "gu");

export function normalizeChineseText(input: string, opts: NormalizeOptions = {}): string {
  if (!input) return "";
  let s = input.replace(/\r\n?/g, "\n").replace(INVISIBLE, "").replace(CONTROL, "");
  s = fixCompatChars(s).replace(ODD_SPACE, " ");
  // Tidy each line's edges; keep paragraph breaks (at most one blank line).
  s = s
    .split("\n")
    .map((l) => l.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (opts.joinHanSpaces) s = s.replace(SPACE_BETWEEN_HAN, "");
  const mode = opts.simplify ?? "auto";
  if (mode === "always") s = toSimplified(s);
  else if (mode === "auto") s = autoSimplify(s).text;
  return s;
}
