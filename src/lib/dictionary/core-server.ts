import "server-only";
import { readPublicFile } from "@/lib/server/public-file";
import type { CoreManifest, CoreTermMeta } from "./core";

/**
 * Server side of zh-vi-core: answers "which of these terms exist?" from the same shard files the
 * browser can download, so a first visit needs a few KB of entries instead of ~10 MB of shards.
 */

interface RawShard {
  terms: Record<string, { r: Array<[number, string, string]>; m?: CoreTermMeta }>;
  aliases: Record<string, string>;
}

/** [canonical term, rows, meta] — or 0 when no source lists the key. */
export type RemoteTerm = [string, Array<[number, string, string]>, CoreTermMeta | undefined] | 0;

const DIR = "dictionaries/zh-vi-core";
let manifestP: Promise<CoreManifest> | null = null;
const shards = new Map<number, Promise<RawShard>>();

const readJson = async <T>(name: string): Promise<T> => {
  const text = await readPublicFile(`${DIR}/${name}`);
  if (text === null) throw new Error(`zh-vi-core: ${name} not found`);
  return JSON.parse(text) as T;
};

function manifest() {
  manifestP ??= readJson<CoreManifest>("manifest.json").catch((err) => {
    manifestP = null;
    throw err;
  });
  return manifestP;
}

async function shard(m: CoreManifest, term: string): Promise<RawShard> {
  const i = (term.codePointAt(0) ?? 0) % m.shardCount;
  let p = shards.get(i);
  if (!p) {
    p = readJson<RawShard>(m.files[i]?.name ?? `shard_${String(i).padStart(2, "0")}.json`);
    p.catch(() => shards.delete(i));
    shards.set(i, p);
  }
  return p;
}

export async function lookupCoreTerms(keys: readonly string[]): Promise<{ version: string; terms: Record<string, RemoteTerm> }> {
  const m = await manifest();
  const terms: Record<string, RemoteTerm> = {};
  await Promise.all(
    [...new Set(keys)].filter(Boolean).map(async (k) => {
      const s = await shard(m, k);
      const direct = s.terms[k];
      if (direct) return void (terms[k] = [k, direct.r, direct.m]);
      const alias = s.aliases[k];
      const target = alias ? (await shard(m, alias)).terms[alias] : undefined;
      terms[k] = target ? [alias, target.r, target.m] : 0;
    }),
  );
  return { version: m.version, terms };
}
