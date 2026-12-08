import { JK, LANG, candidatesFor } from "@/lib/lang/engine";
import { TARGET_RE } from "@/lib/lang/script";
import type { CoreDictionary } from "./core";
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
const HAN = TARGET_RE;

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
  const sorted = rows
    .filter((r) => dicts.has(r.dictId))
    .map((r) => {
      const d = dicts.get(r.dictId)!;
      return { ...r, dictTitle: d.title, priority: d.priority, role: d.role, glossLanguage: d.glossLanguage };
    })
    .sort((a, b) => a.priority - b.priority || b.score - a.score);
  // The same dictionary imported by hand AND bundled in zh-vi-core would show every sense twice.
  const seen = new Set<string>();
  return sorted.filter((e) => {
    const k = `${e.reading.toLowerCase()}\u0000${e.glossary.join("\n").trim()}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

function bestFrequency(meta: TermMetaRecord[] | undefined): number | undefined {
  const f = meta?.filter((m) => m.mode === "freq" && typeof m.frequency === "number").map((m) => m.frequency!);
  return f && f.length ? Math.min(...f) : undefined;
}

export class DictionaryLookup {
  private cache = new LRU<string, LookupResult>(500);
  private registered: Promise<void> | null = null;

  constructor(
    private readonly store: DictionaryStore,
    private readonly core: CoreDictionary | null = null,
  ) {
    store.subscribe(() => this.cache.clear());
  }

  /** Register zh-vi-core with the store once; a failed manifest fetch just means "no core". */
  ready(): Promise<void> {
    if (!this.core) return Promise.resolve();
    if (!this.registered)
      this.registered = this.store.registerCore(this.core).catch((err) => {
        console.warn("[dictionary] zh-vi-core unavailable", err);
        this.registered = null;
      });
    return this.registered;
  }

  /** Terms from imported dictionaries (IndexedDB) and zh-vi-core shards, merged. */
  private async fetchTerms(keys: readonly string[]): Promise<Map<string, TermRecord[]>> {
    await this.ready();
    const [user, core] = await Promise.all([
      this.store.getTerms(keys),
      this.core ? this.core.getTerms(keys).catch(() => new Map<string, TermRecord[]>()) : Promise.resolve(new Map<string, TermRecord[]>()),
    ]);
    for (const [k, rows] of core) user.set(k, [...(user.get(k) ?? []), ...rows]);
    return user;
  }

  async lookupAt(sentence: string, start: number, end: number): Promise<LookupResult> {
    const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
    const cacheKey = `${sentence}\u0000${start}\u0000${end}`;
    const hit = this.cache.get(cacheKey);
    if (hit) return { ...hit, elapsedMs: 0 };

    await this.ready();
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
    // Japanese: kanji only for the per-character breakdown; Korean: none (Hangul syllables aren't words).
    const tokenChars = JK ? [...tokenText].filter((c) => LANG === "ja" && /\p{Script=Han}/u.test(c)) : [...tokenText].filter((c) => HAN.test(c));
    // Japanese / Korean: the dictionary forms a conjugated word may come from (食べました → 食べる, 먹었어요 → 먹다).
    const lemmas = JK ? candidatesFor(tokenText).slice(1, 16) : [];
    const keys = [...new Set([...prefixes, ...tokenChars, ...lemmas])];

    const [termMap, metaMap] = await Promise.all([this.fetchTerms(keys), this.store.getMeta(keys)]);

    const toMatch = (term: string, offset: number): DictionaryMatch | null => {
      const rows = termMap.get(term);
      if (!rows) return null;
      const entries = enrichEntries(rows, dicts);
      if (entries.length === 0) return null;
      return { term, start: offset, end: offset + term.length, entries, frequency: bestFrequency(metaMap.get(term)) };
    };

    let primary = toMatch(tokenText, start);
    // Stage 2: Traditional → Simplified normalisation when the surface form isn't listed.
    let normalizedFrom: string | undefined;
    if (!primary && this.core && !JK) {
      const simp = await this.core.toSimplified(tokenText);
      if (simp !== tokenText) {
        const extra = await this.fetchTerms([simp]);
        const rows = extra.get(simp);
        if (rows) {
          termMap.set(simp, rows);
          const m = toMatch(simp, start);
          if (m) {
            primary = { ...m, end };
            normalizedFrom = tokenText;
          }
        }
      }
    }
    // Stage 3 (Japanese / Korean): the dictionary form of a conjugated word or a noun with its particle.
    if (!primary && JK) {
      for (const lemma of lemmas) {
        const m = toMatch(lemma, start);
        if (m) {
          primary = { ...m, end };
          normalizedFrom = tokenText;
          break;
        }
      }
    }
    // Aliased traditional headwords come back with the simplified term on their entries.
    const canonical = primary?.entries.find((e) => e.dictId.startsWith("zh-vi-core:"))?.term ?? primary?.term;
    if (primary && canonical && canonical !== tokenText) normalizedFrom ??= tokenText;
    const meta = this.core && canonical ? await this.core.getMeta(canonical).catch(() => undefined) : undefined;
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
    const result: LookupResult = { primary, alternatives, characters, meta, normalizedFrom, elapsedMs: t1 - t0 };
    this.cache.set(cacheKey, result);
    return result;
  }

  /** Bulk entries for ingestion (word glosses + readings). */
  async entriesFor(terms: readonly string[]): Promise<Map<string, EnrichedEntry[]>> {
    await this.ready();
    const dicts = await this.store.enabledDictionaries();
    const raw = await this.fetchTerms(terms);
    const out = new Map<string, EnrichedEntry[]>();
    for (const [k, rows] of raw) {
      const e = enrichEntries(rows, dicts);
      if (e.length) out.set(k, e);
    }
    return out;
  }
}
