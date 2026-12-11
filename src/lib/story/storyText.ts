"use client";
import { create } from "zustand";
import { activeWorkspace } from "@/lib/workspace/workspace";
import type { SceneHotspot } from "@/types/story";

/*
 * Story text in the active workspace's language. The campaign ships with Vietnamese and English;
 * the other sixteen workspaces get each line translated from the Chinese through /api/translate
 * the first time it is shown (Claude when configured, Google otherwise), cached in localStorage so
 * a line is fetched at most once per device. Until it arrives, English is shown.
 *
 * The Chinese–Chinese (zh) workspace is monolingual: it shows no translation line at all.
 */

const AUTHORED = new Set(["vi", "en"]);
const CACHE_KEY = (ws: string) => `gaia_zh_studio_story_tr_${ws}`;

interface TrState {
  /** ws → chinese → translation */
  byWs: Record<string, Record<string, string>>;
  pending: Set<string>;
}

export const useStoryTr = create<TrState>(() => ({ byWs: {}, pending: new Set() }));

function loadCache(ws: string): Record<string, string> {
  const st = useStoryTr.getState().byWs[ws];
  if (st) return st;
  let map: Record<string, string> = {};
  try {
    map = JSON.parse(localStorage.getItem(CACHE_KEY(ws)) ?? "{}") as Record<string, string>;
  } catch {
    map = {};
  }
  useStoryTr.setState((s) => ({ byWs: { ...s.byWs, [ws]: map } }));
  return map;
}

let queue: string[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;
let trContext = "Haidilao hot pot restaurant dialogue";
/** The active story's context for runtime translation. */
export function setStoryTrContext(ctx: string) {
  trContext = ctx;
}

function enqueue(ws: string, chinese: string) {
  const { pending } = useStoryTr.getState();
  const key = `${ws}|${chinese}`;
  if (pending.has(key)) return;
  pending.add(key);
  queue.push(chinese);
  if (timer) return;
  timer = setTimeout(() => void flush(ws), 60);
}

async function flush(ws: string) {
  timer = null;
  const batch = [...new Set(queue)].slice(0, 40);
  queue = queue.filter((q) => !batch.includes(q));
  if (queue.length) timer = setTimeout(() => void flush(ws), 60);
  if (!batch.length) return;
  try {
    const res = await fetch("/api/translate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sentences: batch, targetLang: ws, contextTitle: trContext }),
    });
    const json = (await res.json()) as { translations?: Array<string | null> };
    const got: Record<string, string> = {};
    batch.forEach((zh, i) => {
      const t = json.translations?.[i];
      if (t) got[zh] = t;
    });
    if (!Object.keys(got).length) return;
    const merged = { ...loadCache(ws), ...got };
    useStoryTr.setState((s) => ({ byWs: { ...s.byWs, [ws]: merged } }));
    try {
      localStorage.setItem(CACHE_KEY(ws), JSON.stringify(merged));
    } catch {
      /* storage full: keep it in memory */
    }
  } catch {
    /* offline: English stays */
  }
}

/** A translation map in the active workspace's language (null in the monolingual zh workspace). */
export function storyTr(map: Record<string, string> | undefined, chinese?: string, ws: string = activeWorkspace()): string | null {
  if (!map) return null;
  if (ws === "zh") return map.zh ?? null;
  if (map[ws]) return map[ws];
  if (!AUTHORED.has(ws) && chinese && typeof window !== "undefined") {
    const cached = loadCache(ws)[chinese];
    if (cached) return cached;
    enqueue(ws, chinese);
  }
  return map.en ?? map.vi ?? null;
}

/** UI labels (titles, prompts, notes) that have no Chinese source: English as the fallback. */
export function storyLabel(map: Record<string, string> | undefined, ws: string = activeWorkspace()): string {
  if (!map) return "";
  if (ws === "zh") return map.zh ?? map.en ?? "";
  return map[ws] ?? map.en ?? map.vi ?? "";
}

/** Subscribe a component to runtime translations arriving. */
export const useStoryTrVersion = () => useStoryTr((s) => s.byWs[activeWorkspace()]);

/** A hotspot's gloss in the active language (the Chinese word itself is the key for runtime translation). */
export function glossFor(h: Pick<SceneHotspot, "glossByLang" | "word">): string {
  return storyTr(h.glossByLang, h.word) ?? "";
}
