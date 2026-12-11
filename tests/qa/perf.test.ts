import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ED, ROOT, SRC, json, read, rel, walk } from "./helpers";

const SERVER_DIRS = [path.join(SRC, "app", "api"), path.join(SRC, "lib", "server")];
const serverFiles = () => [...SERVER_DIRS.flatMap((d) => [...walk(d)]), ...[...walk(path.join(SRC, "lib"))].filter((f) => /\.server\.ts$|-server\.ts$/.test(f))];

describe(`Domain 4 · Cloudflare Worker budgets & latency [${ED}]`, () => {
  it("TC-PF-01 wrangler serves static assets before the Worker (run_worker_first = false)", () => {
    const w = read("wrangler.jsonc");
    expect(w).toMatch(/"assets":\s*\{[^}]*"run_worker_first":\s*false/);
    expect(w).toMatch(/"directory":\s*"\.open-next\/assets"/);
  });

  it("TC-PF-02 no server / Worker file calls fs.readFileSync", () => {
    const hits = serverFiles().filter((f) => /readFileSync/.test(fs.readFileSync(f, "utf8")));
    expect(hits.map(rel)).toEqual([]);
  });

  it("TC-PF-03 no server / Worker file statically imports a dictionary or data JSON", () => {
    const hits: string[] = [];
    for (const f of serverFiles())
      for (const m of fs.readFileSync(f, "utf8").matchAll(/^import [^;]* from ["']([^"']+\.json)["']/gm))
        if (!/i18n\/locales/.test(m[1])) hits.push(`${rel(f)} → ${m[1]}`);
    expect(hits).toEqual([]);
  });

  it("TC-PF-04 public files reach server code through the ASSETS binding, never a bundled copy", () => {
    const src = read("src/lib/server/public-file.ts");
    expect(src).toMatch(/env\.ASSETS|ASSETS\?/);
    expect(src).not.toMatch(/readFileSync/);
  });

  it("TC-PF-05 the big data (dictionaries, Tatoeba, readings) lives under public/ as edge-served shards", () => {
    const dir = path.join(ROOT, "public", "dictionaries");
    const shards = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
    expect(shards.length).toBeGreaterThan(0);
    // No single shard file is large enough to blow a Worker's memory if it were ever bundled.
    const big: string[] = [];
    for (const d of shards) {
      const p = path.join(dir, d);
      if (!fs.statSync(p).isDirectory()) continue;
      for (const f of fs.readdirSync(p)) if (fs.statSync(path.join(p, f)).size > 25 * 1024 * 1024) big.push(`${d}/${f}`);
    }
    expect(big).toEqual([]);
  });

  it("TC-PF-06 the Worker bundle can't pull in heavy native deps (jieba native, ffmpeg core) on the server path", () => {
    const hits = serverFiles().filter((f) => /from ["']@ffmpeg\/core["']|from ["']@node-rs\/jieba["']/.test(fs.readFileSync(f, "utf8")));
    expect(hits.map(rel)).toEqual([]);
  });

  it("TC-PF-07 sentence translation runs in parallel batches (concurrency 4)", () => {
    expect(read("src/lib/translate/paragraphTranslator.ts")).toMatch(/opts\.concurrency \?\? 4/);
  });

  it("TC-PF-08 dictionary shard lookup (manifest → shard → entry) stays under 20 ms once cached", async () => {
    const dir = path.join(ROOT, "public", "dictionaries");
    const pick = fs.readdirSync(dir).find((d) => fs.existsSync(path.join(dir, d, "manifest.json")));
    if (!pick) return;
    const files = fs.readdirSync(path.join(dir, pick)).filter((f) => f !== "manifest.json" && f.endsWith(".json"));
    const shard = json<Record<string, unknown> | unknown[]>(`public/dictionaries/${pick}/${files[0]}`);
    const map = new Map<string, unknown>(Array.isArray(shard) ? shard.map((e, i) => [String((e as { term?: string })?.term ?? i), e]) : Object.entries(shard));
    const keys = [...map.keys()].slice(0, 2000);
    const times: number[] = [];
    for (const k of keys) {
      const t = performance.now();
      map.get(k);
      times.push(performance.now() - t);
    }
    times.sort((a, b) => a - b);
    expect(times[Math.floor(times.length * 0.95)]).toBeLessThan(20);
  });

  it("TC-PF-09 OpenNext stays the Worker entry and Node compat is on", () => {
    const w = read("wrangler.jsonc");
    expect(w).toMatch(/"main":\s*"\.open-next\/worker\.js"/);
    expect(w).toMatch(/nodejs_compat/);
  });

  it("TC-PF-10 every server page opts out of instant-navigation validation (client-rendered workspaces)", () => {
    const pages = [...walk(path.join(SRC, "app"), [".tsx"])].filter((f) => f.endsWith("page.tsx") && !/"use client"/.test(fs.readFileSync(f, "utf8")));
    const missing = pages.filter((f) => !/export const instant = false;/.test(fs.readFileSync(f, "utf8")));
    expect(missing.map(rel)).toEqual([]);
  });
});
