import { JK, annotateSentence, lookupKeys } from "@/lib/lang/engine";
import { activeWorkspace } from "@/lib/workspace/workspace";
import { type AmbiguousToken, annotateTokens, applyReadingChoice, sentencePinyin } from "../nlp/annotate";

/** Japanese / Korean particles have no per-language gloss table yet: their dictionary sense is used. */
const PARTICLE_GLOSS_JK: Record<string, string> | undefined = undefined;
import { refineSegmentation, type LexiconSource } from "../nlp/refine";
import type { ISegmenter } from "../nlp/segmenter";
import { isHan, normalizeForLookup, wordsToSpans, type SentenceSpan } from "../nlp/text";
import type { ILLMProvider } from "../providers/llm/types";
import { newId } from "../storage/repository";
import type { ContentSentence, Token } from "../types/domain";
import { getCachedTranslations, putCachedTranslation } from "../translation/cache";
import { reportTranslation } from "../translation/status";

/**
 * The multi-stage, deterministic-first sentence pipeline:
 *
 *   1. normalize (offset-preserving)
 *   2. jieba segmentation           — ISegmenter (never an LLM)
 *   3. dictionary refinement        — chengyu merge / unknown-word split
 *   4. layers                       — pinyin, Hán-Việt, Vietnamese word gloss, HSK
 *   5. LLM tie-break                — only for tokens whose readings truly conflict
 *   6. LLM sentence translation     — natural Vietnamese (mock composes glosses offline)
 *
 * Stages 1–4 (`analyzeSentences`) are local and fast, so ingestion shows them immediately;
 * stages 5–6 (`enrichSentences`) are network-bound and fill in progressively in the background.
 */

export interface PipelineDeps {
  segmenter: ISegmenter;
  lexicon: LexiconSource;
  llm: ILLMProvider;
}

export interface ProcessOptions {
  contentId: string;
  /** Global seq index of the first span in this batch. */
  startSeq: number;
  translate: boolean;
  context?: string;
}

export interface AnalyzedSentence {
  sentence: ContentSentence;
  /** Tokens whose readings conflict (kept in memory only, for the LLM tie-break). */
  ambiguous: AmbiguousToken[];
  /** Cut with the quick dictionary split while jieba was still loading: re-segment before enrichment. */
  provisional?: boolean;
  /** The source span (kept so a provisional sentence can be re-analyzed). */
  span?: SentenceSpan;
}

type QuickSegmenter = ISegmenter & { quickCut?: (texts: string[]) => Promise<{ cuts: string[][]; exact: boolean }> };

/**
 * Stages 1–4: everything deterministic (jieba + dictionaries). No network calls to an LLM, so a
 * sentence is readable — pinyin, Hán-Việt, word glosses, tap-to-look-up — as soon as this returns.
 */
export async function analyzeSentences(
  spans: SentenceSpan[],
  deps: Pick<PipelineDeps, "segmenter" | "lexicon">,
  opts: Omit<ProcessOptions, "translate" | "context"> & {
    /** Don't wait for a cold segmenter (first paint); results may be provisional. */
    quick?: boolean;
    /** Re-analysis: keep these sentence ids (same order as spans). */
    ids?: string[];
  },
): Promise<AnalyzedSentence[]> {
  if (spans.length === 0) return [];
  const normalized = spans.map((s) => normalizeForLookup(s.text));

  // 2. Segment (one batched call).
  const seg = deps.segmenter as QuickSegmenter;
  let cuts: string[][];
  let exact = true;
  if (opts.quick && seg.quickCut) ({ cuts, exact } = await seg.quickCut(normalized));
  else cuts = await seg.cutMany(normalized);

  // 3. Refine each sentence with the dictionaries.
  // (Japanese / Korean: the edition segmenter already merged conjugations; no jieba refinement.)
  const refined = await Promise.all(
    normalized.map((n, i) => (JK ? Promise.resolve(wordsToSpans(n, cuts[i])) : refineSegmentation(wordsToSpans(n, cuts[i]), deps.lexicon))),
  );

  // 4. One batched dictionary query for every token + every Han character.
  const keys = new Set<string>();
  if (JK) for (const r of refined) for (const k of lookupKeys(r)) keys.add(k);
  else
    for (const r of refined)
      for (const t of r) {
        if (!isHan(t.text)) continue;
        keys.add(t.text);
        for (const c of t.text) if (isHan(c)) keys.add(c);
      }
  const entries = await deps.lexicon.entriesFor([...keys]);

  const annotated = refined.map((r, i) => (JK ? annotateSentence(normalized[i], r, entries, activeWorkspace(), PARTICLE_GLOSS_JK) : annotateTokens(normalized[i], r, entries)));
  // Restore raw surface text in tokens (normalization is 1:1 so offsets are identical).
  annotated.forEach((a, i) => {
    a.tokens = a.tokens.map((t) => ({ ...t, text: spans[i].text.slice(t.start, t.end) }));
  });

  return spans.map((s, i) => ({
    ambiguous: annotated[i].ambiguous,
    ...(exact ? {} : { provisional: true, span: s }),
    sentence: {
      id: opts.ids?.[i] ?? newId(),
      contentId: opts.contentId,
      seqIndex: opts.startSeq + i,
      paragraphIndex: s.paragraphIndex,
      rawText: s.text,
      startChar: s.start,
      endChar: s.end,
      startMs: null,
      endMs: null,
      tokens: annotated[i].tokens,
      pinyinText: sentencePinyin(annotated[i].tokens),
      viTranslation: null,
    },
  }));
}

/**
 * Stages 5–6: the LLM layer. The reading tie-break and the sentence translation are independent
 * requests, so they run in parallel. Returns new sentence objects; never throws (on failure the
 * sentence keeps its deterministic readings and stays untranslated).
 */
export async function enrichSentences(
  items: AnalyzedSentence[],
  llm: ILLMProvider,
  opts: { translate: boolean | ((s: ContentSentence) => boolean); context?: string },
): Promise<ContentSentence[]> {
  if (items.length === 0) return [];
  const ambiguousItems = items.flatMap((a, si) =>
    a.ambiguous.map((amb) => ({
      id: `${si}:${amb.tokenIndex}`,
      sentence: a.sentence.rawText,
      token: amb.text,
      candidates: amb.candidates,
      contextualReading: amb.contextualReading,
    })),
  );
  const wants = (s: ContentSentence) => (typeof opts.translate === "function" ? opts.translate(s) : opts.translate);
  const wanted = items.map((a, i) => ({ a, i })).filter(({ a }) => wants(a.sentence));
  // Cached / built-in / learner-edited translations first: only the misses go to the LLM.
  const cached = await getCachedTranslations(wanted.map(({ a }) => a.sentence.rawText)).catch(() => wanted.map(() => null));
  const fromCache = new Map<number, { vi: string; source: string }>();
  wanted.forEach(({ i }, k) => {
    const c = cached[k];
    if (c) fromCache.set(i, { vi: c.vi, source: c.source });
  });
  const toTranslate = wanted.filter(({ i }) => !fromCache.has(i));

  const [choices, translations] = await Promise.all([
    ambiguousItems.length
      ? llm.disambiguate({ items: ambiguousItems }).then(
          (r) => r.choices,
          (err) => {
            console.warn("[pipeline] disambiguation failed; keeping contextual readings", err);
            return [];
          },
        )
      : Promise.resolve([]),
    toTranslate.length
      ? llm
          .translate({
            context: opts.context,
            items: toTranslate.map(({ a, i }) => ({
              id: String(i),
              text: a.sentence.rawText,
              paragraph: a.sentence.paragraphIndex,
              tokens: a.sentence.tokens.map((t: Token) => ({ text: t.text, pinyin: t.pinyin.join(" "), gloss: t.viGloss })),
            })),
          })
          .then(
            (res) => {
              const m = new Map(fromCache);
              reportTranslation(res);
              // The offline mock only strings word glosses together: keep the sentence untranslated instead
              // (the UI says why, and per-word lookups still work).
              if (res.provider !== "mock")
                for (const t of res.translations) {
                  const idx = Number(t.id);
                  if (!t.vi?.trim() || !items[idx]) continue;
                  m.set(idx, { vi: t.vi, source: res.provider });
                  void putCachedTranslation(items[idx].sentence.rawText, t.vi, res.provider);
                }
              return m;
            },
            (err) => {
              console.warn("[pipeline] translation failed", err);
              reportTranslation({ provider: "mock", reason: "network" });
              return fromCache;
            },
          )
      : Promise.resolve(fromCache),
  ]);

  const tokens = items.map((a) => a.sentence.tokens.slice());
  for (const choice of choices) {
    const [si, ti] = choice.id.split(":").map(Number);
    const item = ambiguousItems.find((x) => x.id === choice.id);
    const cand = item?.candidates[choice.index];
    if (cand && tokens[si]?.[ti]) tokens[si][ti] = applyReadingChoice(tokens[si][ti], cand.reading, cand.gloss);
  }

  return items.map((a, i) => {
    const tr = translations.get(i);
    const changed = tokens[i].some((t, k) => t !== a.sentence.tokens[k]);
    return {
      ...a.sentence,
      ...(changed ? { tokens: tokens[i], pinyinText: sentencePinyin(tokens[i]) } : {}),
      ...(tr ? { viTranslation: tr.vi, viTranslationSource: tr.source } : {}),
    };
  });
}

/** The whole pipeline in one call (deterministic stages, then the LLM layer). */
export async function processSentences(
  spans: SentenceSpan[],
  deps: PipelineDeps,
  opts: ProcessOptions,
): Promise<ContentSentence[]> {
  const analyzed = await analyzeSentences(spans, deps, opts);
  return enrichSentences(analyzed, deps.llm, { translate: opts.translate, context: opts.context });
}
