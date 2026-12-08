/**
 * Hangul syllable arithmetic (Unicode 가–힣): split a syllable into 초성 · 중성 · 종성 and put it back.
 */

export const CHO = ["ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
export const JUNG = ["ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ", "ㅗ", "ㅘ", "ㅙ", "ㅚ", "ㅛ", "ㅜ", "ㅝ", "ㅞ", "ㅟ", "ㅠ", "ㅡ", "ㅢ", "ㅣ"];
export const JONG = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];

export const isSyllable = (c: string) => {
  const n = c.charCodeAt(0);
  return n >= 0xac00 && n <= 0xd7a3;
};
export const HANGUL_RE = /[가-힣ㄱ-ㆎ]/;

export interface Jamo {
  cho: string;
  jung: string;
  jong: string;
}

export function decompose(c: string): Jamo | null {
  if (!isSyllable(c)) return null;
  const n = c.charCodeAt(0) - 0xac00;
  return { cho: CHO[Math.floor(n / 588)], jung: JUNG[Math.floor((n % 588) / 28)], jong: JONG[n % 28] };
}

export function compose({ cho, jung, jong }: Jamo): string {
  const i = CHO.indexOf(cho);
  const j = JUNG.indexOf(jung);
  const k = JONG.indexOf(jong);
  if (i < 0 || j < 0 || k < 0) return "";
  return String.fromCharCode(0xac00 + (i * 21 + j) * 28 + k);
}

/** Change the last syllable of a word. */
export function withLast(word: string, f: (j: Jamo) => Jamo | null): string | null {
  const last = word.slice(-1);
  const j = decompose(last);
  if (!j) return null;
  const n = f(j);
  if (!n) return null;
  const c = compose(n);
  return c ? word.slice(0, -1) + c : null;
}

/** 초성 · 중성 · 종성 of a syllable: 한 → ["ㅎ", "ㅏ", "ㄴ"]; a bare jamo is itself. */
export function jamoOf(c: string): string[] {
  const j = decompose(c);
  if (!j) return [c];
  return [j.cho, j.jung, ...(j.jong ? [j.jong] : [])];
}
