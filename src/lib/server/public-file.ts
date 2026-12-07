import "server-only";
import fs from "node:fs/promises";
import path from "node:path";

/**
 * Reads a file shipped in public/ from server code, on any host.
 *
 *  - Node (next start, Vercel): straight from disk.
 *  - Cloudflare Workers (OpenNext): there is no filesystem; public/ is uploaded as static assets,
 *    so the file comes from the Worker's ASSETS binding instead.
 *
 * Returns null when the file doesn't exist on either.
 */
export async function readPublicFile(rel: string): Promise<string | null> {
  const clean = rel.replace(/^\/+/, "");
  try {
    return await fs.readFile(path.join(process.cwd(), "public", clean), "utf8");
  } catch {
    /* not on disk (or no filesystem): try the Workers asset binding */
  }
  const assets = await workersAssets();
  if (!assets) return null;
  const res = await assets.fetch(new Request(`https://assets.local/${clean}`));
  return res.ok ? res.text() : null;
}

/** True when public/<rel> exists (on disk, or as a Workers static asset). */
export async function publicFileExists(rel: string): Promise<boolean> {
  const clean = rel.replace(/^\/+/, "");
  try {
    await fs.access(path.join(process.cwd(), "public", clean));
    return true;
  } catch {
    /* fall through */
  }
  const assets = await workersAssets();
  if (!assets) return false;
  const res = await assets.fetch(new Request(`https://assets.local/${clean}`, { method: "HEAD" }));
  return res.ok;
}

interface AssetsBinding {
  fetch(req: Request): Promise<Response>;
}

async function workersAssets(): Promise<AssetsBinding | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const env = getCloudflareContext().env as { ASSETS?: AssetsBinding };
    return env.ASSETS ?? null;
  } catch {
    return null; // not running on Cloudflare
  }
}
