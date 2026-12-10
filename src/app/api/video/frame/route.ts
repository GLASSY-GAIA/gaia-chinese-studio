import type { FrameCell } from "@/lib/video/frames";
import { allowedSheet, bilibiliFrameCell, youtubeFrameCell } from "@/lib/video/frameCell";

/**
 * GET /api/video/frame?platform=youtube&id=<videoId>&t=<seconds>
 * GET /api/video/frame?platform=bilibili&id=<BV…>&cid=<cid>&t=<seconds>
 *   → the storyboard sprite sheet (image/jpeg) holding the frame at t, with the frame's cell in
 *     `x-frame-rect: x,y,w,h`. The browser crops that cell into the saved snippet's card image.
 *   404 when the video has no storyboard, or the site walled the server (the browser then asks
 *   through the Gaia extension, and the card keeps the cover until a frame is found).
 * GET /api/video/frame?sheet=<https URL on i.ytimg.com / *.hdslb.com>
 *   → that sheet image, proxied, for a cell the browser found itself (through the extension).
 *
 * The sheet is proxied (same origin) so the browser may read its pixels; only i.ytimg.com and
 * Bilibili image hosts are ever fetched.
 */
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const CACHE = { "Cache-Control": "public, max-age=86400, s-maxage=604800" };

async function proxySheet(url: string, rect: FrameCell | null) {
  try {
    const bili = /hdslb\.com|bilibili\.com/.test(new URL(url).hostname);
    const img = await fetch(url, { headers: { "User-Agent": UA, Referer: bili ? "https://www.bilibili.com/" : "https://www.youtube.com/" }, signal: AbortSignal.timeout(8000) });
    const type = img.headers.get("content-type") ?? "";
    if (!img.ok || !type.startsWith("image/")) return Response.json({ error: "no_storyboard" }, { status: 404 });
    const headers: Record<string, string> = { "Content-Type": type, ...CACHE };
    if (rect) Object.assign(headers, { "x-frame-rect": `${rect.x},${rect.y},${rect.w},${rect.h}`, "Access-Control-Expose-Headers": "x-frame-rect" });
    return new Response(await img.arrayBuffer(), { headers });
  } catch {
    return Response.json({ error: "no_storyboard" }, { status: 502 });
  }
}

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const sheet = sp.get("sheet");
  if (sheet) return allowedSheet(sheet) ? proxySheet(sheet, null) : Response.json({ error: "bad_request" }, { status: 400 });
  const platform = sp.get("platform");
  const id = sp.get("id") ?? "";
  const t = Math.max(0, Number(sp.get("t")) || 0);
  let cell: FrameCell | null = null;
  if (platform === "youtube" && /^[\w-]{11}$/.test(id)) cell = await youtubeFrameCell(id, t);
  else if (platform === "bilibili" && /^BV[0-9A-Za-z]{10}$/.test(id)) {
    const cid = sp.get("cid");
    cell = await bilibiliFrameCell(id, cid && /^\d+$/.test(cid) ? cid : null, t);
  } else return Response.json({ error: "bad_request" }, { status: 400 });
  // Not cached at the edge: a walled answer now may be a frame later.
  if (!cell || !allowedSheet(cell.url)) return Response.json({ error: "no_storyboard" }, { status: 404, headers: { "Cache-Control": "no-store" } });
  return proxySheet(cell.url, cell);
}
