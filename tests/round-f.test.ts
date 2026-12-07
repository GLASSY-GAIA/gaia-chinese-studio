import { describe, expect, it } from "vitest";
import { badgesFor } from "@/lib/gamify/badges";
import { companionLines } from "@/lib/gamify/companion";
import { nextCombo, questsFor } from "@/lib/gamify/quests";
import { rankFor } from "@/lib/gamify/rank";
import { contentProgress, DEFAULT_QUERY, folderSummary, foldVi, NO_FOLDER, queryContent } from "@/lib/library/filter";
import type { ContentItem } from "@/lib/types/domain";

const at = (d: number) => new Date(Date.UTC(2026, 11, d)).toISOString();
const item = (id: string, x: Partial<ContentItem> = {}): ContentItem => ({
  id, userId: null, type: "text", title: id, rawText: "", mediaUrl: null, durationMs: null, hskEstimate: null,
  progressCursor: 0, sentenceCount: 10, status: "ready", processedSentences: 10, createdAt: at(1), updatedAt: at(1), ...x,
});
const folders = [{ id: "f1", name: "Truyện ngắn", color: "mint" as const, createdAt: at(1) }];

describe("Nội dung search, filter and sort", () => {
  const items = [
    item("Cà phê buổi sáng", { hskEstimate: 2, progressCursor: 9, folderId: "f1", updatedAt: at(3) }),
    item("Phim hoạt hình", { type: "video", hskEstimate: 3, progressCursor: 4, updatedAt: at(5) }),
    item("Bài mới", { hskEstimate: 2, updatedAt: at(2) }),
  ];
  it("folds Vietnamese accents", () => expect(foldVi("Truyện Ngắn Đẹp")).toBe("truyen ngan dep"));
  it("progress: unopened 0%, last sentence 100%", () => {
    expect(contentProgress(items[2])).toBe(0);
    expect(contentProgress(items[0])).toBe(100);
    expect(contentProgress(items[1])).toBe(50);
  });
  it("searches titles, folder names and types with or without accents", () => {
    expect(queryContent(items, { ...DEFAULT_QUERY, q: "ca phe" }, folders).map((i) => i.id)).toEqual(["Cà phê buổi sáng"]);
    expect(queryContent(items, { ...DEFAULT_QUERY, q: "truyen" }, folders).map((i) => i.id)).toEqual(["Cà phê buổi sáng"]);
    expect(queryContent(items, { ...DEFAULT_QUERY, q: "video" }, folders).map((i) => i.id)).toEqual(["Phim hoạt hình"]);
    expect(queryContent(items, { ...DEFAULT_QUERY, q: "hsk 2" }, folders)).toHaveLength(2);
  });
  it("filters by type, HSK, status and folder", () => {
    expect(queryContent(items, { ...DEFAULT_QUERY, type: "video" }, folders)).toHaveLength(1);
    expect(queryContent(items, { ...DEFAULT_QUERY, hsk: "2" }, folders)).toHaveLength(2);
    expect(queryContent(items, { ...DEFAULT_QUERY, status: "learning" }, folders).map((i) => i.id)).toEqual(["Phim hoạt hình"]);
    expect(queryContent(items, { ...DEFAULT_QUERY, status: "new" }, folders).map((i) => i.id)).toEqual(["Bài mới"]);
    expect(queryContent(items, { ...DEFAULT_QUERY, status: "done" }, folders).map((i) => i.id)).toEqual(["Cà phê buổi sáng"]);
    expect(queryContent(items, { ...DEFAULT_QUERY, status: "nofolder" }, folders)).toHaveLength(2);
    expect(queryContent(items, { ...DEFAULT_QUERY, folder: "f1" }, folders)).toHaveLength(1);
    expect(queryContent(items, { ...DEFAULT_QUERY, folder: NO_FOLDER }, folders)).toHaveLength(2);
  });
  it("sorts", () => {
    const ids = (sort: typeof DEFAULT_QUERY.sort) => queryContent(items, { ...DEFAULT_QUERY, sort }, folders).map((i) => i.id);
    expect(ids("recent")).toEqual(["Phim hoạt hình", "Cà phê buổi sáng", "Bài mới"]);
    expect(ids("progress-desc")[0]).toBe("Cà phê buổi sáng");
    expect(ids("progress-asc")[0]).toBe("Bài mới");
    expect(ids("name")).toEqual(["Bài mới", "Cà phê buổi sáng", "Phim hoạt hình"]);
  });
  it("summarises a folder", () => expect(folderSummary(items)).toEqual({ items: 3, sentences: 30, pct: 50 }));
});

describe("gamification", () => {
  it("ranks by lifetime XP", () => {
    expect(rankFor(0)).toMatchObject({ level: 1, title: "Hạt Mầm Ngôn Ngữ", next: 100 });
    expect(rankFor(145)).toMatchObject({ level: 2, title: "Người Săn Câu", next: 300, toNext: 155, nextLevel: 3 });
    expect(rankFor(699).level).toBe(3);
    expect(rankFor(700).level).toBe(4);
    expect(rankFor(5000)).toMatchObject({ level: 5, title: "Huyền Thoại Gaia", next: null, pct: 100 });
  });
  it("daily quests", () => {
    const q = questsFor({ sentences: 5, speakingSeconds: 200, goalSeconds: 300, savedToday: 1, bestToday: 86 });
    expect(q.map((x) => [x.id, x.done, x.xp])).toEqual([["warmup", true, 15], ["goal", false, 20], ["collect", true, 15]]);
    expect(q[1].label).toBe("3/5 phút");
  });
  it("combo: +2 at ×2, +4 from ×3, reset under 80", () => {
    let c = 0;
    const bonuses = [85, 90, 92, 95, 70, 88].map((s) => {
      const r = nextCombo(c, s, true);
      c = r.combo;
      return [r.combo, r.bonus];
    });
    expect(bonuses).toEqual([[1, 0], [2, 2], [3, 4], [4, 4], [0, 0], [1, 0]]);
    expect(nextCombo(3, 95, false)).toEqual({ combo: 0, bonus: 0 });
  });
  it("badges with exact progress", () => {
    const b = badgesFor({ longestStreak: 4, takes: 37, bestScore: 96, videoClips: 3, plantStage: 4, animalStage: 0, strongItems: 2 });
    expect(b).toHaveLength(8);
    expect(b.filter((x) => x.unlocked).map((x) => x.id)).toEqual(["flame3", "gold95", "bloom"]);
    expect(b.find((x) => x.id === "speak100")).toMatchObject({ have: 37, need: 100 });
  });
  it("companion speaks to the learner's situation", () => {
    const l = companionLines({ name: "Milo", type: "animal", stage: 0, toNext: 12, streak: 3, dueCards: 2, goalLeftMin: 4, learner: "Lan" });
    expect(l[0]).toContain("2 thẻ đến hạn");
    expect(l.some((x) => x.includes("12 XP nữa là mình nở"))).toBe(true);
    expect(l.some((x) => x.includes("Chuỗi 3 ngày"))).toBe(true);
  });
});
