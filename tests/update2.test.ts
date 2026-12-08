import { afterEach, describe, expect, it, vi } from "vitest";
import { GARDEN_CATALOG } from "@/lib/garden/catalog";
import { gardenSprite } from "@/lib/garden/sprites";
import { mergeSettings } from "@/lib/state/settings";
import { translateSentences } from "@/lib/translation/translate.server";


describe("sentence translation fallback", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("uses Google Translate on the server when Claude is not configured", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    const fetchMock = vi.fn(async (url: string) => {
      expect(url).toContain("translate.googleapis.com/translate_a/single?client=gtx&sl=zh-CN&tl=vi&dt=t&q=");
      // One paragraph request: numbered lines come back with their [n] markers.
      expect(decodeURIComponent(url.split("q=")[1])).toBe("[1] 你好。\n[2] 今天天气很好。");
      return new Response(JSON.stringify([[["[1] Xin chào.\n", "[1] 你好。\n"], ["[2] Hôm nay trời đẹp.", "[2] 今天天气很好。"]], null, "zh-CN"]), { status: 200 });
    });
    vi.stubGlobal("fetch", fetchMock);
    const res = await translateSentences({ items: [{ id: "0", text: "你好。", tokens: [] }, { id: "1", text: "今天天气很好。", tokens: [] }] });
    expect(res.provider).toBe("google");
    expect(res.reason).toBe("no_api_key");
    expect(res.translations).toEqual([
      { id: "0", vi: "Xin chào." },
      { id: "1", vi: "Hôm nay trời đẹp." },
    ]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("falls back to the untranslated mock (with a reason) when Google is unreachable too", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<html>Sorry…</html>", { status: 429 })));
    const res = await translateSentences({ items: [{ id: "0", text: "你好。", tokens: [] }] });
    expect(res.provider).toBe("mock");
    expect(res.reason).toBe("no_api_key");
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
  it("has 20 companions and 20 plants, each growing through 4 visible stages", () => {
    expect(GARDEN_CATALOG.filter((c) => c.type === "animal")).toHaveLength(20);
    expect(GARDEN_CATALOG.filter((c) => c.type === "tree")).toHaveLength(20);
    const area = (id: (typeof GARDEN_CATALOG)[number]["id"], s: 1 | 2 | 3 | 4) => gardenSprite(id, s).join("").replaceAll(".", "").length;
    for (const id of ["luna_unicorn", "leo_sealion", "rose", "bamboo", "lantern_persimmon", "moon_magnolia", "matcha_terrace", "starfruit_tree", "hydrangea_bush", "weeping_willow", "pomegranate_tree", "fern_hollow", "kitsune_fox", "porcelain_crane", "teacup_tortoise", "starlight_tanuki"] as const) {
      expect(area(id, 3)).toBeGreaterThan(area(id, 2));
      expect(area(id, 4)).toBeGreaterThan(area(id, 3));
    }
  });
});

