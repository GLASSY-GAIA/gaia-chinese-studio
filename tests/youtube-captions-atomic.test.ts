import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/youtube/captions/route";
import { GET as VIDEO_GET } from "@/app/api/video/captions/route";
import { needsPot, parseCaptionBody } from "@/lib/video/youtubeCaptions";
import { cleanSubtitleCues } from "@/lib/video/cleanSubtitles";
import { prepareChineseCues } from "@/lib/video/clean";

/**
 * Regression for https://youtu.be/2iefR6VbE8E (《中国奇谭》第1话): the check listed
 * "Tiếng Trung giản thể" but the room could not be created because the cue download answered
 * 200 OK with 0 bytes (web-client track URLs want a PO token).
 */
const ID = "2iefR6VbE8E";
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const details = { videoId: ID, title: "《中国奇谭》第1话：小妖怪的夏天", author: "哔哩哔哩动画", lengthSeconds: "1373" };
const WEB_TT = `https://www.youtube.com/api/timedtext?v=${ID}&ei=x&caps=asr&opi=1&exp=xpe&xoaf=5&hl=zh-CN&ip=0.0.0.0&sparams=ip,ipbits&signature=W`;
const IOS_TT = `https://www.youtube.com/api/timedtext?v=${ID}&ei=y&caps=asr&opi=1&xoaf=5&hl=zh-CN&ip=0.0.0.0&sparams=ip,ipbits&signature=I`;
const tracks = (base: string) => [
  { baseUrl: `${base}&lang=zh-Hans`, languageCode: "zh-Hans", vssId: ".zh-Hans", name: { simpleText: "中文（简体）" } },
  { baseUrl: `${base}&lang=zh-Hant`, languageCode: "zh-Hant", vssId: ".zh-Hant", name: { simpleText: "中文（繁體）" } },
];
const SRV1 = `<?xml version="1.0" encoding="utf-8" ?><transcript><text start="1.2" dur="2.1">小猪妖，去打水。</text><text start="3.5" dur="1.5">&amp;lt;i&amp;gt;好嘞！&amp;lt;/i&amp;gt;</text><text start="5.2" dur="2">[音乐]</text><text start="7.4" dur="2">他说&amp;quot;快跑&amp;quot;&amp;#39;</text></transcript>`;
const SRV1_HANT = `<transcript><text start="1" dur="2">這個夏天很長</text></transcript>`;
const JSON3 = JSON.stringify({ events: [{ tStartMs: 1000, dDurationMs: 2000, segs: [{ utf8: "大王叫我来巡山" }] }] });

type Mode = "ios-srv1" | "json3-only" | "all-empty";
function stubNet(mode: Mode) {
  const calls: string[] = [];
  vi.stubGlobal("fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push(url);
    if (url.includes("/oembed")) return json({ title: details.title, author_name: details.author });
    if (url.includes("youtubei/v1/player")) {
      const name = JSON.parse(String(init?.body)).context.client.clientName as string;
      // Only IOS (and the web page) list tracks: the others are bot-walled, as from a Worker IP.
      if (name === "IOS") return json({ playabilityStatus: { status: "OK", playableInEmbed: true }, videoDetails: details, captions: { playerCaptionsTracklistRenderer: { captionTracks: tracks(IOS_TT) } } });
      return json({ playabilityStatus: { status: "LOGIN_REQUIRED", reason: "Sign in to confirm you’re not a bot" } });
    }
    if (url.includes("/watch?v=")) {
      const pr = { playabilityStatus: { status: "OK", playableInEmbed: true }, videoDetails: details, captions: { playerCaptionsTracklistRenderer: { captionTracks: tracks(WEB_TT) } } };
      return new Response(`<script>var ytInitialPlayerResponse = ${JSON.stringify(pr)};</script>`, { status: 200 });
    }
    if (url.includes("/api/timedtext")) {
      // Web-client URLs and the unsigned URL: 200 OK, 0 bytes (PO token wall).
      if (url.includes("exp=xpe") || !url.includes("signature=") || mode === "all-empty") return new Response("", { status: 200 });
      const fmt = new URL(url).searchParams.get("fmt");
      const hant = url.includes("lang=zh-Hant");
      if (mode === "ios-srv1") return new Response(fmt ? "" : hant ? SRV1_HANT : SRV1, { status: 200 });
      if (mode === "json3-only") return new Response(fmt === "json3" ? JSON3 : "", { status: 200 });
    }
    return new Response("", { status: 404 });
  });
  return calls;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("YouTube check returns tracks and cues atomically (2iefR6VbE8E)", () => {
  it("skips the 0-byte web URL, downloads the IOS track as srv1 and returns clean Simplified cues in the check", async () => {
    const calls = stubNet("ios-srv1");
    const res = await VIDEO_GET(new Request(`http://x/api/video/captions?url=${encodeURIComponent(`https://youtu.be/${ID}?si=GDdEg75tRvDDrhss`)}&ws=vi`));
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.source).toBe("youtube");
    expect(body.chinese[0].lang).toBe("zh-Hans");
    expect(body.notice).toBeNull();
    expect(body.cuesError).toBeNull();
    expect(body.cuesTrack).toEqual({ lang: "zh-Hans", kind: "manual" });
    const texts = body.cues.map((c: { text: string }) => c.text);
    expect(texts).toEqual(["小猪妖，去打水。", "好嘞！", '他说"快跑"\'']);
    // The pot-walled web URL is never needed when the IOS URL works.
    expect(calls.filter((u) => u.includes("/api/timedtext") && u.includes("exp=xpe"))).toEqual([]);
    expect(calls.some((u) => u.includes("/api/timedtext") && u.includes("signature=I") && !u.includes("fmt="))).toBe(true);
  });

  it("sends Referer and Accept-Language on timedtext requests", async () => {
    const seen: Array<Record<string, string>> = [];
    stubNet("ios-srv1");
    const inner = globalThis.fetch;
    vi.stubGlobal("fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
      if (String(input).includes("/api/timedtext")) seen.push(init?.headers as Record<string, string>);
      return inner(input, init);
    });
    await GET(new Request(`http://x/api/youtube/captions?videoId=${ID}&lang=zh-Hans&ws=vi`));
    expect(seen[0].Referer).toBe(`https://www.youtube.com/watch?v=${ID}`);
    expect(seen[0]["Accept-Language"]).toMatch(/^zh-CN/);
  });

  it("walks the format cascade (raw → srv3 → json3) until a format yields cues", async () => {
    stubNet("json3-only");
    const body = await (await GET(new Request(`http://x/api/youtube/captions?videoId=${ID}&ws=vi`))).json();
    expect(body.cues.map((c: { text: string }) => c.text)).toEqual(["大王叫我来巡山"]);
  });

  it("switching to the Traditional track fetches it through the same cascade and converts it", async () => {
    stubNet("ios-srv1");
    const body = await (await GET(new Request(`http://x/api/youtube/captions?videoId=${ID}&lang=zh-Hant&ws=vi`))).json();
    expect(body.converted).toBe(true);
    expect(body.cues[0].text).toBe("这个夏天很长");
  });

  it("every URL answers 0 bytes: the check says the lines were refused (not 'no public CC') and the track call fails with the same reason", async () => {
    stubNet("all-empty");
    const info = await (await GET(new Request(`http://x/api/youtube/captions?videoId=${ID}&ws=vi`))).json();
    expect(info.chinese.length).toBeGreaterThan(0);
    expect(info.cues).toEqual([]);
    expect(info.notice).toBeNull();
    expect(info.cuesError).toMatch(/Đã tìm thấy phụ đề/);
    expect(info.cuesError).not.toMatch(/không có sẵn phụ đề CC/);
    const res = await GET(new Request(`http://x/api/youtube/captions?videoId=${ID}&lang=zh-Hans&ws=vi`));
    expect(res.status).toBe(422);
    expect((await res.json()).error).toMatch(/Đã tìm thấy phụ đề/);
  });
});

describe("caption helpers", () => {
  it("spots PO-token URLs", () => {
    expect(needsPot(WEB_TT)).toBe(true);
    expect(needsPot(IOS_TT)).toBe(false);
  });
  it("parses every timedtext format and rejects empty bodies", () => {
    expect(parseCaptionBody("")).toEqual([]);
    expect(parseCaptionBody("   \n")).toEqual([]);
    expect(parseCaptionBody(SRV1)).toHaveLength(4);
    expect(parseCaptionBody(`<timedtext format="3"><body><p t="1000" d="1500">你好</p></body></timedtext>`)[0]).toMatchObject({ startMs: 1000, endMs: 2500, text: "你好" });
    expect(parseCaptionBody(JSON3)[0].text).toBe("大王叫我来巡山");
    expect(parseCaptionBody("WEBVTT\n\n00:00:01.000 --> 00:00:02.000\n世界\n")[0].text).toBe("世界");
  });
  it("never strips valid Chinese dialogue lines", () => {
    const cues = [
      { startMs: 0, endMs: 1000, text: "【小猪妖】你好" },
      { startMs: 1000, endMs: 2000, text: "<font color=#fff>熊教头：站好！</font>" },
      { startMs: 2000, endMs: 3000, text: "（笑声）" },
      { startMs: 3000, endMs: 4000, text: "nǐ hǎo\n你好" },
    ];
    const out = cleanSubtitleCues(cues).map((c) => c.text);
    expect(out).toContain("你好");
    expect(out.some((t) => t.includes("站好"))).toBe(true);
    expect(out).not.toContain("（笑声）");
    expect(prepareChineseCues(cues).cues.length).toBeGreaterThanOrEqual(3);
  });
});

describe("pasted YouTube transcript (no server, no extension)", () => {
  it("reads YouTube's Show transcript panel, with or without spoken-length labels", async () => {
    const { parseTranscriptPaste } = await import("@/lib/video/transcriptPaste");
    const panel = "Bản chép lời\n0:00\n0 giây\n大家好\n0:03\n3 giây\n今天我们去市场\n1:05\n1 phút, 5 giây\n西瓜多少钱一斤？\n";
    expect(parseTranscriptPaste(panel)).toEqual([
      { startMs: 0, endMs: 3000, text: "大家好" },
      { startMs: 3000, endMs: 13000, text: "今天我们去市场" },
      { startMs: 65000, endMs: 69000, text: "西瓜多少钱一斤？" },
    ]);
    expect(parseTranscriptPaste("0:01 你好\n0:04 再见")).toEqual([
      { startMs: 1000, endMs: 4000, text: "你好" },
      { startMs: 4000, endMs: 8000, text: "再见" },
    ]);
    expect(parseTranscriptPaste("1:02:03\n很长的视频")[0].startMs).toBe(3723000);
  });
  it("reads a pasted .srt / .vtt", async () => {
    const { parseTranscriptPaste } = await import("@/lib/video/transcriptPaste");
    expect(parseTranscriptPaste("1\n00:00:01,000 --> 00:00:02,500\n你好\n")[0]).toMatchObject({ startMs: 1000, endMs: 2500, text: "你好" });
    expect(parseTranscriptPaste("WEBVTT\n\n00:00:01.000 --> 00:00:02.000\n世界\n")[0].text).toBe("世界");
    expect(parseTranscriptPaste("")).toEqual([]);
  });
});
