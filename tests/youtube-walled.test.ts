import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/youtube/captions/route";
import { cuesFromSupadata, sameFamily } from "@/lib/video/supadata";

const ID = "2iefR6VbE8E";
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

/** Every YouTube endpoint walls the server; oEmbed still answers; Supadata has zh + en. */
function stubNet(supadata: boolean) {
  const calls: string[] = [];
  vi.stubGlobal("fetch", async (input: RequestInfo | URL) => {
    const url = String(input);
    calls.push(url);
    if (url.startsWith("https://api.supadata.ai/")) {
      if (!supadata) return new Response("", { status: 401 });
      const lang = new URL(url).searchParams.get("lang");
      if (lang === "en") return json({ lang: "en", availableLangs: ["zh", "en"], content: [{ text: "Little boar, go fetch water.", offset: 1000, duration: 2000, lang: "en" }] });
      return json({ lang: "zh", availableLangs: ["zh", "en"], content: [{ text: "小猪妖，去打水。", offset: 1000, duration: 2000, lang: "zh" }, { text: "好嘞！", offset: 3200, duration: 900, lang: "zh" }] });
    }
    if (url.includes("/oembed")) return json({ title: "《中国奇谭》第1话：小妖怪的夏天", author_name: "哔哩哔哩动画" });
    if (url.includes("youtubei/v1/player")) return json({ playabilityStatus: { status: "LOGIN_REQUIRED", reason: "Sign in to confirm you’re not a bot" } });
    if (url.includes("youtube.com")) return new Response("", { status: 429 });
    return new Response("", { status: 404 });
  });
  return calls;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("YouTube captions when the server is walled", () => {
  it("says YouTube blocked the server instead of claiming the video has no subtitles", async () => {
    stubNet(false);
    const res = await GET(new Request(`http://x/api/youtube/captions?videoId=${ID}&ws=en`));
    const body = await res.json();
    expect(body.title).toContain("中国奇谭");
    expect(body.chinese).toEqual([]);
    expect(body.notice).toMatch(/blocking our server/);
  });

  it("finds the Chinese and English tracks and their cues through Supadata when a key is set", async () => {
    vi.stubEnv("SUPADATA_API_KEY", "test-key");
    const calls = stubNet(true);
    const info = await (await GET(new Request(`http://x/api/youtube/captions?videoId=${ID}&ws=en`))).json();
    expect(info.via).toBe("supadata");
    expect(info.notice).toBeNull();
    expect(info.chinese[0].lang).toBe("zh");
    expect(info.translationTrack.lang).toBe("en");
    expect(calls.some((u) => u.includes("mode=native"))).toBe(true);

    const zh = await (await GET(new Request(`http://x/api/youtube/captions?videoId=${ID}&lang=zh&ws=en`))).json();
    expect(zh.cues.map((c: { text: string }) => c.text).join("")).toContain("小猪妖");
    const en = await (await GET(new Request(`http://x/api/youtube/captions?videoId=${ID}&lang=en&ws=en`))).json();
    expect(en.cues[0].text).toContain("Little boar");
  });

  it("maps Supadata chunks to cues", () => {
    expect(cuesFromSupadata([{ text: "你好\n世界", offset: 1500, duration: 1000 }, { text: " ", offset: 0 }])).toEqual([{ startMs: 1500, endMs: 2500, text: "你好 世界" }]);
    expect(sameFamily("zh-Hans", "zh")).toBe(true);
    expect(sameFamily("en", "zh")).toBe(false);
  });
});
