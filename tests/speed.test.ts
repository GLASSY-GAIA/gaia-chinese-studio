import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { CoreDictionary } from "@/lib/dictionary/core";
import { lookupCoreTerms } from "@/lib/dictionary/core-server";
import { DictionaryLookup } from "@/lib/dictionary/lookup";
import { DictionaryStore } from "@/lib/dictionary/store";
import { setHskData } from "@/lib/nlp/hsk";
import { splitSentences } from "@/lib/nlp/text";
import { createLimiter, runIngestion, subscribeContentUpdates } from "@/lib/pipeline/run";
import { MockLLMProvider } from "@/lib/providers/llm/mock";
import type { ILLMProvider, TranslateRequest } from "@/lib/providers/llm/types";
import { getRepository } from "@/lib/storage/repository";
import type { ContentItem } from "@/lib/types/domain";
import { NativeSegmenter } from "./helpers";

const DIR = path.join(__dirname, "..", "public", "dictionaries", "zh-vi-core");
const fsFetcher = async (url: string) => JSON.parse(fs.readFileSync(path.join(DIR, url.split("/").pop()!.split("?")[0]), "utf8"));

beforeAll(() => setHskData(JSON.parse(fs.readFileSync("public/data/hsk.json", "utf8"))));
afterEach(() => vi.unstubAllGlobals());

describe("zh-vi-core fast path (/api/dict)", () => {
  it("answers exactly what the shards answer, aliases included, without downloading shards first", async () => {
    const calls: string[][] = [];
    vi.stubGlobal("fetch", async (_url: string, init: RequestInit) => {
      const { keys } = JSON.parse(String(init.body));
      calls.push(keys);
      return new Response(JSON.stringify(await lookupCoreTerms(keys)));
    });
    const shardsFetched: string[] = [];
    const remote = new CoreDictionary(async (u) => (u.includes("shard_") && shardsFetched.push(u), fsFetcher(u)), "/dictionaries/zh-vi-core", false, "/api/dict");
    const local = new CoreDictionary(fsFetcher, "/dictionaries/zh-vi-core", false);
    const words = ["认为", "認為", "一举两得", "咖啡馆", "都", "不存在的词语", "彩虹"];
    const before = shardsFetched.length;
    const [a, b] = await Promise.all([remote.getTerms(words), local.getTerms(words)]);
    expect(before).toBe(0);
    expect(calls.length).toBe(1);
    expect([...a.entries()]).toEqual([...b.entries()]);
    expect(await remote.getMeta("認為")).toEqual(await local.getMeta("認為"));
  });

  it("falls back to downloading shards when the endpoint fails", async () => {
    vi.stubGlobal("fetch", async () => new Response("no", { status: 503 }));
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const core = new CoreDictionary(fsFetcher, "/dictionaries/zh-vi-core", false, "/api/dict");
    const got = await core.getTerms(["认为"]);
    expect(got.get("认为")?.length).toBeGreaterThan(0);
  });
});

describe("progressive ingestion", () => {
  it("saves every sentence before any translation returns, then fills translations in parallel", async () => {
    const core = new CoreDictionary(fsFetcher, "/dictionaries/zh-vi-core", false);
    const lexicon = new DictionaryLookup(new DictionaryStore("test-speed"), core);
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    let inFlight = 0;
    let maxInFlight = 0;
    const mock = new MockLLMProvider();
    const llm: ILLMProvider = {
      id: "slow",
      async translate(req: TranslateRequest) {
        inFlight++;
        maxInFlight = Math.max(maxInFlight, inFlight);
        await gate;
        inFlight--;
        return { provider: "slow", translations: req.items.map((i) => ({ id: i.id, vi: `vi:${i.text}` })) };
      },
      disambiguate: (r) => mock.disambiguate(r),
      explainGrammar: (r) => mock.explainGrammar(r),
    };
    const text = Array.from({ length: 30 }, (_, i) => `我今天在咖啡馆看了第${i + 1}本书。`).join("");
    const spans = splitSentences(text);
    const now = new Date().toISOString();
    const item: ContentItem = {
      id: "speed-1", userId: null, type: "text", title: "t", rawText: text, mediaUrl: null, durationMs: null, hskEstimate: null,
      progressCursor: 0, sentenceCount: spans.length, status: "processing", processedSentences: 0, createdAt: now, updatedAt: now,
    };
    await getRepository().putContent(item);
    const events: string[] = [];
    const unsub = subscribeContentUpdates((id) => events.push(id));
    const done = runIngestion(item, spans, { deps: { segmenter: new NativeSegmenter(), lexicon, llm }, firstChunk: 3, chunk: 24 });

    // Reading is complete while every translation is still pending.
    await vi.waitFor(async () => expect((await getRepository().getContent(item.id))?.processedSentences).toBe(spans.length));
    const readable = await getRepository().getSentences(item.id);
    expect(readable).toHaveLength(spans.length);
    expect(readable.every((s) => s.tokens.length > 0 && s.viTranslation === null)).toBe(true);
    expect((await getRepository().getContent(item.id))?.status).toBe("processing");
    expect(maxInFlight).toBeGreaterThan(1);

    release();
    const final = await done;
    unsub();
    expect(final.status).toBe("ready");
    const translated = await getRepository().getSentences(item.id);
    expect(translated.every((s) => s.viTranslation === `vi:${s.rawText}` && s.viTranslationSource === "slow")).toBe(true);
    expect(events.length).toBeGreaterThan(2);
  });

  it("limiter never runs more than n tasks", async () => {
    const limit = createLimiter(2);
    let cur = 0;
    let max = 0;
    await Promise.all(
      Array.from({ length: 7 }, () =>
        limit(async () => {
          max = Math.max(max, ++cur);
          await new Promise((r) => setTimeout(r, 5));
          cur--;
        }),
      ),
    );
    expect(max).toBe(2);
  });
});
