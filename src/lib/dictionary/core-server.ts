import "server-only";
import { readPublicFile } from "@/lib/server/public-file";
import type { CoreManifest, CoreTermMeta } from "./core";
import type { WorkspaceId } from "../workspace/workspace";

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

/** zh-vi-core (vi workspace) or the zh-{en,ja,ko,fr,th,id,ms}-yomitan build of the other workspaces. */
export type CoreId = "zh-vi-core" | `zh-${Exclude<WorkspaceId, "vi">}-yomitan` | `ja-${string}` | `ko-${string}`;
const manifests = new Map<CoreId, Promise<CoreManifest>>();
const shards = new Map<string, Promise<RawShard>>();

const readJson = async <T>(id: CoreId, name: string): Promise<T> => {
  const text = await readPublicFile(`dictionaries/${id}/${name}`);
  if (text === null) throw new Error(`${id}: ${name} not found`);
  return JSON.parse(text) as T;
};

function manifest(id: CoreId) {
  let p = manifests.get(id);
  if (!p) {
    p = readJson<CoreManifest>(id, "manifest.json");
    p.catch(() => manifests.delete(id));
    manifests.set(id, p);
  }
  return p;
}

async function shardFor(id: CoreId, m: CoreManifest, term: string): Promise<RawShard> {
  const i = (term.codePointAt(0) ?? 0) % m.shardCount;
  const key = `${id}:${i}`;
  let p = shards.get(key);
  if (!p) {
    p = readJson<RawShard>(id, m.files[i]?.name ?? `shard_${String(i).padStart(2, "0")}.json`);
    p.catch(() => shards.delete(key));
    shards.set(key, p);
  }
  return p;
}

export async function lookupCoreTerms(keys: readonly string[], id: CoreId = "zh-vi-core"): Promise<{ version: string; terms: Record<string, RemoteTerm> }> {
  const m = await manifest(id);
  const shard = (mm: CoreManifest, t: string) => shardFor(id, mm, t);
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
