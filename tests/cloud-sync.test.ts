import { describe, expect, it, vi } from "vitest";
import { applyChange, type SyncLedger } from "../src/lib/sync/hooks";
import { mergeContent, mergeGarden, mergeSaved, mergeStats, mergeWeeks, savedKey, unionById } from "../src/lib/sync/merge";
import { accountFrom } from "../src/lib/auth/session";
import type { ContentItem, SavedItem, UserStats } from "../src/lib/types/domain";
import type { GardenProject } from "../src/lib/garden/engine";

const saved = (p: Partial<SavedItem>): SavedItem => ({
  id: "x",
  userId: null,
  itemType: "video_snippet",
  contentId: null,
  sentenceId: null,
  headword: null,
  rawText: "你好",
  pinyin: "nǐ hǎo",
  viTranslation: null,
  clipStartMs: 1000,
  clipEndMs: 2000,
  thumbnailUrl: null,
  tags: [],
  notes: "",
  masteryStatus: "new",
  sourceTitle: "Bài 1",
  createdAt: "2026-12-01T00:00:00Z",
  ...p,
});

const stats = (p: Partial<UserStats>): UserStats => ({ lifetimeXp: 0, dailyXp: 0, dailySpeakingSeconds: 0, currentStreak: 0, longestStreak: 0, lastActiveDate: null, currentHsk: 3, ...p });

describe("guest ⇄ cloud merge", () => {
  it("dedupes saved items by text + source + clip start", () => {
    expect(savedKey(saved({ rawText: " 你好 " }))).toBe(savedKey(saved({})));
    expect(savedKey(saved({ youtubeVideoId: "abc" }))).not.toBe(savedKey(saved({})));
    expect(savedKey(saved({ clipStartMs: 0 }))).not.toBe(savedKey(saved({})));
    expect(savedKey(saved({ itemType: "vocab", headword: "你" }))).toBe("vocab|你");
  });

  it("keeps the cloud id, the richer SRS history and every tag for a twin item", () => {
    const srsLocal = { attempts: 4, lastScore: 80, averageScore: 75 } as SavedItem["srs"];
    const local = saved({ id: "guest-1", tags: ["a"], srs: srsLocal });
    const cloud = saved({ id: "cloud-1", tags: ["b"], srs: null });
    const m = mergeSaved([local], [cloud]);
    expect(m.items).toHaveLength(1);
    expect(m.items[0].id).toBe("cloud-1");
    expect(m.items[0].srs).toBe(srsLocal);
    expect(m.items[0].tags.sort()).toEqual(["a", "b"]);
    expect(m.dropLocal).toEqual(["guest-1"]);
    expect(m.push.map((p) => p.id)).toEqual(["cloud-1"]);
  });

  it("uploads guest-only items and pulls cloud-only ones", () => {
    const m = mergeSaved([saved({ id: "g", rawText: "谢谢" })], [saved({ id: "c" })]);
    expect(m.items.map((i) => i.id).sort()).toEqual(["c", "g"]);
    expect(m.push.map((p) => p.id)).toEqual(["g"]);
  });

  it("newer copy of the same id wins", () => {
    const l = saved({ id: "s", notes: "mới", updatedAt: "2026-12-05T00:00:00Z" });
    const c = saved({ id: "s", notes: "cũ", updatedAt: "2026-12-02T00:00:00Z" });
    expect(mergeSaved([l], [c]).push[0].notes).toBe("mới");
    expect(mergeSaved([c], [l]).push).toHaveLength(0);
  });

  it("merges stats with Math.max and never loses guest XP", () => {
    const local = stats({ lifetimeXp: 120, longestStreak: 3, lastActiveDate: "2026-12-07", dailyXp: 30, currentStreak: 2 });
    const cloud = stats({ lifetimeXp: 90, longestStreak: 5, lastActiveDate: "2026-12-06", dailyXp: 50, currentStreak: 5 });
    const m = mergeStats(local, cloud, 200);
    expect(m.lifetimeXp).toBe(200);
    expect(m.longestStreak).toBe(5);
    expect(m.lastActiveDate).toBe("2026-12-07");
    expect(m.dailyXp).toBe(30);
    expect(mergeStats(local, null).lifetimeXp).toBe(120);
  });

  it("unions attempts by id", () => {
    const u = unionById([{ id: "1" }, { id: "2" }], [{ id: "2" }, { id: "3" }]);
    expect(u.all.map((x) => x.id)).toEqual(["1", "2", "3"]);
    expect(u.onlyA.map((x) => x.id)).toEqual(["1"]);
    expect(u.onlyB.map((x) => x.id)).toEqual(["3"]);
  });

  it("content: newer wins, reading position never goes back", () => {
    const base = { type: "text", title: "t", rawText: "", mediaUrl: null, durationMs: null, hskEstimate: null, sentenceCount: 1, processedSentences: 1, status: "ready", createdAt: "2026-12-01" } as unknown as ContentItem;
    const l = { ...base, id: "a", progressCursor: 9, updatedAt: "2026-12-02" };
    const c = { ...base, id: "a", progressCursor: 4, updatedAt: "2026-12-03" };
    const m = mergeContent([l], [c, { ...base, id: "b", progressCursor: 0, updatedAt: "2026-12-01" }]);
    expect(m.pull.map((x) => [x.id, x.progressCursor])).toEqual([
      ["a", 9],
      ["b", 0],
    ]);
    expect(m.push).toHaveLength(0);
  });

  it("garden: union, max XP, this device's active project", () => {
    const p = (id: string, xp: number, isActive: boolean) => ({ id, catalogId: "sakura", type: "plant", nickname: null, xp, isActive, startedAt: id, completedAt: null, seenStage: 0 }) as unknown as GardenProject;
    const g = mergeGarden([p("a", 50, true)], [p("a", 80, false), p("b", 10, true)]);
    expect(g.find((x) => x.id === "a")).toMatchObject({ xp: 80, isActive: true });
    expect(g.find((x) => x.id === "b")?.isActive).toBe(false);
  });

  it("weeks: per-day max", () => {
    const w = mergeWeeks(
      { "2026-W49": { week: "2026-W49", days: { "2026-12-01": { seconds: 100, xp: 5 } }, sentences: 2, bestStreak: 1, garden: [], updatedAt: "b" } },
      { "2026-W49": { week: "2026-W49", days: { "2026-12-01": { seconds: 60, xp: 9 }, "2026-12-02": { seconds: 30, xp: 1 } }, sentences: 3, bestStreak: 2, garden: [], updatedAt: "a" } },
    );
    expect(w["2026-W49"].days).toEqual({ "2026-12-01": { seconds: 100, xp: 9 }, "2026-12-02": { seconds: 30, xp: 1 } });
    expect(w["2026-W49"].sentences).toBe(3);
  });
});

describe("sync change ledger", () => {
  const empty: SyncLedger = { dirty: { content: [], sentences: [], saved: [], blobs: [] }, tombstones: { content: [], saved: [] }, stamps: {}, lastSyncedAt: null, userId: null };
  it("queues edits once and turns deletes into tombstones", () => {
    let l = applyChange(empty, { kind: "saved", id: "s1" });
    l = applyChange(l, { kind: "saved", id: "s1" });
    expect(l.dirty.saved).toEqual(["s1"]);
    l = applyChange(l, { kind: "deleteSaved", id: "s1" });
    expect(l.dirty.saved).toEqual([]);
    expect(l.tombstones.saved).toEqual(["s1"]);
    l = applyChange(l, { kind: "prefs" }, "2026-12-07T00:00:00Z");
    expect(l.dirty.blobs).toEqual(["prefs"]);
    expect(l.stamps.prefs).toBe("2026-12-07T00:00:00Z");
  });
});

describe("Google account", () => {
  it("shows the first name and the Google avatar", () => {
    expect(accountFrom({ id: "u", email: "a@b.c", user_metadata: { full_name: "Susan Nguyen", avatar_url: "https://x/y.png" } })).toEqual({ id: "u", name: "Susan", email: "a@b.c", avatarUrl: "https://x/y.png", mode: "google" });
    expect(accountFrom(null)).toBeNull();
  });

  it("/auth/callback without Supabase env vars redirects with a config notice instead of crashing", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");
    const { GET } = await import("../src/app/auth/callback/route");
    const res = await GET(new Request("https://gaia.test/auth/callback?code=abc&next=/video"));
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("https://gaia.test/video?auth_error=config");
    const evil = await GET(new Request("https://gaia.test/auth/callback?code=abc&next=//evil.com"));
    expect(new URL(evil.headers.get("location")!).origin).toBe("https://gaia.test");
    vi.unstubAllEnvs();
  });
});

describe("local profile + backup", () => {
  it("short names: Vietnamese given name, otherwise the first word", async () => {
    const { localAccount } = await import("../src/lib/auth/session");
    expect(localAccount({ id: "1", name: "Nguyễn Thị Lan", email: null, createdAt: "" })?.name).toBe("Lan");
    expect(localAccount({ id: "1", name: "Susan Pham", email: null, createdAt: "" })).toMatchObject({ name: "Susan", mode: "local" });
  });
  it("rejects files that are not a GAIA STUDIO backup", async () => {
    const { parseBackup } = await import("../src/lib/backup");
    expect(() => parseBackup('{"hello":1}')).toThrow();
    expect(() => parseBackup('{"kind":"other","content":[]}')).toThrow();
    expect(parseBackup('{"kind":"gaia-studio-backup","version":1,"content":[],"saved":[]}').saved).toEqual([]);
  });
});

describe("type scale", () => {
  it("defaults to 18px / 1.55 and moves the old untouched default", async () => {
    const { mergeSettings } = await import("../src/lib/state/settings");
    expect(mergeSettings(undefined).readingFontSize).toBe(18);
    expect(mergeSettings({ readingFontSize: 21, readingLineHeight: 1.45, settingsRev: 3 })).toMatchObject({ readingFontSize: 18, readingLineHeight: 1.55 });
    expect(mergeSettings({ readingFontSize: 23, settingsRev: 3 }).readingFontSize).toBe(23);
    expect(mergeSettings({ readingFontSize: 30, settingsRev: 4 }).readingFontSize).toBe(24);
  });
});
