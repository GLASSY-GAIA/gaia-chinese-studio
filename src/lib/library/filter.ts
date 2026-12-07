import { L } from "@/i18n/messages";
import type { ContentItem } from "../types/domain";
import type { ContentFolder } from "./folders";

/** Lower-case, accents and đ stripped: "Truyện Ngắn" and "truyen ngan" match. */
export function foldVi(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase();
}

/** Reading progress 0..100: an unopened item is 0%, the last sentence reached is 100%. */
export function contentProgress(it: Pick<ContentItem, "progressCursor" | "sentenceCount">): number {
  if (!it.sentenceCount || it.progressCursor <= 0) return 0;
  return Math.min(100, Math.round(((it.progressCursor + 1) / it.sentenceCount) * 100));
}

export type ContentTypeFilter = "all" | "text" | "video";
export type ContentStatusFilter = "any" | "learning" | "new" | "done" | "nofolder";
export type ContentSort = "recent" | "progress-desc" | "progress-asc" | "sentences" | "name";
export interface ContentQuery {
  q: string;
  type: ContentTypeFilter;
  /** "any" or "1".."6". */
  hsk: string;
  status: ContentStatusFilter;
  sort: ContentSort;
  /** null = no folder filter, "__none__" = Chưa phân loại, else a folder id. */
  folder: string | null;
}
export const DEFAULT_QUERY: ContentQuery = { q: "", type: "all", hsk: "any", status: "any", sort: "recent", folder: null };
export const NO_FOLDER = "__none__";

export const STATUS_LABEL: Record<ContentStatusFilter, string> = {
  any: L("Mọi tiến độ", "Any progress"),
  learning: L("Đang học (1–99%)", "In progress (1–99%)"),
  new: L("Chưa học (0%)", "Not started (0%)"),
  done: L("Hoàn thành (100%)", "Finished (100%)"),
  nofolder: L("Chưa gắn thư mục", "No folder"),
};
export const SORT_LABEL: Record<ContentSort, string> = {
  recent: L("Gần đây nhất", "Most recent"),
  "progress-desc": L("Tiến độ cao → thấp", "Progress high → low"),
  "progress-asc": L("Tiến độ thấp → cao", "Progress low → high"),
  sentences: L("Nhiều câu nhất", "Most sentences"),
  name: L("Tên A → Z", "Name A → Z"),
};

/** Everything a search can hit: title, type, HSK level and folder name. */
function haystack(it: ContentItem, folder: ContentFolder | undefined) {
  const type = it.type === "video" ? "video phim clip youtube" : "van ban bai doc text";
  return foldVi([it.title, type, it.hskEstimate ? `hsk ${it.hskEstimate} hsk${it.hskEstimate}` : "", folder?.name ?? "chua phan loai"].join(" "));
}

/** Filter + sort for Nội dung của bạn. `folderOf` resolves a valid folder id (or null). */
export function queryContent(items: ContentItem[], q: ContentQuery, folders: ContentFolder[]): ContentItem[] {
  const byId = new Map(folders.map((f) => [f.id, f]));
  const folderOf = (i: ContentItem) => (i.folderId && byId.has(i.folderId) ? i.folderId : null);
  const words = foldVi(q.q).split(/\s+/).filter(Boolean);
  const out = items.filter((it) => {
    if (q.folder === NO_FOLDER ? folderOf(it) : q.folder && folderOf(it) !== q.folder) return false;
    if (q.type !== "all" && it.type !== q.type) return false;
    if (q.hsk !== "any" && String(it.hskEstimate ?? "") !== q.hsk) return false;
    const p = contentProgress(it);
    if (q.status === "learning" && !(p > 0 && p < 100)) return false;
    if (q.status === "new" && p !== 0) return false;
    if (q.status === "done" && p < 100) return false;
    if (q.status === "nofolder" && folderOf(it)) return false;
    if (words.length) {
      const h = haystack(it, byId.get(folderOf(it) ?? ""));
      if (!words.every((w) => h.includes(w))) return false;
    }
    return true;
  });
  const recent = (i: ContentItem) => Date.parse(i.updatedAt || i.createdAt) || 0;
  const cmp: Record<ContentSort, (a: ContentItem, b: ContentItem) => number> = {
    recent: (a, b) => recent(b) - recent(a),
    "progress-desc": (a, b) => contentProgress(b) - contentProgress(a) || recent(b) - recent(a),
    "progress-asc": (a, b) => contentProgress(a) - contentProgress(b) || recent(b) - recent(a),
    sentences: (a, b) => b.sentenceCount - a.sentenceCount,
    name: (a, b) => a.title.localeCompare(b.title, "vi"),
  };
  return out.sort(cmp[q.sort]);
}

/** Folder card numbers: items, sentences and completion across the items. */
export function folderSummary(items: ContentItem[]) {
  const sentences = items.reduce((s, i) => s + (i.sentenceCount || 0), 0);
  const read = items.reduce((s, i) => s + Math.round((contentProgress(i) / 100) * (i.sentenceCount || 0)), 0);
  return { items: items.length, sentences, pct: sentences ? Math.round((read / sentences) * 100) : 0 };
}
