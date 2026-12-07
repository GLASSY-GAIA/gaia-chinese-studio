import { activeWorkspace } from "@/lib/workspace/workspace";
import { pinyin as pinyinPro } from "pinyin-pro";
import { hanVietReading, shortGloss } from "../dictionary/gloss";
import type { Token } from "../types/domain";
import type { EnrichedEntry, Span } from "./refine";
import { sameReading, splitAlternativeReadings, splitSyllables } from "./pinyin-utils";
import { isHan } from "./text";
import { hskLevelOf } from "./hsk";

/**
 * Stage 4: build the non-destructive layers for each token (pinyin, Hán-Việt,
 * Vietnamese word gloss). Reading choice is deterministic:
 *
 *  1. If the lexicon dictionaries agree on one reading -> use it.
 *  2. If they disagree (polyphone like 行 xíng/háng), use pinyin-pro's
 *     context-aware reading when it matches one of the candidates.
 *  3. Otherwise mark the token ambiguous so the LLM tie-breaker can decide.
 */

/**
 * Function words whose dictionary entries open with grammatical descriptions
 * rather than a usable gloss. Deterministic, learner-friendly overrides.
 */
const PARTICLE_GLOSS_VI: Record<string, string> = {
  的: "của", 地: "(một cách)", 得: "(bổ ngữ)", 了: "(rồi)", 着: "(đang)", 过: "(đã từng)",
  吗: "(không?)", 呢: "(nhỉ)", 吧: "(nhé)", 啊: "(à)", 呀: "(nhỉ)", 们: "(các)", 把: "(đem)", 被: "bị",
  在: "ở; đang", 是: "là", 和: "và", 也: "cũng", 都: "đều", 就: "thì; liền", 去: "đi", 来: "đến",
};
const PARTICLE_GLOSS_EN: Record<string, string> = {
  的: "(possessive) 's", 地: "(-ly adverb)", 得: "(complement)", 了: "(completed)", 着: "(-ing)", 过: "(have ever)",
  吗: "(yes/no ?)", 呢: "(and…?)", 吧: "(let's / right?)", 啊: "(ah!)", 呀: "(ah!)", 们: "(plural)", 把: "(object marker)", 被: "(by; passive)",
  在: "at; in the middle of", 是: "to be", 和: "and", 也: "also", 都: "all; both", 就: "then; right away", 去: "to go", 来: "to come",
};
export const PARTICLE_GLOSS: Record<string, string> = activeWorkspace() === "en" ? PARTICLE_GLOSS_EN : PARTICLE_GLOSS_VI;

export interface AmbiguousToken {
  tokenIndex: number;
  text: string;
  candidates: Array<{ reading: string; gloss: string }>;
  contextualReading: string;
}

export interface AnnotateResult {
  tokens: Token[];
  ambiguous: AmbiguousToken[];
}

/** Contextual pinyin for each UTF-16 offset of the sentence (pinyin-pro handles 一/不 sandhi + common polyphones). */
export function contextualPinyin(sentence: string): Map<number, string> {
  const res = pinyinPro(sentence, { type: "all", toneSandhi: true });
  const map = new Map<number, string>();
  let offset = 0;
  for (const r of res) {
    if (r.isZh && r.pinyin) map.set(offset, r.pinyin);
    offset += r.origin.length;
  }
  return map;
}

function distinctReadings(entries: EnrichedEntry[]): string[] {
  const out: string[] = [];
  for (const e of entries) {
    for (const r of splitAlternativeReadings(e.reading)) {
      if (!r) continue;
      if (!out.some((o) => sameReading(o.replace(/\s+/g, " "), r))) out.push(r);
    }
  }
  return out;
}

function pickGloss(entries: EnrichedEntry[] | undefined): { gloss?: string; dict?: string } {
  if (!entries?.length) return {};
  const order: Array<(e: EnrichedEntry) => boolean> = [
    (e) => e.glossLanguage === "vi" && e.role === "lexicon",
    (e) => e.glossLanguage === "vi" && e.role === "phrase",
    (e) => e.glossLanguage === "vi" && e.role === "character",
    (e) => e.role === "lexicon",
    () => true,
  ];
  for (const pred of order) {
    for (const e of entries.filter(pred)) {
      const g = shortGloss(e, { role: e.role });
      if (g) return { gloss: g, dict: e.dictId };
    }
  }
  return {};
}

export function annotateTokens(
  sentence: string,
  spans: Span[],
  entries: Map<string, EnrichedEntry[]>,
): AnnotateResult {
  const ctx = contextualPinyin(sentence);
  const tokens: Token[] = [];
  const ambiguous: AmbiguousToken[] = [];

  spans.forEach((s, tokenIndex) => {
    const han = isHan(s.text);
    const token: Token = { text: s.text, start: s.start, end: s.end, isHan: han, pinyin: [] };
    if (!han) {
      tokens.push(token);
      return;
    }
    const chars = [...s.text];
    const ctxSyllables: string[] = [];
    let off = s.start;
    for (const c of chars) {
      ctxSyllables.push(ctx.get(off) ?? "");
      off += c.length;
    }
    const contextual = ctxSyllables.join(" ");
    const tokenEntries = entries.get(s.text);
    const lexEntries = (tokenEntries ?? []).filter((e) => e.role !== "phrase" && e.reading.trim());
    const readings = distinctReadings(lexEntries).filter(
      (r) => splitSyllables(r, chars.length).length === chars.length,
    );

    let chosen = contextual;
    token.readingSource = contextual.trim() ? "contextual" : "none";
    if (readings.length === 1) {
      chosen = readings[0];
      token.readingSource = "dictionary";
    } else if (readings.length > 1) {
      const match = readings.find((r) => sameReading(r, contextual));
      if (match) {
        chosen = match;
        token.readingSource = "contextual";
      } else {
        ambiguous.push({
          tokenIndex,
          text: s.text,
          contextualReading: contextual,
          candidates: readings.map((r) => ({
            reading: r,
            gloss: pickGloss(lexEntries.filter((e) => splitAlternativeReadings(e.reading).some((x) => sameReading(x, r)))).gloss ?? "",
          })),
        });
      }
    }
    // pinyin-pro applies 一/不 sandhi; keep its surface tones for those characters.
    const syllables = splitSyllables(chosen.toLowerCase(), chars.length);
    token.pinyin = syllables.length === chars.length ? syllables : ctxSyllables;
    chars.forEach((c, i) => {
      if ((c === "一" || c === "不") && ctxSyllables[i]) token.pinyin[i] = ctxSyllables[i];
    });

    // Hán-Việt per character.
    const hv: string[] = [];
    for (const c of chars) {
      const charEntries = (entries.get(c) ?? []).filter((e) => e.glossLanguage === "vi");
      let reading: string | null = null;
      for (const e of charEntries.sort((a, b) => (a.role === "character" ? -1 : 1) - (b.role === "character" ? -1 : 1))) {
        reading = hanVietReading(e);
        if (reading) break;
      }
      hv.push(reading ?? "");
    }
    if (hv.some(Boolean)) token.hanViet = hv;

    const { gloss, dict } = PARTICLE_GLOSS[s.text] ? { gloss: PARTICLE_GLOSS[s.text], dict: "builtin" } : pickGloss(tokenEntries);
    if (gloss) {
      token.viGloss = gloss;
      token.dictSource = dict;
    }
    const hsk = hskLevelOf(s.text);
    if (hsk) token.hsk = hsk;
    tokens.push(token);
  });

  return { tokens, ambiguous };
}

/** Apply an LLM tie-break decision to a token. */
export function applyReadingChoice(token: Token, reading: string, gloss?: string): Token {
  const chars = [...token.text];
  const syl = splitSyllables(reading.toLowerCase(), chars.length);
  return {
    ...token,
    pinyin: syl.length === chars.length ? syl : token.pinyin,
    viGloss: gloss || token.viGloss,
    readingSource: "llm",
  };
}

export function sentencePinyin(tokens: Token[]): string {
  return tokens
    .map((t) => (t.isHan ? t.pinyin.join("") : t.text.trim()))
    .filter(Boolean)
    .join(" ")
    .replace(/\s+([，。！？、；：,.!?;:])/g, "$1");
}
