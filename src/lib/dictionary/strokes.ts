"use client";
import { STORAGE_NS as NS } from "@/config/storageNs";
import { EDITION } from "@/config/appEdition";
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

/*
 * Japanese app: KanjiVG kanji + kana (CC BY-SA 3.0), converted to the same median format and bundled in
 * /strokes/ja/sNN.json (codepoint % 32). Korean app: hangul-writer composes any jamo or syllable (가–힣)
 * locally, so nothing is fetched.
 */
/** A shard entry is the median list itself (number[stroke][point][x, y]) or a full StrokeData. */
const jaShards = new Map<number, Promise<Record<string, StrokeData | number[][][]>>>();
async function fetchJa(ch: string): Promise<StrokeData | null> {
  const n = ch.codePointAt(0)! % 32;
  let p = jaShards.get(n);
  if (!p) {
    p = fetch(`/strokes/ja/s${String(n).padStart(2, "0")}.json`).then((r) => (r.ok ? r.json() : {}));
    jaShards.set(n, p);
  }
  const d = (await p)[ch];
  if (Array.isArray(d)) return d.length ? { strokes: [], medians: d } : null;
  return d?.medians?.length ? { strokes: d.strokes ?? [], medians: d.medians } : null;
}

async function fetchKo(ch: string): Promise<StrokeData | null> {
  const { default: HangulWriter } = await import("hangul-writer");
  const d = (await HangulWriter.loadCharacterData(ch)) as StrokeData | null;
  return d?.medians?.length ? { strokes: d.strokes, medians: d.medians } : null;
}

/** Characters this app draws stroke order for. */
export const STROKE_CHAR = EDITION.target === "ja" ? /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}々]/u : EDITION.target === "ko" ? /[\p{Script=Hangul}]/u : /\p{Script=Han}/u;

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
      let data: StrokeData | null;
      if (EDITION.target === "ja") data = await fetchJa(ch);
      else if (EDITION.target === "ko") data = await fetchKo(ch);
      else {
        const res = await fetch(CDN(ch), { signal: AbortSignal.timeout(3500) });
        if (!res.ok) return null;
        data = (await res.json()) as StrokeData;
      }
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
  for (const ch of new Set([...word].filter((c) => STROKE_CHAR.test(c)))) void loadStrokes(ch);
}
