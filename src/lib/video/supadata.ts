import type { SubtitleCue } from "@/lib/video/subtitles";

/**
 * Optional fallback for YouTube caption tracks through Supadata (https://supadata.ai), used when
 * YouTube walls the server: data-centre IPs (Cloudflare Workers, Vercel) get "confirm you're not a
 * bot" on the player and empty timedtext answers without a browser-minted PO token.
 * Enabled by the SUPADATA_API_KEY secret; mode=native only reads existing captions (1 credit), it
 * never pays for AI transcription.
 */
export interface SupadataResult {
  lang: string;
  availableLangs: string[];
  cues: SubtitleCue[];
}

interface Chunk {
  text?: string;
  offset?: number;
  duration?: number;
  lang?: string;
}
interface Body {
  content?: Chunk[] | string;
  lang?: string;
  availableLangs?: string[];
  jobId?: string;
  status?: string;
  result?: Body;
}

const API = "https://api.supadata.ai/v1/transcript";
const cache = new Map<string, { at: number; value: SupadataResult | null }>();
const TTL_MS = 30 * 60 * 1000;

export const supadataEnabled = () => Boolean(process.env.SUPADATA_API_KEY);

/** Supadata chunks → cues (offset/duration in ms). */
export function cuesFromSupadata(content: Body["content"]): SubtitleCue[] {
  if (!Array.isArray(content)) return [];
  return content.flatMap((c) => {
    const text = (c.text ?? "").replace(/\s*\n\s*/g, " ").trim();
    if (!text || typeof c.offset !== "number") return [];
    const startMs = Math.max(0, Math.round(c.offset));
    return [{ startMs, endMs: startMs + Math.max(300, Math.round(c.duration ?? 2000)), text }];
  });
}

/** Supadata's codes are ISO 639-1-ish ("zh", "zh-Hans", "zh-TW", "en"): the same family counts. */
export const sameFamily = (a: string, b: string) => a.toLowerCase().split(/[-_]/)[0] === b.toLowerCase().split(/[-_]/)[0];

/** The transcript of one YouTube video in `lang` (or the first available one), or null. */
export async function supadataTranscript(videoId: string, lang?: string, fetcher: typeof fetch = fetch): Promise<SupadataResult | null> {
  const key = process.env.SUPADATA_API_KEY;
  if (!key) return null;
  const ck = `${videoId}:${lang ?? ""}`;
  const hit = cache.get(ck);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.value;
  const url = `${API}?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&mode=native${lang ? `&lang=${encodeURIComponent(lang)}` : ""}`;
  const headers = { "x-api-key": key };
  let value: SupadataResult | null = null;
  try {
    let res = await fetcher(url, { headers, signal: AbortSignal.timeout(15000) });
    let body = res.status === 200 || res.status === 202 ? ((await res.json()) as Body) : null;
    // Native transcripts normally answer at once; a queued job is polled for a few seconds.
    for (let i = 0; body?.jobId && !body.content && i < 10; i++) {
      await new Promise((r) => setTimeout(r, 1000));
      res = await fetcher(`${API}/${body.jobId}`, { headers, signal: AbortSignal.timeout(8000) });
      if (!res.ok) break;
      const job = (await res.json()) as Body;
      if (job.status === "failed") break;
      if (job.status === "completed") body = job.result ?? job;
    }
    if (body && Array.isArray(body.content)) {
      const cues = cuesFromSupadata(body.content);
      const got = body.lang ?? lang ?? "";
      if (cues.length) value = { lang: got, availableLangs: [...new Set([got, ...(body.availableLangs ?? [])].filter(Boolean))], cues };
    }
  } catch {
    value = null;
  }
  cache.set(ck, { at: Date.now(), value });
  return value;
}
