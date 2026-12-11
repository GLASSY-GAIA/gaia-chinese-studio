import { stripTones, toneOf } from "../nlp/pinyin-utils";

/**
 * Pinyin syllable anatomy: initial (声母) + final (韵母) + tone. y/w are spelling glides, so
 * "yu" -> final "ü", "wo" -> final "uo"; after j/q/x/y a written "u" is really "ü".
 */

export type Tone = 1 | 2 | 3 | 4 | 5;

const INITIALS = ["zh", "ch", "sh", "b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "j", "q", "x", "r", "z", "c", "s"];

export interface ParsedSyllable {
  initial: string; // "" for zero-initial syllables
  final: string; // toneless, ü written as ü
  tone: Tone;
}

export function parseSyllable(syllable: string): ParsedSyllable {
  const tone = toneOf(syllable);
  let base = stripTones(syllable.toLowerCase().replace(/[1-5]$/, "")).replace(/v|u:/g, "ü");
  let initial = "";
  if (base.startsWith("y")) {
    base = base.slice(1);
    if (base.startsWith("u")) base = "ü" + base.slice(1);
    else if (!base.startsWith("i")) base = "i" + base;
  } else if (base.startsWith("w")) {
    base = base.slice(1);
    if (!base.startsWith("u")) base = "u" + base;
  } else {
    initial = INITIALS.find((i) => base.startsWith(i)) ?? "";
    base = base.slice(initial.length);
    if ("jqx".includes(initial) && initial && base.startsWith("u")) base = "ü" + base.slice(1);
  }
  // Spelling abbreviations: iu = iou, ui = uei, un = uen (not after j/q/x, where it is ün).
  if (base === "iu") base = "iou";
  else if (base === "ui") base = "uei";
  else if (base === "un") base = "uen";
  return { initial, final: base, tone };
}

export type InitialGroup = "retroflex" | "dental_sibilant" | "palatal" | "aspirated" | "unaspirated" | "velar_fricative" | "nasal_lateral" | "other";

export function initialGroup(initial: string): InitialGroup {
  if (["zh", "ch", "sh", "r"].includes(initial)) return "retroflex";
  if (["z", "c", "s"].includes(initial)) return "dental_sibilant";
  if (["j", "q", "x"].includes(initial)) return "palatal";
  if (["p", "t", "k"].includes(initial)) return "aspirated";
  if (["b", "d", "g"].includes(initial)) return "unaspirated";
  if (initial === "h") return "velar_fricative";
  if (initial === "n" || initial === "l") return "nasal_lateral";
  return "other";
}

/** How hard a syllable typically is for a Vietnamese speaker (0 easy – 1 hard). */
export function difficultyForVietnamese(p: ParsedSyllable, surfaceTone: Tone): number {
  let d = 0.1;
  const g = initialGroup(p.initial);
  if (g === "retroflex") d += 0.25;
  if (g === "palatal" || g === "dental_sibilant") d += 0.12;
  if (g === "aspirated") d += 0.08;
  if (p.final.includes("ü")) d += 0.2;
  if (p.final.endsWith("ng") || p.final.endsWith("n")) d += 0.06;
  if (p.final === "e" || p.final === "er" || (p.final === "i" && (g === "retroflex" || g === "dental_sibilant"))) d += 0.12;
  if (surfaceTone === 3) d += 0.12;
  if (surfaceTone === 2 || surfaceTone === 4) d += 0.06;
  return Math.min(1, d);
}

/** A plausible learner substitution for an initial/final (what a Vietnamese speaker tends to say). */
export const INITIAL_SUBSTITUTE: Record<string, string> = {
  zh: "z", ch: "c", sh: "s", r: "l", z: "zh", c: "ch", s: "sh", j: "zh", q: "ch", x: "s",
  p: "b", t: "d", k: "g", b: "p", d: "t", g: "k", h: "k", n: "l", l: "n", f: "p", m: "b",
};
export const FINAL_SUBSTITUTE: Record<string, string> = {
  ü: "u", üe: "ue", üan: "uan", ün: "un", ang: "an", an: "ang", eng: "en", en: "eng", ing: "in", in: "ing",
  ong: "on", e: "ê", er: "e", ian: "an", iang: "ian", uo: "o", ou: "o", ao: "o", ai: "a", ei: "e", i: "ê",
  u: "o", a: "e", o: "u", iao: "iu", iou: "iu", uei: "ui", uen: "un", ua: "oa", uai: "oai", uan: "oan", uang: "oang", ia: "ie", ie: "ia", iong: "ung", ueng: "ung",
};
