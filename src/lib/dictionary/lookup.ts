import type { DictionaryStore } from "./store";
import type { DictionaryInfo, DictionaryMatch, LookupResult, TermMetaRecord, TermRecord } from "./types";

/**
 * Yomitan-style scanning lookup.
 *
 * Given a sentence and the token the learner pointed at, we query every
 * substring starting at the token (up to MAX_SCAN chars, Han only) plus each
 * character of the token, in ONE IndexedDB transaction. Results are memoized
 * in an LRU so repeat hovers are instant.
 */

const MAX_SCAN = 12;
const HAN = /\p{Script=Han}/u;

type EnrichedEntry = DictionaryMatch["entries"][number];

class LRU<K, V> {
  private map = new Map<K, V>();
  constructor(private readonly max: number) {}
  get(k: K): V | undefined {
    const v = this.map.get(k);
    if (v !== undefined) {
      this.map.delete(k);
      this.map.set(k, v);
    }
    return v;
  }
  set(k: K, v: V) {
    this.map.delete(k);
    this.map.set(k, v);
    if (this.map.size > this.max) this.map.delete(this.map.keys().next().value as K);
  }
  clear() {
    this.map.clear();
  }
}

export function enrichEntries(rows: TermRecord[], dicts: Map<string, DictionaryInfo>): EnrichedEntry[] {
  return rows
    .filter((r) => dicts.has(r.dictId))
    .map((r) => {
      const d = dicts.get(r.dictId)!;
      return { ...r, dictTitle: d.title, priority: d.priority, role: d.role, glossLanguage: d.glossLanguage };
    })
    .sort((a, b) => a.priority - b.priority || b.score - a.score);
}

function bestFrequency(meta: TermMetaRecord[] | undefined): number | undefined {
  const f = meta?.filter((m) => m.mode === "freq" && typeof m.frequency === "number").map((m) => m.frequency!);
  return f && f.length ? Math.min(...f) : undefined;
}

export class DictionaryLookup {
  private cache = new LRU<string, LookupResult>(500);

  constructor(private readonly store: DictionaryStore) {
    store.subscribe(() => this.cache.clear());
  }

  async lookupAt(sentence: string, start: number, end: number): Promise<LookupResult> {
    const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
    const cacheKey = `${sentence}\u0000${start}\u0000${end}`;
    const hit = this.cache.get(cacheKey);
    if (hit) return { ...hit, elapsedMs: 0 };

    const dicts = await this.store.enabledDictionaries();
    const tokenText = sentence.slice(start, end);

    // Candidate prefixes starting at `start` within the contiguous Han run.
    const chars = [...sentence.slice(start)];
    const prefixes: string[] = [];
    let acc = "";
    for (let i = 0; i < Math.min(chars.length, MAX_SCAN); i++) {
      if (!HAN.test(chars[i])) break;
      acc += chars[i];
      prefixes.push(acc);
    }
    if (!prefixes.includes(tokenText)) prefixes.push(tokenText);
    const tokenChars = [...tokenText].filter((c) => HAN.test(c));
    const keys = [...new Set([...prefixes, ...tokenChars])];

    const [termMap, metaMap] = await Promise.all([this.store.getTerms(keys), this.store.getMeta(keys)]);

    const toMatch = (term: string, offset: number): DictionaryMatch | null => {
      const rows = termMap.get(term);
      if (!rows) return null;
      const entries = enrichEntries(rows, dicts);
      if (entries.length === 0) return null;
      return { term, start: offset, end: offset + term.length, entries, frequency: bestFrequency(metaMap.get(term)) };
    };

    const primary = toMatch(tokenText, start);
    const alternatives: DictionaryMatch[] = [];
    for (const p of [...prefixes].sort((a, b) => b.length - a.length)) {
      if (p === tokenText) continue;
      const m = toMatch(p, start);
      if (m) alternatives.push(m);
    }
    const characters: DictionaryMatch[] = [];
    if (tokenChars.length > 1) {
      let off = start;
      for (const c of tokenText) {
        if (HAN.test(c)) {
          const m = toMatch(c, off);
          if (m) characters.push(m);
        }
        off += c.length;
      }
    }

    const t1 = typeof performance !== "undefined" ? performance.now() : Date.now();
    const result: LookupResult = { primary, alternatives, characters, elapsedMs: t1 - t0 };
    this.cache.set(cacheKey, result);
    return result;
  }

  /** Bulk entries for ingestion (word glosses + readings). */
  async entriesFor(terms: readonly string[]): Promise<Map<string, EnrichedEntry[]>> {
    const dicts = await this.store.enabledDictionaries();
    const raw = await this.store.getTerms(terms);
    const out = new Map<string, EnrichedEntry[]>();
    for (const [k, rows] of raw) {
      const e = enrichEntries(rows, dicts);
      if (e.length) out.set(k, e);
    }
    return out;
  }
}
