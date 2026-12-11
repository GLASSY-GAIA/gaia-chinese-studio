import initSqlJs from "sql.js";
import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import { buildApkg, toAnkiRows, toTsv } from "@/lib/save/anki";
import { buildSearchDoc, parseQuery, searchSaved, viPlain } from "@/lib/save/search";
import { buildQueue, complexityOf, DAY_MS, masteryFor, practiceSentenceFor, scheduleAfterScore } from "@/lib/srs/speaking";
import type { ContentSentence, SavedItem, Token } from "@/lib/types/domain";

const NOW = new Date("2026-12-06T10:00:00Z");
const tok = (text: string, start: number, pinyin: string[], viGloss?: string, extra: Partial<Token> = {}): Token => ({
  text, start, end: start + text.length, isHan: true, pinyin, viGloss, ...extra,
});

const quiet: ContentSentence = {
  id: "s1", contentId: "c1", seqIndex: 0, paragraphIndex: 0, rawText: "我喜欢安静。", startChar: 0, endChar: 6, startMs: null, endMs: null,
  tokens: [tok("我", 0, ["wǒ"], "tôi"), tok("喜欢", 1, ["xǐ", "huan"], "thích", { hsk: 1 }), tok("安静", 3, ["ān", "jìng"], "yên tĩnh", { hanViet: ["an", "tĩnh"], hsk: 3 })],
  pinyinText: "wǒ xǐhuan ānjìng", viTranslation: "tôi thích yên tĩnh", viTranslationSource: "mock",
};
const rain: ContentSentence = {
  id: "s2", contentId: "c2", seqIndex: 0, paragraphIndex: 0, rawText: "今天下雨了。", startChar: 0, endChar: 6, startMs: 1000, endMs: 3000,
  tokens: [tok("今天", 0, ["jīn", "tiān"], "hôm nay"), tok("下雨", 2, ["xià", "yǔ"], "mưa")],
  pinyinText: "jīntiān xià yǔ le", viTranslation: "Hôm nay trời mưa rồi.", viTranslationSource: "anthropic",
};
const sentences = { s1: quiet, s2: rain };

const mk = (id: string, patch: Partial<SavedItem> = {}): SavedItem => ({
  id, userId: null, itemType: "sentence", contentId: "c1", sentenceId: "s1", headword: null, rawText: quiet.rawText, pinyin: quiet.pinyinText,
  viTranslation: null, clipStartMs: null, clipEndMs: null, thumbnailUrl: null, tags: [], notes: "", masteryStatus: "new",
  sourceTitle: "Bài mẫu", createdAt: "2026-12-01T00:00:00Z", ...patch,
});

const items: SavedItem[] = [
  mk("quiet", { tags: ["ôn-thi"] }),
  mk("rain", { itemType: "video_snippet", contentId: "c2", sentenceId: "s2", rawText: rain.rawText, pinyin: rain.pinyinText, sourceTitle: "Phim mưa", createdAt: "2026-12-02T00:00:00Z", notes: "câu mở đầu phim" }),
  mk("word", { itemType: "vocab", headword: "安静", pinyin: "ān jìng", viTranslation: "yên tĩnh", tags: ["hsk3"], createdAt: "2026-12-03T00:00:00Z" }),
];

describe("SAVE multi-field search", () => {
  const ids = (q: string) => searchSaved(items, q, sentences).map((h) => h.item.id);

  it("finds 安静 sentences from Vietnamese, with or without diacritics, via word glosses", () => {
    expect(ids("yên tĩnh")).toEqual(expect.arrayContaining(["quiet", "word"]));
    expect(ids("yên tĩnh")).not.toContain("rain");
    expect(ids("yen tinh")).toEqual(expect.arrayContaining(["quiet", "word"]));
    expect(viPlain("Đường Yên Tĩnh")).toBe("duong yen tinh");
  });

  it("finds by hanzi, tone-marked, toneless, compact and numbered pinyin, and Hán-Việt", () => {
    expect(ids("安静")).toEqual(expect.arrayContaining(["quiet", "word"]));
    expect(ids("下雨")).toEqual(["rain"]);
    expect(ids("ānjìng")).toEqual(expect.arrayContaining(["quiet", "word"]));
    expect(ids("anjing")).toEqual(expect.arrayContaining(["quiet", "word"]));
    expect(ids("an1 jing4")).toEqual(expect.arrayContaining(["word"]));
    expect(ids("xia yu")).toEqual(["rain"]);
    expect(ids("an tĩnh")).toContain("quiet");
  });

  it("filters by #tag and HSK, and searches titles and notes", () => {
    expect(parseQuery("#ôn-thi hsk:3 yên")).toEqual({ text: "yên", tags: ["ôn-thi"], hsk: [3] });
    expect(ids("#ôn-thi")).toEqual(["quiet"]);
    expect(ids("hsk3")).toEqual(expect.arrayContaining(["quiet", "word"]));
    expect(ids("phim mưa")).toEqual(["rain"]);
    expect(ids("mở đầu")).toEqual(["rain"]);
    expect(ids("")).toEqual(["word", "rain", "quiet"]);
  });

  it("matches any dictionary sense, not only the gloss shown in the reader", () => {
    const quiet2 = { ...quiet, tokens: quiet.tokens.map((t) => (t.text === "安静" ? { ...t, viGloss: "yên lặng" } : t)) };
    const it = { ...items[0], search: { ...buildSearchDoc(items[0], quiet2), viDict: "yên tĩnh | lặng lẽ | quiet; calm" } };
    expect(searchSaved([it], "yên tĩnh").map((h) => h.field)).toEqual(["vi"]);
    expect(searchSaved([it], "calm")).toHaveLength(1);
  });

  it("ranks the exact word above a sentence that merely contains it", () => {
    const hits = searchSaved(items, "yên tĩnh", sentences);
    expect(hits[0].field).toBe("vi");
    const doc = buildSearchDoc(items[2], quiet);
    expect(doc.tokens).toEqual(["安静"]);
    expect(doc.hskLevels).toEqual([3]);
  });
});

describe("speaking SRS: mastery and modulation", () => {
  it("needs three consecutive successes ≥ 80 for Strong", () => {
    let s = scheduleAfterScore(null, 85, NOW).schedule;
    expect(masteryFor(s)).toBe("needs_practice");
    s = scheduleAfterScore(s, 92, NOW).schedule;
    expect(masteryFor(s)).toBe("needs_practice");
    s = scheduleAfterScore(s, 88, NOW).schedule;
    expect(s.recentScores).toEqual([85, 92, 88]);
    expect(masteryFor(s)).toBe("strong");
    s = scheduleAfterScore(s, 65, NOW).schedule;
    expect(masteryFor(s)).toBe("needs_practice");
    expect(masteryFor(null)).toBe("new");
    // 3 successes but one of them < 80 is not Strong.
    let t = scheduleAfterScore(null, 75, NOW).schedule;
    t = scheduleAfterScore(t, 85, NOW).schedule;
    t = scheduleAfterScore(t, 90, NOW).schedule;
    expect(masteryFor(t)).toBe("needs_practice");
  });

  it("keeps the baseline on the first success and lengthens with a streak, trend and short items", () => {
    expect(scheduleAfterScore(null, 83, NOW, { complexity: 20 }).outcome).toEqual({ kind: "days", days: 4 });
    const first = scheduleAfterScore(null, 82, NOW).schedule;
    const word = scheduleAfterScore(first, 86, NOW, { complexity: 2 });
    const long = scheduleAfterScore(first, 86, NOW, { complexity: 20 });
    const d = (o: typeof word) => (o.outcome.kind === "days" ? o.outcome.days : 0);
    expect(d(word)).toBeGreaterThan(4);
    expect(d(word)).toBeGreaterThan(d(long));
    expect(Math.round((Date.parse(word.schedule.nextReviewAt!) - NOW.getTime()) / DAY_MS)).toBe(d(word));
    expect(complexityOf("我喜欢安静。")).toBe(5);
  });
});

describe("practice queues", () => {
  const at = (d: number) => new Date(NOW.getTime() + d * DAY_MS).toISOString();
  const pool = [
    ...items,
    mk("later", { createdAt: "2026-11-30T00:00:00Z", srs: { ...scheduleAfterScore(null, 72, NOW).schedule, nextReviewAt: at(5) } }),
  ];
  let seed = 7;
  const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  it("includes vocabulary words, spoken as a one-word sentence", () => {
    expect(buildQueue(pool, "due", NOW).map((i) => i.id)).toEqual(["quiet", "rain", "word"]);
    const s = practiceSentenceFor(items[2], quiet)!;
    expect(s.id).toBe("vocab:安静");
    expect(s.rawText).toBe("安静");
    expect(s.tokens).toHaveLength(1);
    expect(s.tokens[0]).toMatchObject({ start: 0, end: 2, pinyin: ["ān", "jìng"], viGloss: "yên tĩnh" });
    expect(practiceSentenceFor(items[0], quiet)).toBe(quiet);
  });

  it("source practice narrows any queue to one content item", () => {
    expect(buildQueue(pool, "all", { now: NOW, contentId: "c2" }).map((i) => i.id)).toEqual(["rain"]);
    expect(buildQueue(pool, "weakest", { now: NOW, contentId: "c1" }).map((i) => i.id)).toEqual(["later", "quiet", "word"]);
  });

  it("random shuffles everything; mixed tops up due cards with not-yet-due ones and alternates types", () => {
    const random = buildQueue(pool, "random", { now: NOW, rng });
    expect(random.map((i) => i.id).sort()).toEqual(["later", "quiet", "rain", "word"]);
    const mixed = buildQueue(pool, "mixed", { now: NOW, rng });
    expect(mixed.map((i) => i.id).sort()).toEqual(["later", "quiet", "rain", "word"]);
    const types = mixed.slice(0, 3).map((i) => i.itemType);
    expect(new Set(types).size).toBe(3);
    expect(buildQueue(pool, "mixed", { now: NOW, rng, mixedSize: 2 })).toHaveLength(2);
  });
});

describe("Anki export", () => {
  const rows = toAnkiRows(items, sentences);

  it("builds rows with natural translations, glosses as fallback, context and tags", () => {
    const [q, r, w] = rows;
    expect(q.vietnamese).toBe("我: tôi · 喜欢: thích · 安静: yên tĩnh"); // mock sentence gloss never shown as a translation
    expect(r.vietnamese).toBe("Hôm nay trời mưa rồi.");
    expect(w.hanzi).toBe("安静");
    expect(w.context).toBe("我喜欢安静。");
    expect(q.tags).toEqual(["gaia-studio", "cau", "muc-do::mới", "ôn-thi"]);
    const tsv = toTsv(rows);
    expect(tsv.split("\n").slice(0, 4)).toEqual(["#separator:tab", "#html:true", "#columns:Hanzi\tPinyin\tVietnamese\tContext\tSource\tNotes\tTags", "#tags column:7"]);
    expect(tsv.split("\n")[6].split("\t")).toHaveLength(7);
  });

  it("writes a valid .apkg (schema v11 collection + media map)", async () => {
    const SQL = await initSqlJs();
    const bytes = await buildApkg(rows, { SQL, now: NOW, media: [{ rowId: "word", data: new Uint8Array([1, 2, 3]), ext: "mp3" }] });
    const zip = await JSZip.loadAsync(bytes);
    expect(JSON.parse(await zip.file("media")!.async("string"))).toEqual({ 0: "gaia-word.mp3" });
    expect(await zip.file("0")!.async("uint8array")).toEqual(new Uint8Array([1, 2, 3]));
    const db = new SQL.Database(await zip.file("collection.anki2")!.async("uint8array"));
    const [col] = db.exec("select ver, models, decks from col")[0].values;
    expect(col[0]).toBe(11);
    expect(Object.values(JSON.parse(col[1] as string) as Record<string, { flds: unknown[] }>)[0].flds).toHaveLength(7);
    expect(Object.values(JSON.parse(col[2] as string) as Record<string, { name: string }>).map((d) => d.name)).toContain("Gaia Chinese Studio");
    const notes = db.exec("select guid, flds, sfld, csum from notes order by id")[0].values;
    expect(notes.map((n) => n[0])).toEqual(["quiet", "rain", "word"]);
    expect(String(notes[2][1]).split("\x1f")[3]).toBe("[sound:gaia-word.mp3]");
    expect(notes[2][2]).toBe("安静");
    expect(Number(notes[2][3])).toBeGreaterThan(0);
    expect(db.exec("select count(*) from cards")[0].values[0][0]).toBe(3);
    db.close();
  });
});
