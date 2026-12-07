import { L } from "@/i18n/messages";
import { isPracticeable } from "../srs/speaking";
import type { ContentItem, SavedItem } from "../types/domain";

/**
 * Auto Collections: smart, always-up-to-date groupings of what the learner already has.
 * They never copy items; each is a list of ids derived on the fly.
 */

export type AutoCollectionId = "hsk_vocab" | "low_score" | "most_clipped" | "unpracticed";

export interface AutoCollection {
  id: AutoCollectionId;
  title: string;
  description: string;
  /** Saved item ids (practice queue order). */
  itemIds: string[];
  /** HSK vocab: ids per level. */
  byLevel?: Array<{ level: number | null; itemIds: string[] }>;
  /** Most clipped videos: content ids with clip counts. */
  videos?: Array<{ contentId: string; title: string; clips: number }>;
}

/** Practised items whose average (or last) score is below this belong in "low score". */
export const LOW_SCORE = 70;
/** Not practised for this many days → "unpracticed recently". */
export const STALE_DAYS = 14;

const hskOf = (i: SavedItem): number | null => {
  const levels = i.search?.hskLevels ?? [];
  return levels.length ? Math.min(...levels) : null;
};

export function buildAutoCollections(saved: ReadonlyArray<SavedItem>, content: ReadonlyArray<ContentItem>, now = new Date()): AutoCollection[] {
  // HSK level vocab
  const vocab = saved.filter((i) => i.itemType === "vocab");
  const levels = new Map<number | null, string[]>();
  for (const v of vocab) levels.set(hskOf(v), [...(levels.get(hskOf(v)) ?? []), v.id]);
  const byLevel = [...levels.entries()]
    .sort(([a], [b]) => (a ?? 99) - (b ?? 99))
    .map(([level, itemIds]) => ({ level, itemIds }));

  // Low pronunciation score sentences (sentences + video lines that were practised and scored low)
  const low = saved
    .filter((i) => i.itemType !== "vocab" && i.srs && i.srs.attempts > 0)
    .filter((i) => (i.srs!.averageScore ?? 100) < LOW_SCORE || (i.srs!.lastScore ?? 100) < LOW_SCORE - 10)
    .sort((a, b) => (a.srs!.averageScore ?? 0) - (b.srs!.averageScore ?? 0));

  // Most clipped videos
  const clips = new Map<string, number>();
  for (const i of saved) if (i.itemType === "video_snippet" && i.contentId) clips.set(i.contentId, (clips.get(i.contentId) ?? 0) + 1);
  const titles = new Map(content.map((c) => [c.id, c.title]));
  const videos = [...clips.entries()]
    .map(([contentId, n]) => ({ contentId, clips: n, title: titles.get(contentId) ?? saved.find((s) => s.contentId === contentId)?.sourceTitle ?? "Video" }))
    .sort((a, b) => b.clips - a.clips);
  const clipIds = videos.flatMap((v) => saved.filter((i) => i.itemType === "video_snippet" && i.contentId === v.contentId).map((i) => i.id));

  // Unpracticed recently: never practised, or not for STALE_DAYS days (oldest first)
  const staleBefore = now.getTime() - STALE_DAYS * 86_400_000;
  const stale = saved
    .filter(isPracticeable)
    .filter((i) => !i.srs?.lastPracticedAt || Date.parse(i.srs.lastPracticedAt) < staleBefore)
    .sort((a, b) => (a.srs?.lastPracticedAt ?? a.createdAt).localeCompare(b.srs?.lastPracticedAt ?? b.createdAt));

  return [
    {
      id: "low_score",
      title: L("Câu điểm phát âm thấp", "Low-scoring sentences"),
      description: L(`Câu đã luyện có điểm trung bình dưới ${LOW_SCORE}.`, `Practised sentences averaging below ${LOW_SCORE}.`),
      itemIds: low.map((i) => i.id),
    },
    {
      id: "unpracticed",
      title: L("Lâu chưa luyện", "Not practised lately"),
      description: L(`Chưa luyện bao giờ hoặc đã hơn ${STALE_DAYS} ngày.`, `Never practised, or not in over ${STALE_DAYS} days.`),
      itemIds: stale.map((i) => i.id),
    },
    {
      id: "hsk_vocab",
      title: L("Từ vựng theo cấp HSK", "Vocabulary by HSK level"),
      description: L("Từ đã lưu, nhóm theo cấp HSK.", "Saved words grouped by HSK level."),
      itemIds: byLevel.flatMap((l) => l.itemIds),
      byLevel,
    },
    {
      id: "most_clipped",
      title: L("Video cắt nhiều nhất", "Most-clipped videos"),
      description: L("Video bạn lưu nhiều câu nhất.", "Videos you saved the most lines from."),
      itemIds: clipIds,
      videos,
    },
  ];
}

export const isAutoCollectionId = (s: string | null): s is AutoCollectionId =>
  s === "hsk_vocab" || s === "low_score" || s === "most_clipped" || s === "unpracticed";
