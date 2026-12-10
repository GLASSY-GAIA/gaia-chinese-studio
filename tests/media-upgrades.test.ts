import { afterEach, describe, expect, it, vi } from "vitest";
import { isCoverUrl, snippetFrameSec, ytFrameCell } from "@/lib/video/frames";
import { allowedSheet } from "@/lib/video/frameCell";
import { _clearWordAudioMemory, loadWordAudio, wordAudioHot, wordAudioKey } from "@/lib/services/word-audio";
import { hskLabel } from "@/lib/save/hsk";
import { EDITION } from "@/config/appEdition";
import type { VoiceConfig } from "@/lib/types/domain";

afterEach(() => {
  vi.unstubAllGlobals();
  _clearWordAudioMemory();
});

describe("saved snippet frames", () => {
  it("treats YouTube's generic covers as missing (backfill), real frames as kept", () => {
    expect(isCoverUrl("https://i.ytimg.com/vi/abcdefghijk/hqdefault.jpg")).toBe(true);
    expect(isCoverUrl("https://i.ytimg.com/vi/abcdefghijk/maxresdefault.jpg")).toBe(true);
    expect(isCoverUrl("https://i.ytimg.com/vi_webp/abcdefghijk/mqdefault.webp")).toBe(true);
    expect(isCoverUrl(null)).toBe(true);
    expect(isCoverUrl("data:image/jpeg;base64,AAAA")).toBe(false);
  });

  it("frame = middle of the clip, cell = that moment on the sharpest storyboard level", () => {
    expect(snippetFrameSec(10_000, 14_000)).toBe(12);
    const spec = "https://i.ytimg.com/sb/abcdefghijk/storyboard3_L$L/$N.jpg?sqp=x|48#27#100#10#10#0#default#rs$A|160#90#100#10#10#2000#M$M#rs$B";
    const cell = ytFrameCell(spec, 200, 25)!;
    // 2 s per frame → frame 12 → page 0, column 2, row 1.
    expect(cell).toMatchObject({ x: 320, y: 90, w: 160, h: 90 });
    expect(cell.url).toContain("storyboard3_L1/M0.jpg");
    expect(cell.url).toContain("sigh=rs$B");
  });

  it("the sheet proxy only reaches the sites' image CDNs", async () => {
    expect(allowedSheet("https://i.ytimg.com/sb/x/storyboard3_L2/M0.jpg")).toBe(true);
    expect(allowedSheet("https://i0.hdslb.com/bfs/videoshot/1.jpg")).toBe(true);
    expect(allowedSheet("http://i.ytimg.com/a.jpg")).toBe(false);
    expect(allowedSheet("https://evil.example/ytimg.com.jpg")).toBe(false);
    const { GET } = await import("@/app/api/video/frame/route");
    const res = await GET(new Request(`http://x/api/video/frame?sheet=${encodeURIComponent("https://evil.example/a.jpg")}`));
    expect(res.status).toBe(400);
  });

  it("a walled YouTube answer is a 404 that is never cached (the browser retries via the extension)", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<html>Sign in to confirm you're not a bot</html>", { status: 200 })));
    const { GET } = await import("@/app/api/video/frame/route");
    const res = await GET(new Request("http://x/api/video/frame?platform=youtube&id=abcdefghijk&t=3"));
    expect(res.status).toBe(404);
    expect(res.headers.get("cache-control")).toBe("no-store");
  });
});

describe("word pronunciation cache", () => {
  const voice: VoiceConfig = { personality: "xiaoxiao", speed: 1, pitch: 0, emotion: "neutral", style: "audiobook" };

  it("fetches a word once, then answers from memory with no fetch and no decode", async () => {
    const fetchMock = vi.fn(async () => new Response(new Uint8Array([1, 2, 3, 4]), { headers: { "content-type": "audio/mpeg" } }));
    vi.stubGlobal("fetch", fetchMock);
    const decoded = { duration: 0.4 } as unknown as AudioBuffer;
    const ctx = { decodeAudioData: vi.fn(async () => decoded) } as unknown as BaseAudioContext;
    expect(wordAudioHot(wordAudioKey("桜", voice))).toBeUndefined();
    expect(await loadWordAudio("桜", voice, ctx)).toBe(decoded);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const t0 = performance.now();
    expect(wordAudioHot(wordAudioKey("桜", voice))).toBe(decoded);
    expect(performance.now() - t0).toBeLessThan(15);
    expect(await loadWordAudio("桜", voice, ctx)).toBe(decoded);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("survives a reload through IndexedDB (gaia_studio_word_tts_cache)", async () => {
    const fetchMock = vi.fn(async () => new Response(new Uint8Array([9, 9]), { headers: { "content-type": "audio/mpeg" } }));
    vi.stubGlobal("fetch", fetchMock);
    const ctx = { decodeAudioData: vi.fn(async () => ({}) as AudioBuffer) } as unknown as BaseAudioContext;
    await loadWordAudio("両側", voice, ctx);
    _clearWordAudioMemory();
    // Give the background IndexedDB write a moment.
    await new Promise((r) => setTimeout(r, 50));
    await loadWordAudio("両側", voice, ctx);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(ctx.decodeAudioData).toHaveBeenCalledTimes(2);
  });
});

describe("level badges", () => {
  it("speak the app's own test", () => {
    const label = hskLabel(3);
    if (EDITION.level.name === "JLPT") expect(label).toBe("JLPT N3");
    else if (EDITION.level.name === "TOPIK") expect(label).toBe("TOPIK 3");
    else expect(label).toBe("HSK 3");
  });
});
