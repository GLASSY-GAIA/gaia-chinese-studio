"use client";
import { STORAGE_NS as NS } from "@/config/storageNs";
import { type DBSchema, type IDBPDatabase, openDB } from "idb";

/*
 * Stroke-order data for the NÉT VIẾT box: hanzi-writer-data JSON (Make Me a Hanzi, Arphic PL licence)
 * fetched from jsDelivr once per character, then served from memory and IndexedDB
 * (`${NS}_stroke_cache`), so repeat views render instantly and offline.
 */

export interface StrokeData {
  strokes: string[];
  medians: number[][][];
  radStrokes?: number[];
}

const CDN = (ch: string) => `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(ch)}.json`;

interface StrokeDB extends DBSchema {
  chars: { key: string; value: StrokeData };
}

let dbp: Promise<IDBPDatabase<StrokeDB> | null> | null = null;
const db = () =>
  (dbp ??=
    typeof indexedDB === "undefined"
      ? Promise.resolve(null)
      : openDB<StrokeDB>(`${NS}_stroke_cache`, 1, {
          upgrade(d) {
            d.createObjectStore("chars");
          },
        }).catch(() => null));

const mem = new Map<string, StrokeData>();
const pending = new Map<string, Promise<StrokeData | null>>();

/** Already in memory (0 ms render). */
export const cachedStrokes = (ch: string) => mem.get(ch);

/** Stroke data for one character, or null when the character has none (punctuation, rare forms). */
export function loadStrokes(ch: string): Promise<StrokeData | null> {
  const hit = mem.get(ch);
  if (hit) return Promise.resolve(hit);
  let p = pending.get(ch);
  if (!p) {
    p = (async () => {
      const d = await db();
      const stored = await d?.get("chars", ch).catch(() => undefined);
      if (stored) {
        mem.set(ch, stored);
        return stored;
      }
      const res = await fetch(CDN(ch), { signal: AbortSignal.timeout(3500) });
      if (!res.ok) return null;
      const data = (await res.json()) as StrokeData;
      if (!Array.isArray(data?.strokes) || !data.strokes.length) return null;
      mem.set(ch, data);
      void d?.put("chars", data, ch).catch(() => undefined);
      return data;
    })()
      .catch(() => null)
      .finally(() => pending.delete(ch));
    pending.set(ch, p);
  }
  return p;
}

/** Warm the cache for every Han character of a word (called alongside the dictionary lookup). */
export function prefetchStrokes(word: string) {
  for (const ch of new Set([...word].filter((c) => /\p{Script=Han}/u.test(c)))) void loadStrokes(ch);
}
