import { kv } from "../storage/localdb";
import { activeWorkspace } from "../workspace/workspace";
import { builtinTranslation, sentenceKey } from "./builtin";

/**
 * Sentence translation cache, keyed by a hash of the (normalized) Chinese sentence. Lives in the
 * IndexedDB kv store, so a sentence translated once — in any text or video — shows instantly on
 * every later visit, and learner edits (source "user") win over everything else.
 */

export interface CachedTranslation {
  vi: string;
  /** "builtin" | "anthropic" | "user" | another provider id */
  source: string;
  at: number;
}

export function hashSentence(zh: string): string {
  const s = sentenceKey(zh);
  let h1 = 0x811c9dc5;
  let h2 = 0x9747b28c;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ c, 0x5bd1e995) >>> 0;
  }
  return h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
}

/** Per language: the database is shared by every workspace (vi keeps its original keys). */
export const translationCacheKey = (zh: string, ws = activeWorkspace()) => (ws === "vi" ? `tr:${hashSentence(zh)}` : `tr:${ws}:${hashSentence(zh)}`);
const key = (zh: string) => translationCacheKey(zh);
const memory = new Map<string, CachedTranslation | null>();

const hasIdb = () => typeof indexedDB !== "undefined";

export async function getCachedTranslation(zh: string): Promise<CachedTranslation | null> {
  // The shipped translations of the built-in lessons are Vietnamese (en starter texts carry their own).
  const builtin = builtinTranslation(zh, activeWorkspace());
  const k = key(zh);
  let hit = memory.get(k);
  if (hit === undefined) {
    hit = hasIdb() ? ((await kv.get<CachedTranslation>(k).catch(() => undefined)) ?? null) : null;
    memory.set(k, hit);
  }
  if (hit?.source === "user") return hit;
  if (builtin) return { vi: builtin, source: "builtin", at: 0 };
  return hit;
}

export async function getCachedTranslations(zh: string[]): Promise<Array<CachedTranslation | null>> {
  return Promise.all(zh.map(getCachedTranslation));
}

export async function putCachedTranslation(zh: string, vi: string, source: string): Promise<void> {
  const value: CachedTranslation = { vi: vi.trim(), source, at: Date.now() };
  if (!value.vi) return;
  const k = key(zh);
  // Never let a machine result overwrite the learner's own wording.
  const prev = memory.get(k);
  if (prev?.source === "user" && source !== "user") return;
  memory.set(k, value);
  if (hasIdb()) await kv.set(k, value).catch(() => undefined);
}

/** Test helper. */
export function clearTranslationMemory() {
  memory.clear();
}
