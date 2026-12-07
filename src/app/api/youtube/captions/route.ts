import { parseSubtitles } from "@/lib/video/subtitles";
import { captionsInfo, parseJson3, parseYouTubeUrl, type PlayerResponse, playerFromWatchHtml, tracksFromPlayer } from "@/lib/video/youtube";

/**
 * GET /api/youtube/captions?videoId=<id|url>
 *   → CaptionsInfo { title, durationMs, thumbnail, tracks, chinese, vietnamese, embeddable }
 * GET /api/youtube/captions?videoId=<id>&lang=zh-Hans[&kind=asr]
 *   → { cues: SubtitleCue[] } for that caption track
 *
 * Reads YouTube's public caption tracks: the innertube player endpoint (Android client) first,
 * the watch page's ytInitialPlayerResponse as a fallback, oEmbed for the title. Track URLs are
 * signed per request, so the track call looks them up again instead of trusting a client URL.
 * fetch-only (no Node APIs): runs on Vercel and on Cloudflare Workers (OpenNext).
 * The video itself is never downloaded; the app plays it through the official IFrame player.
 */
const TIMEOUT_MS = 8000;
const ANDROID = { clientName: "ANDROID", clientVersion: "20.10.38", androidSdkVersion: 30, hl: "vi", gl: "VN" };
const ANDROID_UA = "com.google.android.youtube/20.10.38 (Linux; U; Android 11) gzip";
const WEB_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

const timeout = () => AbortSignal.timeout(TIMEOUT_MS);

async function innertube(videoId: string): Promise<PlayerResponse | null> {
  try {
    const res = await fetch("https://www.youtube.com/youtubei/v1/player?prettyPrint=false", {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": ANDROID_UA, "X-Youtube-Client-Name": "3", "X-Youtube-Client-Version": ANDROID.clientVersion },
      body: JSON.stringify({ context: { client: ANDROID }, videoId, contentCheckOk: true, racyCheckOk: true }),
      signal: timeout(),
    });
    return res.ok ? ((await res.json()) as PlayerResponse) : null;
  } catch {
    return null;
  }
}

async function watchPage(videoId: string): Promise<PlayerResponse | null> {
  try {
    const res = await fetch(`https://www.youtube.com/watch?v=${videoId}&hl=vi&has_verified=1`, {
      headers: { "User-Agent": WEB_UA, "Accept-Language": "vi,zh;q=0.8,en;q=0.6", Cookie: "CONSENT=YES+1" },
      signal: timeout(),
    });
    return res.ok ? playerFromWatchHtml(await res.text()) : null;
  } catch {
    return null;
  }
}

async function oembedTitle(videoId: string): Promise<string | undefined> {
  try {
    const res = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}`, { signal: timeout() });
    return res.ok ? ((await res.json()) as { title?: string }).title : undefined;
  } catch {
    return undefined;
  }
}

/** Player response with caption tracks if either source has them, else whichever answered. */
async function player(videoId: string): Promise<PlayerResponse | null> {
  const a = await innertube(videoId);
  if (tracksFromPlayer(a ?? {}).length) return a;
  const b = await watchPage(videoId);
  if (tracksFromPlayer(b ?? {}).length) return b;
  return a?.videoDetails ? a : (b ?? a);
}

async function trackCues(baseUrl: string) {
  const url = (fmt: string) => `${baseUrl.replace(/&fmt=[^&]*/g, "")}&fmt=${fmt}`;
  try {
    const res = await fetch(url("json3"), { headers: { "User-Agent": WEB_UA }, signal: timeout() });
    if (res.ok) {
      const text = await res.text();
      if (text.trim()) {
        const cues = parseJson3(JSON.parse(text));
        if (cues.length) return cues;
      }
    }
  } catch {
    /* try WebVTT */
  }
  const res = await fetch(url("vtt"), { headers: { "User-Agent": WEB_UA }, signal: timeout() });
  if (!res.ok) throw new Error(`caption track ${res.status}`);
  return parseSubtitles(await res.text(), "track.vtt").cues;
}

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const videoId = parseYouTubeUrl(q.get("videoId") ?? q.get("url") ?? "");
  if (!videoId) return Response.json({ error: "Link YouTube không hợp lệ." }, { status: 400 });
  const lang = q.get("lang");
  const kind = q.get("kind") === "asr" ? "asr" : "manual";

  const p = await player(videoId);
  if (!p) return Response.json({ error: "Không kết nối được tới YouTube. Thử lại sau ít phút." }, { status: 502 });
  const status = p.playabilityStatus?.status;
  if (status && status !== "OK" && !p.videoDetails) return Response.json({ error: p.playabilityStatus?.reason || "Video không xem được (riêng tư, bị xoá hoặc giới hạn độ tuổi)." }, { status: 404 });

  if (!lang) {
    const info = captionsInfo(videoId, p, p.videoDetails?.title ? undefined : await oembedTitle(videoId));
    return Response.json(info, { headers: { "Cache-Control": "public, max-age=300, s-maxage=3600" } });
  }

  const track = tracksFromPlayer(p).find((t) => t.lang === lang && t.kind === kind) ?? tracksFromPlayer(p).find((t) => t.lang === lang);
  if (!track) return Response.json({ error: `Video không có phụ đề ${lang}.` }, { status: 404 });
  try {
    const cues = await trackCues(track.baseUrl);
    if (!cues.length) return Response.json({ error: "Phụ đề trống." }, { status: 422 });
    return Response.json({ lang: track.lang, kind: track.kind, cues }, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
  } catch {
    return Response.json({ error: "Không tải được phụ đề từ YouTube." }, { status: 502 });
  }
}
