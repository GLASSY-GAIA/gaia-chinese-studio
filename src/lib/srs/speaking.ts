import { L } from "@/i18n/messages";
import { HAN_RE } from "../nlp/text";
import type { ContentSentence, MasteryStatus, SavedItem, SrsSchedule } from "../types/domain";

/**
 * Speaking spaced repetition. Every completed assessment of a saved item updates its
 * `srs_schedule`. Baseline curve (first success, and any miss):
 *   < 50   → repeat later in this session (2–3 cards on), streak reset
 *   50–69  → +1 day, streak reset
 *   70–79  → +2 days, streak +1
 *   80–89  → +4 days, streak +1
 *   90–100 → +7 days × stability (stability grows on consecutive 90+ takes), streak +1
 * From the second success in a row the interval is modulated by the streak, the score trend
 * (improving → longer, slipping → shorter) and the item's complexity (long sentences come back
 * sooner, single words later). Mastery: "strong" needs ≥ 3 consecutive successes whose last
 * three scores are all ≥ 80.
 */

export const DAY_MS = 86_400_000;
/** A failed card comes back after this many other cards in the same session. */
export const REQUEUE_GAP = 3;
const MAX_STABILITY = 8;
const MAX_DAYS = 60;
const RECENT = 5;
export const STRONG_STREAK = 3;
export const STRONG_SCORE = 80;

export type SrsOutcome = { kind: "requeue" } | { kind: "days"; days: number };

export function emptySchedule(): SrsSchedule {
  return {
    attempts: 0,
    lastScore: null,
    averageScore: null,
    stability: 1,
    difficulty: 0.5,
    consecutiveSuccesses: 0,
    lastPracticedAt: null,
    nextReviewAt: null,
    recentScores: [],
  };
}

/** Number of Han characters: the complexity signal for the interval. */
export function complexityOf(text: string): number {
  return [...text].filter((c) => HAN_RE.test(c)).length;
}

/** 1-char words come back later (×1.15), 15+ char sentences sooner (×0.85); linear in between. */
export function complexityFactor(hanChars: number | undefined): number {
  if (!hanChars) return 1;
  if (hanChars <= 2) return 1.15;
  if (hanChars >= 15) return 0.85;
  return Math.round((1.15 - ((hanChars - 2) / 13) * 0.3) * 100) / 100;
}

export interface ScheduleOptions {
  /** Han characters in the item (see complexityOf). */
  complexity?: number;
}

export function scheduleAfterScore(
  prev: SrsSchedule | null | undefined,
  rawScore: number,
  now = new Date(),
  opts: ScheduleOptions = {},
): { schedule: SrsSchedule; outcome: SrsOutcome } {
  const p = prev ?? emptySchedule();
  const score = Math.max(0, Math.min(100, Math.round(rawScore)));
  const attempts = p.attempts + 1;
  const averageScore = Math.round(((p.averageScore ?? score) * p.attempts + score) / attempts);
  const difficulty = Math.round((0.7 * p.difficulty + 0.3 * (1 - score / 100)) * 1000) / 1000;
  const recentScores = [...(p.recentScores ?? (p.lastScore != null ? [p.lastScore] : [])), score].slice(-RECENT);
  let stability = p.stability;
  let consecutiveSuccesses = p.consecutiveSuccesses;
  let outcome: SrsOutcome;

  if (score < 50) {
    outcome = { kind: "requeue" };
    consecutiveSuccesses = 0;
    stability = 1;
  } else if (score < 70) {
    outcome = { kind: "days", days: 1 };
    consecutiveSuccesses = 0;
    stability = Math.max(1, stability * 0.7);
  } else {
    consecutiveSuccesses += 1;
    let days: number;
    if (score < 80) days = 2;
    else if (score < 90) days = 4;
    else {
      // A 90+ take on a card that was already on a streak earns a longer interval next time.
      if (p.consecutiveSuccesses > 0) stability = Math.min(MAX_STABILITY, stability * 1.6);
      days = 7 * stability;
    }
    if (consecutiveSuccesses >= 2) {
      // Streak: +25% per extra success (70–89 only; 90+ already grows through stability).
      const streak = score < 90 ? 1 + 0.25 * Math.min(4, consecutiveSuccesses - 1) : 1;
      const trend = p.averageScore == null ? 1 : 1 + Math.max(-0.2, Math.min(0.2, (score - p.averageScore) / 100));
      days = days * streak * trend * complexityFactor(opts.complexity);
    }
    outcome = { kind: "days", days: Math.max(1, Math.min(MAX_DAYS, Math.round(days))) };
  }
  stability = Math.round(stability * 100) / 100;
  const nextReviewAt = outcome.kind === "requeue" ? now.toISOString() : new Date(now.getTime() + outcome.days * DAY_MS).toISOString();

  return {
    schedule: {
      attempts,
      lastScore: score,
      averageScore,
      stability,
      difficulty,
      consecutiveSuccesses,
      lastPracticedAt: now.toISOString(),
      nextReviewAt,
      recentScores,
    },
    outcome,
  };
}

/** New → never practised; Strong → ≥ 3 consecutive successes with the last three ≥ 80; else Needs practice. */
export function masteryFor(srs: SrsSchedule | null | undefined): MasteryStatus {
  if (!srs || srs.attempts === 0) return "new";
  const last3 = (srs.recentScores ?? []).slice(-STRONG_STREAK);
  if (srs.consecutiveSuccesses >= STRONG_STREAK && last3.length === STRONG_STREAK && last3.every((s) => s >= STRONG_SCORE)) return "strong";
  return "needs_practice";
}

export const MASTERY_LABEL: Record<MasteryStatus, string> = {
  new: L("Mới", "New"),
  needs_practice: L("Cần luyện", "Needs practice"),
  strong: L("Vững", "Strong"),
};

export function outcomeLabelVi(o: SrsOutcome): string {
  return o.kind === "requeue" ? L("Lặp lại trong phiên này", "Repeat in this session") : L(`Lịch ôn tiếp theo: ${o.days} ngày nữa`, `Next review: in ${o.days} days`);
}

/** Saved items that can be spoken: sentences, video lines and vocabulary words. */
export function isPracticeable(i: SavedItem): boolean {
  if (i.itemType === "vocab") return Boolean(i.headword?.trim());
  // A merged VIDEO clip has no sentence id of its own; its clip range finds its lines.
  const anchored = Boolean(i.sentenceId) || (i.itemType === "video_snippet" && i.clipStartMs != null && i.clipEndMs != null && Boolean(i.contentId));
  return (i.itemType === "sentence" || i.itemType === "video_snippet") && anchored && Boolean(i.rawText.trim());
}

/**
 * The sentence a practice take is scored against. Sentences and video lines use their source
 * sentence; a vocab card is spoken on its own, as a one-token "sentence" built from the headword
 * (reading and gloss taken from the source token when available). Its id is `vocab:<headword>`,
 * so personal bests and diminishing XP returns are per word.
 */
export function practiceSentenceFor(item: SavedItem, source: ContentSentence | undefined): ContentSentence | undefined {
  if (item.itemType !== "vocab") return source;
  const word = item.headword?.trim();
  if (!word) return undefined;
  const tok = source?.tokens.find((t) => t.text === word);
  const pinyin = tok?.pinyin.length ? tok.pinyin : item.pinyin.split(/\s+/).filter(Boolean);
  return {
    id: `vocab:${word}`,
    contentId: item.contentId ?? "",
    seqIndex: 0,
    paragraphIndex: 0,
    rawText: word,
    startChar: 0,
    endChar: word.length,
    startMs: null,
    endMs: null,
    tokens: [
      {
        ...(tok ?? {}),
        text: word,
        start: 0,
        end: word.length,
        isHan: true,
        pinyin,
        viGloss: item.viTranslation ?? tok?.viGloss,
      },
    ],
    pinyinText: pinyin.join(" "),
    viTranslation: item.viTranslation,
    viTranslationSource: "dictionary",
  };
}

export function isDue(i: SavedItem, now = new Date()): boolean {
  const next = i.srs?.nextReviewAt;
  return !next || Date.parse(next) <= now.getTime();
}

export type QueueFilter = "due" | "weakest" | "mixed" | "random" | "all";

export const QUEUE_FILTER_LABEL: Record<QueueFilter, string> = {
  due: L("Cần ôn tập", "Due"),
  weakest: L("Câu yếu nhất", "Weakest"),
  mixed: L("Luyện trộn", "Mixed"),
  random: L("Ngẫu nhiên", "Random"),
  all: L("Tất cả đã lưu", "All saved"),
};

export interface QueueOptions {
  now?: Date;
  /** Source practice: only items from this content item. */
  contentId?: string | null;
  /** Random source for "random" / "mixed" (tests pass a seeded one). */
  rng?: () => number;
  /** Mixed practice length. */
  mixedSize?: number;
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const byWeakest = (a: SavedItem, b: SavedItem) => (a.srs?.averageScore ?? 101) - (b.srs?.averageScore ?? 101) || a.createdAt.localeCompare(b.createdAt);

/**
 * Practice order:
 *  - due:     never practised or past next_review_at; overdue first, then new cards (oldest saved first)
 *  - weakest: practised cards by average score, lowest first (then the never-practised ones)
 *  - mixed:   due cards first, topped up with the weakest not-yet-due ones, then interleaved so
 *             sentences, video lines and words alternate (default 20 cards)
 *  - random:  every practiceable item, shuffled
 *  - all:     every practiceable saved item, newest first
 * `contentId` narrows any of them to one source (Source Practice).
 */
export function buildQueue(items: SavedItem[], filter: QueueFilter, nowOrOpts?: Date | QueueOptions): SavedItem[] {
  const opts: QueueOptions = nowOrOpts instanceof Date ? { now: nowOrOpts } : (nowOrOpts ?? {});
  const pool = items.filter((i) => isPracticeable(i) && (!opts.contentId || i.contentId === opts.contentId));
  if (!pool.length) return [];
  const at = opts.now ?? new Date();
  const rng = opts.rng ?? Math.random;
  if (filter === "all") return [...pool].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (filter === "random") return shuffle(pool, rng);
  if (filter === "weakest") {
    const practised = pool.filter((i) => i.srs?.averageScore != null).sort(byWeakest);
    const fresh = pool.filter((i) => i.srs?.averageScore == null).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    return [...practised, ...fresh];
  }
  const due = pool.filter((i) => isDue(i, at));
  const overdue = due.filter((i) => i.srs?.nextReviewAt).sort((a, b) => a.srs!.nextReviewAt!.localeCompare(b.srs!.nextReviewAt!));
  const fresh = due.filter((i) => !i.srs?.nextReviewAt).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  if (filter === "due") return [...overdue, ...fresh];

  // mixed
  const size = opts.mixedSize ?? 20;
  const picked = [...overdue, ...fresh].slice(0, size);
  const extra = pool.filter((i) => !isDue(i, at)).sort(byWeakest);
  picked.push(...extra.slice(0, Math.max(0, size - picked.length)));
  const lanes = new Map<string, SavedItem[]>();
  for (const i of shuffle(picked, rng)) {
    const lane = i.itemType === "video_snippet" ? "video" : i.itemType;
    lanes.set(lane, [...(lanes.get(lane) ?? []), i]);
  }
  const out: SavedItem[] = [];
  const queues = [...lanes.values()];
  while (out.length < picked.length) for (const q of queues) if (q.length) out.push(q.shift()!);
  return out;
}

/** Re-insert a failed card REQUEUE_GAP positions after the current one (or at the end). */
export function requeue(queue: string[], index: number, id: string): string[] {
  const at = Math.min(queue.length, index + 1 + REQUEUE_GAP);
  return [...queue.slice(0, at), id, ...queue.slice(at)];
}
