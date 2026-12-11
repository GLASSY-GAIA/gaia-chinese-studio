"use client";
import { STORAGE_NS as NS } from "@/config/storageNs";
import { kv } from "../storage/localdb";
import { MIRROR_TIMEOUT_MS, translateViaMirrors, type Fetcher, type Tl } from "../translation/google-shared";
import type { WorkspaceId } from "../workspace/workspace";

/**
 * English CC-CEDICT senses shown in a non-English workspace (a word the workspace's own Wiktionary
 * doesn't cover yet) are machine-translated into the workspace language, once, and cached in
 * IndexedDB under `${NS}_dict_tx_${ws}:<hash>`. The panel keeps the English original one
 * click away. Senses go as one numbered block so each line maps back to its own sense.
 */

export const DICT_TX_PREFIX = (ws: WorkspaceId) => `${NS}_dict_tx_${ws}`;

function hash(s: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9747b28c;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ c, 0x5bd1e995) >>> 0;
  }
  return h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
}

export const dictTxKey = (ws: WorkspaceId, lines: string[]) => `${DICT_TX_PREFIX(ws)}:${hash(lines.join("\n"))}`;

const browserFetch: Fetcher = (url, signal) => fetch(url, { signal: signal ?? AbortSignal.timeout(MIRROR_TIMEOUT_MS), credentials: "omit", referrerPolicy: "no-referrer" });

/** "[1] genuine; real\n[2] really" ⇄ lines. */
export function numberLines(lines: string[]): string {
  return lines.map((l, i) => `[${i + 1}] ${l}`).join("\n");
}
export function unnumberLines(text: string, n: number): string[] | null {
  const out: string[] = [];
  for (const m of text.matchAll(/\[\s*(\d+)\s*\]\s*([^[\n]*)/g)) {
    const i = Number(m[1]) - 1;
    if (i >= 0 && i < n && !out[i]) out[i] = m[2].trim();
  }
  for (let i = 0; i < n; i++) if (!out[i]) return null;
  return out;
}

const memory = new Map<string, string[] | null>();
const inflight = new Map<string, Promise<string[] | null>>();

/** Translated senses (same order and count), or null when translation isn't available right now. */
export async function translateFallbackSenses(lines: string[], ws: WorkspaceId, fetcher: Fetcher = browserFetch): Promise<string[] | null> {
  if (ws === "en" || !lines.length) return null;
  const key = dictTxKey(ws, lines);
  if (memory.has(key)) return memory.get(key)!;
  const running = inflight.get(key);
  if (running) return running;
  const p = (async () => {
    try {
      const cached = await kv.get<string[]>(key).catch(() => undefined);
      if (cached?.length === lines.length) return cached;
    } catch {
      /* no IndexedDB (tests, private mode) */
    }
    const text = await translateViaMirrors(numberLines(lines), fetcher, ["gtx", "clients5"], ws as Tl, { sl: "en" }).catch(() => null);
    const got = text ? unnumberLines(text, lines.length) : null;
    if (got) void kv.set(key, got).catch(() => undefined);
    return got;
  })();
  inflight.set(key, p);
  try {
    const r = await p;
    if (r) memory.set(key, r);
    return r;
  } finally {
    inflight.delete(key);
  }
}
