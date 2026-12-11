import { romanize } from "es-hangul";
import type { AnnotateResult } from "@/lib/nlp/annotate";
import type { EnrichedEntry, Span } from "@/lib/nlp/refine";
import { hskLevelOf as levelOf } from "@/lib/nlp/hsk";
import type { Token } from "@/lib/types/domain";
import { HANGUL_RE } from "./hangul";
import { koCandidates } from "./stem";

/*
 * Korean reading engine (gaia-korean-studio).
 *
 *  1. Words: 어절 — Korean is written with spaces (띄어쓰기), so a token is a spaced word with its
 *     particles and endings attached; punctuation, digits and Latin are separate tokens.
 *  2. Lookup: koCandidates strips particles / endings and undoes irregular stems (stem.ts); the
 *     first candidate the dictionary knows becomes the token's lemma.
 *  3. Reading aid: Revised Romanization of the word as written (es-hangul, with the standard
 *     pronunciation rules: 같이 → gachi, 신라 → silla), shown above Hangul when switched on.
 *  4. TOPIK level + gloss from the lemma.
 */


const KO_WORD = /[가-힣ㄱ-ㆎ\p{Script=Han}]/u;
export const isKoWord = (s: string) => KO_WORD.test(s);

/** Spaced words, punctuation, digits/Latin and whitespace as separate spans (offsets preserved). */
export function segmentKo(text: string): Span[] {
  const out: Span[] = [];
  const re = /[가-힣ㄱ-ㆎ\p{Script=Han}]+|[A-Za-z0-9]+(?:[.,][0-9]+)*|\s+|./gu;
  for (const m of text.matchAll(re)) out.push({ text: m[0], start: m.index!, end: m.index! + m[0].length });
  return out;
}

const romanCache = new Map<string, string>();
/** Revised Romanization of a Hangul word ("한국어" → "hangugeo"). */
export function romanizeKo(word: string): string {
  if (!HANGUL_RE.test(word)) return "";
  let r = romanCache.get(word);
  if (r === undefined) {
    try {
      r = romanize(word);
    } catch {
      r = "";
    }
    romanCache.set(word, r);
  }
  return r;
}

/** The first candidate the entries know, else null. */
export function lemmaOf(word: string, entries?: Map<string, EnrichedEntry[]>): string | null {
  const cands = koCandidates(word);
  for (const c of cands) if (entries?.has(c) || levelOf(c)) return c;
  return null;
}

function glossOf(entries: EnrichedEntry[] | undefined): { gloss?: string; dict?: string } {
  if (!entries?.length) return {};
  const e = entries[0];
  const first = e.glossary.join("\n").split("\n")[0] ?? "";
  const g = first.split(/;\s*/).slice(0, 2).join("; ");
  return g ? { gloss: g.length > 40 ? `${g.slice(0, 38)}…` : g, dict: e.dictId } : {};
}

export function annotateKo(sentence: string, spans: Span[], entries: Map<string, EnrichedEntry[]>): AnnotateResult {
  const tokens: Token[] = spans.map((s) => {
    const word = isKoWord(s.text);
    const token: Token = { text: s.text, start: s.start, end: s.end, isHan: word, pinyin: [] };
    if (!word) return token;
    const rr = romanizeKo(s.text);
    if (rr) token.pinyin = [rr];
    const lemma = lemmaOf(s.text, entries);
    if (lemma && lemma !== s.text) token.lemma = lemma;
    const head = lemma ?? s.text;
    token.readingSource = lemma ? "dictionary" : "contextual";
    const { gloss, dict } = glossOf(entries.get(head));
    if (gloss) {
      token.viGloss = gloss;
      token.dictSource = dict;
    }
    const lvl = levelOf(head);
    if (lvl) token.hsk = lvl;
    return token;
  });
  return { tokens, ambiguous: [] };
}

export function lookupKeysKo(spans: Span[]): string[] {
  const keys = new Set<string>();
  for (const s of spans) if (isKoWord(s.text)) for (const c of koCandidates(s.text).slice(0, 14)) keys.add(c);
  return [...keys];
}

/** Sentence romanization line (video lines, saved cards). */
export function sentenceReadingKo(tokens: Token[]): string {
  return tokens
    .map((t) => (t.isHan ? t.pinyin[0] || romanizeKo(t.text) : t.text.trim()))
    .filter(Boolean)
    .join(" ")
    .replace(/\s+([.,!?])/g, "$1");
}
