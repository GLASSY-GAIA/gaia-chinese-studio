import type { AssessmentResult } from "../providers/assessment/types";

/**
 * Compares what the browser's speech recognizer heard with the sentence the learner was reading.
 * Pure functions, shared by the three editions (Chinese, Japanese, Korean).
 */

export type TargetLang = "zh" | "ja" | "ko";

const HAN = /[㐀-䶿一-鿿豈-﫿]/;
const KANA = /[぀-ヿㇰ-ㇿｦ-ﾟ]/;
const HANGUL = /[ᄀ-ᇿ㄰-㆏가-힯]/;
const LETTER = /\p{L}/u;

/** Characters that carry meaning (punctuation, spaces and symbols dropped), katakana folded to hiragana. */
export function normalizeForMatch(s: string): string {
  let out = "";
  for (const ch of s.normalize("NFKC").toLowerCase()) {
    if (!/[\p{L}\p{N}]/u.test(ch)) continue;
    const c = ch.codePointAt(0)!;
    out += c >= 0x30a1 && c <= 0x30f6 ? String.fromCodePoint(c - 0x60) : ch;
  }
  return out;
}

/** Share (0–1) of the transcript's letters written in the target language's script. */
export function targetScriptShare(transcript: string, target: TargetLang): number {
  let letters = 0;
  let hits = 0;
  for (const ch of transcript) {
    if (!LETTER.test(ch)) continue;
    letters++;
    if (target === "ko" ? HANGUL.test(ch) : target === "ja" ? HAN.test(ch) || KANA.test(ch) : HAN.test(ch)) hits++;
  }
  return letters ? hits / letters : 0;
}

/** True when the recognizer heard the app's language (Chinese / Japanese / Korean). */
export function isTargetLanguage(transcript: string, target: TargetLang): boolean {
  if (target === "zh") {
    // Kana means Japanese, Hangul means Korean, even when Han characters are mixed in.
    for (const ch of transcript) if (KANA.test(ch) || HANGUL.test(ch)) return false;
  }
  return targetScriptShare(transcript, target) >= 0.5;
}

export interface WordHeard {
  text: string;
  heard: boolean;
}

/**
 * Which reference words appear in the transcript. A word counts as heard when its written form is
 * in the transcript, when its reading is (Japanese recognizers often write kana for kanji), or
 * when most of its characters are.
 */
export function matchWords(words: Array<{ text: string; reading?: string }>, transcript: string): WordHeard[] {
  const heardText = normalizeForMatch(transcript);
  const pool = new Map<string, number>();
  for (const ch of heardText) pool.set(ch, (pool.get(ch) ?? 0) + 1);
  return words.map((w) => {
    const text = normalizeForMatch(w.text);
    if (!text) return { text: w.text, heard: true };
    if (heardText.includes(text)) return { text: w.text, heard: true };
    const reading = w.reading ? normalizeForMatch(w.reading) : "";
    if (reading && heardText.includes(reading)) return { text: w.text, heard: true };
    let hit = 0;
    for (const ch of text) if ((pool.get(ch) ?? 0) > 0) hit++;
    return { text: w.text, heard: hit / [...text].length >= 0.5 };
  });
}

export type RecognitionInfo = NonNullable<AssessmentResult["recognition"]>;

/**
 * Folds the recognizer's transcript into an acoustic (estimated) assessment: words it did not hear
 * become "not heard", completeness is the share of the sentence it heard, and speech in another
 * language is not counted as the sentence.
 */
export function applyTranscript(
  raw: AssessmentResult,
  transcript: string,
  target: TargetLang,
  readings: Array<string | undefined> = [],
): AssessmentResult {
  const languageOk = isTargetLanguage(transcript, target);
  const heard = languageOk ? matchWords(raw.words.map((w, i) => ({ text: w.text, reading: readings[i] })), transcript) : raw.words.map((w) => ({ text: w.text, heard: false }));
  const counted = raw.words.map((w, i) => ({ w, heard: heard[i].heard, size: [...normalizeForMatch(w.text)].length }));
  const total = counted.reduce((a, c) => a + c.size, 0);
  const got = counted.reduce((a, c) => a + (c.heard ? c.size : 0), 0);
  const share = total ? got / total : 0;
  const words = counted.map(({ w, heard: h }) => (h ? w : { ...w, status: "undetected" as const, score: Math.min(w.score, 25), syllables: w.syllables.map((s) => ({ ...s, score: Math.min(s.score, 25) })) }));
  return {
    ...raw,
    words,
    completenessScore: Math.min(raw.completenessScore, Math.round(share * 100)),
    pronunciationScore: Math.round(raw.pronunciationScore * (0.4 + 0.6 * share)),
    toneScore: Math.round(raw.toneScore * (0.4 + 0.6 * share)),
  };
}
