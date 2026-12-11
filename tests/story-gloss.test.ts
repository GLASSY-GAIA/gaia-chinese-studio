import { describe, expect, it } from "vitest";
import { gloss, glossPinyin, readShowTranslation, SHOW_TRANSLATION_KEY } from "@/components/story/Gloss";
import { surfaceAt } from "@/data/story/surfaces";

describe("story UI gloss", () => {
  it("marks a control with its term and meaning, with a lookup opt-out", () => {
    expect(gloss("付款", { en: "Pay", vi: "Thanh toán" })["data-gloss"]).toBe("付款");
    expect(gloss("甜度")["data-gloss-tr"]).toBeTruthy();
    expect(gloss("词典", "Dictionary", { lookup: false })["data-gloss-lookup"]).toBe("off");
  });
  it("word-segmented tone pinyin", () => {
    expect(glossPinyin("回到对话")).toBe("huídào duìhuà");
    expect(glossPinyin("abc")).toBe("");
  });
  it("译 defaults on and remembers off", () => {
    const store = new Map<string, string>();
    (globalThis as unknown as { window: unknown }).window = { localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) } };
    expect(readShowTranslation()).toBe(true);
    store.set(SHOW_TRANSLATION_KEY, "0");
    expect(readShowTranslation()).toBe(false);
    delete (globalThis as unknown as { window?: unknown }).window;
  });
});

describe("scene surfaces", () => {
  it("the drawn object under the pointer wins over the wall fallback", () => {
    expect(surfaceAt("entrance_facade", 8, 38).word).toBe("墙");
    expect(surfaceAt("entrance_facade", 8, 38, "poster").word).toBe("海报");
    expect(surfaceAt("entrance_facade", 8, 38, "not-a-key").word).toBe("墙");
  });
});
