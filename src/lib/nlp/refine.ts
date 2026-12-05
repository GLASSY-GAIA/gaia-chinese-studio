import type { DictionaryMatch } from "../dictionary/types";
import { isHan } from "./text";

/**
 * Stage 3 of the lookup pipeline: dictionary-aware refinement of Jieba output.
 *
 *  - Merge consecutive tokens into a 4-character chengyu when a lexicon has it
 *    (e.g. 画蛇 + 添足 -> 画蛇添足).
 *  - Split multi-character Han tokens that no enabled dictionary knows into
 *    the longest known sub-words (forward maximum matching), so every token
 *    the learner hovers has a dictionary entry.
 *  - Tokens known to any dictionary (including names/phrase tables) are kept.
 */

export type EnrichedEntry = DictionaryMatch["entries"][number];

export interface LexiconSource {
  entriesFor(terms: readonly string[]): Promise<Map<string, EnrichedEntry[]>>;
}

export interface Span {
  text: string;
  start: number;
  end: number;
}

const MAX_WORD = 8;

export async function refineSegmentation(spans: Span[], lex: LexiconSource): Promise<Span[]> {
  if (spans.length === 0) return spans;

  // ---- Pass 1: gather all keys we may need, in one batched query.
  const keys = new Set<string>();
  for (const s of spans) if (isHan(s.text)) keys.add(s.text);
  // chengyu windows (2–4 tokens forming exactly 4 Han chars)
  for (let i = 0; i < spans.length; i++) {
    let acc = "";
    for (let j = i; j < Math.min(spans.length, i + 4); j++) {
      if (!/^\p{Script=Han}+$/u.test(spans[j].text)) break;
      acc += spans[j].text;
      if ([...acc].length === 4 && j > i) keys.add(acc);
      if ([...acc].length >= 4) break;
    }
  }
  // substrings of multi-char Han tokens (for possible splitting)
  for (const s of spans) {
    const chars = [...s.text];
    if (chars.length < 2 || !/^\p{Script=Han}+$/u.test(s.text)) continue;
    for (let a = 0; a < chars.length; a++)
      for (let b = a + 1; b <= Math.min(chars.length, a + MAX_WORD); b++) keys.add(chars.slice(a, b).join(""));
  }
  const known = await lex.entriesFor([...keys]);
  if (known.size === 0) return spans; // no dictionaries installed — trust Jieba.

  const isLexicon = (k: string) => known.get(k)?.some((e) => e.role !== "phrase") ?? false;
  const isKnown = (k: string) => known.has(k);
  const isName = (k: string) => known.get(k)?.some((e) => /name|名/i.test(e.dictTitle)) ?? false;
  /** Fully coverable by lexicon words (used to split phrase-table-only tokens like 人去 -> 人 + 去). */
  const lexCoverable = (chars: string[]): boolean => {
    let a = 0;
    while (a < chars.length) {
      let b = Math.min(chars.length, a + MAX_WORD);
      while (b > a && !isLexicon(chars.slice(a, b).join(""))) b--;
      if (b === a) return false;
      a = b;
    }
    return true;
  };

  // ---- Pass 2: merge chengyu.
  const merged: Span[] = [];
  for (let i = 0; i < spans.length; ) {
    let took = false;
    let acc = "";
    for (let j = i; j < Math.min(spans.length, i + 4); j++) {
      if (!/^\p{Script=Han}+$/u.test(spans[j].text)) break;
      acc += spans[j].text;
      const len = [...acc].length;
      if (len > 4) break;
      if (len === 4 && j > i && isLexicon(acc)) {
        merged.push({ text: acc, start: spans[i].start, end: spans[j].end });
        i = j + 1;
        took = true;
        break;
      }
    }
    if (!took) {
      merged.push(spans[i]);
      i++;
    }
  }

  // ---- Pass 3: split unknown multi-char Han tokens with forward maximum matching.
  const out: Span[] = [];
  for (const s of merged) {
    const chars = [...s.text];
    const keep =
      chars.length < 2 ||
      !/^\p{Script=Han}+$/u.test(s.text) ||
      isLexicon(s.text) ||
      isName(s.text) ||
      (isKnown(s.text) && !lexCoverable(chars));
    if (keep) {
      out.push(s);
      continue;
    }
    const preferLexicon = lexCoverable(chars);
    const ok = (k: string) => (preferLexicon ? isLexicon(k) : isKnown(k));
    let offset = s.start;
    let a = 0;
    while (a < chars.length) {
      let b = Math.min(chars.length, a + MAX_WORD);
      while (b > a + 1 && !ok(chars.slice(a, b).join(""))) b--;
      const piece = chars.slice(a, b).join("");
      out.push({ text: piece, start: offset, end: offset + piece.length });
      offset += piece.length;
      a = b;
    }
  }
  return out;
}
