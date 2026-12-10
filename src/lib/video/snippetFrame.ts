"use client";
import { useEffect, useState } from "react";
import { getRepository } from "../storage/repository";
import type { SavedItem } from "../types/domain";
import { captureFrameAt } from "./clip";
import { isCoverUrl, snippetFrameSec } from "./frames";
import { extensionVersion } from "./extension";

/**
 * The scene image of a saved video snippet: the frame in the middle of its clip.
 *
 * - Uploaded MP4 / WebM / MOV: an offscreen <video> seeks there and the frame is drawn to a canvas.
 * - YouTube / Bilibili: /api/video/frame returns the storyboard sprite sheet holding that moment
 *   plus the cell, and the cell is cropped here.
 *
 * The result (a small JPEG data URL, ~5–15 KB) is stored on the item as `frameImageUrl`, so it is
 * made once per snippet: on save, and for older snippets (or ones that only hold the generic
 * cover) the first time their card is shown, two at a time. When a video has no storyboard, or
 * YouTube walls both the server and (without the Gaia extension) the browser, the card keeps the
 * cover and tries again next visit.
 */

const tried = new Set<string>();
let running = 0;
const queue: Array<() => void> = [];
const MAX_PARALLEL = 2;

function slot<T>(job: () => Promise<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const run = () => {
      running++;
      job()
        .then(resolve, reject)
        .finally(() => {
          running--;
          queue.shift()?.();
        });
    };
    if (running < MAX_PARALLEL) run();
    else queue.push(run);
  });
}

/** Draw cell (x, y, w, h) of a sprite-sheet image into a small JPEG data URL. */
async function cropCell(blob: Blob, x: number, y: number, w: number, h: number): Promise<string | null> {
  const bmp = await createImageBitmap(blob);
  const canvas = document.createElement("canvas");
  // Small storyboard cells (160×90) are drawn at 2× so they don't look mushy in the card.
  const scale = w < 240 ? 2 : 1;
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bmp, x, y, Math.min(w, bmp.width - x), Math.min(h, bmp.height - y), 0, 0, canvas.width, canvas.height);
  bmp.close?.();
  return canvas.toDataURL("image/jpeg", 0.8);
}

async function cropSheet(res: Response): Promise<string | null> {
  const rect = (res.headers.get("x-frame-rect") ?? "").split(",").map(Number);
  if (rect.length !== 4 || rect.some((n) => !Number.isFinite(n))) return null;
  const [x, y, w, h] = rect;
  return cropCell(await res.blob(), x, y, w, h);
}

/**
 * YouTube often walls data-centre IPs (the server's), so when the server finds no storyboard the
 * browser looks it up itself through the Gaia extension (the learner's own connection) and only
 * the sheet image (a CDN file, never walled) comes through the server proxy.
 */
async function viaExtension(item: SavedItem, t: number): Promise<string | null> {
  if (!(await extensionVersion())) return null;
  const [{ withNet }, { extensionFetch }, { youtubeFrameCell, bilibiliFrameCell, allowedSheet }] = await Promise.all([import("./net"), import("./extension"), import("./frameCell")]);
  const cell = await withNet(extensionFetch, () =>
    item.sourceType === "bilibili" && item.bilibiliBvid ? bilibiliFrameCell(item.bilibiliBvid, item.bilibiliCid ? String(item.bilibiliCid) : null, t) : item.youtubeVideoId ? youtubeFrameCell(item.youtubeVideoId, t) : Promise.resolve(null),
  ).catch(() => null);
  if (!cell || !allowedSheet(cell.url)) return null;
  const res = await fetch(`/api/video/frame?${new URLSearchParams({ sheet: cell.url })}`);
  return res.ok ? cropCell(await res.blob(), cell.x, cell.y, cell.w, cell.h) : null;
}

export async function captureSnippetFrame(item: SavedItem): Promise<string | null> {
  if (item.clipStartMs == null || item.clipEndMs == null) return null;
  const t = snippetFrameSec(item.clipStartMs, item.clipEndMs);
  if ((item.sourceType === "bilibili" && item.bilibiliBvid) || item.youtubeVideoId) {
    const q =
      item.sourceType === "bilibili" && item.bilibiliBvid
        ? new URLSearchParams({ platform: "bilibili", id: item.bilibiliBvid, t: t.toFixed(2), ...(item.bilibiliCid ? { cid: String(item.bilibiliCid) } : {}) })
        : new URLSearchParams({ platform: "youtube", id: item.youtubeVideoId!, t: t.toFixed(2) });
    const res = await fetch(`/api/video/frame?${q}`).catch(() => null);
    const fromServer = res?.ok ? await cropSheet(res).catch(() => null) : null;
    return fromServer ?? viaExtension(item, t).catch(() => null);
  }
  if (!item.contentId) return null;
  const repo = getRepository();
  const content = await repo.getContent(item.contentId).catch(() => undefined);
  const media = content ? await repo.mediaSource(content).catch(() => null) : null;
  if (!media) return null;
  try {
    return await captureFrameAt(media.url, t * 1000, 320);
  } finally {
    media.release();
  }
}

/** Capture and store a snippet's frame now (right after it is saved). */
export function captureFrameOnSave(item: SavedItem, save: (id: string, frameImageUrl: string) => void) {
  if (item.itemType !== "video_snippet" || tried.has(item.id)) return;
  tried.add(item.id);
  void slot(() => captureSnippetFrame(item))
    .then((url) => url && save(item.id, url))
    .catch(() => undefined);
}

/**
 * The card image of a snippet: its stored scene frame, captured (and saved) the first time the
 * card is shown when it is missing or is only the video's generic cover (hqdefault.jpg).
 */
export function useSnippetFrame(item: SavedItem | null | undefined, save: (id: string, frameImageUrl: string) => void): string | null {
  const storedRaw = item?.frameImageUrl ?? null;
  const stored = storedRaw && !isCoverUrl(storedRaw) ? storedRaw : null;
  const [captured, setCaptured] = useState<{ id: string; url: string } | null>(null);
  const id = item?.id;
  useEffect(() => {
    if (!item || !id || stored || item.itemType !== "video_snippet" || tried.has(id)) return;
    tried.add(id);
    let alive = true;
    void slot(() => captureSnippetFrame(item))
      .then((url) => {
        if (!url) return;
        save(id, url);
        if (alive) setCaptured({ id, url });
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [id, stored]); // eslint-disable-line react-hooks/exhaustive-deps
  return stored ?? (captured && captured.id === id ? captured.url : null);
}
