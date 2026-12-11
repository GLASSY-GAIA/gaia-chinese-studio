/**
 * Which storyboard sprite cell shows a given moment of a YouTube / Bilibili video.
 *
 * Both sites publish "storyboards": JPEG sprite sheets of small frames sampled every few seconds
 * (YouTube's seek-bar previews, Bilibili's videoshot). A saved snippet's card shows the cell at
 * the middle of its clip instead of the video's cover. Pure functions; the fetch happens in
 * /api/video/frame and the crop in the browser (lib/video/snippetFrame.ts).
 */

export interface FrameCell {
  /** The sprite sheet image. */
  url: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface YtLevel {
  w: number;
  h: number;
  count: number;
  cols: number;
  rows: number;
  intervalMs: number;
  name: string;
  sigh: string;
  index: number;
}

/** playerStoryboardSpecRenderer.spec → its levels (base URL + one entry per resolution). */
export function parseYtStoryboardSpec(spec: string): { base: string; levels: YtLevel[] } | null {
  const parts = spec.split("|");
  const base = parts.shift();
  if (!base || !/^https:\/\//.test(base)) return null;
  const levels: YtLevel[] = [];
  parts.forEach((p, index) => {
    const f = p.split("#");
    if (f.length < 8) return;
    const [w, h, count, cols, rows, interval] = f.slice(0, 6).map(Number);
    if (![w, h, count, cols, rows].every((n) => Number.isFinite(n) && n > 0)) return;
    levels.push({ w, h, count, cols, rows, intervalMs: Number(interval) || 0, name: f[6], sigh: f[7], index });
  });
  return levels.length ? { base, levels } : null;
}

/** The YouTube storyboard cell at `t` seconds (the sharpest level with real frames). */
export function ytFrameCell(spec: string, lengthSeconds: number, t: number): FrameCell | null {
  const parsed = parseYtStoryboardSpec(spec);
  if (!parsed) return null;
  // Level 0 ("default") is a 48px strip of a few frames; prefer the largest level with a $M page name.
  const level = [...parsed.levels].filter((l) => l.name.includes("$M")).sort((a, b) => b.w - a.w)[0] ?? parsed.levels[parsed.levels.length - 1];
  const interval = level.intervalMs || (lengthSeconds > 0 ? (lengthSeconds * 1000) / level.count : 0);
  if (!interval) return null;
  const i = Math.max(0, Math.min(level.count - 1, Math.floor((t * 1000) / interval)));
  const perPage = level.cols * level.rows;
  const page = Math.floor(i / perPage);
  const k = i % perPage;
  const url = `${parsed.base.replace("$L", String(level.index)).replace("$N", level.name.replace("$M", String(page)))}${parsed.base.includes("?") ? "&" : "?"}sigh=${level.sigh}`;
  return { url, x: (k % level.cols) * level.w, y: Math.floor(k / level.cols) * level.h, w: level.w, h: level.h };
}

export interface BiliVideoshot {
  img_x_len?: number;
  img_y_len?: number;
  img_x_size?: number;
  img_y_size?: number;
  image?: string[];
  index?: number[];
}

/** The Bilibili videoshot cell at `t` seconds. */
export function biliFrameCell(d: BiliVideoshot, t: number): FrameCell | null {
  const cols = d.img_x_len ?? 10;
  const rows = d.img_y_len ?? 10;
  const w = d.img_x_size ?? 160;
  const h = d.img_y_size ?? 90;
  if (!d.image?.length) return null;
  let i = 0;
  const idx = d.index ?? [];
  if (idx.length) {
    // index[] holds the timestamp (s) of each frame; take the last frame at or before t.
    for (let k = 0; k < idx.length; k++) if (idx[k] <= t) i = k;
  }
  const perPage = cols * rows;
  const page = Math.min(Math.floor(i / perPage), d.image.length - 1);
  const k = i - page * perPage;
  const src = d.image[page];
  const url = src.startsWith("//") ? `https:${src}` : src.replace(/^http:/, "https:");
  return { url, x: (k % cols) * w, y: Math.floor(k / cols) * h, w, h };
}

/** The clip moment a snippet card shows: the middle of the saved line. */
export const snippetFrameSec = (startMs: number, endMs: number) => (startMs + endMs) / 2000;

/** A generic video cover (hqdefault / maxresdefault / mqdefault …), not a scene frame. */
export const isCoverUrl = (u: string | null | undefined) => !u || /\/(hq|mq|sd|maxres)?default\.(jpg|webp)/.test(u) || /ytimg\.com\/vi(_webp)?\/[^/]+\/\d\.jpg/.test(u);
