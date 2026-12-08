import "fake-indexeddb/auto";
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { joinSoftWraps, splitSentences } from "@/lib/nlp/text";
import { translateParagraphs } from "@/lib/translate/paragraphTranslator";
import { translateViaMirrors, type Fetcher } from "@/lib/translation/google-shared";
import { hydrateTranslations, translationBatches } from "@/lib/pipeline/run";
import { useTxStatus } from "@/lib/state/txStatus";
import { clampPos } from "@/lib/hooks/useFloatingPosition";
import type { ILLMProvider } from "@/lib/providers/llm/types";
import type { ContentSentence } from "@/lib/types/domain";
import { getRepository } from "@/lib/storage/repository";

const read = (p: string) => fs.readFileSync(p, "utf8");
const json = (body: unknown) => ({ ok: true, status: 200, text: async () => JSON.stringify(body) });
const gtx = (t: string) => json([[[t, "x"]]]);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("sentence splitting never cuts a word at a layout line break", () => {
  it("joins 希望我 / 们答应… into one sentence", () => {
    const raw = "他看着我们，心里很高兴，于是他说：希望我\n们答应他的请求，明天一起去公园玩。\n\n第二段很短。";
    const joined = joinSoftWraps(raw);
    expect(joined).toContain("希望我们答应");
    const spans = splitSentences(joined).map((s) => s.text);
    expect(spans).toEqual(["他看着我们，心里很高兴，于是他说：希望我们答应他的请求，明天一起去公园玩。", "第二段很短。"]);
    expect(splitSentences(joined)[1].paragraphIndex).toBe(1);
  });
  it("a line ending in a comma continues", () => {
    expect(joinSoftWraps("今天天气很好，\n我们去公园。")).toBe("今天天气很好，我们去公园。");
  });
  it("keeps verse, lyrics and short lines as they are", () => {
    const poem = "床前明月光\n疑是地上霜\n举头望明月\n低头思故乡";
    expect(joinSoftWraps(poem)).toBe(poem);
    expect(joinSoftWraps("第一句。\n第二句。")).toBe("第一句。\n第二句。");
  });
  it("ingestText removes soft wraps before splitting", () => {
    expect(read("src/lib/pipeline/ingest.ts")).toMatch(/rawText = joinSoftWraps\(rawText\)/);
  });
});

describe("Google mirrors are raced with a stagger and a 3.5 s timeout", () => {
  it("a slow first mirror does not hold the answer: the next one wins", async () => {
    const calls: string[] = [];
    const fetcher: Fetcher = async (url, signal) => {
      calls.push(url);
      if (url.includes("translate.googleapis.com")) {
        await new Promise((_, rej) => signal?.addEventListener("abort", () => rej(new Error("aborted"))));
      }
      return json(["xin chào"]);
    };
    const t0 = Date.now();
    const out = await translateViaMirrors("你好", fetcher, ["gtx", "clients5"], "vi", { hedgeMs: 30, timeoutMs: 2000 });
    expect(out).toBe("xin chào");
    expect(Date.now() - t0).toBeLessThan(500);
    expect(calls).toHaveLength(2);
  });
  it("a healthy first mirror answers alone (no extra traffic)", async () => {
    const calls: string[] = [];
    const fetcher: Fetcher = async (url) => (calls.push(url), gtx("chào"));
    expect(await translateViaMirrors("你好", fetcher, ["gtx", "clients5", "mobile"], "vi", { hedgeMs: 200 })).toBe("chào");
    await sleep(250);
    expect(calls).toHaveLength(1);
  });
  it("a failing mirror hands over at once, and every mirror failing gives null", async () => {
    const fail: Fetcher = async () => ({ ok: false, status: 429, text: async () => "" });
    const t0 = Date.now();
    expect(await translateViaMirrors("你好", fail, ["gtx", "clients5", "mobile"], "vi", { hedgeMs: 5000 })).toBeNull();
    expect(Date.now() - t0).toBeLessThan(300);
  });
  it("a hung mirror is aborted at the timeout", async () => {
    const hang: Fetcher = (_u, signal) => new Promise((_, rej) => signal?.addEventListener("abort", () => rej(new Error("aborted"))));
    const t0 = Date.now();
    expect(await translateViaMirrors("你好", hang, ["gtx"], "vi", { timeoutMs: 80 })).toBeNull();
    expect(Date.now() - t0).toBeLessThan(400);
  });
  it("the default per-request timeout is 3.5 s", () => {
    expect(read("src/lib/translation/google-shared.ts")).toMatch(/MIRROR_TIMEOUT_MS = 3500/);
  });
});

describe("paragraph translation falls back to single lines in parallel", () => {
  it("misaligned lines are retried one by one, concurrently", async () => {
    const items = ["一。", "二。", "三。", "四。", "五。"].map((text) => ({ text }));
    let inFlight = 0;
    let peak = 0;
    const out = await translateParagraphs(items, async (block, count) => {
      if (count > 1) return "[1] one"; // the block lost lines 2–5
      inFlight++;
      peak = Math.max(peak, inFlight);
      await sleep(20);
      inFlight--;
      return block.replace(/\[1\]\s*/, "") === "二。" ? "two" : `t:${block}`;
    }, { retrySize: 1 });
    expect(out.every(Boolean)).toBe(true);
    expect(out[0]).toBe("one");
    expect(out[1]).toBe("two");
    expect(peak).toBeGreaterThan(1);
  });
});

describe("blank translations are filled or offer a retry", () => {
  it("the first screen is translated first (6 sentences), then batches of 12", () => {
    const b = translationBatches(Array.from({ length: 30 }, (_, i) => i));
    expect(b.map((x) => x.length)).toEqual([6, 12, 12]);
    expect(b[0][0]).toBe(0);
  });

  const sentence = (id: string, text: string): ContentSentence => ({
    id,
    contentId: "c-q",
    seqIndex: 0,
    paragraphIndex: 0,
    rawText: text,
    startChar: 0,
    endChar: text.length,
    startMs: null,
    endMs: null,
    tokens: [],
    pinyinText: "",
    viTranslation: null,
  });

  it("a sentence nobody could translate is marked failed (retry), a translated one is cleared", async () => {
    const llm = {
      id: "test",
      translate: async (req: { items: Array<{ id: string; text: string }> }) => ({
        provider: "google",
        translations: req.items.filter((i) => i.text.startsWith("好")).map((i) => ({ id: i.id, vi: "tốt" })),
      }),
      disambiguate: async () => ({ choices: [], provider: "none" }),
      explainGrammar: async () => ({ provider: "none" }),
    } as unknown as ILLMProvider;
    const a = sentence("q-ok", "好的谢谢你朋友。");
    const b = sentence("q-bad", "没有翻译的句子。");
    await getRepository().putSentences([a, b]);
    const done = await hydrateTranslations([a, b], llm);
    expect(done.map((s) => s.id)).toEqual(["q-ok"]);
    const by = useTxStatus.getState().by;
    expect(by["q-ok"]).toBeUndefined();
    expect(by["q-bad"]).toBe("failed");
  });

  it("rows show a shimmer while translating and ↻ Retry translation when it failed", () => {
    const src = read("src/components/sentence/InteractiveChineseSentence.tsx");
    expect(src).toMatch(/tx-shimmer/);
    expect(src).toMatch(/Retry translation/);
    expect(src).toMatch(/retryTranslations\(\[sentence\]\)/);
    expect(read("src/app/globals.css")).toMatch(/@keyframes tx-shimmer/);
  });

  it("an interrupted 'processing' item is no longer left untranslated forever", () => {
    expect(read("src/lib/pipeline/run.ts")).toMatch(/STALE_PROCESSING_MS/);
  });

  it("SAVED and SPEAKING translate only the lines behind saved items", () => {
    expect(read("src/components/save/SaveView.tsx")).toMatch(/hydrateSavedSentences\(itemSourceSentences\(items, map\)/);
    expect(read("src/components/practice/PracticeView.tsx")).toMatch(/hydrateSavedSentences\(itemSourceSentences\(/);
  });
});

describe("floating music mini player", () => {
  it("clamps inside the viewport with an 8px margin", () => {
    const size = { w: 228, h: 300 };
    const view = { w: 1280, h: 800 };
    expect(clampPos({ x: -50, y: -50 }, size, view)).toEqual({ x: 8, y: 8 });
    expect(clampPos({ x: 5000, y: 5000 }, size, view)).toEqual({ x: 1280 - 228 - 8, y: 800 - 300 - 8 });
    expect(clampPos({ x: 300, y: 200 }, size, view)).toEqual({ x: 300, y: 200 });
  });
  it("starts bottom-right, drags by its header, remembers its spot and collapses", () => {
    const src = read("src/components/shell/YouTubeBgm.tsx");
    expect(src).toMatch(/\$\{NS\}_bgm_pos/);
    expect(src).not.toMatch(/fixed bottom-3 left-3/);
    expect(src).toMatch(/w-\[228px\]/);
    expect(src).toMatch(/bg-\[color-mix\(in_srgb,var\(--accent-alt\)_35%,#FFFDF9\)\]/);
    expect(src).toMatch(/cursor-grab/);
    expect(src).toMatch(/bgm-collapse/);
    expect(read("src/lib/hooks/useFloatingPosition.ts")).toMatch(/localStorage\.setItem\(key/);
  });
});

describe("NEW TEXT bar", () => {
  it("has no sample story button any more", () => {
    const src = read("src/components/text/TextStudio.tsx");
    expect(src).not.toMatch(/Load Sample Story|Dùng bài mẫu|SAMPLE_TEXT/);
    for (const f of fs.readdirSync("src/i18n/locales")) expect(read(`src/i18n/locales/${f}`)).not.toMatch(/Load Sample Story/);
  });
});
