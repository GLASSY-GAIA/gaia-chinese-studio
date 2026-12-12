import { z } from "zod";
import { sanitizeForTts } from "@/lib/nlp/text";
import { getTTSProvider } from "@/lib/providers/registry.server";
import { clampSpeed, normalizePersonality } from "@/lib/providers/tts/types";

const body = z.object({
  text: z.string().min(1).max(1000),
  syllables: z.array(z.string()).optional(),
  voice: z.object({
    // Old persona ids (cached clients) are mapped to the new roster.
    personality: z.string().transform((p) => normalizePersonality(p)),
    speed: z.number().min(0.5).max(2).transform(clampSpeed),
    pitch: z.number().min(-30).max(30).optional(),
    emotion: z.enum(["neutral", "happy", "curious", "sad", "excited", "soothing"]),
    style: z.enum(["audiobook", "podcast", "conversational", "news"]),
  }),
});

/*
 * Shared edge cache: story lines are the same for every learner, so once anyone has heard a line
 * in a voice and speed, the next learner gets it from Cloudflare's cache near them (tens of ms)
 * instead of waiting for a fresh synthesis. Cloudflare's Cache API only stores on a custom domain
 * (on *.workers.dev it is a no-op); in Node (next dev) `caches.default` does not exist and this is skipped.
 */
const EDGE_TTL_S = 60 * 60 * 24 * 30;
const edgeCache = () => (globalThis as { caches?: { default?: Cache } }).caches?.default;

async function cacheKey(req: Request, data: unknown): Promise<Request> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`v1|${JSON.stringify(data)}`));
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return new Request(new URL(`/api/tts/cached/${hex}`, req.url).toString(), { method: "GET" });
}

/** Returns audio bytes; timing marks travel in a header so the body stays a plain audio file. */
export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid body" }, { status: 400 });
  if (!sanitizeForTts(parsed.data.text)) return Response.json({ error: "no Mandarin text to speak" }, { status: 422 });
  const cache = edgeCache();
  const key = cache ? await cacheKey(req, parsed.data).catch(() => null) : null;
  if (cache && key) {
    const hit = await cache.match(key).catch(() => undefined);
    if (hit) {
      const res = new Response(hit.body, hit);
      res.headers.set("cache-control", "private, max-age=86400");
      res.headers.set("x-tts-cache", "hit");
      return res;
    }
  }
  let result;
  try {
    result = await getTTSProvider().synthesize(parsed.data);
  } catch (err) {
    // The client falls back to the device's zh-CN voice and shows a badge.
    return Response.json({ error: "tts_unavailable", detail: err instanceof Error ? err.message : String(err) }, { status: 502 });
  }
  if (!result.audio.byteLength) return Response.json({ error: "empty audio" }, { status: 502 });
  const headers = {
    "content-type": result.mimeType,
    "content-length": String(result.audio.byteLength),
    "x-tts-provider": result.provider,
    "x-tts-duration-ms": String(result.durationMs),
    "x-tts-marks": JSON.stringify(result.marks),
  };
  // The mock hum (tests) is never shared.
  if (cache && key && result.provider !== "mock") {
    const stored = new Response(result.audio.slice(0), { headers: { ...headers, "cache-control": `public, max-age=${EDGE_TTL_S}` } });
    await cache.put(key, stored).catch(() => undefined);
  }
  return new Response(result.audio, { headers: { ...headers, "cache-control": "private, max-age=86400", "x-tts-cache": "miss" } });
}
