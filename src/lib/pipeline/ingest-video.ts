import { estimateHsk, loadHskData } from "../nlp/hsk";
import type { SentenceSpan } from "../nlp/text";
import { getRepository, newId } from "../storage/repository";
import type { ContentItem, ContentSentence } from "../types/domain";
import { alignTranslations, type SubtitleCue, type SubtitleFormat } from "../video/subtitles";
import { defaultDeps } from "./ingest";
import { type PipelineDeps, processSentences } from "./process";

/**
 * VIDEO ingestion. Every subtitle line goes through exactly the same deterministic pipeline as a
 * TEXT sentence (normalize → jieba → dictionary refine → pinyin/Hán-Việt/gloss → LLM tie-break),
 * then gets its start/end ms. The raw transcript (lines joined by "\n") is the item's rawText,
 * so char offsets work the same way as for pasted text.
 *
 * Vietnamese: an uploaded Vietnamese track is aligned by time; otherwise the LLM translates
 * (the offline mock composes word glosses).
 */

export interface VideoIngestInput {
  title: string;
  media: Blob;
  mediaName: string;
  durationMs: number | null;
  cues: SubtitleCue[];
  format: SubtitleFormat;
  viCues?: SubtitleCue[] | null;
}

export interface VideoIngestCallbacks {
  onItem?: (item: ContentItem) => void;
  onChunk?: (sentences: ContentSentence[], item: ContentItem) => void;
}

const FIRST_CHUNK = 6;
const CHUNK = 16;

/** Lines → offset spans over the joined transcript. Each cue is its own sentence and paragraph. */
export function cuesToSpans(cues: SubtitleCue[]): { rawText: string; spans: SentenceSpan[] } {
  const spans: SentenceSpan[] = [];
  let rawText = "";
  cues.forEach((c, i) => {
    if (i) rawText += "\n";
    spans.push({ text: c.text, start: rawText.length, end: rawText.length + c.text.length, paragraphIndex: i });
    rawText += c.text;
  });
  return { rawText, spans };
}

export async function ingestVideo(input: VideoIngestInput, cb: VideoIngestCallbacks = {}, deps: PipelineDeps = defaultDeps()): Promise<ContentItem> {
  await loadHskData();
  const repo = getRepository();
  const cues = input.cues;
  const { rawText, spans } = cuesToSpans(cues);
  const viLines = input.viCues?.length ? alignTranslations(cues, input.viCues) : null;
  const id = newId();
  const now = new Date().toISOString();
  const mediaUrl = await repo.putMedia(id, input.media, input.mediaName);
  let item: ContentItem = {
    id,
    userId: null,
    type: "video",
    title: input.title.trim() || input.mediaName.replace(/\.[^.]+$/, "") || cues[0]?.text.slice(0, 24) || "Video",
    rawText,
    mediaUrl,
    durationMs: input.durationMs,
    hskEstimate: null,
    progressCursor: 0,
    sentenceCount: spans.length,
    status: "processing",
    processedSentences: 0,
    subtitleFormat: input.format,
    viTrack: viLines ? "file" : "llm",
    mediaMime: input.media.type || null,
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
      const processed = await processSentences(batch, deps, {
        contentId: item.id,
        startSeq: i,
        // Lines the Vietnamese track couldn't cover still get an LLM translation.
        translate: !viLines || batch.some((_, k) => !viLines[i + k]),
        context: item.title,
      });
      const sentences = processed.map((s, k) => {
        const cue = cues[i + k];
        const vi = viLines?.[i + k];
        return {
          ...s,
          startMs: cue.startMs,
          endMs: cue.endMs,
          ...(vi ? { viTranslation: vi, viTranslationSource: "subtitle" } : {}),
        };
      });
      await repo.putSentences(sentences);
      for (const s of sentences) for (const t of s.tokens) if (t.isHan) words.push(t.text);
      i += batch.length;
      item = { ...item, processedSentences: i, updatedAt: new Date().toISOString() };
      await repo.putContent(item);
      cb.onChunk?.(sentences, item);
      await new Promise<void>((r) => setTimeout(r, 0));
    }
    item = { ...item, status: "ready", hskEstimate: estimateHsk(words) };
  } catch (err) {
    console.error("[ingest-video] failed", err);
    item = { ...item, status: "error" };
  }
  await repo.putContent(item);
  cb.onItem?.(item);
  return item;
}

/** Read duration from the file's metadata without decoding it (browser only). */
export function probeDuration(file: Blob): Promise<number | null> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const v = document.createElement("video");
    v.preload = "metadata";
    const done = (ms: number | null) => {
      URL.revokeObjectURL(url);
      resolve(ms);
    };
    v.onloadedmetadata = () => done(Number.isFinite(v.duration) ? Math.round(v.duration * 1000) : null);
    v.onerror = () => done(null);
    v.src = url;
  });
}
