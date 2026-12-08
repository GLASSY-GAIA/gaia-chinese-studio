import { EDITION } from "@/config/appEdition";
import type { AnnotateResult } from "@/lib/nlp/annotate";
import type { EnrichedEntry, Span } from "@/lib/nlp/refine";
import type { Token } from "@/lib/types/domain";
import { annotateJa, lemmaCandidates, loadJaReadings, lookupKeysJa, segmentJa, sentenceReadingJa } from "./ja/engine";
import { annotateKo, lookupKeysKo, romanizeKo, segmentKo, sentenceReadingKo } from "./ko/engine";
import { koCandidates, loadKoForms } from "./ko/stem";

/**
 * The Japanese / Korean reading engines behind one interface. The Chinese edition keeps its own
 * pipeline (jieba + pinyin-pro, lib/nlp) and never calls these: `JK` is false there.
 */
export const LANG = EDITION.target;
/** True in the Japanese and Korean editions. */
export const JK = LANG !== "zh";

/** Readings / recorded forms the synchronous paths use (loaded with the level list). */
export function ensureLangData(): Promise<void> {
  if (LANG === "ja") return loadJaReadings();
  if (LANG === "ko") return loadKoForms();
  return Promise.resolve();
}

export function segmentSync(text: string): Span[] {
  return LANG === "ja" ? segmentJa(text) : segmentKo(text);
}

export function annotateSentence(sentence: string, spans: Span[], entries: Map<string, EnrichedEntry[]>, glossLang: string, particleGloss?: Record<string, string>): AnnotateResult {
  return LANG === "ja" ? annotateJa(sentence, spans, entries, glossLang, particleGloss) : annotateKo(sentence, spans, entries);
}

export function lookupKeys(spans: Span[]): string[] {
  return LANG === "ja" ? lookupKeysJa(spans) : lookupKeysKo(spans);
}

/** Dictionary forms a written word may come from, the word itself first. */
export function candidatesFor(word: string): string[] {
  if (LANG === "ja") return lemmaCandidates(word);
  if (LANG === "ko") return koCandidates(word);
  return [word];
}

export function sentenceReading(tokens: Token[]): string {
  return LANG === "ja" ? sentenceReadingJa(tokens) : sentenceReadingKo(tokens);
}

/** Reading of one word for display (romanization in Korean; the stored reading otherwise). */
export function wordReading(t: Pick<Token, "text" | "pinyin">): string {
  if (LANG === "ko") return t.pinyin[0] || romanizeKo(t.text);
  return t.pinyin.join("");
}

/** A segmenter with the shape the ingestion pipeline expects (ISegmenter). */
export class EditionSegmenter {
  readonly id = LANG === "ja" ? "intl-segmenter-ja" : "eojeol-ko";
  async cutMany(texts: string[]): Promise<string[][]> {
    await ensureLangData();
    return texts.map((t) => segmentSync(t).map((s) => s.text));
  }
  async quickCut(texts: string[]) {
    return { cuts: await this.cutMany(texts), exact: true };
  }
  warm() {
    return ensureLangData();
  }
}
