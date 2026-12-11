import { EDITION } from "@/config/appEdition";

/**
 * The target language's script, as regex building blocks. Chinese: Han. Japanese: kanji + kana
 * (+ ー 々). Korean: Hangul (+ Hanja, which Korean text still uses now and then).
 */
export const TARGET_CLASS =
  EDITION.target === "ja"
    ? "\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}ー々〆ヶ"
    : EDITION.target === "ko"
      ? "\\p{Script=Hangul}\\p{Script=Han}"
      : "\\p{Script=Han}";

/** One target-language character. */
export const TARGET_RE = new RegExp(`[${TARGET_CLASS}]`, "u");
/** Every target-language character (count / strip). */
export const TARGET_G = new RegExp(`[${TARGET_CLASS}]`, "gu");
/** Anything that is not a target-language character. */
export const NON_TARGET_G = new RegExp(`[^${TARGET_CLASS}]`, "gu");
export const isTarget = (s: string) => TARGET_RE.test(s);
export const targetCount = (s: string) => (s.match(TARGET_G) ?? []).length;

/**
 * Scripts written without spaces between words (Chinese, Japanese): two broken subtitle lines are
 * joined directly. Korean is spaced (띄어쓰기), so its lines are joined with a space.
 */
export const UNSPACED = EDITION.target !== "ko";
const UNSPACED_END = new RegExp(`[${TARGET_CLASS}]$`, "u");
const UNSPACED_START = new RegExp(`^[${TARGET_CLASS}]`, "u");
export const endsUnspaced = (s: string) => UNSPACED && UNSPACED_END.test(s);
export const startsUnspaced = (s: string) => UNSPACED && UNSPACED_START.test(s);
