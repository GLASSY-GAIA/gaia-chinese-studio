import { parseChapters, youTubeId } from "@/lib/audio/bgm-catalog";
import { playerFromWatchHtml } from "@/lib/video/youtube";

/**
 * GET /api/youtube/meta?url=… → { videoId, title, author, chapters: [{ title, start }] }
 *
 * Lightweight metadata for "Nhạc của bạn": the video's title (watch page, then oEmbed) and the
 * chapter list parsed from the "00:00 Track" lines of its description. Fetch-only (Workers-safe).
 */
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const timeout = () => AbortSignal.timeout(6000);

export async function GET(req: Request) {
  const videoId = youTubeId(new URL(req.url).searchParams.get("url") ?? "");
  if (!videoId) return Response.json({ error: "bad_link" }, { status: 400 });
  const [watch, oembed] = await Promise.all([
    fetch(`https://www.youtube.com/watch?v=${videoId}&hl=en&bpctr=9999999999&has_verified=1`, {
      headers: { "User-Agent": UA, "Accept-Language": "en;q=0.9", Cookie: "CONSENT=YES+cb.20210328-17-p0.en+FX+678; SOCS=CAI" },
      signal: timeout(),
    })
      .then(async (r) => (r.ok ? playerFromWatchHtml(await r.text()) : null))
      .catch(() => null),
    fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}`, { signal: timeout() })
      .then(async (r) => (r.ok ? ((await r.json()) as { title?: string; author_name?: string }) : null))
      .catch(() => null),
  ]);
  const d = watch?.videoDetails;
  return Response.json(
    {
      videoId,
      title: d?.title || oembed?.title || null,
      author: d?.author || oembed?.author_name || null,
      chapters: parseChapters(d?.shortDescription ?? ""),
    },
    { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } },
  );
}
