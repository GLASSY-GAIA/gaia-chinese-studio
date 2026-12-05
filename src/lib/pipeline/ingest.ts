import { getDictionaryLookup } from "../dictionary";
import { estimateHsk, loadHskData } from "../nlp/hsk";
import { getClientSegmenter } from "../nlp/segmenter";
import { splitSentences } from "../nlp/text";
import { getLLMClient } from "../services/llm-client";
import { getRepository, newId } from "../storage/repository";
import type { ContentItem, ContentSentence } from "../types/domain";
import { type PipelineDeps, processSentences } from "./process";

/**
 * Chunked async ingestion. The first chunk is small so the learner can start
 * reading/listening almost immediately; later chunks stream in while sentence
 * order is preserved by seq_index.
 */

export interface IngestCallbacks {
  onItem?: (item: ContentItem) => void;
  onChunk?: (sentences: ContentSentence[], item: ContentItem) => void;
}

const FIRST_CHUNK = 4;
const CHUNK = 12;

const yieldToMain = () => new Promise<void>((r) => setTimeout(r, 0));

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
  const spans = splitSentences(rawText);
  const now = new Date().toISOString();
  let item: ContentItem = {
    id: newId(),
    userId: null,
    type: "text",
    title: title.trim() || rawText.slice(0, 24),
    rawText,
    mediaUrl: null,
    durationMs: null,
    hskEstimate: null,
    progressCursor: 0,
    sentenceCount: spans.length,
    status: "processing",
    processedSentences: 0,
    createdAt: now,
    updatedAt: now,
  };
  await repo.putContent(item);
  cb.onItem?.(item);

  const words: string[] = [];
  let i = 0;
  try {
    while (i < spans.length) {
      const size = i === 0 ? FIRST_CHUNK : CHUNK;
      const batch = spans.slice(i, i + size);
      const sentences = await processSentences(batch, deps, {
        contentId: item.id,
        startSeq: i,
        translate: true,
        context: item.title,
      });
      await repo.putSentences(sentences);
      for (const s of sentences) for (const t of s.tokens) if (t.isHan) words.push(t.text);
      i += batch.length;
      item = { ...item, processedSentences: i, updatedAt: new Date().toISOString() };
      await repo.putContent(item);
      cb.onChunk?.(sentences, item);
      await yieldToMain();
    }
    item = { ...item, status: "ready", hskEstimate: estimateHsk(words) };
  } catch (err) {
    console.error("[ingest] failed", err);
    item = { ...item, status: "error" };
  }
  await repo.putContent(item);
  cb.onItem?.(item);
  return item;
}

/** Re-run the pipeline on an existing item (e.g. after importing new dictionaries). */
export async function reprocessContent(item: ContentItem, cb: IngestCallbacks = {}): Promise<ContentItem> {
  const repo = getRepository();
  await repo.deleteContent(item.id);
  const fresh = await ingestText(item.title, item.rawText, cb);
  return fresh;
}
