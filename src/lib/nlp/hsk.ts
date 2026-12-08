import { EDITION } from "@/config/appEdition";
import type { HskLevel } from "../types/domain";

/**
 * HSK level lookup. Data: public/data/hsk.json, derived from
 * drkameleon/complete-hsk-vocabulary (MIT): { word: [hsk3_0_level, hsk2_0_level] }
 * where 0 = not in that list and 7 = HSK 3.0 bands 7–9.
 */

let data: Record<string, [number, number]> | null = null;
let loading: Promise<void> | null = null;

export function setHskData(d: Record<string, [number, number]>) {
  data = d;
}

/** Chinese: HSK (public/data/hsk.json). Japanese: JLPT N5–N1 as 1–5, Korean: TOPIK 1–6 (public/data/levels.json). */
export const LEVEL_DATA_URL = EDITION.target === "zh" ? "/data/hsk.json" : "/data/levels.json";

export function loadHskData(url = LEVEL_DATA_URL): Promise<void> {
  if (data) return Promise.resolve();
  if (!loading)
    loading = fetch(url)
      .then((r) => (r.ok ? r.json() : {}))
      .then((d: Record<string, [number, number]>) => setHskData(d))
      .catch(() => setHskData({}));
  return loading;
}

/** HSK 3.0 level of a word (falls back to HSK 2.0 level). */
export function hskLevelOf(word: string): HskLevel | undefined {
  const v = data?.[word];
  if (!v) return undefined;
  const lvl = v[0] || v[1];
  return lvl ? (lvl as HskLevel) : undefined;
}

/** Estimate a text's HSK level: the level that covers ~90% of its known words. */
export function estimateHsk(words: string[]): number | null {
  const levels = words.map(hskLevelOf).filter((l): l is HskLevel => !!l).sort((a, b) => a - b);
  if (levels.length < 3) return null;
  return levels[Math.min(levels.length - 1, Math.floor(levels.length * 0.9))];
}
