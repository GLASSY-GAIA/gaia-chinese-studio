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
    expect(info.chinese.map((t) => t.label)).toEqual(["Tiếng Trung giản thể", "Tiếng Trung phồn thể", "Tiếng Trung (tự động)"]);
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
