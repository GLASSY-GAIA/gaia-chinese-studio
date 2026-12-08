import { EDITION } from "@/config/appEdition";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MESSAGES } from "@/i18n/messages";
import { fromContentRow, fromSavedRow, toContentRow, toSavedRow } from "@/lib/storage/supabase-repository";
import { groupBlocks, numberBlock, parseNumbered, translateParagraphs } from "@/lib/translate/paragraphTranslator";
import type { ContentItem, SavedItem } from "@/lib/types/domain";
import {
  bilibiliEmbedUrl,
  bilibiliInfo,
  decodeBilibiliMedia,
  encodeBilibiliMedia,
  isB23,
  isBilibiliHost,
  md5,
  parseBilibiliSubtitle,
  parseBilibiliUrl,
  parseVideoLink,
  wbiMixinKey,
  wbiSign,
} from "@/lib/video/bilibili";
import { alignByOverlap } from "@/lib/video/subtitles";
import { parseYouTubeUrl } from "@/lib/video/youtube";

const BV = "BV1GJ411x7h7";

describe("Gaia Chinese Studio rebrand", () => {
  it("names the app everywhere it is installed or shared", () => {
    const manifest = readFileSync("src/app/manifest.ts", "utf8");
    expect(manifest).toContain("EDITION.appName");
    for (const f of ["icon-192.png", "icon-512.png"]) expect(existsSync(`public/${f}`)).toBe(true);
    expect(EDITION.appName).toBe("Gaia Chinese Studio");
    const layout = readFileSync("src/app/layout.tsx", "utf8");
    expect(layout).toContain("siteName: EDITION.appName");
    expect(layout).toContain("/apple-icon.png");
    expect(readFileSync("src/lib/backup.ts", "utf8")).toContain("${EDITION.slug}-");
    expect(readFileSync("src/lib/save/anki.ts", "utf8")).toContain("${EDITION.slug}-");
  });
  it("ships the pixel-art icon in every size", () => {
    for (const f of ["icon.svg", "icon-32.png", "icon-192.png", "icon-512.png", "apple-icon.png"]) expect(existsSync(`public/${f}`)).toBe(true);
    const svg = readFileSync("public/icon.svg", "utf8");
    expect(svg).toContain("crispEdges");
    expect(svg.toUpperCase()).toContain(EDITION.palette.strong.toUpperCase());
  });
  it("has localized file-picker words in all five workspaces", () => {
    expect(MESSAGES.en["file.choose"]).toBe("Choose File");
    expect(MESSAGES.vi["file.choose"]).toBe("Chọn tệp");
    expect(MESSAGES.vi["file.none"]).toBe("Chưa chọn tệp");
    expect(MESSAGES.ja["file.choose"]).toBe("ファイルを選択");
    expect(MESSAGES.ko["file.none"]).toBe("선택된 파일 없음");
    expect(MESSAGES.fr["file.choose"]).toBe("Choisir un fichier");
    expect(MESSAGES.fr["file.none"]).toBe("Aucun fichier choisi");
    expect(MESSAGES.ja["link.autoTranslate"]).toContain("Gaia");
  });
});

describe("video links", () => {
  it("parses YouTube, Bilibili BV / av with ?p= and b23 short links", () => {
    expect(parseVideoLink("https://youtu.be/dQw4w9WgXcQ", parseYouTubeUrl)).toEqual({ kind: "youtube", id: "dQw4w9WgXcQ" });
    expect(parseVideoLink(`https://www.bilibili.com/video/${BV}/?spm_id_from=333&p=3`, parseYouTubeUrl)).toEqual({ kind: "bilibili", bvid: BV, aid: null, page: 3 });
    expect(parseVideoLink("m.bilibili.com/video/av170001?p=2", parseYouTubeUrl)).toEqual({ kind: "bilibili", bvid: null, aid: 170001, page: 2 });
    expect(parseBilibiliUrl(BV)).toEqual({ bvid: BV, aid: null, page: 1 });
    expect(parseBilibiliUrl(`https://player.bilibili.com/player.html?bvid=${BV}&page=2`)).toEqual({ bvid: BV, aid: null, page: 2 });
    expect(parseVideoLink("https://b23.tv/AbC123", parseYouTubeUrl)).toEqual({ kind: "b23", url: "https://b23.tv/AbC123" });
    expect(isB23("b23.tv/")).toBe(false);
    expect(parseVideoLink("https://example.com/video/BV1GJ411x7h7", parseYouTubeUrl)).toBeNull();
  });

  it("only lets the server fetch Bilibili hosts", () => {
    expect(isBilibiliHost("//aisubtitle.hdslb.com/bfs/ai_subtitle/x.json")).toBe(true);
    expect(isBilibiliHost("https://api.bilibili.com/x/player/v2")).toBe(true);
    expect(isBilibiliHost("https://evil.example/hdslb.com")).toBe(false);
    expect(isBilibiliHost("https://hdslb.com.evil.example/x")).toBe(false);
  });

  it("builds the embed URL with page, cid, danmaku off and a start time", () => {
    const u = new URL(bilibiliEmbedUrl({ bvid: BV, cid: 123, page: 2 }, { t: 12.7, autoplay: true }));
    expect(u.origin + u.pathname).toBe("https://player.bilibili.com/player.html");
    expect(Object.fromEntries(u.searchParams)).toMatchObject({ bvid: BV, cid: "123", page: "2", high_quality: "1", danmaku: "0", autoplay: "1", t: "12" });
  });

  it("round-trips Bilibili videos and clips through cloud rows without a schema change", () => {
    expect(decodeBilibiliMedia(encodeBilibiliMedia({ bvid: BV, cid: 9, page: 2, cover: "https://i0.hdslb.com/a.jpg" }))).toEqual({ bvid: BV, cid: 9, page: 2, cover: "https://i0.hdslb.com/a.jpg" });
    const c = { id: "c1", userId: null, type: "video", title: "T", rawText: "", mediaUrl: null, durationMs: 1000, hskEstimate: null, progressCursor: 0, sentenceCount: 0, processedSentences: 0, status: "ready", sourceType: "bilibili", bilibiliBvid: BV, bilibiliCid: 77, bilibiliPage: 3, coverUrl: "https://i0.hdslb.com/c.jpg", createdAt: "2026-01-01", updatedAt: "2026-01-01" } as ContentItem;
    const row = toContentRow(c, "u");
    expect(row.source_type).toBe("upload");
    const back = fromContentRow({ ...row, user_id: "u" });
    expect(back).toMatchObject({ sourceType: "bilibili", bilibiliBvid: BV, bilibiliCid: 77, bilibiliPage: 3, coverUrl: "https://i0.hdslb.com/c.jpg", mediaUrl: null });
    const s = { id: "s1", userId: null, itemType: "video_snippet", contentId: "c1", sentenceId: "x", headword: null, rawText: "你好", pinyin: "", viTranslation: null, clipStartMs: 1000, clipEndMs: 2000, thumbnailUrl: "t", tags: [], notes: "", masteryStatus: "new", sourceTitle: "T", sourceType: "bilibili", bilibiliBvid: BV, bilibiliCid: 77, bilibiliPage: 3, createdAt: "2026-01-01" } as SavedItem;
    const srow = toSavedRow(s, "u");
    expect(srow.source_type).toBe("upload");
    expect(fromSavedRow({ ...srow })).toMatchObject({ sourceType: "bilibili", bilibiliBvid: BV, bilibiliCid: 77, bilibiliPage: 3, clipStartMs: 1000, thumbnailUrl: "t" });
  });
});

const VIEW = {
  bvid: BV,
  aid: 80433022,
  title: "中文学习",
  pic: "http://i0.hdslb.com/bfs/archive/cover.jpg",
  duration: 300,
  cid: 111,
  owner: { name: "老师" },
  pages: [
    { cid: 111, page: 1, part: "第一集", duration: 120 },
    { cid: 222, page: 2, part: "第二集", duration: 180 },
  ],
};
const SUBS = [
  { lan: "ai-zh", lan_doc: "中文（自动生成）", subtitle_url: "//aisubtitle.hdslb.com/bfs/ai_subtitle/prod/zh.json", ai_type: 0, type: 1 },
  { lan: "zh-CN", lan_doc: "中文（中国）", subtitle_url: "//i0.hdslb.com/bfs/subtitle/zh.json", type: 0 },
  { lan: "en-US", lan_doc: "English", subtitle_url: "//i0.hdslb.com/bfs/subtitle/en.json", type: 0 },
  { lan: "ai-en", lan_doc: "English (AI)", subtitle_url: "", type: 1 },
];

describe("Bilibili captions", () => {
  it("picks the part, sorts Chinese tracks (creator CC first) and finds the workspace track", () => {
    const info = bilibiliInfo(VIEW, 2, SUBS, "en");
    expect(info).toMatchObject({ bvid: BV, cid: 222, page: 2, durationMs: 180_000, author: "老师", thumbnail: "https://i0.hdslb.com/bfs/archive/cover.jpg", pages: 2 });
    expect(info.title).toBe("中文学习 · P2 第二集");
    expect(info.chinese.map((t) => t.lan)).toEqual(["zh-CN", "ai-zh"]);
    expect(info.chinese[1].kind).toBe("asr");
    expect(info.chinese[0].url).toBe("https://i0.hdslb.com/bfs/subtitle/zh.json");
    expect(info.own.map((t) => t.lan)).toEqual(["en-US", "ai-en"]);
    expect(info.needLogin).toBe(false);
    expect(bilibiliInfo(VIEW, 1, [{ lan: "ai-zh", subtitle_url: "" }], "ja").needLogin).toBe(true);
  });

  it("converts {from, to, content} seconds to millisecond cues", () => {
    const cues = parseBilibiliSubtitle({ body: [{ from: 1.5, to: 3.25, content: "大家好。" }, { from: 0.2, to: 1.4, content: "欢迎！" }, { from: 4, to: 5, content: "  " }] }, false);
    expect(cues).toEqual([
      { startMs: 200, endMs: 1400, text: "欢迎！" },
      { startMs: 1500, endMs: 3250, text: "大家好。" },
    ]);
  });

  it("signs WBI requests like Bilibili does (md5 over sorted query + mixin key)", () => {
    for (const s of ["", "abc", "message digest", "中文 WBI ✓"]) expect(md5(s)).toBe(createHash("md5").update(s).digest("hex"));
    const key = wbiMixinKey("7cd084941338484aae1ad9425b84077c", "4932caff0ff746eab6f01bf08b70ac45");
    expect(key).toHaveLength(32);
    const q = wbiSign({ foo: "one two", bar: "五一四", baz: "a!b'c(d)e*" }, key, 1702204169000);
    const [query, rid] = q.split("&w_rid=");
    expect(query).toBe("bar=%E4%BA%94%E4%B8%80%E5%9B%9B&baz=abcde&foo=one%20two&wts=1702204169");
    expect(rid).toBe(createHash("md5").update(query + key).digest("hex"));
  });

  it("serves info and a track through /api/video/captions", async () => {
    const calls: string[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request) => {
        const url = String(input instanceof Request ? input.url : input);
        calls.push(url);
        if (url.includes("/x/web-interface/view")) return Response.json({ code: 0, data: VIEW });
        if (url.includes("/x/player/v2")) return Response.json({ code: 0, data: { subtitle: { subtitles: SUBS } } });
        if (url.includes("zh.json")) return Response.json({ body: [{ from: 0, to: 1.2, content: "你好。" }, { from: 1.3, to: 2.5, content: "我是老师。" }] });
        return new Response("nope", { status: 404 });
      }),
    );
    const { GET } = await import("@/app/api/video/captions/route");
    const info = (await (await GET(new Request(`http://x/api/video/captions?url=${encodeURIComponent(`https://www.bilibili.com/video/${BV}?p=2`)}&ws=fr`))).json()) as { source: string; cid: number; chinese: Array<{ lan: string }> };
    expect(info.source).toBe("bilibili");
    expect(info.cid).toBe(222);
    expect(calls.some((c) => c.includes(`/x/player/v2?bvid=${BV}&cid=222`))).toBe(true);
    const track = (await (await GET(new Request(`http://x/api/video/captions?bvid=${BV}&cid=222&page=2&lan=zh-CN&ws=fr`))).json()) as { cues: Array<{ startMs: number; text: string }> };
    expect(track.cues.map((c) => c.text)).toEqual(["你好。", "我是老师。"]);
    const bad = await GET(new Request("http://x/api/video/captions?url=hello&ws=ja"));
    expect(bad.status).toBe(400);
    expect(((await bad.json()) as { error: string }).error).toContain("Bilibili");
  });
  afterEach(() => vi.unstubAllGlobals());
});

describe("translation track alignment", () => {
  it("pairs cues by ≥50% overlap, else the nearest line, without duplicating text", () => {
    const zh = [
      { startMs: 0, endMs: 2000, text: "一" },
      { startMs: 2000, endMs: 4000, text: "二" },
      { startMs: 4000, endMs: 6000, text: "三" },
      { startMs: 9000, endMs: 10000, text: "四" },
    ];
    const en = [
      { startMs: 100, endMs: 1900, text: "one" },
      { startMs: 1800, endMs: 3900, text: "two" }, // overlaps line 1 by 100 ms, line 2 by 1900 ms
      { startMs: 4100, endMs: 4900, text: "three a" },
      { startMs: 5000, endMs: 6200, text: "three b" },
      { startMs: 7900, endMs: 8600, text: "four" }, // no overlap: nearest line
    ];
    expect(alignByOverlap(zh, en)).toEqual(["one", "two", "three a three b", "four"]);
  });
});

describe("paragraph translator", () => {
  it("groups 5–10 sentences / ~350–550 chars and keeps paragraph breaks", () => {
    const short = Array.from({ length: 23 }, (_, i) => ({ text: `句子${i}。`, paragraph: 0 }));
    expect(groupBlocks(short)).toEqual([
      [0, 10],
      [10, 20],
      [20, 23],
    ]);
    const long = Array.from({ length: 8 }, () => ({ text: "很".repeat(100) }));
    expect(groupBlocks(long).map(([a, b]) => b - a)).toEqual([5, 3]);
    expect(numberBlock([{ text: "甲。", paragraph: 0 }, { text: "乙。", paragraph: 0 }, { text: "丙。", paragraph: 1 }])).toBe("[1] 甲。\n[2] 乙。\n\n[3] 丙。");
  });

  it("parses [n], 【n】 and full-width markers, continuation lines and joined lines", () => {
    expect(parseNumbered("[1] A.\n【2】 B\ncontinued\n［３］ C. [4] D.", 4)).toEqual(["A.", "B continued", "C.", "D."]);
    expect(parseNumbered("[1] A\n[1] again\n[3] C", 3)).toEqual([null, null, "C"]);
  });

  it("retries only the misaligned sub-range, then single lines", async () => {
    const texts = Array.from({ length: 8 }, (_, i) => ({ text: `S${i}` }));
    const seen: number[] = [];
    const out = await translateParagraphs(texts, async (block, count) => {
      seen.push(count);
      const lines = block.split("\n").map((l) => l.replace(/^\[(\d+)\] (.*)$/, "[$1] t-$2"));
      // The full block "forgets" lines 3–5; the sub-block retry drops line 2 of 3.
      if (count === 8) return lines.filter((_, k) => k < 2 || k > 4).join("\n");
      if (count === 3) return [lines[0], lines[2]].join("\n");
      return lines.join("\n");
    });
    expect(out).toEqual(texts.map((t) => `t-${t.text}`));
    expect(seen).toEqual([8, 3, 1]);
  });
});
