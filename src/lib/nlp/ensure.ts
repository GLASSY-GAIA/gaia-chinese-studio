import { JK, LANG, annotateSentence, segmentSync, sentenceReading } from "@/lib/lang/engine";
import { normalizeJapaneseKanji } from "@/lib/lang/ja/s2j";
import { activeWorkspace } from "@/lib/workspace/workspace";
import type { ContentSentence, SavedItem, Token } from "../types/domain";
import { annotateTokens, contextualPinyin, sentencePinyin } from "./annotate";
import { isHan } from "./text";
import { needsNormalizing, normalizeSameLength } from "../chinese/normalizeChineseText";

/*
 * One pinyin path for every Chinese line on screen, TEXT or VIDEO.
 *
 * Sentences normally arrive fully annotated by the ingestion pipeline (jieba + dictionaries +
 * pinyin-pro). Some don't: subtitle cues shown before their chunk is processed, cues imported
 * from older .srt data, merged ranges, and saved snippets whose source is gone. For those the
 * same deterministic stage runs here, synchronously: word spans (Intl.Segmenter, else one per
 * character) → annotateTokens (pinyin-pro contextual readings, 一/不 sandhi). Results are cached
 * per sentence object, so a re-render costs nothing.
 */

const cache = new WeakMap<ContentSentence, ContentSentence>();

function wordSpans(text: string): Array<{ text: string; start: number; end: number }> {
  const Seg = (Intl as unknown as { Segmenter?: new (l: string, o: { granularity: "word" }) => { segment(t: string): Iterable<{ segment: string; index: number }> } }).Segmenter;
  if (Seg) {
    const out: Array<{ text: string; start: number; end: number }> = [];
    for (const s of new Seg("zh", { granularity: "word" }).segment(text)) out.push({ text: s.segment, start: s.index, end: s.index + s.segment.length });
    return out;
  }
  const out: Array<{ text: string; start: number; end: number }> = [];
  let i = 0;
  for (const ch of text) {
    out.push({ text: ch, start: i, end: i + ch.length });
    i += ch.length;
  }
  return out;
}

/** Fresh tokens for a raw line: the deterministic annotate stage without dictionary lookups. */
export function annotateRaw(text: string): Token[] {
  if (JK) return annotateSentence(text, segmentSync(text), new Map(), activeWorkspace()).tokens;
  return annotateTokens(text, wordSpans(text), new Map()).tokens;
}

const repaired = new WeakMap<ContentSentence, ContentSentence>();
function repairedSentence(s: ContentSentence): ContentSentence {
  const hit = repaired.get(s);
  if (hit) return hit;
  const out = { ...s, rawText: normalizeSameLength(s.rawText), tokens: s.tokens.map((t) => ({ ...t, text: normalizeSameLength(t.text) })) };
  repaired.set(s, out);
  return out;
}

const jaFixed = new WeakMap<ContentSentence, ContentSentence>();
function japaneseKanji(s: ContentSentence): ContentSentence {
  const hit = jaFixed.get(s);
  if (hit) return hit;
  const text = normalizeJapaneseKanji(s.rawText);
  if (text === s.rawText) return s;
  const tokens = annotateRaw(text);
  const out = { ...s, rawText: text, tokens, pinyinText: sentenceReading(tokens) };
  jaFixed.set(s, out);
  return out;
}

/** True when every Han token carries one pinyin syllable per character. */
export function hasFullPinyin(s: Pick<ContentSentence, "rawText" | "tokens">): boolean {
  if (!s.tokens.length) return !isHan(s.rawText);
  // Japanese / Korean: one reading per word (a word with no known reading stays bare).
  if (JK) return s.tokens.map((t) => t.text).join("") === s.rawText;
  let covered = 0;
  for (const t of s.tokens) {
    if (!t.isHan) continue;
    if ([...t.text].length !== t.pinyin.filter(Boolean).length) return false;
    covered += t.text.length;
  }
  const han = [...s.rawText].filter(isHan).length;
  return covered >= han;
}

/**
 * The sentence with pinyin on every Han token. Existing tokens (segmentation, glosses, Hán-Việt,
 * HSK) are kept and only their missing syllables are filled; a line without tokens is annotated.
 */
export function withPinyin(s: ContentSentence): ContentSentence {
  // Japanese captions stored with Simplified-Chinese codepoints (绮丽): shown and read as 綺麗.
  if (LANG === "ja") s = japaneseKanji(s);
  // Lines saved before text was normalized may still hold look-alikes (⼯ for 工): swap them 1 for 1.
  if (needsNormalizing(s.rawText)) s = repairedSentence(s);
  if (hasFullPinyin(s)) return s;
  const hit = cache.get(s);
  if (hit) return hit;
  let tokens: Token[];
  if (!s.tokens.length || s.tokens.map((t) => t.text).join("") !== s.rawText) tokens = annotateRaw(s.rawText);
  else {
    const ctx = contextualPinyin(s.rawText);
    tokens = s.tokens.map((t) => {
      if (!t.isHan) return t;
      const chars = [...t.text];
      if (chars.length === t.pinyin.filter(Boolean).length) return t;
      let off = t.start;
      const pinyin = chars.map((c) => {
        const p = ctx.get(off) ?? "";
        off += c.length;
        return p;
      });
      return { ...t, pinyin };
    });
  }
  const out = { ...s, tokens, pinyinText: sentencePinyin(tokens) };
  cache.set(s, out);
  return out;
}

const itemCache = new Map<string, ContentSentence>();

/** A displayable sentence for a saved item whose source sentence is not available. */
export function sentenceFromItem(item: Pick<SavedItem, "id" | "contentId" | "sentenceId" | "rawText" | "viTranslation" | "clipStartMs" | "clipEndMs">): ContentSentence {
  const key = `${item.id}|${item.rawText}|${item.viTranslation ?? ""}`;
  const hit = itemCache.get(key);
  if (hit) return hit;
  const raw = LANG === "ja" ? normalizeJapaneseKanji(item.rawText) : item.rawText;
  const tokens = annotateRaw(raw);
  const s: ContentSentence = {
    // Same identity the saved store matches on (sentence id, or the clip range of a merged snippet),
    // so the ♥ on this stand-in shows the item as saved and un-saves it.
    id: item.sentenceId ?? `saved:${item.id}`,
    contentId: item.contentId ?? "",
    seqIndex: 0,
    paragraphIndex: 0,
    rawText: raw,
    startChar: 0,
    endChar: raw.length,
    startMs: item.clipStartMs,
    endMs: item.clipEndMs,
    tokens,
    pinyinText: sentencePinyin(tokens),
    viTranslation: item.viTranslation,
    viTranslationSource: item.viTranslation ? "saved" : undefined,
    ...(!item.sentenceId && item.clipStartMs != null ? { mergedLineIds: [`saved:${item.id}`] } : {}),
  };
  itemCache.set(key, s);
  return s;
}
