import { estimateHsk } from "../nlp/hsk";
import type { SentenceSpan } from "../nlp/text";
import { getRepository } from "../storage/repository";
import type { ContentItem, ContentSentence } from "../types/domain";
import { type AnalyzedSentence, analyzeSentences, enrichSentences, type PipelineDeps } from "./process";

/**
 * Shared ingestion runner for TEXT and VIDEO.
 *
 *   Phase A (foreground): the deterministic stages, chunk by chunk. Each chunk is saved and
 *   announced as soon as it is ready, so the learner reads/listens/looks up words right away.
 *   Phase B (background): the LLM tie-break + sentence translation, in small groups with a few
 *   requests in flight at once. Each group is saved as it returns, so translations fill in
 *   progressively instead of blocking the page. The item stays "processing" until both finish.
 */

export interface IngestCallbacks {
  onItem?: (item: ContentItem) => void;
  onChunk?: (sentences: ContentSentence[], item: ContentItem) => void;
}

export interface RunOptions {
  deps: PipelineDeps;
  firstChunk: number;
  chunk: number;
  /** Sentences per LLM request, and how many requests may be in flight. */
  llmGroup?: number;
  llmConcurrency?: number;
  /** Add per-sentence data (e.g. video timings) right after analysis. */
  decorate?: (s: ContentSentence, index: number) => ContentSentence;
  /** Whether a sentence still needs an LLM translation. */
  needsTranslation?: (s: ContentSentence) => boolean;
  context?: string;
  cb?: IngestCallbacks;
}

type Listener = (contentId: string) => void;
const listeners = new Set<Listener>();
/** Fires whenever ingestion saved new or updated sentences for a content item (same tab). */
export function subscribeContentUpdates(fn: Listener): () => void {
  listeners.add(fn);
  return () => void listeners.delete(fn);
}
const emit = (id: string) => listeners.forEach((fn) => fn(id));

const yieldToMain = () => new Promise<void>((r) => setTimeout(r, 0));

/** Runs at most `n` tasks at once, in submission order. */
export function createLimiter(n: number) {
  let active = 0;
  const queue: Array<() => void> = [];
  const next = () => {
    if (active >= n) return;
    const job = queue.shift();
    if (job) job();
  };
  return <T>(task: () => Promise<T>): Promise<T> =>
    new Promise<T>((resolve, reject) => {
      queue.push(() => {
        active++;
        task()
          .then(resolve, reject)
          .finally(() => {
            active--;
            next();
          });
      });
      next();
    });
}

/** Content ids whose ingestion is running in this tab. */
const active = new Set<string>();

export async function runIngestion(initial: ContentItem, spans: SentenceSpan[], opts: RunOptions): Promise<ContentItem> {
  active.add(initial.id);
  try {
    return await runIngestionInner(initial, spans, opts);
  } finally {
    active.delete(initial.id);
  }
}

/**
 * After a reload mid-ingestion nothing is driving the item any more. If every sentence was
 * already analyzed, finish the translations that are still missing and mark it ready.
 */
export async function resumeTranslations(item: ContentItem, sentences: ContentSentence[], llm: PipelineDeps["llm"]): Promise<void> {
  if (item.status !== "processing" || active.has(item.id)) return;
  if (item.processedSentences < item.sentenceCount || sentences.length < item.sentenceCount) return;
  active.add(item.id);
  const repo = getRepository();
  try {
    const todo = sentences.filter((s) => !s.viTranslation);
    const limit = createLimiter(6);
    await Promise.all(
      Array.from({ length: Math.ceil(todo.length / 8) }, (_, g) =>
        limit(async () => {
          const group = todo.slice(g * 8, g * 8 + 8).map((sentence) => ({ sentence, ambiguous: [] }));
          const updated = (await enrichSentences(group, llm, { translate: true, context: item.title })).filter((s) => s.viTranslation);
          if (updated.length) {
            await repo.putSentences(updated);
            emit(item.id);
          }
        }),
      ),
    );
    await repo.putContent({ ...item, status: "ready", updatedAt: new Date().toISOString() });
    emit(item.id);
  } catch (err) {
    console.warn("[ingest] resume failed", err);
  } finally {
    active.delete(item.id);
  }
}

async function runIngestionInner(initial: ContentItem, spans: SentenceSpan[], opts: RunOptions): Promise<ContentItem> {
  const repo = getRepository();
  const { deps, cb = {} } = opts;
  const limit = createLimiter(opts.llmConcurrency ?? 6);
  const group = opts.llmGroup ?? 8;
  let item = initial;
  const words: string[] = [];
  const llmJobs: Promise<void>[] = [];

  const enrich = async (analyzed: AnalyzedSentence[]) => {
    const wants = opts.needsTranslation ?? (() => true);
    const needsLLM = analyzed.some((a) => a.ambiguous.length > 0 || wants(a.sentence));
    if (!needsLLM) return;
    const updated = await enrichSentences(analyzed, deps.llm, { translate: wants, context: opts.context });
    const changed = updated.filter((s, k) => s.viTranslation !== analyzed[k].sentence.viTranslation || s.tokens !== analyzed[k].sentence.tokens);
    if (!changed.length) return;
    await repo.putSentences(changed);
    emit(item.id);
  };

  try {
    let i = 0;
    while (i < spans.length) {
      const batch = spans.slice(i, i + (i === 0 ? opts.firstChunk : opts.chunk));
      const analyzed = (await analyzeSentences(batch, deps, { contentId: item.id, startSeq: i })).map((a, k) =>
        opts.decorate ? { ...a, sentence: opts.decorate(a.sentence, i + k) } : a,
      );
      const sentences = analyzed.map((a) => a.sentence);
      await repo.putSentences(sentences);
      for (const s of sentences) for (const t of s.tokens) if (t.isHan) words.push(t.text);
      i += batch.length;
      item = { ...item, processedSentences: i, updatedAt: new Date().toISOString() };
      await repo.putContent(item);
      cb.onChunk?.(sentences, item);
      emit(item.id);
      for (let k = 0; k < analyzed.length; k += group) {
        const slice = analyzed.slice(k, k + group);
        llmJobs.push(limit(() => enrich(slice)).catch((err) => console.warn("[ingest] LLM group failed", err)));
      }
      await yieldToMain();
    }
    item = { ...item, hskEstimate: estimateHsk(words), updatedAt: new Date().toISOString() };
    await repo.putContent(item);
    emit(item.id);
    await Promise.all(llmJobs);
    item = { ...item, status: "ready", updatedAt: new Date().toISOString() };
  } catch (err) {
    console.error("[ingest] failed", err);
    item = { ...item, status: "error" };
  }
  await repo.putContent(item);
  cb.onItem?.(item);
  emit(item.id);
  return item;
}
