import { EDITION } from "@/config/appEdition";
import { net } from "@/lib/video/net";
import { parseSubtitles } from "@/lib/video/subtitles";
import { captionsInfo, chineseScript, isChineseTrack, tidyCues, parseJson3, parseSrv3, parseTimedTextList, parseTimedTextXml, parseYouTubeUrl, type PlayerResponse, playerFromWatchHtml, tracksFromPlayer } from "@/lib/video/youtube";
import type { SubtitleCue } from "@/lib/video/subtitles";
import { cleanCues, prepareChineseCues } from "@/lib/video/clean";
import { isWorkspace } from "@/lib/workspace/workspace";
import { sameFamily, supadataEnabled, supadataTranscript } from "@/lib/video/supadata";

/**
 * GET /api/youtube/captions?videoId=<id|url>
 *   → CaptionsInfo { title, durationMs, thumbnail, tracks, chinese, vietnamese, english, translationTrack, embeddable }
 *     plus `cues` / `cuesTrack` for the default Chinese track (fetched in the same call, so the
 *     picker can build the room without a second request) or `cuesError` when YouTube listed the
 *     track but refused its lines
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
    ua: "com.google.android.youtube/19.09.37 (Linux; U; Android 14) gzip",
    client: { androidSdkVersion: 34, platform: "MOBILE", osName: "Android", osVersion: "14" },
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

/** One answer from a discovery strategy: the player response, the UA that asked, and the client's rank. */
export interface Hit {
  p: PlayerResponse;
  ua: string;
  /** Client name (IOS, ANDROID, …, WEB for the watch page, LIST for the legacy list). */
  client: string;
  /** Lower is better: the order cue downloads are tried in. */
  rank: number;
}

/**
 * Track URLs from the web clients (watch page, MWEB) carry `exp=xpe`: YouTube then answers the cue
 * download with `200 OK` and an empty body unless a browser Proof-of-Origin token (`pot`) is
 * attached, which a server can't mint. URLs from the IOS / ANDROID / TV clients don't, so those
 * are tried first.
 */
export const needsPot = (url: string) => /[?&]exp=[^&]*\bxpe\b/.test(url) || /[?&]pot=/.test(url);

/** Download order: native-app clients first, web last (see needsPot). */
const RANK: Record<string, number> = { IOS: 0, ANDROID: 1, ANDROID_VR: 2, TVHTML5_SIMPLY_EMBEDDED_PLAYER: 3, MWEB: 4, WEB: 5, LIST: 6 };

/** Every discovery strategy, started at once. */
function attempts(videoId: string): Array<Promise<Hit | null>> {
  return [
    watchPage(videoId).then((p) => (p ? { p, ua: WEB_UA, client: "WEB", rank: RANK.WEB } : null)),
    ...CLIENTS.flatMap((c, i) => ENDPOINTS.map((ep) => innertube(videoId, c, ep).then((p) => (p ? { p, ua: c.ua, client: c.name, rank: (RANK[c.name] ?? 4) + i / 100 } : null)))),
  ];
}

const hasTracks = (h: Hit | null) => Boolean(h && tracksFromPlayer(h.p).length);
const hasCleanTracks = (h: Hit | null) => Boolean(h && tracksFromPlayer(h.p).some((t) => !needsPot(t.baseUrl)));

/**
 * Caption-track discovery cascade, run in parallel so a slow or walled strategy never holds the
 * others up: (A) the watch page in zh-CN, (B) InnerTube IOS, (C) ANDROID_VR / ANDROID /
 * TVHTML5_SIMPLY_EMBEDDED_PLAYER / MWEB, each on both InnerTube hosts, then (D) the legacy
 * timedtext list.
 *
 * Returns as soon as one client answers with downloadable (pot-free) track URLs, or once every
 * strategy has settled. `hits` holds every answer with tracks received so far, best client first:
 * cue downloads walk that list, so a web URL that answers 0 bytes never ends the search.
 * `primary` is the answer used for the title, length and track list.
 */
async function discover(videoId: string): Promise<{ primary: Hit | null; hits: Hit[] }> {
  const all = attempts(videoId);
  const got: Hit[] = [];
  for (const a of all) void a.then((h) => h && got.push(h));
  const clean = await firstWith(all, hasCleanTracks);
  if (!clean) await Promise.all(all);
  let hits = got.filter(hasTracks).sort((a, b) => a.rank - b.rank);
  if (!hits.length) {
    const legacy = await timedTextList(videoId);
    if (legacy && tracksFromPlayer(legacy).length) {
      const playable = got.find((h) => h.p.playabilityStatus?.status === "OK" && h.p.videoDetails);
      hits = [{ p: { ...(playable?.p ?? {}), captions: legacy.captions }, ua: WEB_UA, client: "LIST", rank: RANK.LIST }];
    }
  }
  // The track list: the answer with the most tracks (web clients sometimes list more), else the first playable one.
  const primary =
    [...hits].sort((a, b) => tracksFromPlayer(b.p).length - tracksFromPlayer(a.p).length || a.rank - b.rank)[0] ??
    got.find((h) => h.p.playabilityStatus?.status === "OK" && h.p.videoDetails) ??
    got[0] ??
    null;
  // Title / length from any playable answer when the track answer lacks them.
  if (primary && !primary.p.videoDetails) {
    const withDetails = got.find((h) => h.p.videoDetails);
    if (withDetails) return { primary: { ...primary, p: { ...primary.p, videoDetails: withDetails.p.videoDetails, playabilityStatus: primary.p.playabilityStatus ?? withDetails.p.playabilityStatus } }, hits };
  }
  return { primary, hits };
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
  vi: "Video này không có sẵn phụ đề CC công khai — bạn có thể chuyển sang tab 'Tải file từ máy' để nạp file phụ đề .SRT/.VTT",
  en: "This video has no public CC subtitles. Switch to the 'Upload from device' tab to load an .SRT/.VTT subtitle file.",
  ja: "この動画には公開のCC字幕がありません。「端末からアップロード」タブで .SRT/.VTT 字幕ファイルを読み込んでください。",
  ko: "이 영상에는 공개 CC 자막이 없어요. '기기에서 업로드' 탭에서 .SRT/.VTT 자막 파일을 불러오세요.",
  fr: "Cette vidéo n'a pas de sous-titres CC publics. Passez à l'onglet « Importer depuis l'appareil » pour charger un fichier .SRT/.VTT.",
  th: "วิดีโอนี้ไม่มีคำบรรยาย CC สาธารณะ เปลี่ยนไปที่แท็บ 'อัปโหลดจากอุปกรณ์' เพื่อโหลดไฟล์คำบรรยาย .SRT/.VTT",
  id: "Video ini tidak punya subtitel CC publik. Pindah ke tab 'Unggah dari perangkat' untuk memuat berkas subtitel .SRT/.VTT.",
  ms: "Video ini tiada sari kata CC awam. Tukar ke tab 'Muat naik dari peranti' untuk memuatkan fail sari kata .SRT/.VTT.",
  de: "Dieses Video hat keine öffentlichen CC-Untertitel. Wechsle zum Tab „Vom Gerät hochladen“, um eine .SRT/.VTT-Untertiteldatei zu laden.",
  it: "Questo video non ha sottotitoli CC pubblici. Passa alla scheda «Carica dal dispositivo» per caricare un file di sottotitoli .SRT/.VTT.",
  ru: "У этого видео нет общедоступных субтитров CC. Перейдите на вкладку «Загрузить с устройства», чтобы загрузить файл субтитров .SRT/.VTT.",
  ar: "لا توجد ترجمة CC عامة لهذا الفيديو. انتقل إلى تبويب «رفع من الجهاز» لتحميل ملف ترجمة ‎.SRT/.VTT‎.",
  es: "Este vídeo no tiene subtítulos CC públicos. Ve a la pestaña «Subir desde el dispositivo» para cargar un archivo de subtítulos .SRT/.VTT.",
  pt: "Este vídeo não tem legendas CC públicas. Vá para a aba “Enviar do dispositivo” para carregar um arquivo de legendas .SRT/.VTT.",
  hi: "इस वीडियो में सार्वजनिक CC सबटाइटल नहीं हैं। .SRT/.VTT सबटाइटल फ़ाइल लोड करने के लिए 'डिवाइस से अपलोड' टैब पर जाएँ।",
  zh: "这个视频没有公开的 CC 字幕。请切换到「从设备上传」标签页，加载 .SRT/.VTT 字幕文件。",
  da: "Denne video har ingen offentlige CC-undertekster. Skift til fanen »Upload fra enhed« for at indlæse en .SRT/.VTT-undertekstfil.",
  tl: "Walang pampublikong CC subtitle ang video na ito. Lumipat sa tab na “Mag-upload mula sa device” para mag-load ng .SRT/.VTT na subtitle file.",
};
/** No tracks because YouTube walled the server (bot check / no playable answer), not because the video has none. */
const BLOCKED = {
  vi: "YouTube đang chặn máy chủ đọc phụ đề của video này, nên chưa lấy được phụ đề dù video có thể có sẵn. Bạn có thể nạp file .SRT/.VTT bên dưới, hoặc chuyển sang tab 'Tải file từ máy'.",
  en: "YouTube is blocking our server from reading this video's subtitles, so they couldn't be loaded even if the video has them. You can load an .SRT/.VTT file below, or switch to the 'Upload from device' tab.",
  ja: "YouTubeがサーバーからの字幕取得をブロックしているため、この動画の字幕を読み込めませんでした（字幕自体はある可能性があります）。下で .SRT/.VTT ファイルを読み込むか、「端末からアップロード」タブを使ってください。",
  ko: "YouTube가 서버의 자막 읽기를 막고 있어서 이 영상의 자막을 불러오지 못했어요(자막은 있을 수 있어요). 아래에서 .SRT/.VTT 파일을 불러오거나 '기기에서 업로드' 탭을 사용하세요.",
  fr: "YouTube empêche notre serveur de lire les sous-titres de cette vidéo, ils n'ont donc pas pu être chargés même s'ils existent. Chargez un fichier .SRT/.VTT ci-dessous ou passez à l'onglet « Importer depuis l'appareil ».",
  th: "YouTube กำลังบล็อกไม่ให้เซิร์ฟเวอร์อ่านคำบรรยายของวิดีโอนี้ จึงโหลดไม่ได้แม้วิดีโอจะมีคำบรรยาย โหลดไฟล์ .SRT/.VTT ด้านล่าง หรือเปลี่ยนไปที่แท็บ 'อัปโหลดจากอุปกรณ์'",
  id: "YouTube memblokir server kami membaca subtitel video ini, jadi subtitel tidak bisa dimuat meski videonya punya. Muat berkas .SRT/.VTT di bawah, atau pindah ke tab 'Unggah dari perangkat'.",
  ms: "YouTube menyekat pelayan kami daripada membaca sari kata video ini, jadi sari kata tidak dapat dimuatkan walaupun video itu ada. Muatkan fail .SRT/.VTT di bawah, atau tukar ke tab 'Muat naik dari peranti'.",
  de: "YouTube hindert unseren Server daran, die Untertitel dieses Videos zu lesen, deshalb konnten sie nicht geladen werden, auch wenn es welche gibt. Lade unten eine .SRT/.VTT-Datei oder wechsle zum Tab „Vom Gerät hochladen“.",
  it: "YouTube impedisce al nostro server di leggere i sottotitoli di questo video, quindi non è stato possibile caricarli anche se esistono. Carica un file .SRT/.VTT qui sotto o passa alla scheda «Carica dal dispositivo».",
  ru: "YouTube не даёт нашему серверу читать субтитры этого видео, поэтому их не удалось загрузить, даже если они есть. Загрузите файл .SRT/.VTT ниже или перейдите на вкладку «Загрузить с устройства».",
  ar: "يمنع YouTube خادمنا من قراءة ترجمات هذا الفيديو، لذلك تعذّر تحميلها حتى لو كانت موجودة. يمكنك تحميل ملف ‎.SRT/.VTT‎ أدناه، أو الانتقال إلى تبويب «رفع من الجهاز».",
  es: "YouTube impide que nuestro servidor lea los subtítulos de este vídeo, así que no se pudieron cargar aunque existan. Puedes cargar un archivo .SRT/.VTT abajo o ir a la pestaña «Subir desde el dispositivo».",
  pt: "O YouTube está impedindo nosso servidor de ler as legendas deste vídeo, então não foi possível carregá-las mesmo que existam. Você pode carregar um arquivo .SRT/.VTT abaixo ou ir para a aba “Enviar do dispositivo”.",
  hi: "YouTube हमारे सर्वर को इस वीडियो के सबटाइटल पढ़ने नहीं दे रहा, इसलिए वे मौजूद होने पर भी लोड नहीं हो सके। आप नीचे .SRT/.VTT फ़ाइल लोड कर सकते हैं या 'डिवाइस से अपलोड' टैब पर जा सकते हैं।",
  zh: "YouTube 阻止了我们的服务器读取这个视频的字幕，所以即使有字幕也无法加载。你可以在下面加载 .SRT/.VTT 文件，或切换到「从设备上传」标签页。",
  da: "YouTube blokerer vores server fra at læse videoens undertekster, så de kunne ikke hentes, selv hvis de findes. Du kan indlæse en .SRT/.VTT-fil nedenfor eller skifte til fanen »Upload fra enhed«.",
  tl: "Hinaharangan ng YouTube ang server namin sa pagbasa ng subtitle ng video na ito, kaya hindi ito ma-load kahit mayroon. Puwede kang mag-load ng .SRT/.VTT file sa ibaba, o lumipat sa tab na “Mag-upload mula sa device”.",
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

/** Server could find the subtitle track but YouTube refused to hand over its lines. */
const CUES_BLOCKED = {
  vi: "Đã tìm thấy phụ đề nhưng YouTube không cho máy chủ tải nội dung phụ đề lúc này. Bạn thử lại sau ít phút, cài tiện ích Gaia, hoặc nạp file .SRT/.VTT/.ASS của video ngay bên dưới.",
  en: "Subtitles were found, but YouTube wouldn't let our server download their lines just now. Try again in a few minutes, install the Gaia extension, or load the video's .SRT/.VTT/.ASS file below.",
  ja: "字幕は見つかりましたが、YouTubeがサーバーへの字幕本文の提供を拒否しました。数分後に再試行するか、Gaia拡張機能を入れるか、下で .SRT/.VTT/.ASS ファイルを読み込んでください。",
  ko: "자막은 찾았지만 YouTube가 지금 서버에 자막 내용을 내려주지 않았어요. 몇 분 뒤 다시 시도하거나, Gaia 확장 프로그램을 설치하거나, 아래에서 .SRT/.VTT/.ASS 파일을 불러오세요.",
  fr: "Des sous-titres ont été trouvés, mais YouTube a refusé que notre serveur en télécharge les lignes pour l'instant. Réessayez dans quelques minutes, installez l'extension Gaia ou chargez le fichier .SRT/.VTT/.ASS ci-dessous.",
  th: "พบคำบรรยายแล้ว แต่ YouTube ไม่ยอมให้เซิร์ฟเวอร์ดาวน์โหลดเนื้อหาในตอนนี้ ลองใหม่ในอีกไม่กี่นาที ติดตั้งส่วนขยาย Gaia หรือโหลดไฟล์ .SRT/.VTT/.ASS ด้านล่าง",
  id: "Subtitel ditemukan, tetapi YouTube belum mengizinkan server kami mengunduh isinya. Coba lagi beberapa menit lagi, pasang ekstensi Gaia, atau muat berkas .SRT/.VTT/.ASS di bawah.",
  ms: "Sari kata dijumpai, tetapi YouTube tidak membenarkan pelayan kami memuat turun kandungannya buat masa ini. Cuba lagi selepas beberapa minit, pasang sambungan Gaia, atau muatkan fail .SRT/.VTT/.ASS di bawah.",
  de: "Untertitel wurden gefunden, aber YouTube lässt unseren Server ihre Zeilen gerade nicht herunterladen. Versuch es in ein paar Minuten erneut, installiere die Gaia-Erweiterung oder lade unten eine .SRT/.VTT/.ASS-Datei.",
  it: "I sottotitoli sono stati trovati, ma YouTube non permette al nostro server di scaricarne le righe in questo momento. Riprova tra qualche minuto, installa l'estensione Gaia o carica un file .SRT/.VTT/.ASS qui sotto.",
  ru: "Субтитры найдены, но YouTube сейчас не даёт нашему серверу скачать их текст. Попробуйте через несколько минут, установите расширение Gaia или загрузите файл .SRT/.VTT/.ASS ниже.",
  ar: "عُثر على الترجمة، لكن YouTube لم يسمح لخادمنا بتنزيل نصها الآن. أعد المحاولة بعد دقائق، أو ثبّت إضافة Gaia، أو حمّل ملف ‎.SRT/.VTT/.ASS‎ أدناه.",
  es: "Se encontraron subtítulos, pero YouTube no deja que nuestro servidor descargue sus líneas ahora mismo. Inténtalo en unos minutos, instala la extensión Gaia o carga un archivo .SRT/.VTT/.ASS abajo.",
  pt: "As legendas foram encontradas, mas o YouTube não deixou nosso servidor baixar o texto agora. Tente de novo em alguns minutos, instale a extensão Gaia ou carregue um arquivo .SRT/.VTT/.ASS abaixo.",
  hi: "सबटाइटल मिल गए, पर YouTube अभी हमारे सर्वर को उनकी पंक्तियाँ डाउनलोड नहीं करने दे रहा। कुछ मिनट बाद फिर कोशिश करें, Gaia एक्सटेंशन इंस्टॉल करें, या नीचे .SRT/.VTT/.ASS फ़ाइल लोड करें।",
  zh: "已找到字幕，但 YouTube 暂时不允许服务器下载字幕内容。请几分钟后重试、安装 Gaia 扩展，或在下面加载 .SRT/.VTT/.ASS 文件。",
  da: "Underteksterne blev fundet, men YouTube lader ikke vores server hente linjerne lige nu. Prøv igen om et par minutter, installer Gaia-udvidelsen, eller indlæs en .SRT/.VTT/.ASS-fil nedenfor.",
  tl: "Nahanap ang subtitle, pero ayaw pa ng YouTube na i-download ng server namin ang mga linya nito. Subukan ulit pagkalipas ng ilang minuto, i-install ang Gaia extension, o mag-load ng .SRT/.VTT/.ASS file sa ibaba.",
};

const TIMEDTEXT_FORMATS: Array<string | null> = [null, "srv3", "json3", "vtt"];

/** Any caption body → cues: srv1 `<text>`, srv3 `<p t d>`, json3, or WebVTT. Empty when it holds no lines. */
export function parseCaptionBody(body: string): SubtitleCue[] {
  const s = body.trim();
  if (!s) return [];
  if (s[0] === "{") {
    try {
      return parseJson3(JSON.parse(s));
    } catch {
      return [];
    }
  }
  if (/^WEBVTT/.test(s)) return parseSubtitles(s, "track.vtt").cues;
  const x = parseTimedTextXml(s);
  if (x.length) return x;
  return parseSrv3(s);
}

/**
 * One track URL → cues, through the format cascade: the raw base URL (srv1 XML, the most reliable
 * on IOS / ANDROID URLs), then `fmt=srv3`, `fmt=json3` and `fmt=vtt`. A `200 OK` counts only when
 * the body is non-empty and parses into at least one cue (YouTube answers 0 bytes when it wants a
 * PO token).
 */
async function downloadTrack(baseUrl: string, ua: string, videoId: string): Promise<SubtitleCue[]> {
  const base = baseUrl.replace(/&fmt=[^&]*/g, "").replace(/&tlang=[^&]*/g, "");
  for (const fmt of TIMEDTEXT_FORMATS) {
    try {
      const res = await net(`${base}${fmt ? `&fmt=${fmt}` : ""}`, {
        headers: { "User-Agent": ua, Accept: "*/*", "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8", Referer: `https://www.youtube.com/watch?v=${videoId}`, Origin: "https://www.youtube.com", ...cookie() },
        signal: timeout(),
      });
      if (!res.ok) continue;
      const cues = tidyCues(parseCaptionBody(await res.text()));
      if (cues.length) return cues;
    } catch {
      /* next format */
    }
  }
  return [];
}

type Wanted = { lang: string; kind: "manual" | "asr" };
const pick = <T extends Wanted>(tracks: T[], w: Wanted) => tracks.find((t) => t.lang === w.lang && t.kind === w.kind) ?? tracks.find((t) => t.lang === w.lang);

/**
 * Cues for one track: every client that listed it is tried in rank order (pot-free URLs first),
 * then the unsigned timedtext URL, then Supadata when configured.
 */
async function loadTrackCues(videoId: string, hits: Hit[], w: Wanted): Promise<{ cues: SubtitleCue[]; track: (Wanted & { name?: string; vssId?: string }) | null }> {
  const cands = hits
    .flatMap((h) => {
      const t = pick(tracksFromPlayer(h.p), w);
      return t && !t.baseUrl.startsWith("supadata:") ? [{ t, ua: h.ua, rank: h.rank + (needsPot(t.baseUrl) ? 10 : 0) }] : [];
    })
    .sort((a, b) => a.rank - b.rank);
  const seen = new Set<string>();
  for (const c of cands) {
    if (seen.has(c.t.baseUrl)) continue;
    seen.add(c.t.baseUrl);
    const cues = await downloadTrack(c.t.baseUrl, c.ua, videoId);
    if (cues.length) return { cues, track: c.t };
  }
  const listed = cands[0]?.t ?? null;
  const unsigned = await downloadTrack(`https://www.youtube.com/api/timedtext?v=${videoId}&lang=${encodeURIComponent(w.lang)}${w.kind === "asr" ? "&kind=asr" : ""}`, WEB_UA, videoId);
  if (unsigned.length) return { cues: unsigned, track: listed ?? { ...w, name: w.lang } };
  if (supadataEnabled()) {
    const sd = await supadataTranscript(videoId, w.lang);
    if (sd && sameFamily(sd.lang, w.lang)) {
      const cues = tidyCues(sd.cues);
      if (cues.length) return { cues, track: listed ?? { ...w, name: w.lang } };
    }
  }
  return { cues: [], track: listed };
}

/** Chinese: cleaned (tags, sound effects, stacked translations) and converted to Simplified. Others: cleaned. */
function prepare(track: Wanted & { name?: string; vssId?: string }, raw: SubtitleCue[]) {
  const zh = EDITION.target === "zh" && isChineseTrack(track);
  return zh ? prepareChineseCues(raw, { traditional: chineseScript(track) === "traditional" }) : { cues: cleanCues(raw), converted: false, secondary: null };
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

  const [found, meta] = await Promise.all([discover(videoId), lang ? Promise.resolve(null) : oembed(videoId)]);
  const p = found.primary?.p ?? null;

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

    // Atomic: the default Chinese track's cues ride along, so "Create video room" needs no second
    // fetch and a signed track URL can't expire in between.
    const first = info.chinese[0];
    let cues: SubtitleCue[] = [];
    let extra: { converted: boolean; secondary: SubtitleCue[] | null } = { converted: false, secondary: null };
    if (first) {
      const got = await loadTrackCues(videoId, found.hits, first);
      if (got.cues.length) {
        const prepared = prepare(got.track ?? first, got.cues);
        cues = prepared.cues;
        extra = { converted: prepared.converted, secondary: prepared.secondary };
      }
    }
    // YouTube's own bot-wall wording never reaches the learner: no tracks → one helpful notice.
    const notice = !info.chinese.length ? (walled ? BLOCKED[ws] : NO_CC[ws]) : null;
    return Response.json(
      {
        ...info,
        via,
        notice,
        cues,
        cuesTrack: first && cues.length ? { lang: first.lang, kind: first.kind } : null,
        converted: extra.converted,
        secondary: extra.secondary,
        cuesError: first && !cues.length ? CUES_BLOCKED[ws] : null,
      },
      { headers: { "Cache-Control": info.tracks.length && (cues.length || !first) ? "public, max-age=300, s-maxage=3600" : "no-store" } },
    );
  }

  const listed = found.hits.length ? tracksFromPlayer(found.hits[0].p) : [];
  const got = await loadTrackCues(videoId, found.hits, { lang, kind });
  const track = got.track ?? pick(listed, { lang, kind }) ?? null;
  if (!track && !got.cues.length) return Response.json({ error: NO_CC[ws] }, { status: 404 });
  if (!got.cues.length) return Response.json({ error: CUES_BLOCKED[ws] }, { status: 422, headers: { "Cache-Control": "no-store" } });
  const prepared = prepare(track ?? { lang, kind }, got.cues);
  if (!prepared.cues.length) return Response.json({ error: NO_CC[ws] }, { status: 422 });
  return Response.json(
    { lang: track?.lang ?? lang, kind: track?.kind ?? kind, cues: prepared.cues, converted: prepared.converted, secondary: prepared.secondary },
    { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } },
  );
}
