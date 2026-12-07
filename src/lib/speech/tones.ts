import { L } from "@/i18n/messages";
import type { Tone } from "./phonetics";
import { toneOf } from "../nlp/pinyin-utils";

/**
 * Mandarin tone sandhi: the tone a learner should actually SAY, given what is written.
 *
 *  - 3rd-tone sandhi: in a run of 3rd tones, every one but the last is spoken as 2nd (你好 ní hǎo).
 *  - 不 bù → bú before a 4th tone (不是 bú shì).
 *  - 一 yī → yí before a 4th tone (一个, 一样), → yì before 1st/2nd/3rd (一天 yì tiān); stays yī at the
 *    end of a phrase, before a non-Han token, or when counting.
 *  - A 3rd tone followed by a non-3rd tone is a "half third": low, without the final rise.
 *
 * Runs break at punctuation / non-Han tokens.
 */

export type SandhiRule = "third_tone" | "bu" | "yi" | "half_third";

export interface SyllableIn {
  char: string;
  pinyin: string;
  /** Set for syllables that follow a phrase break (punctuation, non-Han). */
  breakBefore?: boolean;
}

export interface SurfaceSyllable {
  char: string;
  pinyin: string;
  written: Tone;
  surface: Tone;
  rule?: SandhiRule;
}

export function applySandhi(sylls: SyllableIn[]): SurfaceSyllable[] {
  const out: SurfaceSyllable[] = sylls.map((s) => {
    let written = toneOf(s.pinyin);
    // Dictionaries / pinyin-pro sometimes pre-apply 一/不 sandhi; reason from the citation tone.
    if (s.char === "不") written = 4;
    if (s.char === "一") written = 1;
    return { char: s.char, pinyin: s.pinyin, written, surface: written };
  });
  const next = (i: number) => (i + 1 < out.length && !sylls[i + 1].breakBefore ? out[i + 1] : undefined);

  // 一 / 不 first (they change the tone that 3rd-tone sandhi sees).
  out.forEach((s, i) => {
    const n = next(i);
    if (!n) return;
    if (s.char === "不" && n.written === 4) Object.assign(s, { surface: 2, rule: "bu" });
    if (s.char === "一") {
      const prev = i > 0 && !sylls[i].breakBefore ? out[i - 1] : undefined;
      // Reduplicated verbs (看一看) keep 一 light; ordinals/numbers (第一, 十一) keep yī.
      if (prev && (prev.char === n.char || "第十".includes(prev.char))) return;
      const nt = n.char === "个" ? 4 : n.written; // 个 is often written neutral but sandhis like gè
      if (nt === 4) Object.assign(s, { surface: 2, rule: "yi" });
      else if (nt === 1 || nt === 2 || nt === 3) Object.assign(s, { surface: 4, rule: "yi" });
    }
  });

  // 3rd-tone runs.
  let i = 0;
  while (i < out.length) {
    if (out[i].surface !== 3) {
      i++;
      continue;
    }
    let j = i;
    while (j + 1 < out.length && out[j + 1].surface === 3 && !sylls[j + 1].breakBefore) j++;
    for (let k = i; k < j; k++) Object.assign(out[k], { surface: 2, rule: "third_tone" });
    const after = next(j);
    if (after && after.surface !== 5) out[j].rule ??= "half_third";
    i = j + 1;
  }
  return out;
}

/** Flatten sentence tokens into syllables with phrase breaks, ready for applySandhi. */
export function syllablesFromTokens(tokens: ReadonlyArray<{ text: string; pinyin: string[] }>): Array<SyllableIn & { token: number }> {
  const out: Array<SyllableIn & { token: number }> = [];
  let pendingBreak = false;
  tokens.forEach((t, ti) => {
    if (!t.pinyin.length) {
      pendingBreak = true;
      return;
    }
    const chars = [...t.text];
    t.pinyin.forEach((p, k) => {
      out.push({ char: chars[k] ?? "", pinyin: p, breakBefore: pendingBreak || undefined, token: ti });
      pendingBreak = false;
    });
  });
  return out;
}

export const TONE_NAME_VI: Record<Tone, string> = {
  1: L("thanh 1", "Tone 1"),
  2: L("thanh 2", "Tone 2"),
  3: L("thanh 3", "Tone 3"),
  4: L("thanh 4", "Tone 4"),
  5: L("thanh nhẹ", "neutral tone"),
};

/** Contour as Vietnamese learners hear it, anchored to Vietnamese tones they already know. */
export const TONE_SHAPE_VI: Record<Tone, string> = {
  1: L("cao và đều, cao hơn thanh ngang tiếng Việt", "high and level, like holding a sung note"),
  2: L("đi lên từ giữa lên cao, giống dấu sắc", "rising from mid to high, like asking \"huh?\""),
  3: L("xuống thấp rồi mới lên, gần dấu hỏi", "dipping low before rising"),
  4: L("rơi mạnh từ cao xuống thấp, dứt khoát hơn dấu huyền", "falling sharply from high to low, like a firm \"No!\""),
  5: L("ngắn và nhẹ, không nhấn", "short and light, unstressed"),
};

/** Pitch contour (Chao numerals scaled 1–5) for drawing tone curves. */
export const TONE_CONTOUR: Record<Tone, number[]> = {
  1: [5, 5],
  2: [3, 5],
  3: [2, 1, 4],
  4: [5, 1],
  5: [3, 3],
};
