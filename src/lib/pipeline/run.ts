import { estimateHsk } from "../nlp/hsk";
import { hasTranslationEntry, sentenceTranslation } from "../nlp/text";
import { putCachedTranslation } from "../translation/cache";
import type { SentenceSpan } from "../nlp/text";
import { getRepository } from "../storage/repository";
import type { ContentItem, ContentSentence, SavedItem } from "../types/domain";
import { activeWorkspace } from "../workspace/workspace";
import { useTxStatus } from "../state/txStatus";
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

const missing = (s: ContentSentence) => !hasTranslationEntry(s);
/** Sentence ids (per language) already sent for translation in this tab (no retry storms on a broken server). */
const attempted = new Set<string>();
const tried = (id: string) => attempted.has(`${activeWorkspace()}:${id}`);
const markTried = (id: string) => attempted.add(`${activeWorkspace()}:${id}`);
/** An item left "processing" this long without an update was interrupted (closed tab, crash). */
const STALE_PROCESSING_MS = 20_000;

/**
 * Fills every sentence that still has no real translation: after a reload mid-ingestion, and for
 * content ingested while the server had no translator (old items stayed untranslated forever before).
 * Cache hits (built-in lessons, earlier visits, learner edits) cost no request. When ingestion is
 * finished it also marks a "processing" item ready.
 */
export async function resumeTranslations(item: ContentItem, sentences: ContentSentence[], llm: PipelineDeps["llm"]): Promise<void> {
  // A shared text analysed in another workspace: word glosses in this language (once).
  if (!reglossing.has(item.id) && sentences.some((s) => s.glossLang && s.glossLang !== activeWorkspace())) {
    reglossing.add(item.id);
    void reglossSentences(sentences)
      .catch((err) => console.warn("[ingest] regloss failed", err))
      .finally(() => reglossing.delete(item.id));
  }
  if (active.has(item.id)) return;
  // Still being analyzed in another tab: leave it to that tab. An interrupted run (no update for a
  // while) is not waited for: the sentences that exist are translated now.
  const stale = Date.now() - Date.parse(item.updatedAt || "") > STALE_PROCESSING_MS;
  const partial = item.processedSentences < item.sentenceCount || sentences.length < item.sentenceCount;
  if (item.status === "processing" && partial && !stale) return;
  const todo = sentences.filter((s) => missing(s) && !tried(s.id));
  if (!todo.length && item.status !== "processing") return;
  active.add(item.id);
  const repo = getRepository();
  try {
    await hydrateTranslations(todo, llm, item.title);
    if (item.status === "processing" && !partial) {
      await repo.putContent({ ...item, status: "ready", updatedAt: new Date().toISOString() });
      emit(item.id);
    }
  } catch (err) {
    console.warn("[ingest] resume failed", err);
  } finally {
    active.delete(item.id);
  }
}

const TRANSLATE_BATCH = 12;
/** The first request carries only the top of the page, so the first screen fills in first. */
const FIRST_BATCH = 6;

/** Batches in reading order: a small first one, then TRANSLATE_BATCH at a time. */
export function translationBatches<T>(todo: T[], first = FIRST_BATCH, size = TRANSLATE_BATCH): T[][] {
  const out: T[][] = [];
  if (todo.length) out.push(todo.slice(0, first));
  for (let i = first; i < todo.length; i += size) out.push(todo.slice(i, i + size));
  return out;
}

/**
 * Background translation for sentences that are already stored (articles, subtitles, saved
 * snippets). The first 6 sentences go first, then batches of 12, four in flight; each finished
 * batch is saved and announced at once. Sentences are marked "pending" while in flight and
 * "failed" when every translator gave up (the row then offers a retry instead of a blank line).
 * Returns the sentences that received a translation.
 */
export async function hydrateTranslations(sentences: ContentSentence[], llm: PipelineDeps["llm"], context?: string): Promise<ContentSentence[]> {
  const todo = sentences.filter((s) => missing(s));
  for (const s of todo) markTried(s.id);
  if (!todo.length) return [];
  const status = useTxStatus.getState();
  status.mark(
    todo.map((s) => s.id),
    "pending",
  );
  const repo = getRepository();
  const limit = createLimiter(4);
  const done: ContentSentence[] = [];
  await Promise.all(
    translationBatches(todo).map((batch) =>
      limit(async () => {
        const group = batch.map((sentence) => ({ sentence, ambiguous: [] }));
        let updated: ContentSentence[] = [];
        try {
          updated = (await enrichSentences(group, llm, { translate: true, context })).filter((s) => !missing(s));
          if (updated.length) {
            await repo.putSentences(updated);
            done.push(...updated);
            for (const id of new Set(updated.map((s) => s.contentId))) emit(id);
          }
        } finally {
          const ok = new Set(updated.map((s) => s.id));
          status.mark([...ok], null);
          status.mark(
            batch.filter((s) => !ok.has(s.id)).map((s) => s.id),
            "failed",
          );
        }
      }),
    ),
  );
  return done;
}

/** The learner pressed "↻ Retry translation" (or a row came back online): translate these again now. */
export async function retryTranslations(sentences: ContentSentence[], llm?: PipelineDeps["llm"]): Promise<ContentSentence[]> {
  const client = llm ?? (await import("../services/llm-client")).getLLMClient();
  return hydrateTranslations(sentences, client).catch((err) => {
    console.warn("[ingest] retry failed", err);
    return [];
  });
}

/** Saved snippets: translate the source sentences of saved items that still have none (once per tab). */
export async function hydrateSavedSentences(sentences: ContentSentence[], llm: PipelineDeps["llm"]): Promise<ContentSentence[]> {
  const todo = sentences.filter((s) => missing(s) && !tried(s.id));
  if (!todo.length) return [];
  try {
    return await hydrateTranslations(todo, llm);
  } catch (err) {
    console.warn("[ingest] saved hydration failed", err);
    return [];
  }
}

/** Saves a learner's own Vietnamese for one sentence (and remembers it for identical sentences). */
export async function saveUserTranslation(sentence: ContentSentence, vi: string): Promise<ContentSentence> {
  const text = vi.trim();
  // Source "user" even when cleared, so the stored learner wording is really removed.
  const next: ContentSentence = { ...sentence, viTranslation: text || null, viTranslationSource: "user", isUserEdited: Boolean(text) };
  await getRepository().putSentences([next]);
  if (text) await putCachedTranslation(sentence.rawText, text, "user");
  emit(sentence.contentId);
  return next;
}

async function runIngestionInner(initial: ContentItem, spans: SentenceSpan[], opts: RunOptions): Promise<ContentItem> {
  const repo = getRepository();
  const { deps, cb = {} } = opts;
  const limit = createLimiter(opts.llmConcurrency ?? 4);
  const group = opts.llmGroup ?? 8;
  let item = initial;
  const words: string[] = [];
  const llmJobs: Promise<void>[] = [];

  /**
   * Sentences first shown with the quick split (jieba still loading) are re-segmented with jieba
   * before their LLM step, keeping their ids; the reader just sees the words settle.
   */
  const settle = async (analyzed: AnalyzedSentence[]): Promise<AnalyzedSentence[]> => {
    const rough = analyzed.filter((a) => a.provisional && a.span);
    if (!rough.length) return analyzed;
    const again = await analyzeSentences(
      rough.map((a) => a.span!),
      deps,
      { contentId: item.id, startSeq: 0, ids: rough.map((a) => a.sentence.id) },
    );
    const byId = new Map(
      again.map((a, k) => {
        const old = rough[k].sentence;
        return [old.id, { ...a, sentence: { ...a.sentence, seqIndex: old.seqIndex, startMs: old.startMs, endMs: old.endMs, viTranslation: old.viTranslation, ...(old.viTranslationSource ? { viTranslationSource: old.viTranslationSource } : {}) } }];
      }),
    );
    const out = analyzed.map((a) => byId.get(a.sentence.id) ?? a);
    const changed = rough.map((a) => byId.get(a.sentence.id)!.sentence).filter((s, k) => s.tokens.map((t) => t.text).join("|") !== rough[k].sentence.tokens.map((t) => t.text).join("|"));
    if (changed.length) {
      await repo.putSentences(changed);
      emit(item.id);
    }
    return out;
  };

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
      const analyzed = (await analyzeSentences(batch, deps, { contentId: item.id, startSeq: i, quick: true })).map((a, k) =>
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
        // Re-segmentation runs outside the LLM limiter so a slow translator never delays the word split.
        const settled = settle(slice).catch((err) => {
          console.warn("[ingest] re-segmentation failed", err);
          return slice;
        });
        llmJobs.push(settled.then((s) => limit(() => enrich(s))).catch((err) => console.warn("[ingest] LLM group failed", err)));
      }
      await yieldToMain();
    }
    item = { ...item, hskEstimate: estimateHsk(words), updatedAt: new Date().toISOString() };
    await repo.putContent(item);
    emit(item.id);
    await Promise.all(llmJobs);
    // Lines a block translation still left empty: one more pass (the translators retry them line by line).
    const left = (await repo.getSentences(item.id)).filter((s) => missing(s) && (!opts.needsTranslation || opts.needsTranslation(s)));
    if (left.length) await hydrateTranslations(left, deps.llm, opts.context).catch((err) => console.warn("[ingest] backfill failed", err));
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

const savedAttempted = new Set<string>();
const reglossing = new Set<string>();

/**
 * Saved items are shared by every workspace: one saved in another language has no translation in
 * this one yet. Translate those in the background (cache first), store them under this language,
 * and return the updated items.
 */
export async function hydrateSavedItems(items: SavedItem[], llm: PipelineDeps["llm"]): Promise<SavedItem[]> {
  const text = (i: SavedItem) => (i.itemType === "vocab" && i.headword ? i.headword : i.rawText).trim();
  const todo = items.filter((i) => !i.viTranslation?.trim() && !savedAttempted.has(i.id) && text(i));
  for (const i of todo) savedAttempted.add(i.id);
  if (!todo.length) return [];
  const repo = getRepository();
  const out: SavedItem[] = [];
  for (let g = 0; g < todo.length; g += TRANSLATE_BATCH) {
    const group = todo.slice(g, g + TRANSLATE_BATCH);
    const pseudo: AnalyzedSentence[] = group.map((i) => ({
      ambiguous: [],
      sentence: { id: `saved:${i.id}`, contentId: "", seqIndex: 0, paragraphIndex: 0, rawText: text(i), startChar: 0, endChar: 0, startMs: null, endMs: null, tokens: [], pinyinText: i.pinyin, viTranslation: null },
    }));
    try {
      const done = await enrichSentences(pseudo, llm, { translate: true });
      for (let k = 0; k < group.length; k++) {
        const vi = done[k] ? sentenceTranslation(done[k]) : null;
        if (!vi) continue;
        const next = { ...group[k], viTranslation: vi };
        await repo.putSaved(next);
        out.push(next);
      }
    } catch (err) {
      console.warn("[saved] translation failed", err);
    }
  }
  return out;
}

/**
 * Word glosses under the characters are in the language a text was analysed in. Shared texts read
 * in another workspace get this language's glosses from its dictionary (stored, so once only).
 */
export async function reglossSentences(sentences: ContentSentence[]): Promise<ContentSentence[]> {
  const ws = activeWorkspace();
  const todo = sentences.filter((s) => s.glossLang && s.glossLang !== ws && s.tokens.some((t) => t.isHan));
  if (!todo.length) return [];
  const [{ getDictionaryLookup }, { pickGloss }] = await Promise.all([import("../dictionary"), import("../nlp/annotate")]);
  const keys = [...new Set(todo.flatMap((s) => s.tokens.filter((t) => t.isHan).map((t) => t.text)))];
  const entries = await getDictionaryLookup().entriesFor(keys);
  const out = todo.map((s) => ({
    ...s,
    glossLang: ws,
    tokens: s.tokens.map((t) => {
      if (!t.isHan) return t;
      const { gloss, dict } = pickGloss(entries.get(t.text));
      const { viGloss: _g, hanViet: _h, ...rest } = t;
      void _g;
      void _h;
      return gloss ? { ...rest, viGloss: gloss, ...(dict ? { dictSource: dict } : {}) } : rest;
    }),
  }));
  await getRepository().putSentences(out);
  for (const id of new Set(out.map((s) => s.contentId))) emit(id);
  return out;
}
