import { EDITION } from "@/config/appEdition";
import { TARGET_RE } from "@/lib/lang/script";
/*
 * Example sentences from Tatoeba (https://tatoeba.org, CC BY 2.0 FR) for the dictionary sidebar.
 *
 *   bundled  public/dictionaries/tatoeba-zh-vi/ (scripts/build-tatoeba-examples.mjs): a sentence
 *            is stored in the shard of every distinct Han character it contains (code point %
 *            shardCount), so any search term is answered by the shard of its first character.
 *   live     GET /api/dictionary/examples?term= (Tatoeba API, cmn→vie, else cmn→eng translated).
 *
 * This file holds the pure parts (sharding, ranking, dedupe, API parsing), shared by the build
 * script's tests, the client loader (examples-client.ts) and the route.
 */

export interface ExampleSentence {
  id: string;
  zh: string;
  pinyin: string;
  /** The translation in the workspace language: Vietnamese (vi workspace) or English (en workspace). */
  vi: string;
  source: "tatoeba";
  /** Vietnamese is a machine translation (Tatoeba had only an English translation). */
  viFrom?: "mt";
  /**
   * The line in `vi` is still English: the sentence came from the bundled cmn–eng corpus (the
   * pivot, used when the workspace's own corpus is thin) and its translation is on its way.
   */
  pivot?: "en";
}

export interface ExamplesManifest {
  id: string;
  version: string;
  builtAt: string;
  shardCount: number;
  count: number;
  license: string;
  attribution: string;
  files: Array<{ name: string; entries: number }>;
}

export interface ExamplesShard {
  v: number;
  shard: number;
  entries: ExampleSentence[];
}

const HAN_RE = TARGET_RE;

export const hanChars = (s: string) => [...s].filter((c) => HAN_RE.test(c));

/** Shard index for a character (the build script uses the same rule). */
export const shardOf = (ch: string, shardCount: number) => (ch.codePointAt(0) ?? 0) % shardCount;

const norm = (zh: string) => zh.replace(/[\s\p{P}]/gu, "");

/** Drop repeats (same characters ignoring punctuation and spaces), first one wins. */
export function dedupeExamples(list: ExampleSentence[]): ExampleSentence[] {
  const seen = new Set<string>();
  const out: ExampleSentence[] = [];
  for (const e of list) {
    const k = norm(e.zh);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(e);
  }
  return out;
}

/**
 * Sentences containing `term`, best first: 6–18 Han characters is the sweet spot for learners,
 * then closest to 10 characters, then native Vietnamese translations before machine ones.
 */
export function rankExamples(list: ExampleSentence[], term: string): ExampleSentence[] {
  const score = (e: ExampleSentence) => {
    const n = hanChars(e.zh).length;
    const inBand = n >= 6 && n <= 18 ? 0 : 1;
    return inBand * 1000 + Math.abs(n - 10) * 10 + (e.viFrom || e.pivot ? 5 : 0);
  };
  return dedupeExamples(list.filter((e) => e.zh.includes(term) && e.vi.trim())).sort((a, b) => score(a) - score(b) || a.zh.localeCompare(b.zh));
}

type ApiSentence = { id?: number | string; text?: string; lang?: string | null };

/** Every translation object in a Tatoeba API sentence, however it is nested (v0: [[direct],[indirect]], v1: list or groups). */
function flatTranslations(x: unknown): ApiSentence[] {
  if (Array.isArray(x)) return x.flatMap(flatTranslations);
  if (x && typeof x === "object" && "text" in x) return [x as ApiSentence];
  return [];
}

/**
 * Parse a Tatoeba search response (api.tatoeba.org/v1 `data` or tatoeba.org api_v0 `results`)
 * into Chinese sentences with their translations in `lang` (vie, eng, jpn, kor or fra).
 */
export type TatoebaLang = "cmn" | "vie" | "eng" | "jpn" | "kor" | "fra" | "tha" | "ind" | "zsm" | "deu" | "ita" | "rus" | "ara" | "spa" | "por" | "hin" | "dan" | "tgl";

export function parseTatoebaSearch(json: unknown, lang: TatoebaLang): Array<{ id: string; zh: string; tr: string }> {
  const root = (json ?? {}) as { data?: unknown; results?: unknown };
  const rows = (Array.isArray(root.data) ? root.data : Array.isArray(root.results) ? root.results : []) as Array<ApiSentence & { translations?: unknown }>;
  const out: Array<{ id: string; zh: string; tr: string }> = [];
  for (const r of rows) {
    if (!r?.text || (r.lang && r.lang !== EDITION.tatoeba)) continue;
    const tr = flatTranslations(r.translations).find((t) => t.lang === lang && t.text?.trim());
    if (tr?.text) out.push({ id: `tatoeba:${r.id ?? r.text}`, zh: r.text.trim(), tr: tr.text.trim() });
  }
  return out;
}
