import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/*
 * Instant Tatoeba examples: the sidebar's first answer comes from local shards only (own corpus,
 * then the cmn–eng pivot, then per-character), the pivot's English is swapped for a cached
 * translation, and the live route is never on the first-paint path.
 */

const PUB = path.join(process.cwd(), "public");
const calls: string[] = [];
let translateBody: (sentences: string[]) => Array<string | null> = (s) => s.map((z) => `VI:${z}`);

function fakeFetch(url: string, init?: RequestInit) {
  calls.push(url);
  if (url.startsWith("/dictionaries/")) {
    const f = path.join(PUB, url);
    if (!fs.existsSync(f)) return Promise.resolve(new Response("nope", { status: 404 }));
    return Promise.resolve(new Response(fs.readFileSync(f), { status: 200, headers: { "content-type": "application/json" } }));
  }
  if (url === "/api/translate") {
    const { sentences } = JSON.parse(String(init?.body)) as { sentences: string[] };
    return Promise.resolve(Response.json({ translations: translateBody(sentences) }));
  }
  if (url.startsWith("/api/dictionary/examples")) return Promise.resolve(Response.json({ examples: [] }));
  return Promise.reject(new Error(`unexpected ${url}`));
}

async function client(ws: "vi" | "en" = "vi") {
  vi.resetModules();
  (await import("@/lib/workspace/workspace")).__setActiveWorkspaceForTest(ws);
  return import("@/lib/dictionary/examples-client");
}

beforeEach(() => {
  calls.length = 0;
  translateBody = (s) => s.map((z) => `VI:${z}`);
  vi.stubGlobal("fetch", vi.fn(fakeFetch));
});
afterEach(() => vi.unstubAllGlobals());

describe("instant Tatoeba examples", () => {
  it("answers 甜筒 locally from the pivot corpus, without the live route", async () => {
    const c = await client();
    const t0 = performance.now();
    const list = await c.localExamples("甜筒");
    const ms = performance.now() - t0;
    expect(list.map((e) => e.zh)).toContain("珍想要一个冰淇淋甜筒。");
    expect(list.every((e) => e.pivot === "en")).toBe(true);
    expect(calls.some((u) => u.startsWith("/api/"))).toBe(false);
    // Second lookup in the same shard is memory-only.
    const t1 = performance.now();
    await c.localExamples("甜");
    expect(performance.now() - t1).toBeLessThan(50);
    expect(ms).toBeLessThan(2000);
  });

  it("keeps the workspace's own sentences first and only tops up from the pivot", async () => {
    const c = await client();
    const own = await c.bundledExamples("我");
    expect(own.length).toBeGreaterThanOrEqual(3);
    const local = await c.localExamples("我");
    expect(local.some((e) => e.pivot)).toBe(false);
  });

  it("translates pivot lines in one batched request and caches them", async () => {
    const c = await client();
    const list = (await c.localExamples("甜筒")).slice(0, 3);
    const tr = await c.translatePivot(list);
    expect(tr[0].vi).toBe(`VI:${tr[0].zh}`);
    expect(tr[0].viFrom).toBe("mt");
    expect(tr[0].pivot).toBeUndefined();
    expect(calls.filter((u) => u === "/api/translate")).toHaveLength(1);
    await c.translatePivot(list);
    expect(calls.filter((u) => u === "/api/translate")).toHaveLength(1);
  });

  it("keeps the English line when translation is unavailable", async () => {
    translateBody = (s) => s.map(() => null);
    const c = await client();
    // A word whose pivot sentences no earlier test translated (the translation cache persists).
    const list = (await c.localExamples("冰淇淋")).filter((e) => !e.zh.includes("甜筒")).slice(0, 1);
    expect(list).toHaveLength(1);
    const tr = await c.translatePivot(list);
    expect(tr[0].pivot).toBe("en");
    expect(tr[0].vi).toBe(list[0].vi);
  });

  it("falls back to sentences with the word's characters, locally", async () => {
    const c = await client();
    const term = "筒甜"; // no sentence has it
    expect(await c.localExamples(term)).toHaveLength(0);
    const byChar = await c.characterExamples(term);
    expect(byChar.length).toBe(3);
    expect(byChar.every((e) => e.zh.includes("甜") || e.zh.includes("筒"))).toBe(true);
    expect(calls.some((u) => u.startsWith("/api/"))).toBe(false);
  });

  it("falls back to the word's sub-words before single characters", async () => {
    const c = await client();
    const { list, parts } = await c.partExamples("蛋卷冰淇淋");
    expect(parts).toEqual(["冰淇淋"]);
    expect(list.length).toBeGreaterThan(0);
    expect(list.every((e) => e.zh.includes("冰淇淋"))).toBe(true);
    expect((await c.partExamples("柠檬水")).parts).toContain("柠檬");
  });

  it("uses no pivot in the English workspace", async () => {
    const c = await client("en");
    await c.localExamples("甜筒");
    expect(calls.every((u) => u.startsWith("/dictionaries/tatoeba-zh-en/"))).toBe(true);
  });
});
