"use client";
import { useEffect, useState } from "react";
import { getRepository } from "../storage/repository";
import type { SavedItem } from "../types/domain";
import { captureFrameAt } from "./clip";
import { snippetFrameSec } from "./frames";

/**
 * The scene image of a saved video snippet: the frame in the middle of its clip.
 *
 * - Uploaded MP4 / WebM / MOV: an offscreen <video> seeks there and the frame is drawn to a canvas.
 * - YouTube / Bilibili: /api/video/frame returns the storyboard sprite sheet holding that moment
 *   plus the cell, and the cell is cropped here.
 *
 * The result (a small JPEG data URL, ~5–15 KB) is stored on the item as `frameImageUrl`, so it is
 * made once per snippet (older snippets get theirs the first time their card is shown). When a
 * video has no storyboard the card keeps the cover image.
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

async function cropSheet(res: Response): Promise<string | null> {
  const rect = (res.headers.get("x-frame-rect") ?? "").split(",").map(Number);
  if (rect.length !== 4 || rect.some((n) => !Number.isFinite(n))) return null;
  const [x, y, w, h] = rect;
  const bmp = await createImageBitmap(await res.blob());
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

export async function captureSnippetFrame(item: SavedItem): Promise<string | null> {
  if (item.clipStartMs == null || item.clipEndMs == null) return null;
  const t = snippetFrameSec(item.clipStartMs, item.clipEndMs);
  if (item.sourceType === "bilibili" && item.bilibiliBvid) {
    const q = new URLSearchParams({ platform: "bilibili", id: item.bilibiliBvid, t: t.toFixed(2) });
    if (item.bilibiliCid) q.set("cid", String(item.bilibiliCid));
    const res = await fetch(`/api/video/frame?${q}`);
    return res.ok ? cropSheet(res) : null;
  }
  if (item.youtubeVideoId) {
    const res = await fetch(`/api/video/frame?${new URLSearchParams({ platform: "youtube", id: item.youtubeVideoId, t: t.toFixed(2) })}`);
    return res.ok ? cropSheet(res) : null;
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

/** The card image of a snippet: its stored scene frame, captured (and saved) on first view. */
export function useSnippetFrame(item: SavedItem | null | undefined, save: (id: string, frameImageUrl: string) => void): string | null {
  const stored = item?.frameImageUrl ?? null;
  const [frame, setFrame] = useState<string | null>(stored);
  const [seen, setSeen] = useState(stored);
  if (seen !== stored) {
    setSeen(stored);
    setFrame(stored);
  }
  const id = item?.id;
  useEffect(() => {
    if (!item || !id || stored || item.itemType !== "video_snippet" || tried.has(id)) return;
    tried.add(id);
    let alive = true;
    void slot(() => captureSnippetFrame(item))
      .then((url) => {
        if (!url) return;
        save(id, url);
        if (alive) setFrame(url);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [id, stored]); // eslint-disable-line react-hooks/exhaustive-deps
  return frame;
}
