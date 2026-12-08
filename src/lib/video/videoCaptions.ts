import { EDITION } from "@/config/appEdition";
import { GET as youtubeCaptions } from "@/lib/video/youtubeCaptions";
import { net } from "@/lib/video/net";
import { parseYouTubeUrl, tidyCues } from "@/lib/video/youtube";
import { cleanCues, prepareChineseCues } from "@/lib/video/clean";
import { isWorkspace, type WorkspaceId } from "@/lib/workspace/workspace";
import {
  type BilibiliPlayer,
  type BilibiliView,
  type RawBiliSubtitle,
  bilibiliInfo,
  isBilibiliHost,
  parseBilibiliSubtitle,
  parseVideoLink,
  wbiKeyFromUrl,
  wbiMixinKey,
  wbiSign,
} from "@/lib/video/bilibili";

/**
 * One captions endpoint for every link the VIDEO tab accepts.
 *
 * GET /api/video/captions?url=<YouTube | bilibili.com/video/BV… | av…?p=N | b23.tv/…>&ws=en
 *   YouTube  → forwarded to /api/youtube/captions (same answer, plus source: "youtube")
 *   Bilibili → BilibiliInfo { bvid, aid, cid, page, title, author, durationMs, thumbnail, tracks, chinese, own, needLogin }
 * GET /api/video/captions?bvid=BV…&cid=…&lan=ai-zh&ws=en
 *   → { cues: SubtitleCue[] } for that Bilibili subtitle track (the track list is read again
 *   server-side, so a client never chooses which URL the server fetches).
 *
 * Bilibili: b23.tv short links are resolved through their redirect; metadata from
 * x/web-interface/view; subtitles from x/player/v2, then x/player/wbi/v2 (WBI-signed). AI
 * subtitles are often hidden from anonymous requests: set BILIBILI_SESSDATA (a logged-in cookie)
 * on the server to unlock them. Only Bilibili hosts are ever fetched. fetch-only: runs on Workers.
 */
const TIMEOUT_MS = 8000;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
type Ws = WorkspaceId;

const MSG = {
  badLink: {
    vi: "Link chưa đúng. Dán link YouTube hoặc Bilibili (bilibili.com/video/BV…, av…, b23.tv/…).",
    en: "That link isn't valid. Paste a YouTube or Bilibili link (bilibili.com/video/BV…, av…, b23.tv/…).",
    ja: "リンクが正しくありません。YouTube または Bilibili のリンク（bilibili.com/video/BV…、av…、b23.tv/…）を貼り付けてください。",
    ko: "링크가 올바르지 않아요. YouTube 또는 Bilibili 링크(bilibili.com/video/BV…, av…, b23.tv/…)를 붙여 넣으세요.",
    fr: "Ce lien n'est pas valide. Collez un lien YouTube ou Bilibili (bilibili.com/video/BV…, av…, b23.tv/…).",
    th: "ลิงก์ไม่ถูกต้อง วางลิงก์ YouTube หรือ Bilibili (bilibili.com/video/BV…, av…, b23.tv/…)",
    id: "Tautan tidak valid. Tempel tautan YouTube atau Bilibili (bilibili.com/video/BV…, av…, b23.tv/…).",
    ms: "Pautan tidak sah. Tampal pautan YouTube atau Bilibili (bilibili.com/video/BV…, av…, b23.tv/…).",
    de: "Dieser Link ist ungültig. Füge einen YouTube- oder Bilibili-Link ein (bilibili.com/video/BV…, av…, b23.tv/…).",
    it: "Questo link non è valido. Incolla un link di YouTube o Bilibili (bilibili.com/video/BV…, av…, b23.tv/…).",
    ru: "Ссылка недействительна. Вставьте ссылку YouTube или Bilibili (bilibili.com/video/BV…, av…, b23.tv/…).",
    ar: "هذا الرابط غير صالح. الصق رابط YouTube أو Bilibili (bilibili.com/video/BV…، av…، b23.tv/…).",
    es: "Este enlace no es válido. Pega un enlace de YouTube o Bilibili (bilibili.com/video/BV…, av…, b23.tv/…).",
    pt: "Este link não é válido. Cole um link do YouTube ou do Bilibili (bilibili.com/video/BV…, av…, b23.tv/…).",
    hi: "यह लिंक सही नहीं है। YouTube या Bilibili का लिंक चिपकाएँ (bilibili.com/video/BV…, av…, b23.tv/…)।",
    zh: "链接无效。请粘贴 YouTube 或 Bilibili 链接（bilibili.com/video/BV…、av…、b23.tv/…）。",
    da: "Linket er ikke gyldigt. Indsæt et YouTube- eller Bilibili-link (bilibili.com/video/BV…, av…, b23.tv/…).",
    tl: "Hindi wasto ang link na ito. Mag-paste ng link ng YouTube o Bilibili (bilibili.com/video/BV…, av…, b23.tv/…).",
  },
  notFound: {
    vi: "Không tìm thấy video Bilibili này (có thể đã bị xoá, để riêng tư hoặc bị chặn theo khu vực).",
    en: "Bilibili video not found (it may be deleted, private or region-blocked).",
    ja: "Bilibili の動画が見つかりません（削除、非公開、または地域制限の可能性があります）。",
    ko: "Bilibili 영상을 찾을 수 없어요 (삭제, 비공개 또는 지역 제한일 수 있어요).",
    fr: "Vidéo Bilibili introuvable (elle a peut-être été supprimée, rendue privée ou bloquée dans votre région).",
    th: "ไม่พบวิดีโอ Bilibili นี้ (อาจถูกลบ ตั้งเป็นส่วนตัว หรือถูกบล็อกในภูมิภาคของคุณ)",
    id: "Video Bilibili tidak ditemukan (mungkin sudah dihapus, dibuat privat, atau diblokir di wilayahmu).",
    ms: "Video Bilibili tidak dijumpai (mungkin telah dipadam, dijadikan peribadi atau disekat di rantau anda).",
    de: "Bilibili-Video nicht gefunden (es wurde vielleicht gelöscht, ist privat oder in deiner Region gesperrt).",
    it: "Video Bilibili non trovato (potrebbe essere stato eliminato, reso privato o bloccato nella tua regione).",
    ru: "Видео Bilibili не найдено (возможно, оно удалено, скрыто или заблокировано в вашем регионе).",
    ar: "لم يُعثر على فيديو Bilibili (ربما حُذف أو أصبح خاصًا أو محجوبًا في منطقتك).",
    es: "No se encontró el vídeo de Bilibili (puede que se haya borrado, sea privado o esté bloqueado en tu región).",
    pt: "Vídeo do Bilibili não encontrado (pode ter sido excluído, estar privado ou bloqueado na sua região).",
    hi: "Bilibili वीडियो नहीं मिला (हो सकता है वह हटा दिया गया हो, निजी हो या आपके क्षेत्र में अवरुद्ध हो)।",
    zh: "找不到这个 Bilibili 视频（可能已被删除、设为私密或因地区限制无法观看）。",
    da: "Bilibili-videoen blev ikke fundet (den er måske slettet, privat eller blokeret i din region).",
    tl: "Hindi nahanap ang Bilibili video (maaaring binura, ginawang pribado o naka-block sa rehiyon mo).",
  },
  noSubs: {
    vi: "Không tải được phụ đề này từ Bilibili. Phụ đề AI thường cần đăng nhập Bilibili; bạn có thể nạp file .SRT/.VTT riêng.",
    en: "Couldn't load this subtitle track from Bilibili. AI subtitles often need a Bilibili login; you can load your own .SRT/.VTT file instead.",
    ja: "Bilibili からこの字幕を読み込めませんでした。AI字幕は Bilibili へのログインが必要なことが多いです。自分の .SRT/.VTT ファイルも使えます。",
    ko: "Bilibili에서 이 자막을 불러오지 못했어요. AI 자막은 Bilibili 로그인이 필요한 경우가 많아요. 직접 .SRT/.VTT 파일을 불러올 수도 있어요.",
    fr: "Impossible de charger ces sous-titres depuis Bilibili. Les sous-titres IA demandent souvent une connexion Bilibili ; vous pouvez charger votre propre fichier .SRT/.VTT.",
    th: "โหลดคำบรรยายนี้จาก Bilibili ไม่ได้ คำบรรยาย AI มักต้องเข้าสู่ระบบ Bilibili คุณสามารถโหลดไฟล์ .SRT/.VTT ของคุณเองแทนได้",
    id: "Tidak bisa memuat subtitel ini dari Bilibili. Subtitel AI sering perlu login Bilibili; kamu bisa memuat berkas .SRT/.VTT sendiri.",
    ms: "Tidak dapat memuatkan sari kata ini dari Bilibili. Sari kata AI selalunya memerlukan log masuk Bilibili; anda boleh memuatkan fail .SRT/.VTT sendiri.",
    de: "Diese Untertitelspur konnte nicht von Bilibili geladen werden. KI-Untertitel brauchen oft ein Bilibili-Login; du kannst stattdessen deine eigene .SRT/.VTT-Datei laden.",
    it: "Impossibile caricare questi sottotitoli da Bilibili. I sottotitoli IA spesso richiedono l'accesso a Bilibili; puoi caricare invece un tuo file .SRT/.VTT.",
    ru: "Не удалось загрузить эти субтитры с Bilibili. Для ИИ-субтитров часто нужен вход в Bilibili; вместо этого можно загрузить свой файл .SRT/.VTT.",
    ar: "تعذّر تحميل هذه الترجمة من Bilibili. ترجمات الذكاء الاصطناعي تتطلب غالبًا تسجيل الدخول إلى Bilibili؛ يمكنك تحميل ملف ‎.SRT/.VTT‎ الخاص بك بدلًا من ذلك.",
    es: "No se pudieron cargar estos subtítulos de Bilibili. Los subtítulos de IA suelen requerir iniciar sesión en Bilibili; puedes cargar tu propio archivo .SRT/.VTT.",
    pt: "Não foi possível carregar estas legendas do Bilibili. Legendas de IA costumam exigir login no Bilibili; você pode carregar seu próprio arquivo .SRT/.VTT.",
    hi: "Bilibili से यह सबटाइटल लोड नहीं हो सका। AI सबटाइटल के लिए अक्सर Bilibili लॉगिन ज़रूरी होता है; आप अपनी .SRT/.VTT फ़ाइल लोड कर सकते हैं।",
    zh: "无法从 Bilibili 加载这条字幕。AI 字幕通常需要登录 Bilibili；你也可以加载自己的 .SRT/.VTT 文件。",
    da: "Kunne ikke hente dette undertekstspor fra Bilibili. AI-undertekster kræver ofte Bilibili-login; du kan i stedet indlæse din egen .SRT/.VTT-fil.",
    tl: "Hindi ma-load ang subtitle na ito mula sa Bilibili. Kadalasang kailangan ng Bilibili login ang AI subtitles; puwede kang mag-load ng sarili mong .SRT/.VTT file.",
  },
};

const headers = () => {
  const sess = process.env.BILIBILI_SESSDATA;
  return { "User-Agent": UA, Referer: "https://www.bilibili.com/", Accept: "application/json, text/plain, */*", ...(sess ? { Cookie: `SESSDATA=${sess}` } : {}) };
};

async function getJson<T>(url: string): Promise<T | null> {
  if (!isBilibiliHost(url)) return null;
  try {
    const res = await net(url, { headers: headers(), signal: AbortSignal.timeout(TIMEOUT_MS) });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

/** b23.tv → its bilibili.com target (Location header; up to 3 hops, Bilibili hosts only). */
async function resolveB23(url: string): Promise<string | null> {
  let cur = url;
  for (let i = 0; i < 3; i++) {
    try {
      const res = await net(cur, { redirect: "manual", headers: { "User-Agent": UA }, signal: AbortSignal.timeout(TIMEOUT_MS) });
      const loc = res.headers.get("location");
      if (!loc) return res.url && res.url !== cur ? res.url : null;
      cur = new URL(loc, cur).toString();
      if (/(^|\.)bilibili\.com$/.test(new URL(cur).hostname)) return cur;
    } catch {
      return null;
    }
  }
  return null;
}

let wbiCache: { key: string; at: number } | null = null;
async function mixinKey(): Promise<string | null> {
  if (wbiCache && Date.now() - wbiCache.at < 3600_000) return wbiCache.key;
  const nav = await getJson<{ data?: { wbi_img?: { img_url?: string; sub_url?: string } } }>("https://api.bilibili.com/x/web-interface/nav");
  const img = nav?.data?.wbi_img;
  if (!img?.img_url || !img.sub_url) return null;
  wbiCache = { key: wbiMixinKey(wbiKeyFromUrl(img.img_url), wbiKeyFromUrl(img.sub_url)), at: Date.now() };
  return wbiCache.key;
}

/** Subtitle list for one part: player/v2 first, then the WBI-signed player/wbi/v2. Entries with a URL win. */
async function playerSubtitles(bvid: string, aid: number, cid: number): Promise<RawBiliSubtitle[] | null> {
  const hasUrls = (l?: RawBiliSubtitle[]) => Boolean(l?.some((s) => s.subtitle_url));
  const plain = await getJson<BilibiliPlayer>(`https://api.bilibili.com/x/player/v2?bvid=${bvid}&cid=${cid}`);
  const first = plain?.code === 0 ? (plain.data?.subtitle?.subtitles ?? []) : null;
  if (hasUrls(first ?? undefined)) return first;
  const key = await mixinKey();
  if (key) {
    const signed = await getJson<BilibiliPlayer>(`https://api.bilibili.com/x/player/wbi/v2?${wbiSign({ aid, bvid, cid }, key)}`);
    const list = signed?.code === 0 ? (signed.data?.subtitle?.subtitles ?? []) : null;
    if (hasUrls(list ?? undefined) || (list?.length ?? 0) > (first?.length ?? 0)) return list;
  }
  return first;
}

async function view(ref: { bvid: string | null; aid: number | null }) {
  const q = ref.bvid ? `bvid=${ref.bvid}` : `aid=${ref.aid}`;
  const v = await getJson<BilibiliView>(`https://api.bilibili.com/x/web-interface/view?${q}`);
  return v?.code === 0 && v.data ? v.data : null;
}

export async function GET(req: Request) {
  const u = new URL(req.url);
  const q = u.searchParams;
  const w = q.get("ws");
  const ws: Ws = isWorkspace(w) ? w : "vi";

  // A track request: bvid + cid + lan.
  const lan = q.get("lan");
  const bvidQ = q.get("bvid");
  if (lan && bvidQ) {
    const v = await view({ bvid: bvidQ, aid: null });
    if (!v) return Response.json({ error: MSG.notFound[ws] }, { status: 404 });
    const cid = Number(q.get("cid")) || v.cid;
    const subs = await playerSubtitles(v.bvid, v.aid, cid);
    const info = bilibiliInfo(v, Number(q.get("page")) || 1, subs, ws);
    const track = info.tracks.find((t) => t.lan === lan);
    if (!track?.url || !isBilibiliHost(track.url)) return Response.json({ error: MSG.noSubs[ws] }, { status: 404 });
    const json = await getJson<{ body?: Array<{ from?: number; to?: number; content?: string }> }>(track.url);
    const raw = json ? parseBilibiliSubtitle(json, false) : [];
    // Chinese: cleaned, stacked translations split off, Traditional → Simplified, fragments merged.
    const prepared = track.lang === "zh" && EDITION.target === "zh" ? prepareChineseCues(raw, { traditional: /hant|tw|hk|mo/i.test(track.lan) }) : { cues: tidyCues(cleanCues(raw)), converted: false, secondary: null };
    const cues = prepared.cues;
    if (!cues.length) return Response.json({ error: MSG.noSubs[ws] }, { status: 422 });
    return Response.json({ lan: track.lan, kind: track.kind, cues, converted: prepared.converted, secondary: prepared.secondary }, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
  }

  const raw = q.get("url") ?? q.get("videoId") ?? "";
  let link = parseVideoLink(raw, parseYouTubeUrl);
  if (link?.kind === "b23") {
    const target = await resolveB23(link.url);
    link = target ? parseVideoLink(target, () => null) : null;
  }
  if (!link) return Response.json({ error: MSG.badLink[ws] }, { status: 400 });

  if (link.kind === "youtube") {
    const fwd = new URL("/api/youtube/captions", u);
    fwd.searchParams.set("videoId", link.id);
    fwd.searchParams.set("ws", ws);
    for (const k of ["lang", "kind"]) if (q.get(k)) fwd.searchParams.set(k, q.get(k)!);
    const res = await youtubeCaptions(new Request(fwd));
    if (!res.ok || q.get("lang")) return res;
    const body = (await res.json()) as Record<string, unknown>;
    return Response.json({ ...body, source: "youtube" }, { headers: res.headers });
  }
  if (link.kind !== "bilibili") return Response.json({ error: MSG.badLink[ws] }, { status: 400 });

  const v = await view(link);
  if (!v) return Response.json({ error: MSG.notFound[ws] }, { status: 404 });
  const pg = (v.pages ?? []).find((p) => p.page === link.page) ?? v.pages?.[0];
  const subs = await playerSubtitles(v.bvid, v.aid, pg?.cid ?? v.cid);
  const info = bilibiliInfo(v, link.page, subs, ws);
  return Response.json(
    { ...info, notice: info.chinese.length ? (info.needLogin ? MSG.noSubs[ws] : null) : MSG.noSubs[ws] },
    { headers: { "Cache-Control": info.tracks.length ? "public, max-age=300, s-maxage=3600" : "no-store" } },
  );
}
