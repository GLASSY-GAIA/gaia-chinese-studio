import { biliFrameCell, type BiliVideoshot, type FrameCell, ytFrameCell } from "@/lib/video/frames";
import { playerFromWatchHtml, type PlayerResponse } from "@/lib/video/youtube";

/**
 * GET /api/video/frame?platform=youtube&id=<videoId>&t=<seconds>
 * GET /api/video/frame?platform=bilibili&id=<BV…>&cid=<cid>&t=<seconds>
 *   → the storyboard sprite sheet (image/jpeg) holding the frame at t, with the frame's cell in
 *     `x-frame-rect: x,y,w,h`. The browser crops that cell into the saved snippet's card image.
 *   404 when the video has no storyboard (the card keeps the video cover).
 *
 * The sheet is proxied (same origin) so the browser may read its pixels; only i.ytimg.com and
 * Bilibili image hosts are ever fetched, from URLs the server derives itself.
 */
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const timeout = () => AbortSignal.timeout(8000);
const CACHE = { "Cache-Control": "public, max-age=86400, s-maxage=604800" };

async function youtubeCell(id: string, t: number): Promise<FrameCell | null> {
  let p: PlayerResponse | null = null;
  try {
    const res = await fetch(`https://www.youtube.com/watch?v=${id}&hl=en&bpctr=9999999999&has_verified=1`, {
      headers: {
        "User-Agent": UA,
        "Accept-Language": "en;q=0.9",
        Cookie: [process.env.YOUTUBE_COOKIE, "CONSENT=YES+cb.20210328-17-p0.en+FX+678; SOCS=CAI"].filter(Boolean).join("; "),
      },
      signal: timeout(),
    });
    if (res.ok) p = playerFromWatchHtml(await res.text());
  } catch {
    /* no storyboard */
  }
  const spec = p?.storyboards?.playerStoryboardSpecRenderer?.spec;
  if (!spec) return null;
  return ytFrameCell(spec, Number(p?.videoDetails?.lengthSeconds ?? 0), t);
}

async function bilibiliCell(bvid: string, cid: string | null, t: number): Promise<FrameCell | null> {
  const q = new URLSearchParams({ bvid, index: "1" });
  if (cid) q.set("cid", cid);
  try {
    const res = await fetch(`https://api.bilibili.com/x/player/videoshot?${q}`, {
      headers: { "User-Agent": UA, Referer: "https://www.bilibili.com/" },
      signal: timeout(),
    });
    if (!res.ok) return null;
    const j = (await res.json()) as { code?: number; data?: BiliVideoshot };
    return j.code === 0 && j.data ? biliFrameCell(j.data, t) : null;
  } catch {
    return null;
  }
}

const allowedSheet = (u: string) => {
  try {
    const h = new URL(u).hostname;
    return /(^|\.)ytimg\.com$/.test(h) || /(^|\.)hdslb\.com$/.test(h) || /(^|\.)bilibili\.com$/.test(h);
  } catch {
    return false;
  }
};

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const platform = sp.get("platform");
  const id = sp.get("id") ?? "";
  const t = Math.max(0, Number(sp.get("t")) || 0);
  let cell: FrameCell | null = null;
  if (platform === "youtube" && /^[\w-]{11}$/.test(id)) cell = await youtubeCell(id, t);
  else if (platform === "bilibili" && /^BV[0-9A-Za-z]{10}$/.test(id)) {
    const cid = sp.get("cid");
    cell = await bilibiliCell(id, cid && /^\d+$/.test(cid) ? cid : null, t);
  } else return Response.json({ error: "bad_request" }, { status: 400 });
  if (!cell || !allowedSheet(cell.url)) return Response.json({ error: "no_storyboard" }, { status: 404, headers: CACHE });
  try {
    const img = await fetch(cell.url, { headers: { "User-Agent": UA, Referer: platform === "bilibili" ? "https://www.bilibili.com/" : "https://www.youtube.com/" }, signal: timeout() });
    const type = img.headers.get("content-type") ?? "";
    if (!img.ok || !type.startsWith("image/")) return Response.json({ error: "no_storyboard" }, { status: 404 });
    return new Response(await img.arrayBuffer(), {
      headers: { "Content-Type": type, "x-frame-rect": `${cell.x},${cell.y},${cell.w},${cell.h}`, "Access-Control-Expose-Headers": "x-frame-rect", ...CACHE },
    });
  } catch {
    return Response.json({ error: "no_storyboard" }, { status: 502 });
  }
}
