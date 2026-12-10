import { deinflect } from "@johnmorrisdotca/jisho/deinflect";
import type { AnnotateResult } from "@/lib/nlp/annotate";
import type { EnrichedEntry, Span } from "@/lib/nlp/refine";
import { hskLevelOf as levelOf } from "@/lib/nlp/hsk";
import type { Token } from "@/lib/types/domain";
import { furiganaOfSurface, furiganaParts, type RubyPart } from "./furigana";
import { JA_WORD_RE, KANJI_RE, hasKanji, isKanaOnly, toHiragana, toRomaji } from "./kana";
import { normalizeJapaneseKanji } from "./s2j";

/*
 * Japanese reading engine (gaia-japanese-studio).
 *
 *  1. Words: Intl.Segmenter("ja") cuts the sentence into ICU dictionary words; pieces of one
 *     conjugated word (食べ|まし|た, 走っ|て|いる) are merged back when the joined text de-inflects
 *     to a known dictionary form (rule table from @johnmorrisdotca/jisho/deinflect).
 *  2. Readings: the bundled reading table (common JMdict words, public/data/ja-readings.json) answers
 *     synchronously; the full JMdict shards (ja-en-core) answer during ingestion.
 *  3. Furigana: only over kanji — the word's kana are matched against its reading (furigana.ts).
 *     A word no dictionary knows as a whole (両サイド, 桜の, a compound split oddly) is read piece
 *     by piece: the longest known word at each kanji, else the kanji's own KANJIDIC2 reading
 *     (public/data/ja-kanji.json), so no kanji is ever left without ruby.
 *  4. Lemma + JLPT level + gloss from the dictionary form.
 *
 * Simplified-Chinese codepoints in auto-captions (绮丽, 樱) are mapped to Japanese (綺麗, 桜) before
 * any of this (s2j.ts).
 */

let readings: Map<string, string> | null = null;
let readingsP: Promise<void> | null = null;
/** kanji → [on readings, kun readings ("む.こう": stem.okurigana)], hiragana. */
let kanjiTable: Map<string, [string[], string[]]> | null = null;

function setKanji(d: Record<string, string>) {
  kanjiTable = new Map(
    Object.entries(d).map(([k, v]) => {
      const [on = "", kun = ""] = v.split("|");
      return [k, [on.split(",").filter(Boolean), kun.split(",").filter(Boolean)]];
    }),
  );
}

/** Load the common-word reading table and the kanji reading table once (cached by the browser). */
export function loadJaReadings(url = "/data/ja-readings.json", kanjiUrl = "/data/ja-kanji.json"): Promise<void> {
  if (readings && kanjiTable) return Promise.resolve();
  readingsP ??= Promise.all([
    fetch(url)
      .then((r) => (r.ok ? r.json() : {}))
      .then((d: Record<string, string>) => {
        readings = new Map(Object.entries(d));
      })
      .catch(() => {
        readings = new Map();
      }),
    fetch(kanjiUrl)
      .then((r) => (r.ok ? r.json() : {}))
      .then((d: Record<string, string>) => setKanji(d))
      .catch(() => setKanji({})),
  ]).then(() => undefined);
  return readingsP;
}
/** Test hook / server: provide the tables directly. */
export function setJaReadings(d: Record<string, string>, kanji?: Record<string, string>) {
  readings = new Map(Object.entries(d));
  if (kanji) setKanji(kanji);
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

/**
 * Join neighbouring pieces the segmenter split but the reading table knows as one word with kanji
 * (向こう|側 → 向こう側, so 側 is read がわ, not そば).
 */
export function mergeCompounds(spans: Span[], known: (w: string) => boolean = (w) => Boolean(readings?.has(w))): Span[] {
  const out: Span[] = [];
  const isJa = (s: Span) => /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々〆ヶ]+$/u.test(s.text);
  for (let i = 0; i < spans.length; ) {
    let best = i;
    if (isJa(spans[i])) {
      let acc = spans[i].text;
      for (let j = i + 1; j < Math.min(spans.length, i + 4); j++) {
        if (!isJa(spans[j])) break;
        acc += spans[j].text;
        if (hasKanji(acc) && known(acc)) best = j;
      }
    }
    out.push(best === i ? spans[i] : { text: spans.slice(i, best + 1).map((s) => s.text).join(""), start: spans[i].start, end: spans[best].end });
    i = best + 1;
  }
  return out;
}

const PARTICLE_TAIL = /^([\p{Script=Han}々〆ヶ]+)(の|は|が|を|に|で|と|も|へ|や)$/u;

/**
 * Split a noun the segmenter glued to its particle (桜の → 桜 + の) when the pair is not a word
 * itself but the noun is, so the dictionary opens 桜, not an unknown 桜の.
 */
export function splitParticles(spans: Span[], known: (w: string) => boolean = (w) => Boolean(readings?.has(w))): Span[] {
  const out: Span[] = [];
  for (const s of spans) {
    const m = PARTICLE_TAIL.exec(s.text);
    if (m && !known(s.text) && known(m[1])) {
      const cut = s.start + m[1].length;
      out.push({ text: m[1], start: s.start, end: cut }, { text: m[2], start: cut, end: s.end });
    } else out.push(s);
  }
  return out;
}

/** Word spans of a sentence, synchronously (uses the reading table when loaded). */
export function segmentJa(text: string): Span[] {
  return mergeCompounds(splitParticles(mergeConjugations(rawSegments(text))));
}

/**
 * One kanji's reading when no word containing it is known (so it is not a word on its own).
 * Followed by kana that match one of its kun okurigana (向+こう → む), that kun stem; otherwise
 * its on reading (両 → りょう, 綺 → き), or its kun reading for kanji that have no on (畑 → はた).
 */
export function kanjiReading(c: string, after = ""): string {
  const k = kanjiTable?.get(c);
  if (!k) return "";
  const [on, kun] = k;
  const tail = toHiragana(after);
  if (tail)
    for (const r of kun) {
      const [stem, okuri] = r.split(".");
      if (okuri && tail.startsWith(okuri)) return stem;
    }
  return on[0] ?? kun.find((r) => !r.includes(".")) ?? kun[0]?.split(".")[0] ?? "";
}

/** Suffix kanji read differently after a word: 向こう側 / 川の両側 (がわ), 子供達 (たち)… */
const SUFFIX_READING: Record<string, string> = { 側: "がわ", 達: "たち", 様: "さま", 的: "てき", 性: "せい", 製: "せい", 化: "か", 語: "ご" };

type ReadingLookup = (w: string) => string | undefined;

/**
 * Ruby for a word no dictionary knows whole: at each kanji the longest known word (kanji first,
 * up to 8 characters, okurigana included) wins, else the kanji's own reading. Kana stay bare.
 */
export function fallbackParts(surface: string, lookup: ReadingLookup = (w) => readings?.get(w), prevWord = ""): RubyPart[] {
  const chars = [...surface];
  const out: RubyPart[] = [];
  const afterNoun = (i: number) => /[\p{Script=Han}\p{Script=Katakana}ー]/u.test(chars[i - 1] ?? prevWord.slice(-1));
  const bare = (t: string) => {
    const last = out[out.length - 1];
    if (last && !last.ruby) last.text += t;
    else out.push({ text: t });
  };
  for (let i = 0; i < chars.length; ) {
    const c = chars[i];
    if (!KANJI_RE.test(c)) {
      bare(c);
      i++;
      continue;
    }
    let matched = false;
    for (let len = Math.min(8, chars.length - i); len >= 1 && !matched; len--) {
      const w = chars.slice(i, i + len).join("");
      // A lone kanji's dictionary reading only counts when it isn't a suffix after a word.
      if (len === 1 && afterNoun(i) && SUFFIX_READING[w]) break;
      const r = lookup(w) ?? lookup(normalizeJapaneseKanji(w));
      if (!r) continue;
      for (const p of furiganaParts(w, r)) (p.ruby ? out.push(p) : bare(p.text));
      i += len;
      matched = true;
    }
    if (matched) continue;
    // Unknown kanji run: one reading per kanji.
    const suffix = afterNoun(i) && SUFFIX_READING[c];
    const r = suffix || kanjiReading(normalizeJapaneseKanji(c), chars.slice(i + 1).join(""));
    out.push(r ? { text: c, ruby: r } : { text: c });
    i++;
  }
  return out;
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
  // A Simplified-Chinese spelling of a known word (绮丽 → 綺麗).
  const ja = normalizeJapaneseKanji(surface);
  if (ja !== surface) {
    const r = readingOf(ja, entries);
    if (r.reading) return r;
  }
  // No dictionary knows the whole word (両サイド, 桜の): read it piece by piece.
  const parts = fallbackParts(surface, (w) => entries?.get(w)?.[0]?.reading ?? readings?.get(w));
  if (parts.some((p) => p.ruby)) return { reading: parts.map((p) => p.ruby ?? toHiragana(p.text)).join("") };
  return { reading: "" };
}

/** Furigana pieces of a token: kanji runs with their kana, kana bare. */
export function rubyOf(token: Pick<Token, "text" | "pinyin">): RubyPart[] {
  if (!hasKanji(token.text)) return [{ text: token.text }];
  const reading = token.pinyin[0];
  // Lines annotated before a reading was known (or by an older engine) are read piece by piece.
  if (!reading) return fallbackParts(token.text);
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
  const tokens: Token[] = spans.map((s, si) => {
    const word = JA_WORD_RE.test(s.text);
    const token: Token = { text: s.text, start: s.start, end: s.end, isHan: word, pinyin: [] };
    if (!word) return token;
    // After a noun (kanji / katakana), not after a particle: 川の両側 is がわ, 家の側 stays そば.
    const prev = spans[si - 1];
    const suffix = prev && /[\p{Script=Han}\p{Script=Katakana}]/u.test(prev.text) ? SUFFIX_READING[s.text] : undefined;
    const { reading, lemma } = suffix ? { reading: suffix, lemma: undefined } : readingOf(s.text, entries);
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
