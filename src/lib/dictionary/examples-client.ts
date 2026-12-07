"use client";
import { type DBSchema, type IDBPDatabase, openDB } from "idb";
import { DB_NAMES } from "../storage/migrate";
import { activeWorkspace } from "../workspace/workspace";
import { dedupeExamples, type ExampleSentence, type ExamplesManifest, type ExamplesShard, rankExamples, shardOf } from "./examples";

/*
 * Client side of the Tatoeba examples (see examples.ts): bundled shards first, the live route
 * when the corpus has fewer than `want` sentences. Shards and live answers are cached in memory
 * and in IndexedDB (shards keyed by manifest version, live answers for 14 days).
 */

/** Bundled Tatoeba pairs of the active workspace: cmn–vie or cmn–eng. */
export const EXAMPLES_BASE_URL = activeWorkspace() === "en" ? "/dictionaries/tatoeba-zh-en" : "/dictionaries/tatoeba-zh-vi";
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
  (manifestP ??= fetch(`${EXAMPLES_BASE_URL}/manifest.json`)
    .then((r) => (r.ok ? (r.json() as Promise<ExamplesManifest>) : null))
    .catch(() => {
      manifestP = null;
      return null;
    }));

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
      const res = await fetch(`/api/dictionary/examples?term=${encodeURIComponent(term)}&lang=${activeWorkspace()}`);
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
