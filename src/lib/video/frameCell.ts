import { biliFrameCell, type BiliVideoshot, type FrameCell, ytFrameCell } from "./frames";
import { net } from "./net";
import { youtubeStoryboard } from "./youtubeCaptions";

/**
 * Which storyboard sprite cell shows second `t` of a YouTube / Bilibili video. Every request goes
 * through `net`, so the same code runs on the server (/api/video/frame) and, when YouTube walls
 * the server's data-centre IP, in the browser through the Gaia extension (the learner's own
 * connection). The sheet image itself is always fetched by the server proxy, which reaches the
 * image CDNs (i.ytimg.com, hdslb.com) even when the player API is walled.
 */

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

export async function youtubeFrameCell(id: string, t: number): Promise<FrameCell | null> {
  const sb = await youtubeStoryboard(id).catch(() => null);
  return sb ? ytFrameCell(sb.spec, sb.lengthSeconds, t) : null;
}

export async function bilibiliFrameCell(bvid: string, cid: string | null, t: number): Promise<FrameCell | null> {
  const q = new URLSearchParams({ bvid, index: "1" });
  if (cid) q.set("cid", cid);
  try {
    const res = await net(`https://api.bilibili.com/x/player/videoshot?${q}`, {
      headers: { "User-Agent": UA, Referer: "https://www.bilibili.com/" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const j = (await res.json()) as { code?: number; data?: BiliVideoshot };
    return j.code === 0 && j.data ? biliFrameCell(j.data, t) : null;
  } catch {
    return null;
  }
}

/** Only the sites' own image CDNs are ever proxied. */
export function allowedSheet(u: string): boolean {
  try {
    const url = new URL(u);
    if (url.protocol !== "https:") return false;
    const h = url.hostname;
    return /(^|\.)ytimg\.com$/.test(h) || /(^|\.)hdslb\.com$/.test(h) || /(^|\.)bilibili\.com$/.test(h);
  } catch {
    return false;
  }
}
