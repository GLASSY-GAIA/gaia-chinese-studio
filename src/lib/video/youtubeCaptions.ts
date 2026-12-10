import { EDITION } from "@/config/appEdition";
import { net } from "@/lib/video/net";
import { parseSubtitles } from "@/lib/video/subtitles";
import { captionsInfo, chineseScript, isChineseTrack, tidyCues, parseJson3, parseSrv3, parseTimedTextList, parseTimedTextXml, parseYouTubeUrl, type PlayerResponse, playerFromWatchHtml, tracksFromPlayer } from "@/lib/video/youtube";
import { cleanCues, prepareChineseCues } from "@/lib/video/clean";
import { isWorkspace } from "@/lib/workspace/workspace";
import { sameFamily, supadataEnabled, supadataTranscript } from "@/lib/video/supadata";

/**
 * GET /api/youtube/captions?videoId=<id|url>
 *   → CaptionsInfo { title, durationMs, thumbnail, tracks, chinese, vietnamese, english, translationTrack, embeddable }
 *   (&ws=en|ja|ko|fr|th|id|ms picks a track in that language as translationTrack; default vi)
 * GET /api/youtube/captions?videoId=<id>&lang=zh-Hans[&kind=asr]
 *   → { cues: SubtitleCue[] } for that caption track
 *
 * When YouTube walls the server (data-centre IPs get a bot check, and timedtext needs a PO token),
 * the optional SUPADATA_API_KEY secret reads the same native captions through Supadata.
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
    version: "19.29.1",
    ua: "com.google.ios.youtube/19.29.1 (iPhone16,2; U; CPU iOS 17_5_1 like Mac OS X)",
    client: { deviceMake: "Apple", deviceModel: "iPhone16,2", platform: "MOBILE", osName: "iPhone", osVersion: "17.5.1.21F90" },
  },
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
    const res = await net(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "*/*",
        "User-Agent": c.ua,
        "X-YouTube-Client-Name": c.header,
        "X-YouTube-Client-Version": c.version,
        Origin: "https://www.youtube.com",
        ...cookie(),
      },
      body: JSON.stringify({
        context: { client: { clientName: c.name, clientVersion: c.version, hl: "zh-CN", gl: "US", ...c.client }, user: { lockedSafetyMode: false }, request: { useSsl: true }, ...(c.extra ?? {}) },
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

/** Optional YOUTUBE_COOKIE (a signed-in browser's cookie header) for servers YouTube bot-walls. */
const cookie = (): Record<string, string> => (process.env.YOUTUBE_COOKIE ? { Cookie: process.env.YOUTUBE_COOKIE } : {});

/** Strategy A: the watch page's ytInitialPlayerResponse, asked for in Chinese with a consent cookie. */
async function watchPage(videoId: string): Promise<PlayerResponse | null> {
  try {
    const res = await net(`https://www.youtube.com/watch?v=${videoId}&hl=zh-CN&bpctr=9999999999&has_verified=1`, {
      headers: {
        "User-Agent": WEB_UA,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
        Cookie: [process.env.YOUTUBE_COOKIE, "CONSENT=YES+cb.20210328-17-p0.en+FX+678; SOCS=CAI"].filter(Boolean).join("; "),
      },
      signal: timeout(),
    });
    return res.ok ? playerFromWatchHtml(await res.text()) : null;
  } catch {
    return null;
  }
}

/** Strategy D: the legacy timedtext track list (unsigned URLs), when every player answer was stripped. */
async function timedTextList(videoId: string): Promise<PlayerResponse | null> {
  try {
    const res = await net(`https://www.youtube.com/api/timedtext?type=list&v=${videoId}`, { headers: { "User-Agent": WEB_UA, ...cookie() }, signal: timeout() });
    if (!res.ok) return null;
    const list = parseTimedTextList(await res.text());
    if (!list.length) return null;
    return {
      captions: {
        playerCaptionsTracklistRenderer: {
          captionTracks: list.map((t) => ({
            languageCode: t.lang,
            kind: t.kind === "asr" ? "asr" : undefined,
            name: { simpleText: t.name || t.lang },
            baseUrl: `https://www.youtube.com/api/timedtext?v=${videoId}&lang=${encodeURIComponent(t.lang)}${t.kind === "asr" ? "&kind=asr" : ""}${t.name ? `&name=${encodeURIComponent(t.name)}` : ""}`,
          })),
        },
      },
    };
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
    const res = await net(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}`, { signal: timeout() });
    return res.ok ? ((await res.json()) as OEmbed) : null;
  } catch {
    return null;
  }
}

/**
 * Caption-track discovery cascade, run in parallel so a slow or walled strategy never holds the
 * others up: (A) the watch page in zh-CN, (B) InnerTube IOS, (C) ANDROID_VR / ANDROID /
 * TVHTML5_SIMPLY_EMBEDDED_PLAYER / MWEB, each on both InnerTube hosts, then (D) the legacy
 * timedtext list. The first answer with caption tracks wins (watch page preferred when several
 * do); otherwise the first playable answer (title, length) is returned without tracks.
 */
async function player(videoId: string): Promise<{ p: PlayerResponse; ua: string } | null> {
  type Hit = { p: PlayerResponse; ua: string } | null;
  const attempts: Array<Promise<Hit>> = [
    watchPage(videoId).then((p) => (p ? { p, ua: WEB_UA } : null)),
    ...CLIENTS.flatMap((c) => ENDPOINTS.map((ep) => innertube(videoId, c, ep).then((p) => (p ? { p, ua: c.ua } : null)))),
  ];
  const withTracks = await firstWith(attempts, (h) => Boolean(h && tracksFromPlayer(h.p).length));
  if (withTracks) return withTracks;
  const all = await Promise.all(attempts);
  const playable = all.find((h) => h?.p.playabilityStatus?.status === "OK" && h.p.videoDetails) ?? null;
  const legacy = await timedTextList(videoId);
  if (legacy && tracksFromPlayer(legacy).length) return { p: { ...(playable?.p ?? {}), captions: legacy.captions }, ua: WEB_UA };
  return playable;
}

/**
 * The video's seek-bar storyboard spec (playerStoryboardSpecRenderer), for saved-snippet frames.
 * Same cascade as the caption tracks (watch page, then the IOS / ANDROID / VR / embedded / MWEB
 * InnerTube clients on both hosts); the first answer that carries a storyboard wins.
 */
export async function youtubeStoryboard(videoId: string): Promise<{ spec: string; lengthSeconds: number } | null> {
  const attempts: Array<Promise<PlayerResponse | null>> = [watchPage(videoId), ...CLIENTS.flatMap((c) => ENDPOINTS.map((ep) => innertube(videoId, c, ep)))];
  const hit = await firstWith(attempts, (p) => Boolean(p?.storyboards?.playerStoryboardSpecRenderer?.spec));
  const spec = hit?.storyboards?.playerStoryboardSpecRenderer?.spec;
  return spec ? { spec, lengthSeconds: Number(hit?.videoDetails?.lengthSeconds ?? 0) } : null;
}

/** Resolves with the first result that passes `ok` (in completion order), or null once all settle without one. */
function firstWith<T>(ps: Array<Promise<T>>, ok: (v: T) => boolean): Promise<T | null> {
  return new Promise((resolve) => {
    let left = ps.length;
    if (!left) resolve(null);
    for (const p of ps)
      p.then(
        (v) => (ok(v) ? resolve(v) : --left === 0 && resolve(null)),
        () => --left === 0 && resolve(null),
      );
  });
}

const NO_CC = {
  vi: "Video này không có sẵn phụ đề CC công khai. Hãy tải file phụ đề .SRT/.VTT/.ASS ở bước 2 bên dưới.",
  en: "This video has no public CC subtitles. Load an .SRT/.VTT/.ASS subtitle file in step 2 below.",
  ja: "この動画には公開のCC字幕がありません。下のステップ2で .SRT/.VTT/.ASS 字幕ファイルを読み込んでください。",
  ko: "이 영상에는 공개 CC 자막이 없어요. 아래 2단계에서 .SRT/.VTT/.ASS 자막 파일을 불러오세요.",
  fr: "Cette vidéo n'a pas de sous-titres CC publics. Chargez un fichier .SRT/.VTT/.ASS à l'étape 2 ci-dessous.",
  th: "วิดีโอนี้ไม่มีคำบรรยาย CC สาธารณะ โหลดไฟล์คำบรรยาย .SRT/.VTT/.ASS ในขั้นที่ 2 ด้านล่าง",
  id: "Video ini tidak punya subtitel CC publik. Muat berkas subtitel .SRT/.VTT/.ASS di langkah 2 di bawah.",
  ms: "Video ini tiada sari kata CC awam. Muatkan fail sari kata .SRT/.VTT/.ASS di langkah 2 di bawah.",
  de: "Dieses Video hat keine öffentlichen CC-Untertitel. Lade in Schritt 2 unten eine .SRT/.VTT/.ASS-Untertiteldatei.",
  it: "Questo video non ha sottotitoli CC pubblici. Carica un file di sottotitoli .SRT/.VTT/.ASS al passo 2 qui sotto.",
  ru: "У этого видео нет общедоступных субтитров CC. Загрузите файл субтитров .SRT/.VTT/.ASS на шаге 2 ниже.",
  ar: "لا توجد ترجمة CC عامة لهذا الفيديو. حمّل ملف ترجمة ‎.SRT/.VTT/.ASS‎ في الخطوة 2 أدناه.",
  es: "Este vídeo no tiene subtítulos CC públicos. Carga un archivo de subtítulos .SRT/.VTT/.ASS en el paso 2 de abajo.",
  pt: "Este vídeo não tem legendas CC públicas. Carregue um arquivo de legendas .SRT/.VTT/.ASS no passo 2 abaixo.",
  hi: "इस वीडियो में सार्वजनिक CC सबटाइटल नहीं हैं। नीचे चरण 2 में .SRT/.VTT/.ASS सबटाइटल फ़ाइल लोड करें।",
  zh: "这个视频没有公开的 CC 字幕。请在下方第 2 步加载 .SRT/.VTT/.ASS 字幕文件。",
  da: "Denne video har ingen offentlige CC-undertekster. Indlæs en .SRT/.VTT/.ASS-undertekstfil i trin 2 nedenfor.",
  tl: "Walang pampublikong CC subtitle ang video na ito. Mag-load ng .SRT/.VTT/.ASS na subtitle file sa hakbang 2 sa ibaba.",
};
/** No tracks because YouTube walled the server (bot check / no playable answer), not because the video has none. */
const BLOCKED = {
  vi: "YouTube đang chặn máy chủ đọc phụ đề của video này, nên chưa lấy được phụ đề dù video có thể có sẵn. Hãy tải file .SRT/.VTT/.ASS ở bước 2 bên dưới.",
  en: "YouTube is blocking our server from reading this video's subtitles, so they couldn't be loaded even if the video has them. Load an .SRT/.VTT/.ASS file in step 2 below.",
  ja: "YouTubeがサーバーからの字幕取得をブロックしているため、この動画の字幕を読み込めませんでした（字幕自体はある可能性があります）。下のステップ2で .SRT/.VTT/.ASS ファイルを読み込んでください。",
  ko: "YouTube가 서버의 자막 읽기를 막고 있어서 이 영상의 자막을 불러오지 못했어요(자막은 있을 수 있어요). 아래 2단계에서 .SRT/.VTT/.ASS 파일을 불러오세요.",
  fr: "YouTube empêche notre serveur de lire les sous-titres de cette vidéo, ils n'ont donc pas pu être chargés même s'ils existent. Chargez un fichier .SRT/.VTT/.ASS à l'étape 2 ci-dessous.",
  th: "YouTube กำลังบล็อกไม่ให้เซิร์ฟเวอร์อ่านคำบรรยายของวิดีโอนี้ จึงโหลดไม่ได้แม้วิดีโอจะมีคำบรรยาย โหลดไฟล์ .SRT/.VTT/.ASS ในขั้นที่ 2 ด้านล่าง",
  id: "YouTube memblokir server kami membaca subtitel video ini, jadi subtitel tidak bisa dimuat meski videonya punya. Muat berkas .SRT/.VTT/.ASS di langkah 2 di bawah.",
  ms: "YouTube menyekat pelayan kami daripada membaca sari kata video ini, jadi sari kata tidak dapat dimuatkan walaupun video itu ada. Muatkan fail .SRT/.VTT/.ASS di langkah 2 di bawah.",
  de: "YouTube hindert unseren Server daran, die Untertitel dieses Videos zu lesen, deshalb konnten sie nicht geladen werden, auch wenn es welche gibt. Lade in Schritt 2 unten eine .SRT/.VTT/.ASS-Datei.",
  it: "YouTube impedisce al nostro server di leggere i sottotitoli di questo video, quindi non è stato possibile caricarli anche se esistono. Carica un file .SRT/.VTT/.ASS al passo 2 qui sotto.",
  ru: "YouTube не даёт нашему серверу читать субтитры этого видео, поэтому их не удалось загрузить, даже если они есть. Загрузите файл .SRT/.VTT/.ASS на шаге 2 ниже.",
  ar: "يمنع YouTube خادمنا من قراءة ترجمات هذا الفيديو، لذلك تعذّر تحميلها حتى لو كانت موجودة. حمّل ملف ‎.SRT/.VTT/.ASS‎ في الخطوة 2 أدناه.",
  es: "YouTube impide que nuestro servidor lea los subtítulos de este vídeo, así que no se pudieron cargar aunque existan. Carga un archivo .SRT/.VTT/.ASS en el paso 2 de abajo.",
  pt: "O YouTube está impedindo nosso servidor de ler as legendas deste vídeo, então não foi possível carregá-las mesmo que existam. Carregue um arquivo .SRT/.VTT/.ASS no passo 2 abaixo.",
  hi: "YouTube हमारे सर्वर को इस वीडियो के सबटाइटल पढ़ने नहीं दे रहा, इसलिए वे मौजूद होने पर भी लोड नहीं हो सके। नीचे चरण 2 में .SRT/.VTT/.ASS फ़ाइल लोड करें।",
  zh: "YouTube 阻止了我们的服务器读取这个视频的字幕，所以即使有字幕也无法加载。请在下方第 2 步加载 .SRT/.VTT/.ASS 文件。",
  da: "YouTube blokerer vores server fra at læse videoens undertekster, så de kunne ikke indlæses, selv hvis videoen har dem. Indlæs en .SRT/.VTT/.ASS-fil i trin 2 nedenfor.",
  tl: "Hinaharangan ng YouTube ang server namin sa pagbasa ng mga subtitle ng video na ito, kaya hindi ito na-load kahit mayroon. Mag-load ng .SRT/.VTT/.ASS na file sa hakbang 2 sa ibaba.",
};
const BAD_LINK = {
  vi: "Link YouTube chưa đúng. Dán link dạng youtube.com/watch?v=…, youtu.be/…, /shorts/… hoặc /embed/….",
  en: "That YouTube link isn't valid. Paste a youtube.com/watch?v=…, youtu.be/…, /shorts/… or /embed/… link.",
  ja: "YouTubeのリンクが正しくありません。youtube.com/watch?v=…、youtu.be/…、/shorts/…、/embed/… の形式で貼り付けてください。",
  ko: "YouTube 링크가 올바르지 않아요. youtube.com/watch?v=…, youtu.be/…, /shorts/… 또는 /embed/… 링크를 붙여 넣으세요.",
  fr: "Ce lien YouTube n'est pas valide. Collez un lien youtube.com/watch?v=…, youtu.be/…, /shorts/… ou /embed/….",
  th: "ลิงก์ YouTube ไม่ถูกต้อง วางลิงก์แบบ youtube.com/watch?v=…, youtu.be/…, /shorts/… หรือ /embed/…",
  id: "Tautan YouTube tidak valid. Tempel tautan youtube.com/watch?v=…, youtu.be/…, /shorts/… atau /embed/….",
  ms: "Pautan YouTube tidak sah. Tampal pautan youtube.com/watch?v=…, youtu.be/…, /shorts/… atau /embed/….",
  de: "Dieser YouTube-Link ist ungültig. Füge einen Link der Form youtube.com/watch?v=…, youtu.be/…, /shorts/… oder /embed/… ein.",
  it: "Questo link di YouTube non è valido. Incolla un link youtube.com/watch?v=…, youtu.be/…, /shorts/… o /embed/….",
  ru: "Ссылка YouTube недействительна. Вставьте ссылку вида youtube.com/watch?v=…, youtu.be/…, /shorts/… или /embed/….",
  ar: "رابط YouTube هذا غير صالح. الصق رابطًا بالشكل youtube.com/watch?v=… أو youtu.be/… أو ‎/shorts/…‎ أو ‎/embed/…‎.",
  es: "Este enlace de YouTube no es válido. Pega un enlace youtube.com/watch?v=…, youtu.be/…, /shorts/… o /embed/….",
  pt: "Este link do YouTube não é válido. Cole um link youtube.com/watch?v=…, youtu.be/…, /shorts/… ou /embed/….",
  hi: "यह YouTube लिंक सही नहीं है। youtube.com/watch?v=…, youtu.be/…, /shorts/… या /embed/… जैसा लिंक चिपकाएँ।",
  zh: "YouTube 链接无效。请粘贴 youtube.com/watch?v=…、youtu.be/…、/shorts/… 或 /embed/… 形式的链接。",
  da: "Dette YouTube-link er ugyldigt. Indsæt et link som youtube.com/watch?v=…, youtu.be/…, /shorts/… eller /embed/….",
  tl: "Hindi wasto ang YouTube link na ito. Mag-paste ng link na youtube.com/watch?v=…, youtu.be/…, /shorts/… o /embed/….",
};
const NOT_FOUND = {
  vi: "Không tìm thấy video này (có thể đã bị xoá, để riêng tư hoặc bị chặn theo khu vực).",
  en: "Video not found (it may be deleted, private or region-blocked).",
  ja: "動画が見つかりません（削除、非公開、または地域制限の可能性があります）。",
  ko: "영상을 찾을 수 없어요 (삭제, 비공개 또는 지역 제한일 수 있어요).",
  fr: "Vidéo introuvable (elle a peut-être été supprimée, rendue privée ou bloquée dans votre région).",
  th: "ไม่พบวิดีโอนี้ (อาจถูกลบ ตั้งเป็นส่วนตัว หรือถูกบล็อกในภูมิภาคของคุณ)",
  id: "Video tidak ditemukan (mungkin sudah dihapus, dibuat privat, atau diblokir di wilayahmu).",
  ms: "Video tidak dijumpai (mungkin telah dipadam, dijadikan peribadi atau disekat di rantau anda).",
  de: "Video nicht gefunden (es wurde vielleicht gelöscht, ist privat oder in deiner Region gesperrt).",
  it: "Video non trovato (potrebbe essere stato eliminato, reso privato o bloccato nella tua regione).",
  ru: "Видео не найдено (возможно, оно удалено, скрыто или заблокировано в вашем регионе).",
  ar: "لم يُعثر على الفيديو (ربما حُذف أو أصبح خاصًا أو محجوبًا في منطقتك).",
  es: "No se encontró el vídeo (puede que se haya borrado, sea privado o esté bloqueado en tu región).",
  pt: "Vídeo não encontrado (pode ter sido excluído, estar privado ou bloqueado na sua região).",
  hi: "वीडियो नहीं मिला (हो सकता है वह हटा दिया गया हो, निजी हो या आपके क्षेत्र में अवरुद्ध हो)।",
  zh: "找不到这个视频（可能已被删除、设为私密或因地区限制无法观看）。",
  da: "Videoen blev ikke fundet (den er måske slettet, privat eller blokeret i din region).",
  tl: "Hindi nahanap ang video (maaaring binura, ginawang pribado o naka-block sa rehiyon mo).",
};

/**
 * json3 first, then srv3 (`<p t d>`), the raw base URL (srv1 `<text start dur>`), then WebVTT;
 * when the signed URL answers nothing (a walled server IP), the unsigned timedtext URL is tried.
 * Fragments are merged into sentences.
 */
async function trackCues(baseUrl: string, ua: string, videoId: string, lang: string, kind: string) {
  const get = async (base: string, fmt: string | null) => {
    try {
      const res = await net(`${base.replace(/&fmt=[^&]*/g, "")}${fmt ? `&fmt=${fmt}` : ""}`, { headers: { "User-Agent": ua, "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8", ...cookie() }, signal: timeout() });
      return res.ok ? await res.text() : "";
    } catch {
      return "";
    }
  };
  const fromBase = async (base: string) => {
    const j = await get(base, "json3");
    if (j.trim()) {
      try {
        const cues = parseJson3(JSON.parse(j));
        if (cues.length) return cues;
      } catch {
        /* not JSON: fall through */
      }
    }
    const s3 = parseSrv3(await get(base, "srv3"));
    if (s3.length) return s3;
    const raw = await get(base, null);
    const x = parseTimedTextXml(raw);
    if (x.length) return x;
    const p = parseSrv3(raw);
    if (p.length) return p;
    const v = await get(base, "vtt");
    return v.trim() ? parseSubtitles(v, "track.vtt").cues : [];
  };
  let cues = await fromBase(baseUrl);
  if (!cues.length && !/\/api\/timedtext\?v=/.test(baseUrl)) cues = await fromBase(`https://www.youtube.com/api/timedtext?v=${videoId}&lang=${encodeURIComponent(lang)}${kind === "asr" ? "&kind=asr" : ""}`);
  return tidyCues(cues);
}

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const w = q.get("ws");
  const ws = isWorkspace(w) ? w : "vi";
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
    let info = captionsInfo(videoId, p ?? {}, meta?.title, ws);
    // Walled server: ask Supadata (when configured) which caption languages the video really has.
    let via: "youtube" | "supadata" = "youtube";
    if (!info.chinese.length && supadataEnabled()) {
      const sd = await supadataTranscript(videoId, "zh");
      if (sd && sd.availableLangs.some((l) => sameFamily(l, "zh"))) {
        const captionTracks = sd.availableLangs.map((l) => ({ languageCode: l, baseUrl: `supadata:${l}`, name: { simpleText: l } }));
        info = captionsInfo(videoId, { ...(p ?? {}), captions: { playerCaptionsTracklistRenderer: { captionTracks } } }, meta?.title, ws);
        via = "supadata";
      }
    }
    if (!info.author && meta?.author_name) info.author = meta.author_name;
    const walled = !p || p.playabilityStatus?.status !== "OK";
    // YouTube's own bot-wall wording never reaches the learner: no tracks → one helpful notice.
    return Response.json(
      { ...info, via, notice: info.chinese.length ? null : walled ? BLOCKED[ws] : NO_CC[ws] },
      { headers: { "Cache-Control": info.tracks.length ? "public, max-age=300, s-maxage=3600" : "no-store" } },
    );
  }

  const tracks = p ? tracksFromPlayer(p) : [];
  let track: { lang: string; kind: "manual" | "asr"; name?: string; vssId?: string } | undefined = tracks.find((t) => t.lang === lang && t.kind === kind) ?? tracks.find((t) => t.lang === lang);
  let raw = track && "baseUrl" in track ? await trackCues((track as { baseUrl: string }).baseUrl, found!.ua, videoId, track.lang, track.kind) : [];
  // The signed URL answered nothing (PO token / walled IP) or the player was walled: Supadata, if configured.
  if (!raw.length && supadataEnabled()) {
    const sd = await supadataTranscript(videoId, lang);
    if (sd && sameFamily(sd.lang, lang)) {
      raw = tidyCues(sd.cues);
      track = track ?? { lang, kind: "manual", name: lang };
    }
  }
  if (!track) return Response.json({ error: NO_CC[ws] }, { status: 404 });
  if (!raw.length) return Response.json({ error: NO_CC[ws] }, { status: 422 });
  // Chinese: cleaned (tags, sound effects, stacked translations) and converted to Simplified.
  const zh = EDITION.target === "zh" && isChineseTrack(track);
  const prepared = zh ? prepareChineseCues(raw, { traditional: chineseScript(track) === "traditional" }) : { cues: cleanCues(raw), converted: false, secondary: null };
  return Response.json(
    { lang: track.lang, kind: track.kind, cues: prepared.cues, converted: prepared.converted, secondary: prepared.secondary },
    { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } },
  );
}
