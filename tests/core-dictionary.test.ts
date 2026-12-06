import fs from "node:fs";
import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { CoreDictionary } from "@/lib/dictionary/core";
import { DictionaryLookup } from "@/lib/dictionary/lookup";
import { DictionaryStore } from "@/lib/dictionary/store";
import { setHskData } from "@/lib/nlp/hsk";
import { splitSentences } from "@/lib/nlp/text";
import { processSentences } from "@/lib/pipeline/process";
import { MockLLMProvider } from "@/lib/providers/llm/mock";
import { NativeSegmenter } from "./helpers";

/** The bundled zh-vi-core dictionary, read straight from public/ (what every clone/deploy ships). */
const DIR = path.join(__dirname, "..", "public", "dictionaries", "zh-vi-core");
const fsFetcher = async (url: string) => JSON.parse(fs.readFileSync(path.join(DIR, url.split("/").pop()!.split("?")[0]), "utf8"));

describe("zh-vi-core (bundled, git-tracked)", () => {
  const core = new CoreDictionary(fsFetcher, "/dictionaries/zh-vi-core", false);
  const store = new DictionaryStore("test-core");
  const lookup = new DictionaryLookup(store, core);

  beforeAll(() => setHskData(JSON.parse(fs.readFileSync("public/data/hsk.json", "utf8"))));

  it("ships a manifest and shards well under GitHub limits", () => {
    const m = JSON.parse(fs.readFileSync(path.join(DIR, "manifest.json"), "utf8"));
    expect(m.counts.terms).toBeGreaterThan(150_000);
    for (const f of m.files) expect(f.bytes).toBeLessThan(5 * 1024 * 1024);
  });

  it("is not ignored by git", () => {
    const gi = fs.readFileSync(".gitignore", "utf8");
    expect(gi).not.toMatch(/dictionaries/);
  });

  it("never shows an empty card for words from the sample text", async () => {
    for (const [sentence, word] of [
      ["我认为这些回答都是正确的。", "认为"],
      ["我认为这些回答都是正确的。", "这些"],
      ["我认为这些回答都是正确的。", "回答"],
      ["我认为这些回答都是正确的。", "正确"],
    ] as const) {
      const start = sentence.indexOf(word);
      const r = await lookup.lookupAt(sentence, start, start + word.length);
      expect(r.primary?.entries.some((e) => e.glossLanguage === "vi"), word).toBe(true);
    }
  });

  it("returns Vietnamese senses, HSK, POS, traditional form and examples", async () => {
    const s = "我认为这些回答都是正确的。";
    const r = await lookup.lookupAt(s, 1, 3);
    expect(r.primary!.entries[0].glossary.join()).toContain("cho rằng");
    expect(r.meta?.h?.[1]).toBe(3);
    expect(r.meta?.p).toContain("v");
    expect(r.meta?.t).toBe("認為");
    expect(r.meta?.x?.length).toBeGreaterThan(0);
  });

  it("keeps polysemous readings apart (都 dōu / dū)", async () => {
    const s = "我们都是学生。";
    const r = await lookup.lookupAt(s, 2, 3);
    const lv = r.primary!.entries.filter((e) => e.dictId === "zh-vi-core:lacviet");
    expect(lv.map((e) => e.reading)).toEqual(expect.arrayContaining(["dōu", "dū"]));
    expect(lv.find((e) => e.reading === "dōu")!.glossary.join()).toContain("đều");
  });

  it("normalises Traditional to Simplified", async () => {
    const s = "我認為這個很好";
    const r = await lookup.lookupAt(s, 1, 3);
    expect(r.primary?.entries[0].term).toBe("认为");
    expect(r.meta?.t).toBe("認為");
    // A compound no source lists in Traditional still resolves through the character map.
    const r2 = await lookup.lookupAt("這些回答", 0, 2);
    expect(r2.primary?.entries[0].term).toBe("这些");
  });

  it("covers HSK 1–6 vocabulary", async () => {
    const hsk: Record<string, [number, number]> = JSON.parse(fs.readFileSync("public/data/hsk.json", "utf8"));
    const words = Object.entries(hsk).filter(([, [, old]]) => old >= 1 && old <= 6).map(([w]) => w);
    const got = await core.getTerms(words);
    const vi = words.filter((w) => got.get(w)?.some((r) => !r.dictId.endsWith("cedict")));
    const any = words.filter((w) => got.has(w));
    // Every HSK 1–6 word has an entry; ≥98% have a Vietnamese one (the rest have CC-CEDICT English).
    expect(any.length / words.length).toBeGreaterThan(0.995);
    expect(vi.length / words.length).toBeGreaterThan(0.98);
  });

  it("feeds the ingestion pipeline (segmentation + glosses) with no imports at all", async () => {
    const text = "我认为这些回答都是正确的。他一举两得。";
    const spans = splitSentences(text);
    const out = await processSentences(spans, { segmenter: new NativeSegmenter(), lexicon: lookup, llm: new MockLLMProvider() }, { contentId: "c", startSeq: 0, translate: false });
    const tokens = out.flatMap((s) => s.tokens.filter((t) => t.isHan));
    expect(tokens.find((t) => t.text === "认为")?.viGloss).toBe("cho rằng");
    expect(tokens.find((t) => t.text === "一举两得")).toBeTruthy();
    expect(tokens.find((t) => t.text === "都")?.pinyin).toEqual(["dōu"]);
  });
});
