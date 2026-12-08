import { deinflect } from "@johnmorrisdotca/jisho/deinflect";
import type { AnnotateResult } from "@/lib/nlp/annotate";
import type { EnrichedEntry, Span } from "@/lib/nlp/refine";
import { hskLevelOf as levelOf } from "@/lib/nlp/hsk";
import type { Token } from "@/lib/types/domain";
import { furiganaOfSurface, furiganaParts } from "./furigana";
import { JA_WORD_RE, hasKanji, isKanaOnly, toHiragana, toRomaji } from "./kana";

/*
 * Japanese reading engine (gaia-japanese-studio).
 *
 *  1. Words: Intl.Segmenter("ja") cuts the sentence into ICU dictionary words; pieces of one
 *     conjugated word (食べ|まし|た, 走っ|て|いる) are merged back when the joined text de-inflects
 *     to a known dictionary form (rule table from @johnmorrisdotca/jisho/deinflect).
 *  2. Readings: the bundled reading table (common JMdict words, public/data/ja-readings.json) answers
 *     synchronously; the full JMdict shards (ja-en-core) answer during ingestion.
 *  3. Furigana: only over kanji — the word's kana are matched against its reading (furigana.ts).
 *  4. Lemma + JLPT level + gloss from the dictionary form.
 */

let readings: Map<string, string> | null = null;
let readingsP: Promise<void> | null = null;

/** Load the common-word reading table once (≈800 kB, cached by the browser). */
export function loadJaReadings(url = "/data/ja-readings.json"): Promise<void> {
  if (readings) return Promise.resolve();
  readingsP ??= fetch(url)
    .then((r) => (r.ok ? r.json() : {}))
    .then((d: Record<string, string>) => {
      readings = new Map(Object.entries(d));
    })
    .catch(() => {
      readings = new Map();
    });
  return readingsP;
}
/** Test hook / server: provide the table directly. */
export function setJaReadings(d: Record<string, string>) {
  readings = new Map(Object.entries(d));
}

const knownSync = (w: string) => Boolean(readings?.has(w) || levelOf(w) || (isKanaOnly(w) && w.length > 1 && levelOf(toHiragana(w))));

/** Dictionary forms a written word may come from (itself first). */
export function lemmaCandidates(surface: string): string[] {
  const out = [surface];
  for (const d of deinflect(surface)) if (!out.includes(d.base)) out.push(d.base);
  return out;
}

type Seg = { segment: string; index: number; isWordLike?: boolean };
type SegCtor = new (l: string, o: { granularity: "word" }) => { segment(t: string): Iterable<Seg> };
const Segmenter = (Intl as unknown as { Segmenter?: SegCtor }).Segmenter;
const segmenter = Segmenter ? new Segmenter("ja", { granularity: "word" }) : null;

function rawSegments(text: string): Span[] {
  if (segmenter) return [...segmenter.segment(text)].map((s) => ({ text: s.segment, start: s.index, end: s.index + s.segment.length }));
  // No Intl.Segmenter: runs of one script.
  const out: Span[] = [];
  const re = /[\p{Script=Han}々]+[\p{Script=Hiragana}]*|[\p{Script=Katakana}ー]+|[\p{Script=Hiragana}]+|[A-Za-z0-9]+|\s+|./gu;
  for (const m of text.matchAll(re)) out.push({ text: m[0], start: m.index!, end: m.index! + m[0].length });
  return out;
}

/**
 * Merge the pieces of conjugated words. At each word piece, the longest run of up to five pieces
 * (kanji/kana only) whose text, or one of its de-inflected bases, is a known word wins.
 */
export function mergeConjugations(spans: Span[], known: (w: string) => boolean = knownSync): Span[] {
  const out: Span[] = [];
  const isJa = (s: Span) => JA_WORD_RE.test(s.text) && /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々〆ヶ]+$/u.test(s.text);
  for (let i = 0; i < spans.length; ) {
    if (!isJa(spans[i])) {
      out.push(spans[i++]);
      continue;
    }
    let best = i;
    let acc = spans[i].text;
    for (let j = i + 1; j < Math.min(spans.length, i + 6); j++) {
      if (!isJa(spans[j])) break;
      acc += spans[j].text;
      // Only kana may follow (an inflection never adds kanji): 食べ + ました, not 日本 + 語学.
      if (!isKanaOnly(spans[j].text)) break;
      // な-adjective + copula (静かです) and noun + です stay two words; verbs and い-adjectives merge.
      if (known(acc) || deinflect(acc).some((d) => d.path.length > 0 && d.kind !== "n" && known(d.base))) best = j;
    }
    out.push({ text: spans.slice(i, best + 1).map((s) => s.text).join(""), start: spans[i].start, end: spans[best].end });
    i = best + 1;
  }
  return out;
}

/** Word spans of a sentence, synchronously (uses the reading table when loaded). */
export function segmentJa(text: string): Span[] {
  return mergeConjugations(rawSegments(text));
}

/** The reading of a written word and the dictionary form it came from. */
export function readingOf(surface: string, entries?: Map<string, EnrichedEntry[]>): { reading: string; lemma?: string; lemmaReading?: string } {
  if (isKanaOnly(surface)) {
    const lemma = lemmaCandidates(surface).find((c, i) => i > 0 && (entries?.has(c) || knownSync(c)));
    return { reading: toHiragana(surface), lemma };
  }
  const exact = entries?.get(surface)?.[0]?.reading ?? readings?.get(surface);
  if (exact) return { reading: toHiragana(exact) };
  for (const base of lemmaCandidates(surface).slice(1)) {
    const r = entries?.get(base)?.[0]?.reading ?? readings?.get(base);
    if (!r) continue;
    const parts = furiganaOfSurface(surface, base, r);
    if (!parts.some((p) => p.ruby)) continue;
    return { reading: parts.map((p) => p.ruby ?? toHiragana(p.text)).join(""), lemma: base, lemmaReading: toHiragana(r) };
  }
  return { reading: "" };
}

/** Furigana pieces of a token: kanji runs with their kana, kana bare. */
export function rubyOf(token: Pick<Token, "text" | "pinyin">) {
  const reading = token.pinyin[0];
  if (!reading || !hasKanji(token.text)) return [{ text: token.text }];
  return furiganaParts(token.text, reading);
}

/** Particles and endings whose dictionary entry is grammar, not a gloss. */
const PARTICLE_EN: Record<string, string> = {
  は: "(topic)", が: "(subject)", を: "(object)", に: "to; at; in", で: "at; by; with", と: "and; with", の: "('s; of)", も: "also; too",
  へ: "toward", から: "from; because", まで: "until; up to", より: "than; from", や: "and (etc.)", か: "(question)", ね: "(isn't it?)",
  よ: "(you know!)", な: "(!)", です: "is; am; are (polite)", ます: "(polite)", だ: "is (plain)", た: "(past)", て: "(and; -ing)",
};

function glossOf(entries: EnrichedEntry[] | undefined, glossLang: string): { gloss?: string; dict?: string } {
  if (!entries?.length) return {};
  const e = entries.find((x) => x.glossLanguage === glossLang) ?? entries[0];
  const first = e.glossary.join("\n").split("\n")[0]?.replace(/^\([^)]*\)\s*/, "") ?? "";
  const g = first.split(/;\s*/).slice(0, 2).join("; ");
  return g ? { gloss: g.length > 40 ? `${g.slice(0, 38)}…` : g, dict: e.dictId } : {};
}

/** Tokens for a sentence: reading (hiragana), lemma, gloss and JLPT level. */
export function annotateJa(sentence: string, spans: Span[], entries: Map<string, EnrichedEntry[]>, glossLang: string, particleGloss?: Record<string, string>): AnnotateResult {
  const tokens: Token[] = spans.map((s) => {
    const word = JA_WORD_RE.test(s.text);
    const token: Token = { text: s.text, start: s.start, end: s.end, isHan: word, pinyin: [] };
    if (!word) return token;
    const { reading, lemma } = readingOf(s.text, entries);
    if (reading) {
      token.pinyin = [reading];
      token.readingSource = entries.has(s.text) || (lemma && entries.has(lemma)) ? "dictionary" : "contextual";
    } else token.readingSource = "none";
    if (lemma && lemma !== s.text) token.lemma = lemma;
    const head = lemma ?? s.text;
    const pg = particleGloss?.[s.text] ?? (glossLang === "en" ? PARTICLE_EN[s.text] : undefined);
    const { gloss, dict } = pg ? { gloss: pg, dict: "builtin" } : glossOf(entries.get(head) ?? entries.get(s.text), glossLang);
    if (gloss) {
      token.viGloss = gloss;
      token.dictSource = dict;
    }
    const lvl = levelOf(head) ?? levelOf(s.text);
    if (lvl) token.hsk = lvl;
    return token;
  });
  return { tokens, ambiguous: [] };
}

/** Dictionary keys a batch of spans needs: each word, its possible dictionary forms and its kanji. */
export function lookupKeysJa(spans: Span[]): string[] {
  const keys = new Set<string>();
  for (const s of spans) {
    if (!JA_WORD_RE.test(s.text)) continue;
    for (const c of lemmaCandidates(s.text).slice(0, 8)) keys.add(c);
    for (const ch of s.text) if (/\p{Script=Han}/u.test(ch)) keys.add(ch);
  }
  return [...keys];
}

/** Sentence reading line: hiragana words, spaced (video lines, saved cards). */
export function sentenceReadingJa(tokens: Token[], romaji = false): string {
  return tokens
    .map((t) => (t.isHan ? (romaji ? toRomaji(t.pinyin[0] || t.text) : t.pinyin[0] || toHiragana(t.text)) : t.text.trim()))
    .filter(Boolean)
    .join(" ")
    .replace(/\s+([、。！？「」『』，．,.!?])/g, "$1");
}
