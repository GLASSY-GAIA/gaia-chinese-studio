import { EDITION } from "@/config/appEdition";
import { getDictionaryLookup } from "../dictionary";
import { autoSimplify, toSimplified } from "../chinese/t2sConverter";
import { normalizeChineseText } from "../chinese/normalizeChineseText";
import { normalizeJapaneseKanji } from "../lang/ja/s2j";
import { loadHskData } from "../nlp/hsk";
import { getClientSegmenter } from "../nlp/segmenter";
import { joinSoftWraps, splitSentences } from "../nlp/text";
import { getLLMClient } from "../services/llm-client";
import { getRepository, newId } from "../storage/repository";
import type { ContentItem } from "../types/domain";
import type { PipelineDeps } from "./process";
import { type IngestCallbacks, runIngestion } from "./run";

/**
 * Chunked async ingestion. The deterministic layers (segmentation, pinyin, Hán-Việt, glosses)
 * appear first — the first chunk is tiny so the page opens almost immediately — and the
 * LLM translations fill in afterwards in parallel (see ./run.ts).
 */

export type { IngestCallbacks };

const FIRST_CHUNK = 6;
const CHUNK = 12;

export function defaultDeps(): PipelineDeps {
  return { segmenter: getClientSegmenter(), lexicon: getDictionaryLookup(), llm: getLLMClient() };
}

export async function ingestText(
  title: string,
  rawText: string,
  cb: IngestCallbacks = {},
  deps: PipelineDeps = defaultDeps(),
): Promise<ContentItem> {
  await loadHskData();
  const repo = getRepository();
  // Traditional Chinese is converted to Simplified before segmentation, lookup, pinyin and HSK tags;
  // the original is kept so the reader can show it (繁 → 简).
  // Kangxi radicals / compatibility ideographs / zero-width characters would shift pinyin and drop TTS syllables.
  rawText = normalizeChineseText(rawText, { simplify: false, joinHanSpaces: false });
  // A sentence broken over two lines by layout is one sentence (never "希望我" / "们答应…").
  rawText = joinSoftWraps(rawText);
  title = normalizeChineseText(title, { simplify: false });
  const original = rawText;
  // Japanese kanji / Korean hanja are never "simplified".
  const simplified = EDITION.target === "zh" ? autoSimplify(rawText) : { text: rawText, converted: false };
  rawText = simplified.text;
  // Japanese: Simplified-Chinese codepoints pasted in by mistake (绮丽) become kanji (綺麗).
  if (EDITION.target === "ja") rawText = normalizeJapaneseKanji(rawText);
  const spans = splitSentences(rawText);
  const now = new Date().toISOString();
  const item: ContentItem = {
    id: newId(),
    userId: null,
    type: "text",
    title: (simplified.converted ? toSimplified(title.trim()) : title.trim()) || rawText.slice(0, 24),
    rawText,
    mediaUrl: null,
    durationMs: null,
    hskEstimate: null,
    progressCursor: 0,
    sentenceCount: spans.length,
    status: "processing",
    processedSentences: 0,
    ...(simplified.converted ? { originalText: original } : {}),
    createdAt: now,
    updatedAt: now,
  };
  await repo.putContent(item);
  cb.onItem?.(item);

  return runIngestion(item, spans, { deps, firstChunk: FIRST_CHUNK, chunk: CHUNK, context: item.title, cb });
}

/** Re-run the pipeline on an existing item (e.g. after importing new dictionaries). */
export async function reprocessContent(item: ContentItem, cb: IngestCallbacks = {}): Promise<ContentItem> {
  const repo = getRepository();
  await repo.deleteContent(item.id);
  const fresh = await ingestText(item.title, item.rawText, cb);
  return fresh;
}
