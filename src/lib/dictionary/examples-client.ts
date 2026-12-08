"use client";
import { EDITION } from "@/config/appEdition";
import { type DBSchema, type IDBPDatabase, openDB } from "idb";
import { DB_NAMES } from "../storage/migrate";
import { activeWorkspace } from "../workspace/workspace";
import { dedupeExamples, type ExampleSentence, type ExamplesManifest, type ExamplesShard, rankExamples, shardOf } from "./examples";

/*
 * Client side of the Tatoeba examples (see examples.ts): bundled shards first, the live route
 * when the corpus has fewer than `want` sentences. Shards and live answers are cached in memory
 * and in IndexedDB (shards keyed by manifest version, live answers for 14 days).
 */

/** Bundled Tatoeba pairs of the active workspace: cmn–vie, cmn–eng, cmn–jpn, cmn–kor or cmn–fra. */
// Japanese/Korean apps ship no bundled pairs yet: every lookup goes live.
export const EXAMPLES_BASE_URL = `/dictionaries/tatoeba-${EDITION.target}-${activeWorkspace()}`;
/**
 * Workspaces that ship bundled pairs (public/dictionaries/tatoeba-<target>-<ws>; tests/qa-matrix.test.ts keeps
 * this in step with the folders). Others go live at once instead of requesting a manifest that 404s on every load.
 */
export const BUNDLED_EXAMPLES: ReadonlySet<string> = new Set(EDITION.target === "zh" ? ["ar", "da", "de", "en", "es", "fr", "hi", "it", "ja", "ko", "pt", "ru", "tl", "vi", "zh"] : []);
const LIVE_TTL_MS = 14 * 24 * 3600 * 1000;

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

let manifestP: Promise<ExamplesManifest | null> | null = null;
const manifest = () =>
  (manifestP ??= !BUNDLED_EXAMPLES.has(activeWorkspace())
    ? Promise.resolve(null)
    : fetch(`${EXAMPLES_BASE_URL}/manifest.json`)
        .then((r) => (r.ok ? (r.json() as Promise<ExamplesManifest>) : null))
        .catch(() => {
          manifestP = null;
          return null;
        }));

/** Fetch the manifest early (on workspace mount) so the first word click only needs its shard. */
export function preloadExamples() {
  void manifest();
}

const shardMem = new Map<string, Promise<ExamplesShard | null>>();
function shard(m: ExamplesManifest, i: number): Promise<ExamplesShard | null> {
  const key = `${m.version}:${i}`;
  let p = shardMem.get(key);
  if (!p) {
    p = (async () => {
      const d = await db();
      const hit = await d?.get("shards", key).catch(() => undefined);
      if (hit) return hit;
      const res = await fetch(`${EXAMPLES_BASE_URL}/shard_${String(i).padStart(2, "0")}.json`);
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

/** Bundled sentences containing `term`, ranked. */
export async function bundledExamples(term: string): Promise<ExampleSentence[]> {
  const first = [...term][0];
  const m = await manifest();
  if (!first || !m) return [];
  const s = await shard(m, shardOf(first, m.shardCount));
  return rankExamples(s?.entries ?? [], term);
}

const liveMem = new Map<string, Promise<ExampleSentence[]>>();
/** Live Tatoeba sentences from /api/dictionary/examples (cached). */
export function liveExamples(term: string): Promise<ExampleSentence[]> {
  let p = liveMem.get(term);
  if (!p) {
    p = (async () => {
      const d = await db();
      const hit = await d?.get("live", term).catch(() => undefined);
      if (hit && Date.now() - hit.at < LIVE_TTL_MS) return hit.examples;
      // Hard cap so a stuck upstream never holds the request open; the UI stops waiting after 2.5 s (see LIVE_WAIT_MS).
      const res = await fetch(`/api/dictionary/examples?term=${encodeURIComponent(term)}&lang=${activeWorkspace()}`, { signal: AbortSignal.timeout(3500) });
      if (!res.ok) throw new Error(String(res.status));
      const { examples } = (await res.json()) as { examples: ExampleSentence[] };
      void d?.put("live", { at: Date.now(), examples }, term).catch(() => undefined);
      return examples;
    })().catch(() => {
      liveMem.delete(term);
      return [];
    });
    liveMem.set(term, p);
  }
  return p;
}

/** Examples for a word: bundled first; live ones are added when the corpus has fewer than `want`. */
export async function getExamples(term: string, want = 3): Promise<ExampleSentence[]> {
  const local = await bundledExamples(term);
  if (local.length >= want) return local;
  const live = await liveExamples(term);
  return rankExamples(dedupeExamples([...local, ...live]), term);
}

/** How long the sidebar waits for live examples before showing what it has (the answer still lands later). */
export const LIVE_WAIT_MS = 2500;

/** Resolves with the live answer, or with null after `ms` (the request keeps going and stays cached). */
export function liveExamplesWithin(term: string, ms = LIVE_WAIT_MS): Promise<ExampleSentence[] | null> {
  return Promise.race([liveExamples(term), new Promise<null>((r) => setTimeout(() => r(null), ms))]);
}

/**
 * Character-level fallback for a rare word with no example of its own: up to 3 short sentences
 * containing one of its characters (bundled first, live if needed).
 */
export async function characterExamples(term: string, want = 3): Promise<ExampleSentence[]> {
  const chars = [...new Set([...term].filter((c) => /\p{Script=Han}/u.test(c)))];
  if (chars.length < 2) return [];
  const per = await Promise.all(chars.map(async (c) => ({ c, list: await bundledExamples(c) })));
  const pick = (lists: Array<{ c: string; list: ExampleSentence[] }>) => {
    const out: ExampleSentence[] = [];
    // Round-robin so each character gets a turn, shortest sentences first.
    const sorted = lists.map((x) => [...x.list].sort((a, b) => a.zh.length - b.zh.length));
    for (let i = 0; out.length < want && sorted.some((l) => l[i]); i++) for (const l of sorted) if (l[i] && out.length < want && !out.some((o) => o.zh === l[i].zh)) out.push(l[i]);
    return out;
  };
  const local = pick(per);
  if (local.length >= want) return local;
  const live = await Promise.all(chars.map(async (c) => ({ c, list: (await liveExamplesWithin(c)) ?? [] })));
  return pick(per.map((x, i) => ({ c: x.c, list: dedupeExamples([...x.list, ...live[i].list]) })));
}
