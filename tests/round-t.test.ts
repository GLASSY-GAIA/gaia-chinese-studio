import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SECTION_ICON } from "@/components/icons/SectionPixelIcons";
import { nativeFirst } from "@/lib/dictionary/core";
import { dictTxKey, numberLines, translateFallbackSenses, unnumberLines } from "@/lib/dictionary/fallback-translate";
import { sanitizeForTts } from "@/lib/nlp/text";
import { mandarinVoiceScore } from "@/lib/services/device-voice";
import { BREATH_MS } from "@/lib/state/player";
import { mirrorUrl } from "@/lib/translation/google-shared";

const ROOT = join(__dirname, "..");
const WS = ["ja", "ko", "fr", "th", "id", "ms", "de", "it", "ru", "ar", "es", "pt", "hi", "zh", "da", "tl"];

describe("dictionary sources: native first, CC-CEDICT as tagged English fallback", () => {
  it.each(WS)("zh-%s-yomitan tags every source with lang + isFallbackEnglish, native before CC-CEDICT", (ws) => {
    const m = JSON.parse(readFileSync(join(ROOT, `public/dictionaries/zh-${ws}-yomitan/manifest.json`), "utf8"));
    for (const s of m.sources) {
      expect(s.lang).toBe(s.glossLanguage);
      expect(s.isFallbackEnglish).toBe(s.id === "cedict-en");
    }
    expect(m.sources.at(-1).id).toBe("cedict-en");
  });

  it("core manifests are tagged too (CC-CEDICT is native in the English workspace)", () => {
    const core = JSON.parse(readFileSync(join(ROOT, "public/dictionaries/zh-vi-core/manifest.json"), "utf8"));
    expect(core.sources.filter((s: { isFallbackEnglish: boolean }) => s.isFallbackEnglish).map((s: { id: string }) => s.id)).toEqual(["cedict"]);
    const en = JSON.parse(readFileSync(join(ROOT, "public/dictionaries/zh-en-yomitan/manifest.json"), "utf8"));
    expect(en.sources[0]).toMatchObject({ lang: "en", isFallbackEnglish: false });
  });

  it("nativeFirst moves the English stand-in below native sources and keeps the rest in order", () => {
    const out = nativeFirst([{ id: "cedict", isFallbackEnglish: true }, { id: "a" }, { id: "b", isFallbackEnglish: false }]);
    expect(out.map((s) => s.id)).toEqual(["a", "b", "cedict"]);
  });

  it("Traditional and Simplified headwords both resolve (白皮書 → 白皮书 in French)", () => {
    const m = JSON.parse(readFileSync(join(ROOT, "public/dictionaries/zh-fr-yomitan/manifest.json"), "utf8"));
    const shard = (t: string) => JSON.parse(readFileSync(join(ROOT, "public/dictionaries/zh-fr-yomitan", m.files[t.codePointAt(0)! % m.shardCount].name), "utf8"));
    expect(shard("白皮書").aliases["白皮書"]).toBe("白皮书");
    expect(shard("白皮书").terms["白皮书"].r[0][2]).toMatch(/livre blanc/);
  });
});

describe("auto-translated CC-CEDICT senses", () => {
  it("numbers and un-numbers sense lines, rejecting incomplete answers", () => {
    expect(numberLines(["genuine; real", "really"])).toBe("[1] genuine; real\n[2] really");
    expect(unnumberLines("[1] autentico; reale\n[2] davvero", 2)).toEqual(["autentico; reale", "davvero"]);
    expect(unnumberLines("[1] autentico", 2)).toBeNull();
  });

  it("caches per workspace under gaia_studio_dict_tx_${ws}", () => {
    expect(dictTxKey("it", ["a"])).toMatch(/^gaia_studio_dict_tx_it:/);
    expect(dictTxKey("it", ["a"])).not.toBe(dictTxKey("it", ["b"]));
    expect(dictTxKey("it", ["a"])).not.toBe(dictTxKey("fr", ["a"]));
  });

  it("translates English → workspace language in one request and keeps the sense count", async () => {
    const urls: string[] = [];
    const fetcher = async (url: string) => {
      urls.push(url);
      return { ok: true, status: 200, text: async () => JSON.stringify([[["[1] autentico; reale; vero\n", "x"], ["[2] davvero", "y"]]]) };
    };
    const out = await translateFallbackSenses(["genuine; real; true", "truly"], "it", fetcher);
    expect(out).toEqual(["autentico; reale; vero", "davvero"]);
    expect(urls[0]).toContain("sl=en&tl=it");
    expect(await translateFallbackSenses(["x"], "en", fetcher)).toBeNull();
  });

  it("Google target codes: zh → zh-CN, source overridable", () => {
    expect(mirrorUrl("gtx", "a", "zh", "en")).toContain("sl=en&tl=zh-CN");
    expect(mirrorUrl("gtx", "a", "it")).toContain("sl=zh-CN&tl=it");
  });

  it.each(WS)("locale %s.json translates the new keys", (ws) => {
    const d = JSON.parse(readFileSync(join(ROOT, `src/i18n/locales/${ws}.json`), "utf8"));
    expect(d["Auto-translated from CC-CEDICT"]).toMatch(/CC-CEDICT/);
    expect(d["SPEAKING"]).toBeTruthy();
    expect(d["SPEAKING"]).not.toContain("🎙");
  });
});

describe("section icons", () => {
  it("one icon per section, shared by nav and pane titles", () => {
    expect(SECTION_ICON).toEqual({ read: "book", video: "clapper", saved: "heart", library: "sprout", speaking: "mic", story: "hotpot" });
    for (const f of ["src/components/shell/AppShell.tsx", "src/components/text/TextStudio.tsx", "src/components/video/VideoStudio.tsx", "src/components/save/SaveView.tsx", "src/components/library/LibraryView.tsx", "src/components/practice/PracticeView.tsx", "src/components/story/StoryView.tsx"]) {
      expect(readFileSync(join(ROOT, f), "utf8")).toMatch(/SectionIcon|SECTION_ICON/);
    }
  });
});

describe("TTS", () => {
  it("normalizes runs of ellipses and dashes", () => {
    expect(sanitizeForTts("等等……好")).toBe("等等…好");
    expect(sanitizeForTts("他——来了")).toBe("他，来了");
  });

  it("ranks neural / Google 普通话 / Tingting above generic zh voices and never picks Cantonese", () => {
    const score = (name: string, lang: string) => mandarinVoiceScore({ name, lang });
    expect(score("Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)", "zh-CN")).toBeGreaterThan(score("Google 普通话（中国大陆）", "zh-CN"));
    expect(score("Google 普通话（中国大陆）", "zh-CN")).toBeGreaterThan(score("Tingting", "zh-CN"));
    expect(score("Tingting", "zh-CN")).toBeGreaterThan(score("Some voice", "zh-CN"));
    expect(score("Sinji", "zh-HK")).toBe(-1);
    expect(score("Samantha", "en-US")).toBe(-1);
  });

  it("Read All breathes 180 ms between sentences", () => {
    expect(BREATH_MS).toBe(180);
  });
});
