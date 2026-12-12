"use client";
import { EDITION } from "@/config/appEdition";
import { type DBSchema, type IDBPDatabase, openDB } from "idb";
import { DB_NAMES } from "../storage/migrate";
import { getCachedTranslation, putCachedTranslation } from "../translation/cache";
import { activeWorkspace, MONO_WS } from "../workspace/workspace";
import { dedupeExamples, type ExampleSentence, type ExamplesManifest, type ExamplesShard, hanChars, rankExamples, shardOf } from "./examples";

/*
 * Client side of the Tatoeba examples (see examples.ts). Everything the sidebar shows first is local:
 *
 *   1. the workspace's own bundled pairs (cmn–vie, cmn–ja, …);
 *   2. the pivot: the bundled cmn–eng corpus (~15k sentences), used when (1) has fewer than three.
 *      The English line shows at once and is swapped for the workspace language as soon as
 *      /api/translate answers (cached per sentence in IndexedDB, so it is instant next time);
 *   3. no exact hit anywhere: sentences with the word's characters, from (1)+(2).
 *
 * The live Tatoeba route only runs in the background to add more, never in front of the learner.
 * Shards are cached in memory and in IndexedDB (keyed by manifest version) and prefetched in idle
 * time, so after the first visit no lookup touches the network.
 */

/** Bundled Tatoeba pairs of the active workspace. Workspaces without a bundle 404 and use the pivot. */
export const EXAMPLES_BASE_URL = `/dictionaries/tatoeba-${EDITION.target}-${activeWorkspace()}`;
/** The cmn–eng corpus every other workspace falls back to (none for en, or the monolingual zh workspace). */
export const PIVOT_BASE_URL = `/dictionaries/tatoeba-${EDITION.target}-en`;
const pivotOn = () => {
  const ws = activeWorkspace();
  return ws !== "en" && ws !== MONO_WS;
};
const LIVE_TTL_MS = 14 * 24 * 3600 * 1000;
const WANT = 3;

interface ExamplesDB extends DBSchema {
  shards: { key: string; value: ExamplesShard };
  live: { key: string; value: { at: number; examples: ExampleSentence[] } };
}

let dbp: Promise<IDBPDatabase<ExamplesDB> | null> | null = null;
const db = () =>
  (dbp ??=
    typeof indexedDB === "undefined"
      ? Promise.resolve(null)
      : openDB<ExamplesDB>(DB_NAMES.examples, 1, {
          upgrade(d) {
            d.createObjectStore("shards");
            d.createObjectStore("live");
          },
        }).catch(() => null));

const manifests = new Map<string, Promise<ExamplesManifest | null>>();
function manifest(base: string): Promise<ExamplesManifest | null> {
  let p = manifests.get(base);
  if (!p) {
    p = fetch(`${base}/manifest.json`)
      .then((r) => (r.ok ? (r.json() as Promise<ExamplesManifest>) : null))
      .catch(() => {
        manifests.delete(base);
        return null;
      });
    manifests.set(base, p);
  }
  return p;
}

const shardMem = new Map<string, Promise<ExamplesShard | null>>();
function shard(base: string, m: ExamplesManifest, i: number): Promise<ExamplesShard | null> {
  // The vi corpus keeps its pre-pivot cache keys (version:index); other bases are namespaced.
  const key = base === EXAMPLES_BASE_URL ? `${m.version}:${i}` : `${base}|${m.version}:${i}`;
  let p = shardMem.get(key);
  if (!p) {
    p = (async () => {
      const d = await db();
      const hit = await d?.get("shards", key).catch(() => undefined);
      if (hit) return hit;
      const res = await fetch(`${base}/shard_${String(i).padStart(2, "0")}.json`);
      if (!res.ok) throw new Error(`shard ${i}: ${res.status}`);
      const s = (await res.json()) as ExamplesShard;
      void d?.put("shards", s, key).catch(() => undefined);
      return s;
    })().catch(() => {
      shardMem.delete(key);
      return null;
    });
    shardMem.set(key, p);
  }
  return p;
}

/**
 * Sentences of one corpus containing `term`. The capped corpora (cmn–eng and the other small ones)
 * file a sentence only under the characters it is among the shortest examples for, so the shards
 * of every character of the term are read: the rarest character is the one that has it (甜筒 is
 * filed under 筒, not 甜). Uncapped corpora answer from any of them; the union costs nothing more.
 */
async function fromCorpus(base: string, term: string): Promise<ExampleSentence[]> {
  const m = await manifest(base);
  const idx = new Set(hanChars(term).map((c) => shardOf(c, m?.shardCount ?? 1)));
  if (!m || !idx.size) return [];
  const shards = await Promise.all([...idx].map((i) => shard(base, m, i)));
  return rankExamples(shards.flatMap((s) => s?.entries ?? []), term);
}

/** Bundled sentences of the workspace's own corpus containing `term`, ranked. */
export function bundledExamples(term: string): Promise<ExampleSentence[]> {
  return fromCorpus(EXAMPLES_BASE_URL, term);
}

/** Pivot (cmn–eng) sentences containing `term`, marked `pivot: "en"` (the line is English until translated). */
async function pivotExamples(term: string): Promise<ExampleSentence[]> {
  if (!pivotOn()) return [];
  return (await fromCorpus(PIVOT_BASE_URL, term)).map((e) => ({ ...e, pivot: "en" as const }));
}

/**
 * Every local example for `term`: the workspace corpus, topped up from the pivot when it has
 * fewer than `want`. No network beyond the (cached, prefetched) shard files.
 */
export async function localExamples(term: string, want = WANT): Promise<ExampleSentence[]> {
  const [own, pivot] = await Promise.all([bundledExamples(term), pivotOn() ? pivotExamples(term) : Promise.resolve([])]);
  if (own.length >= want) return own;
  const known = new Set(own.map((e) => e.zh));
  return rankExamples(dedupeExamples([...own, ...pivot.filter((e) => !known.has(e.zh))]), term);
}

// ── Prefetch ───────────────────────────────────────────────────────────────────────────────

type Idle = (cb: () => void, opts?: { timeout: number }) => number;
const idle: Idle = (cb, opts) =>
  typeof window !== "undefined" && "requestIdleCallback" in window ? (window as unknown as { requestIdleCallback: Idle }).requestIdleCallback(cb, opts) : (setTimeout(cb, 50) as unknown as number);

let prefetched = false;
/**
 * Workspace mount: fetch both manifests now, then every shard one at a time in idle time (skipped
 * on Data Saver). Shards land in IndexedDB, so this happens once per corpus version.
 */
export function preloadExamples() {
  const bases = pivotOn() ? [EXAMPLES_BASE_URL, PIVOT_BASE_URL] : [EXAMPLES_BASE_URL];
  for (const b of bases) void manifest(b);
  if (prefetched || typeof window === "undefined") return;
  prefetched = true;
  const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return;
  void (async () => {
    for (const b of bases) {
      const m = await manifest(b);
      for (let i = 0; m && i < m.shardCount; i++) {
        await new Promise<void>((r) => idle(() => r(), { timeout: 4000 }));
        await shard(b, m, i);
      }
    }
  })();
}

/** Warm the shards a word's examples (and its per-character fallback) will read. */
export function warmExamples(term: string) {
  const bases = pivotOn() ? [EXAMPLES_BASE_URL, PIVOT_BASE_URL] : [EXAMPLES_BASE_URL];
  for (const b of bases)
    void manifest(b).then((m) => {
      if (m) for (const c of new Set(term)) void shard(b, m, shardOf(c, m.shardCount));
    });
}

// ── Pivot translation ──────────────────────────────────────────────────────────────────────

const trMem = new Map<string, Promise<string | null>>();
let trQueue: Array<{ zh: string; resolve: (v: string | null) => void }> = [];
let trTimer: ReturnType<typeof setTimeout> | null = null;

async function flushTranslations() {
  trTimer = null;
  const batch = trQueue.splice(0, 40);
  if (trQueue.length) trTimer = setTimeout(() => void flushTranslations(), 0);
  if (!batch.length) return;
  const ws = activeWorkspace();
  try {
    const res = await fetch("/api/translate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sentences: batch.map((b) => b.zh), targetLang: ws, contextTitle: "Tatoeba example sentences" }),
      signal: AbortSignal.timeout(12_000),
    });
    const json = (await res.json()) as { translations?: Array<string | null> };
    batch.forEach((b, i) => {
      const t = json.translations?.[i]?.trim() || null;
      if (t) void putCachedTranslation(b.zh, t, "tatoeba-mt");
      else trMem.delete(b.zh);
      b.resolve(t);
    });
  } catch {
    for (const b of batch) {
      trMem.delete(b.zh);
      b.resolve(null);
    }
  }
}

/** The workspace-language line for a Chinese sentence: translation cache first, else /api/translate (batched). */
function translateLine(zh: string): Promise<string | null> {
  let p = trMem.get(zh);
  if (!p) {
    p = getCachedTranslation(zh).then(
      (hit) =>
        hit?.vi ??
        new Promise<string | null>((resolve) => {
          trQueue.push({ zh, resolve });
          trTimer ??= setTimeout(() => void flushTranslations(), 20);
        }),
    );
    trMem.set(zh, p);
  }
  return p;
}

/**
 * Translate the pivot lines among `list` into the workspace language. Resolves with the updated
 * list (pivot lines that could not be translated keep their English, still marked `pivot`).
 */
export async function translatePivot(list: ExampleSentence[]): Promise<ExampleSentence[]> {
  if (!list.some((e) => e.pivot)) return list;
  return Promise.all(
    list.map(async (e) => {
      if (!e.pivot) return e;
      const vi = await translateLine(e.zh);
      return vi ? { ...e, vi, viFrom: "mt" as const, pivot: undefined } : e;
    }),
  );
}

// ── Live route (background only) ───────────────────────────────────────────────────────────

const liveMem = new Map<string, Promise<ExampleSentence[]>>();
/** Live Tatoeba sentences from /api/dictionary/examples (cached). */
export function liveExamples(term: string): Promise<ExampleSentence[]> {
  let p = liveMem.get(term);
  if (!p) {
    p = (async () => {
      const d = await db();
      const hit = await d?.get("live", term).catch(() => undefined);
      if (hit && Date.now() - hit.at < LIVE_TTL_MS) return hit.examples;
      // Hard cap so a stuck upstream never holds the request open.
      const res = await fetch(`/api/dictionary/examples?term=${encodeURIComponent(term)}&lang=${activeWorkspace()}`, { signal: AbortSignal.timeout(3500) });
      if (!res.ok) throw new Error(String(res.status));
      const { examples } = (await res.json()) as { examples: ExampleSentence[] };
      // Empty answers are remembered too (for a day), so a word Tatoeba lacks is not re-asked on every click.
      void d?.put("live", { at: examples.length ? Date.now() : Date.now() - LIVE_TTL_MS + 24 * 3600 * 1000, examples }, term).catch(() => undefined);
      return examples;
    })().catch(() => {
      liveMem.delete(term);
      return [];
    });
    liveMem.set(term, p);
  }
  return p;
}

/** Examples for a word: local first; live ones are added when there are fewer than `want`. */
export async function getExamples(term: string, want = WANT): Promise<ExampleSentence[]> {
  const local = await localExamples(term, want);
  if (local.length >= want) return local;
  const live = await liveExamples(term);
  return rankExamples(dedupeExamples([...local, ...live]), term);
}

/**
 * Fallback for a word with no example of its own: sentences with its parts, longest first. The
 * sub-words are tried before single characters (蛋卷冰淇淋 → 冰淇淋, 柠檬水 → 柠檬), and each part
 * of the first length that has any takes a turn, shortest sentences first. Local corpora only.
 */
export async function partExamples(term: string, want = WANT): Promise<{ list: ExampleSentence[]; parts: string[] }> {
  const chars = hanChars(term);
  if (chars.length < 2) return { list: [], parts: [] };
  for (let len = chars.length - 1; len >= 1; len--) {
    const parts = [...new Set(Array.from({ length: chars.length - len + 1 }, (_, k) => chars.slice(k, k + len).join("")))];
    const found = (await Promise.all(parts.map(async (part) => ({ part, list: (await localExamples(part)).sort((a, b) => a.zh.length - b.zh.length) })))).filter((x) => x.list.length);
    if (!found.length) continue;
    const out: ExampleSentence[] = [];
    for (let i = 0; out.length < want && found.some((x) => x.list[i]); i++)
      for (const { list } of found) if (list[i] && out.length < want && !out.some((o) => o.zh === list[i].zh)) out.push(list[i]);
    return { list: out, parts: found.map((x) => x.part).filter((part) => out.some((e) => e.zh.includes(part))) };
  }
  return { list: [], parts: [] };
}

/** The sentences of `partExamples` (kept for callers that only need the list). */
export async function characterExamples(term: string, want = WANT): Promise<ExampleSentence[]> {
  return (await partExamples(term, want)).list;
}

/** Test hook. */
export function _resetExamplesClient() {
  manifests.clear();
  shardMem.clear();
  liveMem.clear();
  trMem.clear();
  trQueue = [];
  prefetched = false;
}
