import { parseSubtitles } from "@/lib/video/subtitles";
import { captionsInfo, mergeFragments, parseJson3, parseTimedTextXml, parseYouTubeUrl, type PlayerResponse, playerFromWatchHtml, tracksFromPlayer } from "@/lib/video/youtube";

/**
 * GET /api/youtube/captions?videoId=<id|url>
 *   → CaptionsInfo { title, durationMs, thumbnail, tracks, chinese, vietnamese, english, translationTrack, embeddable }
 *   (&ws=en|ja|ko|fr picks a track in that language as translationTrack; default vi)
 * GET /api/youtube/captions?videoId=<id>&lang=zh-Hans[&kind=asr]
 *   → { cues: SubtitleCue[] } for that caption track
 *
 * Reads YouTube's public caption tracks without any login or cookies: InnerTube /player with
 * mobile / VR / embedded clients (IOS, ANDROID_VR, ANDROID, TVHTML5_SIMPLY_EMBEDDED_PLAYER, MWEB),
 * then the watch page's ytInitialPlayerResponse; oEmbed for title and channel. Track URLs are
 * signed per request, so the track call looks them up again instead of trusting a client URL.
 * fetch-only (no Node APIs): runs on Vercel and on Cloudflare Workers (OpenNext).
 * The video itself is never downloaded; the app plays it through the official IFrame player.
 */
const TIMEOUT_MS = 8000;
const WEB_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

/**
 * InnerTube client profiles, tried in order. Data-centre IPs (Workers, Vercel) often get the web
 * player's "confirm you're not a bot" wall; the mobile, VR and embedded clients usually don't.
 * The first answer with caption tracks wins.
 */
const CLIENTS: Array<{ name: string; header: string; version: string; ua: string; client: Record<string, unknown>; extra?: Record<string, unknown> }> = [
  {
    name: "IOS",
    header: "5",
    version: "20.10.4",
    ua: "com.google.ios.youtube/20.10.4 (iPhone16,2; U; CPU iOS 18_3_2 like Mac OS X;)",
    client: { deviceMake: "Apple", deviceModel: "iPhone16,2", platform: "MOBILE", osName: "iOS", osVersion: "18.3.2.22D82" },
  },
  {
    name: "ANDROID_VR",
    header: "28",
    version: "1.62.20",
    ua: "com.google.android.apps.youtube.vr.oculus/1.62.20 (Linux; U; Android 12L; eureka-user Build/SQ3A.220605.009.A1) gzip",
    client: { deviceMake: "Oculus", deviceModel: "Quest 3", platform: "MOBILE", osName: "Android", osVersion: "12L", androidSdkVersion: 32 },
  },
  {
    name: "ANDROID",
    header: "3",
    version: "19.09.37",
    ua: "com.google.android.youtube/19.09.37 (Linux; U; Android 11) gzip",
    client: { androidSdkVersion: 30, platform: "MOBILE", osName: "Android", osVersion: "11" },
  },
  {
    name: "TVHTML5_SIMPLY_EMBEDDED_PLAYER",
    header: "85",
    version: "2.0",
    ua: WEB_UA,
    client: {},
    extra: { thirdParty: { embedUrl: "https://www.youtube.com" } },
  },
  {
    name: "MWEB",
    header: "2",
    version: "2.20251209.01.00",
    ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
    client: { platform: "MOBILE", osName: "iOS", osVersion: "17.5.1" },
  },
];
const ENDPOINTS = ["https://youtubei.googleapis.com/youtubei/v1/player?prettyPrint=false", "https://www.youtube.com/youtubei/v1/player?prettyPrint=false"];

const timeout = () => AbortSignal.timeout(TIMEOUT_MS);

async function innertube(videoId: string, c: (typeof CLIENTS)[number], endpoint: string): Promise<PlayerResponse | null> {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "*/*",
        "User-Agent": c.ua,
        "X-YouTube-Client-Name": c.header,
        "X-YouTube-Client-Version": c.version,
        Origin: "https://www.youtube.com",
      },
      body: JSON.stringify({
        context: { client: { clientName: c.name, clientVersion: c.version, hl: "en", gl: "US", ...c.client }, user: { lockedSafetyMode: false }, request: { useSsl: true }, ...(c.extra ?? {}) },
        videoId,
        contentCheckOk: true,
        racyCheckOk: true,
      }),
      signal: timeout(),
    });
    return res.ok ? ((await res.json()) as PlayerResponse) : null;
  } catch {
    return null;
  }
}

async function watchPage(videoId: string): Promise<PlayerResponse | null> {
  try {
    const res = await fetch(`https://www.youtube.com/watch?v=${videoId}&hl=en&has_verified=1&bpctr=9999999999`, {
      headers: { "User-Agent": WEB_UA, "Accept-Language": "en-US,en;q=0.8,zh;q=0.6,vi;q=0.5", Cookie: "CONSENT=YES+1; SOCS=CAI" },
      signal: timeout(),
    });
    return res.ok ? playerFromWatchHtml(await res.text()) : null;
  } catch {
    return null;
  }
}

interface OEmbed {
  title?: string;
  author_name?: string;
}
async function oembed(videoId: string): Promise<OEmbed | null> {
  try {
    const res = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}`, { signal: timeout() });
    return res.ok ? ((await res.json()) as OEmbed) : null;
  } catch {
    return null;
  }
}

/**
 * Every client (each on both hosts) until one returns caption tracks; then the watch page. Returns
 * the first response with tracks, else the first playable one, else null. A bot-wall or "login
 * required" answer from one client never stops the search: other clients often see the video fine.
 */
async function player(videoId: string): Promise<{ p: PlayerResponse; ua: string } | null> {
  let playable: PlayerResponse | null = null;
  for (const c of CLIENTS) {
    for (const ep of ENDPOINTS) {
      const p = await innertube(videoId, c, ep);
      if (!p) continue;
      // Caption URLs are fetched with the same client identity that produced them.
      if (tracksFromPlayer(p).length) return { p, ua: c.ua };
      if (p.playabilityStatus?.status === "OK" && p.videoDetails) {
        playable ??= p;
        break; // this client sees the video but it has no captions: try the next client once
      }
    }
  }
  const w = await watchPage(videoId);
  if (w && tracksFromPlayer(w).length) return { p: w, ua: WEB_UA };
  const best = playable ?? (w?.playabilityStatus?.status === "OK" ? w : null);
  return best ? { p: best, ua: WEB_UA } : null;
}

const NO_CC = {
  vi: "Video này không có sẵn phụ đề CC công khai — bạn có thể chuyển sang tab 'Tải file từ máy' để nạp file phụ đề .SRT/.VTT",
  en: "This video has no public CC subtitles. Switch to the 'Upload from device' tab to load an .SRT/.VTT subtitle file.",
  ja: "この動画には公開のCC字幕がありません。「端末からアップロード」タブで .SRT/.VTT 字幕ファイルを読み込んでください。",
  ko: "이 영상에는 공개 CC 자막이 없어요. '기기에서 업로드' 탭에서 .SRT/.VTT 자막 파일을 불러오세요.",
  fr: "Cette vidéo n'a pas de sous-titres CC publics. Passez à l'onglet « Importer depuis l'appareil » pour charger un fichier .SRT/.VTT.",
};
const BAD_LINK = {
  vi: "Link YouTube chưa đúng. Dán link dạng youtube.com/watch?v=…, youtu.be/…, /shorts/… hoặc /embed/….",
  en: "That YouTube link isn't valid. Paste a youtube.com/watch?v=…, youtu.be/…, /shorts/… or /embed/… link.",
  ja: "YouTubeのリンクが正しくありません。youtube.com/watch?v=…、youtu.be/…、/shorts/…、/embed/… の形式で貼り付けてください。",
  ko: "YouTube 링크가 올바르지 않아요. youtube.com/watch?v=…, youtu.be/…, /shorts/… 또는 /embed/… 링크를 붙여 넣으세요.",
  fr: "Ce lien YouTube n'est pas valide. Collez un lien youtube.com/watch?v=…, youtu.be/…, /shorts/… ou /embed/….",
};
const NOT_FOUND = {
  vi: "Không tìm thấy video này (có thể đã bị xoá, để riêng tư hoặc bị chặn theo khu vực).",
  en: "Video not found (it may be deleted, private or region-blocked).",
  ja: "動画が見つかりません（削除、非公開、または地域制限の可能性があります）。",
  ko: "영상을 찾을 수 없어요 (삭제, 비공개 또는 지역 제한일 수 있어요).",
  fr: "Vidéo introuvable (elle a peut-être été supprimée, rendue privée ou bloquée dans votre région).",
};

/** json3 first, then the classic XML (`<text start dur>`), then WebVTT; fragments merged into sentences. */
async function trackCues(baseUrl: string, ua: string) {
  const url = (fmt: string | null) => `${baseUrl.replace(/&fmt=[^&]*/g, "")}${fmt ? `&fmt=${fmt}` : ""}`;
  const get = async (fmt: string | null) => {
    try {
      const res = await fetch(url(fmt), { headers: { "User-Agent": ua }, signal: timeout() });
      return res.ok ? await res.text() : "";
    } catch {
      return "";
    }
  };
  const j = await get("json3");
  if (j.trim()) {
    try {
      const cues = parseJson3(JSON.parse(j));
      if (cues.length) return mergeFragments(cues);
    } catch {
      /* not JSON: fall through */
    }
  }
  const x = await get(null);
  const fromXml = parseTimedTextXml(x);
  if (fromXml.length) return mergeFragments(fromXml);
  const v = await get("vtt");
  return v.trim() ? mergeFragments(parseSubtitles(v, "track.vtt").cues) : [];
}

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const w = q.get("ws");
  const ws = w === "en" || w === "ja" || w === "ko" || w === "fr" ? w : "vi";
  const videoId = parseYouTubeUrl(q.get("videoId") ?? q.get("url") ?? "");
  if (!videoId)
    return Response.json(
      { error: BAD_LINK[ws] },
      { status: 400 },
    );
  const lang = q.get("lang");
  const kind = q.get("kind") === "asr" ? "asr" : "manual";

  const [found, meta] = await Promise.all([player(videoId), lang ? Promise.resolve(null) : oembed(videoId)]);
  const p = found?.p ?? null;

  if (!lang) {
    if (!p && !meta) return Response.json({ error: NOT_FOUND[ws] }, { status: 404 });
    // Pair the Chinese track with one in the workspace language when the video has it.
    const info = captionsInfo(videoId, p ?? {}, meta?.title, ws);
    if (!info.author && meta?.author_name) info.author = meta.author_name;
    // YouTube's own bot-wall wording never reaches the learner: no tracks → one helpful notice.
    return Response.json(
      { ...info, notice: info.chinese.length ? null : NO_CC[ws] },
      { headers: { "Cache-Control": info.tracks.length ? "public, max-age=300, s-maxage=3600" : "no-store" } },
    );
  }

  const tracks = p ? tracksFromPlayer(p) : [];
  const track = tracks.find((t) => t.lang === lang && t.kind === kind) ?? tracks.find((t) => t.lang === lang);
  if (!track) return Response.json({ error: NO_CC[ws] }, { status: 404 });
  const cues = await trackCues(track.baseUrl, found!.ua);
  if (!cues.length) return Response.json({ error: NO_CC[ws] }, { status: 422 });
  return Response.json({ lang: track.lang, kind: track.kind, cues }, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
