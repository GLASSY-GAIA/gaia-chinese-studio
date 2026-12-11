import "fake-indexeddb/auto";
import { openDB } from "idb";
import { beforeAll, describe, expect, it } from "vitest";
import { storeSaved, storeSentence, viewSaved, viewSentence } from "@/lib/storage/languageView";
import { mergeWorkspaceDumps, migrateSharedLocalStorage, sumStats, type WorkspaceDump } from "@/lib/storage/sharedMigration";
import type { ContentItem, ContentSentence, SavedItem } from "@/lib/types/domain";
import { __setActiveWorkspaceForTest, shared } from "@/lib/workspace/workspace";

const item = (id: string, rawText: string, extra: Partial<ContentItem> = {}): ContentItem =>
  ({ id, userId: null, type: "text", title: id, rawText, mediaUrl: null, durationMs: null, hskEstimate: null, progressCursor: 0, sentenceCount: 1, processedSentences: 1, status: "ready", createdAt: "2026-01-01", updatedAt: "2026-01-01", ...extra }) as ContentItem;
const sentence = (id: string, contentId: string, rawText: string, vi: string | null, extra: Partial<ContentSentence> = {}): ContentSentence => ({
  id, contentId, seqIndex: 0, paragraphIndex: 0, rawText, startChar: 0, endChar: rawText.length, startMs: null, endMs: null,
  tokens: [{ text: rawText, start: 0, end: rawText.length, isHan: true, pinyin: [], viGloss: "gloss" } as never], pinyinText: "", viTranslation: vi, viTranslationSource: vi ? "anthropic" : undefined, ...extra,
});
const saved = (id: string, rawText: string, vi: string | null, extra: Partial<SavedItem> = {}): SavedItem =>
  ({ id, userId: null, itemType: "sentence", contentId: null, sentenceId: null, headword: null, rawText, pinyin: "", viTranslation: vi, clipStartMs: null, clipEndMs: null, thumbnailUrl: null, tags: [], notes: "", masteryStatus: "new", sourceTitle: null, createdAt: "2026-01-01", ...extra }) as SavedItem;
const dump = (ws: WorkspaceDump["ws"], p: Partial<WorkspaceDump>): WorkspaceDump => ({ ws, content: [], sentences: [], saved: [], attempts: [], xp: [], tts: [], media: [], kv: [], ...p });

describe("language view", () => {
  it("projects the active language and keeps the others on write", () => {
    const stored = storeSentence(sentence("s1", "c1", "你好", "Xin chào"), "vi");
    expect(stored.translationsByLang).toEqual({ vi: "Xin chào" });
    const en = viewSentence(stored, "en");
    expect(en.viTranslation).toBeNull(); // missing → translated in the background
    expect(en.tokens[0].viGloss).toBeUndefined(); // Vietnamese glosses hidden in en
    const back = storeSentence({ ...en, viTranslation: "Hello", viTranslationSource: "anthropic" }, "en", stored);
    expect(back.translationsByLang).toEqual({ vi: "Xin chào", en: "Hello" });
    expect(back.tokens[0].viGloss).toBe("gloss"); // stored glosses survive
    expect(viewSentence(back, "vi").viTranslation).toBe("Xin chào");
  });
  it("a learner's wording is never replaced by a machine result, and a stale copy never erases one", () => {
    const user = storeSentence({ ...sentence("s1", "c1", "你好", "Chào bạn"), viTranslationSource: "user" }, "vi");
    expect(viewSentence(user, "vi").isUserEdited).toBe(true);
    const late = storeSentence({ ...viewSentence(user, "vi"), viTranslation: "Xin chào", viTranslationSource: "anthropic" }, "vi", user);
    expect(late.translationsByLang?.vi).toBe("Chào bạn");
    const stale = storeSentence({ ...viewSentence(user, "vi"), viTranslation: null, viTranslationSource: undefined }, "vi", user);
    expect(stale.translationsByLang?.vi).toBe("Chào bạn");
  });
  it("a stored record from another workspace does not leak its viTranslation into this language", () => {
    const stored = storeSentence(sentence("s1", "c1", "你好", "Xin chào"), "vi");
    const again = storeSentence(stored, "en", stored);
    expect(again.translationsByLang).toEqual({ vi: "Xin chào" });
  });
  it("saved items keep a translation per language and their edit flag", () => {
    const s = storeSaved({ ...saved("a", "你好", "Hello"), isUserEdited: true }, "en");
    expect(s.translationsByLang).toEqual({ en: "Hello" });
    expect(viewSaved(s, "en").isUserEdited).toBe(true);
    expect(viewSaved(s, "ja").viTranslation).toBeNull();
    const ja = storeSaved({ ...viewSaved(s, "ja"), viTranslation: "こんにちは" }, "ja", s);
    expect(ja.translationsByLang).toEqual({ en: "Hello", ja: "こんにちは" });
  });
});

describe("merging the per-workspace stores", () => {
  it("dedupes by id and by text, keeps every language's translation and re-points saved items", () => {
    const m = mergeWorkspaceDumps([
      dump("vi", { content: [item("c-vi", "你好")], sentences: [sentence("s-vi", "c-vi", "你好", "Xin chào")], saved: [saved("v1", "你好", "Xin chào", { contentId: "c-vi", sentenceId: "s-vi", tags: ["a"] })], kv: [{ key: "settings", value: { x: 1 } }, { key: "stats", value: { lifetimeXp: 10, dailyXp: 5, dailySpeakingSeconds: 1, currentStreak: 2, longestStreak: 3, lastActiveDate: "2026-12-01", currentHsk: 1 } }] }),
      dump("en", {
        content: [item("c-en", "你 好"), item("c-other", "再见")],
        sentences: [sentence("s-en", "c-en", "你好", "Hello"), sentence("s-o", "c-other", "再见", "Bye")],
        saved: [saved("e1", "你好", "Hello", { contentId: "c-en", sentenceId: "s-en", tags: ["b"], srs: { attempts: 4 } as never })],
        kv: [{ key: "settings", value: { x: 2 } }, { key: "tr:0123456789abcdef", value: { vi: "Hello" } }, { key: "stats", value: { lifetimeXp: 7, dailyXp: 3, dailySpeakingSeconds: 2, currentStreak: 1, longestStreak: 9, lastActiveDate: "2026-12-01", currentHsk: 2 } }],
      }),
    ]);
    expect(m.content.map((c) => c.id).sort()).toEqual(["c-other", "c-vi"]);
    const s = m.sentences.find((x) => x.id === "s-vi")!;
    expect(s.translationsByLang).toEqual({ vi: "Xin chào", en: "Hello" });
    expect(m.sentences.find((x) => x.id === "s-o")!.translationsByLang).toEqual({ en: "Bye" });
    expect(m.saved).toHaveLength(1);
    expect(m.saved[0].translationsByLang).toEqual({ vi: "Xin chào", en: "Hello" });
    expect(m.saved[0].tags.sort()).toEqual(["a", "b"]);
    expect(m.saved[0].srs?.attempts).toBe(4);
    const kv = Object.fromEntries(m.kv.map((r) => [r.key, r.value]));
    expect(kv.settings).toEqual({ x: 1 });
    expect(kv["en:settings"]).toEqual({ x: 2 });
    expect(kv["tr:en:0123456789abcdef"]).toEqual({ vi: "Hello" });
    expect((kv.stats as { lifetimeXp: number }).lifetimeXp).toBe(17);
    // Same sources → same result (an interrupted migration just runs again).
    expect(mergeWorkspaceDumps([dump("vi", { content: [item("c-vi", "你好")] }), dump("vi", { content: [item("c-vi", "你好")] })]).content).toHaveLength(1);
  });
  it("sums stats and merges localStorage keys of every workspace", () => {
    expect(sumStats([])).toBeNull();
    const m = new Map<string, string>([
      ["gaia_studio_folders", JSON.stringify([{ id: "f1" }])],
      ["gaia_studio_en_folders", JSON.stringify([{ id: "f1" }, { id: "f2" }])],
      ["gaia_studio_weekly_gardens", JSON.stringify({ "2026-W49": { week: "2026-W49", days: { "2026-12-01": { seconds: 60, xp: 5 } }, sentences: 2, bestStreak: 1, garden: [], updatedAt: "a" } })],
      ["gaia_studio_ja_weekly_gardens", JSON.stringify({ "2026-W49": { week: "2026-W49", days: { "2026-12-01": { seconds: 30, xp: 1 } }, sentences: 1, bestStreak: 4, garden: [], updatedAt: "b" } })],
    ]);
    const store = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
    expect(migrateSharedLocalStorage(store)).toBe(2);
    expect(JSON.parse(m.get(shared("gaia_studio_folders"))!)).toEqual([{ id: "f1" }, { id: "f2" }]);
    const w = JSON.parse(m.get(shared("gaia_studio_weekly_gardens"))!)["2026-W49"];
    expect(w.days["2026-12-01"]).toEqual({ seconds: 90, xp: 6 });
    expect(w.bestStreak).toBe(4);
    expect(migrateSharedLocalStorage(store)).toBe(0);
  });
});

describe("shared database", () => {
  beforeAll(async () => {
    const make = async (name: string, c: ContentItem, s: ContentSentence) => {
      const db = await openDB(name, 3, {
        upgrade(d) {
          d.createObjectStore("content_items", { keyPath: "id" });
          const cs = d.createObjectStore("content_sentences", { keyPath: "id" });
          cs.createIndex("contentId", "contentId");
          cs.createIndex("byContentSeq", ["contentId", "seqIndex"]);
          d.createObjectStore("saved_items", { keyPath: "id" });
          d.createObjectStore("kv");
        },
      });
      await db.put("content_items", c);
      await db.put("content_sentences", s);
      db.close();
    };
    await make("gaia_studio_db", item("c1", "你好"), sentence("s1", "c1", "你好", "Xin chào"));
    await make("gaia_studio_en_db", item("c2", "谢谢"), sentence("s2", "c2", "谢谢", "Thanks"));
  });
  it("merges every workspace's old database once and shows each language its own translation", async () => {
    const { LocalRepository } = await import("@/lib/storage/repository");
    const repo = new LocalRepository();
    __setActiveWorkspaceForTest("en");
    expect((await repo.listContent()).map((c) => c.id).sort()).toEqual(["c1", "c2"]);
    expect((await repo.getSentences("c1"))[0].viTranslation).toBeNull();
    expect((await repo.getSentences("c2"))[0].viTranslation).toBe("Thanks");
    __setActiveWorkspaceForTest("vi");
    expect((await repo.getSentences("c1"))[0].viTranslation).toBe("Xin chào");
    // The old databases are left untouched.
    const old = await openDB("gaia_studio_en_db");
    expect(await old.count("content_items")).toBe(1);
    old.close();
  });
});
