import type { SavedItem, SrsSchedule } from "../types/domain";

/**
 * Speaking spaced repetition. Every completed assessment of a saved snippet updates its
 * `srs_schedule`:
 *   < 50   → repeat later in this session (2–3 cards on), streak reset
 *   50–69  → +1 day, streak reset
 *   70–79  → +2 days, streak +1
 *   80–89  → +4 days, streak +1
 *   90–100 → +7 days × stability (stability grows on consecutive 90+ takes), streak +1
 */

export const DAY_MS = 86_400_000;
/** A failed card comes back after this many other cards in the same session. */
export const REQUEUE_GAP = 3;
const MAX_STABILITY = 8;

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
  };
}

export function scheduleAfterScore(prev: SrsSchedule | null | undefined, rawScore: number, now = new Date()): { schedule: SrsSchedule; outcome: SrsOutcome } {
  const p = prev ?? emptySchedule();
  const score = Math.max(0, Math.min(100, Math.round(rawScore)));
  const attempts = p.attempts + 1;
  const averageScore = Math.round(((p.averageScore ?? score) * p.attempts + score) / attempts);
  const difficulty = Math.round((0.7 * p.difficulty + 0.3 * (1 - score / 100)) * 1000) / 1000;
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
    if (score < 80) outcome = { kind: "days", days: 2 };
    else if (score < 90) outcome = { kind: "days", days: 4 };
    else {
      // A 90+ take on a card that was already on a streak earns a longer interval next time.
      if (p.consecutiveSuccesses > 0) stability = Math.min(MAX_STABILITY, stability * 1.6);
      outcome = { kind: "days", days: Math.round(7 * stability) };
    }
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
    },
    outcome,
  };
}

export function outcomeLabelVi(o: SrsOutcome): string {
  return o.kind === "requeue" ? "Lặp lại trong phiên này" : `Lịch ôn tiếp theo: ${o.days} ngày nữa`;
}

/** Saved items that can be spoken: sentences and video lines (vocab cards are looked up, not shadowed). */
export function isPracticeable(i: SavedItem): boolean {
  return (i.itemType === "sentence" || i.itemType === "video_snippet") && Boolean(i.sentenceId) && Boolean(i.rawText.trim());
}

export function isDue(i: SavedItem, now = new Date()): boolean {
  const next = i.srs?.nextReviewAt;
  return !next || Date.parse(next) <= now.getTime();
}

export type QueueFilter = "due" | "weakest" | "all";

export const QUEUE_FILTER_LABEL: Record<QueueFilter, string> = {
  due: "Cần ôn tập",
  weakest: "Câu yếu nhất",
  all: "Tất cả đã lưu",
};

/**
 * Practice order:
 *  - due:     never practised or past next_review_at; overdue first, then new cards (oldest saved first)
 *  - weakest: practised cards by average score, lowest first (then the never-practised ones)
 *  - all:     every practiceable saved item, newest first
 */
export function buildQueue(items: SavedItem[], filter: QueueFilter, now?: Date): SavedItem[] {
  const pool = items.filter(isPracticeable);
  if (!pool.length) return [];
  if (filter === "all") return [...pool].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (filter === "weakest") {
    const practised = pool.filter((i) => i.srs?.averageScore != null).sort((a, b) => a.srs!.averageScore! - b.srs!.averageScore!);
    const fresh = pool.filter((i) => i.srs?.averageScore == null).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    return [...practised, ...fresh];
  }
  const at = now ?? new Date();
  const due = pool.filter((i) => isDue(i, at));
  const overdue = due.filter((i) => i.srs?.nextReviewAt).sort((a, b) => a.srs!.nextReviewAt!.localeCompare(b.srs!.nextReviewAt!));
  const fresh = due.filter((i) => !i.srs?.nextReviewAt).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  return [...overdue, ...fresh];
}

/** Re-insert a failed card REQUEUE_GAP positions after the current one (or at the end). */
export function requeue(queue: string[], index: number, id: string): string[] {
  const at = Math.min(queue.length, index + 1 + REQUEUE_GAP);
  return [...queue.slice(0, at), id, ...queue.slice(at)];
}
