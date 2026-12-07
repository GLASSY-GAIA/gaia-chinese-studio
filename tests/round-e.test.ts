import { beforeAll, describe, expect, it } from "vitest";
import type { ContentItem } from "@/lib/types/domain";

// The folder store keeps its list in localStorage; give node a tiny in-memory one.
beforeAll(() => {
  const mem = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, String(v)),
    removeItem: (k: string) => void mem.delete(k),
    clear: () => mem.clear(),
    key: (i: number) => [...mem.keys()][i] ?? null,
    get length() {
      return mem.size;
    },
  };
});

const now = new Date().toISOString();
const item = (id: string, extra: Partial<ContentItem> = {}): ContentItem => ({
  id, userId: null, type: "text", title: id, rawText: "你好。", mediaUrl: null, durationMs: null, hskEstimate: null,
  progressCursor: 0, sentenceCount: 1, status: "ready", processedSentences: 1, createdAt: now, updatedAt: now, ...extra,
});

describe("THƯ VIỆN content folders", () => {
  it("cleans folder names", async () => {
    const { cleanFolderName } = await import("@/lib/library/folders");
    expect(cleanFolderName("  HSK   3  ")).toBe("HSK 3");
    expect(cleanFolderName("x".repeat(60))).toHaveLength(40);
    expect(cleanFolderName("   ")).toBe("");
  });

  it("gives legacy folder names an id once and points items at it", async () => {
    const { migrateFolderNames } = await import("@/lib/library/folders");
    const m = migrateFolderNames([item("a", { folder: "Podcast" }), item("b", { folder: "podcast " }), item("c"), item("d", { folderId: "keep", folder: "Old" })], []);
    expect(m.folders.map((f) => f.name)).toEqual(["Podcast"]);
    expect(m.items.map((i) => [i.id, i.folderId, i.folder])).toEqual([
      ["a", m.folders[0].id, null],
      ["b", m.folders[0].id, null],
    ]);
  });

  it("creates (deduplicated), renames and deletes folders; deleting moves items to Chưa phân loại", async () => {
    const { useFolders, readFolders } = await import("@/lib/library/folders");
    const { getRepository } = await import("@/lib/storage/repository");
    const s = useFolders.getState();
    s.reload();
    const f = s.create("Phim", "mint")!;
    expect(useFolders.getState().create(" phim ", "sky")?.id).toBe(f.id);
    expect(useFolders.getState().create("  ", "sky")).toBeNull();
    useFolders.getState().rename(f.id, "Phim hay");
    expect(readFolders().map((x) => [x.name, x.color])).toEqual([["Phim hay", "mint"]]);
    await getRepository().putContent(item("in-folder", { folderId: f.id }));
    await useFolders.getState().remove(f.id);
    expect(readFolders()).toEqual([]);
    expect((await getRepository().getContent("in-folder"))?.folderId).toBeNull();
  });
});
