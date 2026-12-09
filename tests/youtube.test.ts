import { describe, expect, it } from "vitest";
import { captionsInfo, parseJson3, parseYouTubeUrl, playerFromWatchHtml, trackLabelVi } from "@/lib/video/youtube";

describe("YouTube links and captions", () => {
  it("parses watch, youtu.be, shorts, embed, mobile and bare ids", () => {
    const id = "dQw4w9WgXcQ";
    for (const u of [
      `https://www.youtube.com/watch?v=${id}`,
      `https://youtube.com/watch?feature=share&v=${id}&t=42s`,
      `https://m.youtube.com/watch?v=${id}`,
      `https://youtu.be/${id}?si=abc`,
      `youtu.be/${id}`,
      `https://www.youtube.com/shorts/${id}`,
      `https://www.youtube.com/embed/${id}?start=3`,
      `https://www.youtube.com/live/${id}`,
      `https://music.youtube.com/watch?v=${id}&list=x`,
      id,
    ])
      expect(parseYouTubeUrl(u), u).toBe(id);
    for (const bad of ["", "https://vimeo.com/123", "https://www.youtube.com/watch?v=short", "https://www.youtube.com/@channel", "not a url"]) expect(parseYouTubeUrl(bad), bad).toBeNull();
  });

  it("lists Chinese tracks best first with Vietnamese labels, and finds the Vietnamese track", () => {
    const tr = (languageCode: string, kind?: string) => ({ baseUrl: `https://x/${languageCode}`, languageCode, name: { simpleText: languageCode }, ...(kind ? { kind } : {}) });
    const info = captionsInfo("dQw4w9WgXcQ", {
      videoDetails: { title: "你好", author: "A", lengthSeconds: "125" },
      captions: { playerCaptionsTracklistRenderer: { captionTracks: [tr("en"), tr("zh", "asr"), tr("zh-TW"), tr("zh-Hans"), tr("vi")] } },
    });
    expect(info.chinese.map((t) => t.label)).toEqual(["Tiếng Trung giản thể", "Tiếng Trung phồn thể (zh-TW) · tự động chuyển sang Giản thể", "Tiếng Trung (tự động)"]);
    expect(info.vietnamese?.lang).toBe("vi");
    expect(info.durationMs).toBe(125000);
    expect(info.thumbnail).toBe("https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg");
    expect(JSON.stringify(info)).not.toContain("baseUrl");
    expect(trackLabelVi({ lang: "zh-CN", kind: "manual", name: "" })).toBe("Tiếng Trung giản thể");
    expect(captionsInfo("dQw4w9WgXcQ", {}, "oEmbed title").chinese).toEqual([]);
  });

  it("converts json3 events to cues and reads ytInitialPlayerResponse from a watch page", () => {
    const cues = parseJson3({
      events: [
        { tStartMs: 0, dDurationMs: 500 },
        { tStartMs: 1000, dDurationMs: 2000, segs: [{ utf8: "你好" }, { utf8: "，世界" }] },
        { tStartMs: 2500, dDurationMs: 1500, segs: [{ utf8: "\n" }] },
        { tStartMs: 2600, dDurationMs: 1400, segs: [{ utf8: "我们" }, { utf8: "\n走吧" }] },
      ],
    });
    expect(cues).toEqual([
      { startMs: 1000, endMs: 2600, text: "你好，世界" },
      { startMs: 2600, endMs: 4000, text: "我们走吧" },
    ]);
    const html = `<script>var ytInitialPlayerResponse = {"videoDetails":{"title":"a } \\" b"},"x":{"y":[1,2]}};var meta = {};</script>`;
    expect(playerFromWatchHtml(html)?.videoDetails?.title).toBe('a } " b');
    expect(playerFromWatchHtml("<html></html>")).toBeNull();
  });
});

import { afterEach, vi } from "vitest";
import { mergeFragments, parseTimedTextXml } from "@/lib/video/youtube";

describe("caption fallbacks", () => {
  it("parses timedtext XML with (double) entities", () => {
    const xml = `<?xml version="1.0"?><transcript><text start="0.5" dur="1.5">你好&amp;amp;再见</text><text start="2" dur="1">&lt;b&gt;我们&lt;/b&gt;走吧&#39;</text></transcript>`;
    expect(parseTimedTextXml(xml)).toEqual([
      { startMs: 500, endMs: 2000, text: "你好&再见" },
      { startMs: 2000, endMs: 3000, text: "我们走吧'" },
    ]);
  });
  it("merges fragments into sentences but keeps finished lines apart", () => {
    const out = mergeFragments([
      { startMs: 0, endMs: 1000, text: "今天我们" },
      { startMs: 1100, endMs: 2000, text: "一起学习中文。" },
      { startMs: 2100, endMs: 3000, text: "你准备好了吗？" },
      { startMs: 5000, endMs: 6000, text: "好的" },
    ]);
    expect(out.map((c) => c.text)).toEqual(["今天我们一起学习中文。", "你准备好了吗？", "好的"]);
    expect(out[0]).toMatchObject({ startMs: 0, endMs: 2000 });
  });
});

describe("/api/youtube/captions without login", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("skips bot-walled clients, never shows YouTube's bot text, and returns Chinese tracks", async () => {
    const calls: string[] = [];
    vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
      if (url.includes("oembed")) return Response.json({ title: "Bài học", author_name: "Kênh" });
      if (url.includes("/player")) {
        const client = JSON.parse(String(init?.body)).context.client.clientName as string;
        calls.push(client);
        if (client === "IOS") return Response.json({ playabilityStatus: { status: "LOGIN_REQUIRED", reason: "Sign in to confirm you're not a bot" } });
        return Response.json({
          playabilityStatus: { status: "OK" },
          videoDetails: { title: "每天学中文", lengthSeconds: "60" },
          captions: { playerCaptionsTracklistRenderer: { captionTracks: [{ baseUrl: "https://www.youtube.com/api/timedtext?v=x&lang=zh-Hans", languageCode: "zh-Hans", name: { simpleText: "Chinese" } }] } },
        });
      }
      if (url.includes("timedtext")) return new Response(JSON.stringify({ events: [{ tStartMs: 0, dDurationMs: 1000, segs: [{ utf8: "你好。" }] }] }));
      return new Response("", { status: 404 });
    });
    const { GET } = await import("@/app/api/youtube/captions/route");
    const info = await (await GET(new Request("http://x/api/youtube/captions?videoId=https://youtu.be/GFPOvOvFgQI"))).json();
    expect(calls.slice(0, 2)).toEqual(["IOS", "IOS"]);
    expect(info.chinese.map((t: { label: string }) => t.label)).toEqual(["Tiếng Trung giản thể"]);
    expect(info.notice).toBeNull();
    expect(JSON.stringify(info)).not.toMatch(/not a bot|robot/i);
    const track = await (await GET(new Request("http://x/api/youtube/captions?videoId=GFPOvOvFgQI&lang=zh-Hans"))).json();
    expect(track.cues).toEqual([{ startMs: 0, endMs: 1000, text: "你好。" }]);
  });
  it("answers with the Vietnamese notice when every client is walled", async () => {
    vi.stubGlobal("fetch", async (url: string) => {
      if (url.includes("oembed")) return Response.json({ title: "Bài học" });
      if (url.includes("/player")) return Response.json({ playabilityStatus: { status: "LOGIN_REQUIRED", reason: "Sign in to confirm you're not a bot" } });
      return new Response("<html>Đăng nhập để xác nhận bạn không phải là robot</html>");
    });
    const { GET } = await import("@/app/api/youtube/captions/route");
    const res = await GET(new Request("http://x/api/youtube/captions?videoId=GFPOvOvFgQI"));
    const info = await res.json();
    expect(res.status).toBe(200);
    expect(info.title).toBe("Bài học");
    expect(info.notice).toMatch(/dán bản chép lời/);
    expect(JSON.stringify(info)).not.toMatch(/not a bot|robot/i);
  });
});
