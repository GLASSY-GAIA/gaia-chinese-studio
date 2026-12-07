import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { type ExampleSentence, type ExamplesManifest, type ExamplesShard, parseTatoebaSearch, rankExamples, shardOf } from "@/lib/dictionary/examples";

const DIR = path.join(process.cwd(), "public/dictionaries/tatoeba-zh-vi");
const manifest = JSON.parse(fs.readFileSync(path.join(DIR, "manifest.json"), "utf8")) as ExamplesManifest;
const shardFor = (term: string) => JSON.parse(fs.readFileSync(path.join(DIR, manifest.files[shardOf(term, manifest.shardCount)].name), "utf8")) as ExamplesShard;
const ex = (zh: string, extra: Partial<ExampleSentence> = {}): ExampleSentence => ({ id: zh, zh, pinyin: "", vi: "x", source: "tatoeba", ...extra });

describe("Tatoeba examples", () => {
  it("ships a licensed, sharded corpus where a term's first-character shard holds every sentence with it", () => {
    expect(manifest.license).toBe("CC BY 2.0 FR");
    expect(manifest.count).toBeGreaterThan(300);
    expect(fs.existsSync(path.join(DIR, "LICENSE.md"))).toBe(true);
    const all = new Map<string, ExampleSentence>();
    for (const f of manifest.files) for (const e of (JSON.parse(fs.readFileSync(path.join(DIR, f.name), "utf8")) as ExamplesShard).entries) all.set(e.id, e);
    expect(all.size).toBe(manifest.count);
    for (const term of ["医院", "现在", "书"]) {
      const want = [...all.values()].filter((e) => e.zh.includes(term)).map((e) => e.id).sort();
      expect(want.length).toBeGreaterThan(0);
      expect(rankExamples(shardFor(term).entries, term).map((e) => e.id).sort()).toEqual(want);
    }
    const e = [...all.values()][0];
    expect(e.source).toBe("tatoeba");
    expect(e.pinyin).toMatch(/[āáǎàēéěèīíǐìōóǒòūúǔù]/);
  });

  it("ranks 6–18 character sentences first and drops duplicates", () => {
    const list = [ex("书。"), ex("这是一本很长很长很长很长很长很长很长的书。"), ex("我喜欢看这本书。"), ex("我喜欢看这本书"), ex("书在桌子上面吗？", { viFrom: "mt" })];
    expect(rankExamples(list, "书").map((e) => e.zh)).toEqual(["我喜欢看这本书。", "书在桌子上面吗？", "书。", "这是一本很长很长很长很长很长很长很长的书。"]);
  });

  it("parses Tatoeba v1 and api_v0 search responses", () => {
    const v1 = { data: [{ id: 1, text: "我爱你。", lang: "cmn", translations: [[{ id: 2, text: "Anh yêu em.", lang: "vie" }], []] }, { id: 3, text: "你好", lang: "cmn", translations: [] }] };
    expect(parseTatoebaSearch(v1, "vie")).toEqual([{ id: "tatoeba:1", zh: "我爱你。", tr: "Anh yêu em." }]);
    const v0 = { results: [{ id: 9, text: "谢谢。", lang: "cmn", translations: [[], [{ id: 8, text: "Thanks.", lang: "eng" }]] }] };
    expect(parseTatoebaSearch(v0, "eng")).toEqual([{ id: "tatoeba:9", zh: "谢谢。", tr: "Thanks." }]);
    expect(parseTatoebaSearch(null, "vie")).toEqual([]);
  });
});
