import { loadHskData } from "../nlp/hsk";
import type { SentenceSpan } from "../nlp/text";
import { getRepository, newId } from "../storage/repository";
import type { ContentItem } from "../types/domain";
import { alignTranslations, type SubtitleCue, type SubtitleFormat } from "../video/subtitles";
import { defaultDeps } from "./ingest";
import type { PipelineDeps } from "./process";
import { runIngestion } from "./run";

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
  /** The uploaded file; null for a YouTube video (played by the IFrame player, never stored). */
  media: Blob | null;
  mediaName: string;
  youtubeVideoId?: string | null;
  durationMs: number | null;
  cues: SubtitleCue[];
  format: SubtitleFormat;
  viCues?: SubtitleCue[] | null;
}

export type { IngestCallbacks as VideoIngestCallbacks } from "./run";

const FIRST_CHUNK = 6;
const CHUNK = 12;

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

export async function ingestVideo(input: VideoIngestInput, cb: import("./run").IngestCallbacks = {}, deps: PipelineDeps = defaultDeps()): Promise<ContentItem> {
  await loadHskData();
  const repo = getRepository();
  const cues = input.cues;
  const { rawText, spans } = cuesToSpans(cues);
  const viLines = input.viCues?.length ? alignTranslations(cues, input.viCues) : null;
  const id = newId();
  const now = new Date().toISOString();
  const youtube = !input.media && input.youtubeVideoId ? input.youtubeVideoId : null;
  const mediaUrl = input.media ? await repo.putMedia(id, input.media, input.mediaName) : null;
  const item: ContentItem = {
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
    mediaMime: input.media?.type || null,
    sourceType: youtube ? "youtube" : "upload",
    youtubeVideoId: youtube,
    createdAt: now,
    updatedAt: now,
  };
  await repo.putContent(item);
  cb.onItem?.(item);

  return runIngestion(item, spans, {
    deps,
    firstChunk: FIRST_CHUNK,
    chunk: CHUNK,
    context: item.title,
    cb,
    decorate: (s, i) => {
      const vi = viLines?.[i];
      return { ...s, startMs: cues[i].startMs, endMs: cues[i].endMs, ...(vi ? { viTranslation: vi, viTranslationSource: "subtitle" } : {}) };
    },
    // Lines the Vietnamese track couldn't cover still get an LLM translation.
    needsTranslation: (s) => !s.viTranslation,
  });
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
