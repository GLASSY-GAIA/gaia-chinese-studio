import { afterEach, describe, expect, it, vi } from "vitest";
import { parseTrackList } from "@/lib/audio/bgm-tracks";
import { GARDEN_CATALOG } from "@/lib/garden/catalog";
import { gardenSprite } from "@/lib/garden/sprites";
import { mergeSettings } from "@/lib/state/settings";
import { translateSentences } from "@/lib/translation/translate.server";

const gtx = (vi: string) => new Response(JSON.stringify([[[vi, "原文", null, null, 10]], null, "zh-CN"]), { status: 200, headers: { "content-type": "application/json" } });

describe("sentence translation fallback", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("uses Google Translate on the server when Claude is not configured", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    const fetchMock = vi.fn(async (url: string) => {
      expect(url).toContain("translate.googleapis.com/translate_a/single?client=gtx&sl=zh-CN&tl=vi&dt=t&q=");
      return gtx(decodeURIComponent(url.split("q=")[1]) === "你好。" ? "Xin chào." : "Hôm nay trời đẹp.");
    });
    vi.stubGlobal("fetch", fetchMock);
    const res = await translateSentences({ items: [{ id: "0", text: "你好。", tokens: [] }, { id: "1", text: "今天天气很好。", tokens: [] }] });
    expect(res.provider).toBe("google");
    expect(res.reason).toBe("no_api_key");
    expect(res.translations).toEqual([
      { id: "0", vi: "Xin chào." },
      { id: "1", vi: "Hôm nay trời đẹp." },
    ]);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("falls back to the untranslated mock (with a reason) when Google is unreachable too", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<html>Sorry…</html>", { status: 429 })));
    const res = await translateSentences({ items: [{ id: "0", text: "你好。", tokens: [] }] });
    expect(res.provider).toBe("mock");
    expect(res.reason).toBe("no_api_key");
  });
});

describe("BGM timestamp list", () => {
  it("parses “HH:MM:SS — Title” lines", () => {
    const { tracks, errors } = parseTrackList("00:00:00 — Kiki's Delivery Service - Umi no Mieru Machi\n00:04:46 — Princess Mononoke - Mononoke Hime\n01:27:44 — Spirited Away - Reprise");
    expect(errors).toEqual([]);
    expect(tracks.map((t) => t.startSec)).toEqual([0, 286, 5264]);
    expect(tracks[1].title).toBe("Princess Mononoke - Mononoke Hime");
  });
});

describe("custom sound effects", () => {
  it("keeps uploaded layers (and their volume) through settings merging", () => {
    const s = mergeSettings({ ambient: { custom: [{ id: "u:abc", name: "Mèo kêu" }], sfx: { "u:abc": { on: true, volume: 33 } } } } as never);
    expect(s.ambient.custom).toEqual([{ id: "u:abc", name: "Mèo kêu" }]);
    expect(s.ambient.sfx["u:abc"]).toEqual({ on: true, volume: 33 });
    expect(s.ambient.sfx.rain.on).toBe(false);
  });
});

describe("Khu vườn Gaia expansion", () => {
  it("has 16 companions and 12 plants, each growing through 4 visible stages", () => {
    expect(GARDEN_CATALOG.filter((c) => c.type === "animal")).toHaveLength(16);
    expect(GARDEN_CATALOG.filter((c) => c.type === "tree")).toHaveLength(12);
    const area = (id: (typeof GARDEN_CATALOG)[number]["id"], s: 1 | 2 | 3 | 4) => gardenSprite(id, s).join("").replaceAll(".", "").length;
    for (const id of ["luna_unicorn", "leo_sealion", "rose", "bamboo"] as const) {
      expect(area(id, 3)).toBeGreaterThan(area(id, 2));
      expect(area(id, 4)).toBeGreaterThan(area(id, 3));
    }
  });
});

describe("separate BGM track files", () => {
  it("maps a multi-file pick onto the 19 tracks by number, then title, then order", async () => {
    const { DEFAULT_BGM_TRACKS, matchTrackFiles } = await import("@/lib/audio/bgm-tracks");
    const names = [
      "02 - Princess Mononoke - Mononoke Hime.mp3",
      "01 - Kiki’s Delivery Service - Umi no Mieru Machi.mp3",
      "Spirited Away - Reprise.mp3",
      "19 - duplicate number.mp3",
      "random.mp3",
    ];
    const pairs = matchTrackFiles(names, DEFAULT_BGM_TRACKS);
    expect(pairs).toEqual([
      [1, 0],
      [0, 1],
      [4, 2], // no number and no title match: the leftovers fill free tracks in name order
      [2, 3], // its title's track (19) was already taken by number
      [3, 18],
    ]);
    // Every track gets at most one file.
    expect(new Set(pairs.map(([, t]) => t)).size).toBe(pairs.length);
  });
});
