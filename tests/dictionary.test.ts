import { beforeAll, describe, expect, it } from "vitest";
import JSZip from "jszip";
import { openYomitanZip, YomitanImportError } from "@/lib/dictionary/yomitan/parser";
import { DictionaryStore } from "@/lib/dictionary/store";
import { DictionaryLookup } from "@/lib/dictionary/lookup";
import { hanVietReading, shortGloss } from "@/lib/dictionary/gloss";
import { refineSegmentation } from "@/lib/nlp/refine";
import { processSentences } from "@/lib/pipeline/process";
import { splitSentences } from "@/lib/nlp/text";
import { MockLLMProvider } from "@/lib/providers/llm/mock";
import { setHskData } from "@/lib/nlp/hsk";
import fs from "node:fs";
import { dictZip, NativeSegmenter } from "./helpers";

async function syntheticZip(files: Record<string, unknown>) {
  const z = new JSZip();
  for (const [k, v] of Object.entries(files)) z.file(k, JSON.stringify(v));
  return z.generateAsync({ type: "uint8array" });
}

describe("Yomitan parser", () => {
  it("parses v3 terms, structured content, tags and frequency meta", async () => {
    const zip = await syntheticZip({
      "index.json": { title: "Test", revision: "r1", format: 3 },
      "tag_bank_1.json": [["hsk3", "frequent", 0, "HSK 3", 0]],
      "term_bank_1.json": [
        ["安静", "ān jìng", "hsk3", "", 10, ["yên tĩnh", { type: "structured-content", content: { tag: "div", content: ["lặng ", { tag: "b", content: "lẽ" }] } }], 1, "adj"],
      ],
      "term_meta_bank_1.json": [["安静", "freq", { value: 812, displayValue: "812" }]],
    });
    const d = await openYomitanZip(zip);
    expect(d.info.id).toBe("Test::r1");
    expect(d.info.glossLanguage).toBe("vi");
    const batches = [];
    for await (const b of d.batches()) batches.push(b);
    const terms = batches.find((b) => b.kind === "terms")!;
    expect(terms.rows[0]).toMatchObject({ term: "安静", readingKey: "anjing", glossary: ["yên tĩnh", "lặng lẽ"], definitionTags: ["hsk3"] });
    const meta = batches.find((b) => b.kind === "meta")!;
    expect(meta.rows[0]).toMatchObject({ mode: "freq", frequency: 812 });
    expect(batches.find((b) => b.kind === "tags")!.rows[0]).toMatchObject({ name: "hsk3" });
  });
  it("rejects non-dictionaries", async () => {
    await expect(openYomitanZip(await syntheticZip({ "foo.json": {} }))).rejects.toBeInstanceOf(YomitanImportError);
    await expect(openYomitanZip(new Uint8Array([1, 2, 3]))).rejects.toBeInstanceOf(YomitanImportError);
  });
});

describe("gloss helpers", () => {
  it("extracts short Vietnamese glosses and Hán-Việt readings", () => {
    expect(shortGloss({ glossary: ["✚ Hán Việt: LINH số không; zê-rô"] })).toBe("số không");
    expect(shortGloss({ glossary: ["✚ \n\t1. ông; quý ông\n\t2. ông bên nhà"] })).toBe("ông");
    expect(shortGloss({ glossary: ["sung mãn hi vọng,niềm hi vọng"] }, { role: "phrase" })).toBe("niềm hi vọng");
    expect(hanVietReading({ glossary: ["NHẤT\n\t1. Một"] })).toBe("nhất");
    expect(hanVietReading({ glossary: ["ĐINH, CHÊNH\n\t1. Can Ðinh"] })).toBe("đinh");
    expect(hanVietReading({ glossary: ["✚ Hán Việt: A\n\t1. dùng phiên âm"] })).toBe("a");
  });
});

const lacviet = dictZip("LacViet.zip");
const hanviet = dictZip("HanViet Final.zip");
const cedict = dictZip("NewCEDICT.zip");
const names = dictZip("Names.zip");
const vietphrase = dictZip("VietPhrase_pinyin.zip");
const haveReal = !!(lacviet && hanviet && cedict && names && vietphrase);

describe.skipIf(!haveReal)("Susan's dictionaries (real data)", () => {
  const store = new DictionaryStore("test-real");
  const lookup = new DictionaryLookup(store);
  const stats: Record<string, unknown> = {};

  beforeAll(async () => {
    setHskData(JSON.parse(fs.readFileSync("public/data/hsk.json", "utf8")));
    for (const [name, data] of [["LacViet", lacviet], ["HanViet", hanviet], ["CEDICT", cedict], ["Names", names], ["VietPhrase", vietphrase]] as const) {
      const t0 = Date.now();
      const info = await store.importZip(data!);
      stats[name] = { id: info.id, role: info.role, lang: info.glossLanguage, terms: info.termCount, ms: Date.now() - t0 };
    }
    console.table(stats);
  }, 600_000);

  it("detects roles and gloss languages", async () => {
    const list = await store.listDictionaries();
    const by = Object.fromEntries(list.map((d) => [d.title, d]));
    expect(by.LACVIET).toMatchObject({ role: "lexicon", glossLanguage: "vi", termCount: 66450 });
    expect(by.HANVIET).toMatchObject({ role: "character", glossLanguage: "vi", termCount: 10026 });
    expect(by.CEDICT).toMatchObject({ role: "lexicon", glossLanguage: "en", termCount: 118837 + 74288 });
    expect(by.NAMES.role).toBe("phrase");
    expect(by.Vietphrase.role).toBe("phrase");
  });

  it("looks up a token with alternatives and characters", async () => {
    const s = "我们一起去图书馆看书。";
    const r = await lookup.lookupAt(s, 5, 8); // 图书馆
    expect(r.primary?.term).toBe("图书馆");
    expect(r.primary?.entries[0].glossLanguage).toBe("vi");
    expect(r.characters.map((c) => c.term)).toEqual(["图", "书", "馆"]);
    expect(r.alternatives.some((a) => a.term === "图书")).toBe(true);
    const again = await lookup.lookupAt(s, 5, 8);
    expect(again.elapsedMs).toBe(0); // LRU hit
    console.log("cold lookup ms:", r.elapsedMs.toFixed(1));
  });

  it("refines segmentation: keeps chengyu, splits unknown words", async () => {
    const spans = [
      { text: "画蛇", start: 0, end: 2 },
      { text: "添足", start: 2, end: 4 },
    ];
    const out = await refineSegmentation(spans, lookup);
    expect(out.map((s) => s.text)).toEqual(["画蛇添足"]);
  });

  it("runs the full pipeline with offsets, pinyin, Hán-Việt and Vietnamese glosses", async () => {
    const raw = "我喜欢安静的图书馆。银行行长不会一个人去。";
    const spans = splitSentences(raw);
    const out = await processSentences(spans, { segmenter: new NativeSegmenter(), lexicon: lookup, llm: new MockLLMProvider() }, {
      contentId: "c1", startSeq: 0, translate: true,
    });
    expect(out).toHaveLength(2);
    for (const s of out) for (const t of s.tokens) expect(s.rawText.slice(t.start, t.end)).toBe(t.text);
    const anjing = out[0].tokens.find((t) => t.text === "安静")!;
    expect(anjing.pinyin).toEqual(["ān", "jìng"]);
    expect(anjing.hanViet).toEqual(["an", "tĩnh"]);
    expect(anjing.viGloss).toBeTruthy();
    expect(anjing.hsk).toBeDefined();
    const hangzhang = out[1].tokens.find((t) => t.text === "行长")!;
    expect(hangzhang.pinyin).toEqual(["háng", "zhǎng"]);
    const yige = out[1].tokens.find((t) => t.text.startsWith("一"))!;
    expect(yige.pinyin[0]).toBe("yí");
    // The offline mock's word-gloss "translation" is never stored as a sentence translation.
    expect(out[0].viTranslation).toBeNull();
    console.log(JSON.stringify(out.map((s) => ({ raw: s.rawText, py: s.pinyinText, vi: s.viTranslation, toks: s.tokens.map((t) => `${t.text}/${t.pinyin.join("")}/${t.hanViet?.join(" ") ?? ""}/${t.viGloss ?? ""}`) })), null, 1));
  });
});
