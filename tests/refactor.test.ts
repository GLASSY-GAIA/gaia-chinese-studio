import { describe, expect, it } from "vitest";
import { PETS, PLANTS, plantGrowth } from "@/lib/companion/catalog";
import { PET_IDS, PLANT_IDS, petSprite, plantSprite } from "@/lib/companion/sprites";
import { enrichSentences } from "@/lib/pipeline/process";
import type { ILLMProvider } from "@/lib/providers/llm/types";
import { SAMPLE_TEXT } from "@/lib/samples";
import { splitSentences } from "@/lib/nlp/text";
import { builtinTranslation } from "@/lib/translation/builtin";
import { clearTranslationMemory, getCachedTranslation, putCachedTranslation } from "@/lib/translation/cache";
import { useTranslationStatus } from "@/lib/translation/status";
import type { ContentSentence } from "@/lib/types/domain";

const sentence = (rawText: string, id = rawText): ContentSentence => ({
  id,
  contentId: "c1",
  seqIndex: 0,
  paragraphIndex: 0,
  rawText,
  startChar: 0,
  endChar: rawText.length,
  startMs: null,
  endMs: null,
  tokens: [],
  pinyinText: "",
  viTranslation: null,
});

function fakeLLM(provider: string, extra: Record<string, string> = {}): ILLMProvider & { calls: number } {
  const llm = {
    id: provider,
    calls: 0,
    async translate(req: { items: Array<{ id: string; text: string }> }) {
      llm.calls++;
      return { provider, ...extra, translations: req.items.map((i) => ({ id: i.id, vi: `VI(${i.text})` })) };
    },
    async disambiguate() {
      return { provider, choices: [] };
    },
    async explainGrammar() {
      return { provider, summaryVi: "", points: [] };
    },
  };
  return llm;
}

describe("sentence translations", () => {
  it("the built-in lesson ships idiomatic Vietnamese for every sentence", () => {
    for (const s of splitSentences(SAMPLE_TEXT)) expect(builtinTranslation(s.text), s.text).toBeTruthy();
  });

  it("cache hits skip the LLM; misses are translated and cached", async () => {
    clearTranslationMemory();
    const llm = fakeLLM("anthropic");
    const builtin = sentence(splitSentences(SAMPLE_TEXT)[0].text);
    const fresh = sentence("我们明天去公园。");
    const out = await enrichSentences([{ sentence: builtin, ambiguous: [] }, { sentence: fresh, ambiguous: [] }], llm, { translate: true });
    expect(out[0].viTranslationSource).toBe("builtin");
    expect(out[1].viTranslation).toBe("VI(我们明天去公园。)");
    expect(llm.calls).toBe(1);
    expect((await getCachedTranslation("我们明天去公园。"))?.source).toBe("anthropic");
    // Second visit: nothing left to ask.
    const again = await enrichSentences([{ sentence: sentence("我们明天去公园。", "other-id"), ambiguous: [] }], llm, { translate: true });
    expect(again[0].viTranslation).toBe("VI(我们明天去公园。)");
    expect(llm.calls).toBe(1);
  });

  it("learner edits win over machine translations", async () => {
    clearTranslationMemory();
    await putCachedTranslation("他很高兴。", "Anh ấy rất vui.", "user");
    await putCachedTranslation("他很高兴。", "Machine", "anthropic");
    expect((await getCachedTranslation("他很高兴。"))?.vi).toBe("Anh ấy rất vui.");
  });

  it("without an API key: no fake sentence translation, and the reason is reported once", async () => {
    clearTranslationMemory();
    const out = await enrichSentences([{ sentence: sentence("今天下雨了。"), ambiguous: [] }], fakeLLM("mock", { reason: "no_api_key" }), { translate: true });
    expect(out[0].viTranslation).toBeNull();
    expect(useTranslationStatus.getState().issue).toBe("no_api_key");
    await enrichSentences([{ sentence: sentence("明天会晴。"), ambiguous: [] }], fakeLLM("anthropic"), { translate: true });
    expect(useTranslationStatus.getState().issue).toBeNull();
  });
});

describe("companions", () => {
  it("every pet is a 16×16-or-smaller sprite and every plant fits 16×24", () => {
    expect(PET_IDS).toHaveLength(13);
    expect(PLANT_IDS).toHaveLength(9);
    for (const id of PET_IDS) {
      const g = petSprite(id);
      expect(g.length).toBeLessThanOrEqual(16);
      expect(Math.max(...g.map((r) => r.length))).toBeLessThanOrEqual(16);
    }
    for (const id of PLANT_IDS)
      for (const growth of [0, 1, 2] as const) {
        const g = plantSprite(id, growth);
        expect(g.length).toBeLessThanOrEqual(24);
        expect(Math.max(...g.map((r) => r.length))).toBeLessThanOrEqual(16);
      }
  });
  it("catalog covers every sprite, with free starters", () => {
    expect(PETS.map((p) => p.id).sort()).toEqual([...PET_IDS].sort());
    expect(PLANTS.map((p) => p.id).sort()).toEqual([...PLANT_IDS].sort());
    expect(PETS.filter((p) => p.unlockXp === 0).map((p) => p.id)).toContain("cat");
  });
  it("the plant grows with today's speaking minutes", () => {
    expect(plantGrowth(0, 20)).toBe(0);
    expect(plantGrowth(5, 20)).toBe(1);
    expect(plantGrowth(20, 20)).toBe(2);
  });
});
