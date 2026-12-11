import { L } from "@/i18n/messages";
/** Learner ranks by lifetime speaking XP (HỒ SƠ HỌC TẬP). */
export const RANKS = [
  { level: 1, title: L("Hạt Mầm Ngôn Ngữ", "Language Sprout"), from: 0 },
  { level: 2, title: L("Người Săn Câu", "Sentence Hunter"), from: 100 },
  { level: 3, title: L("Nhà Du Hành Hán Ngữ", "Mandarin Voyager"), from: 300 },
  { level: 4, title: L("Bậc Thầy Nhập Vai", "Immersion Master"), from: 700 },
  { level: 5, title: L("Huyền Thoại Gaia", "Gaia Legend"), from: 1500 },
] as const;

export interface RankInfo {
  level: number;
  title: string;
  /** XP where the next rank starts (null at the top rank). */
  next: number | null;
  nextLevel: number | null;
  toNext: number;
  /** Progress inside the current rank, 0..100. */
  pct: number;
}

export function rankFor(xp: number): RankInfo {
  const x = Math.max(0, Math.floor(xp));
  let i = 0;
  while (i + 1 < RANKS.length && x >= RANKS[i + 1].from) i++;
  const cur = RANKS[i];
  const nxt = RANKS[i + 1];
  if (!nxt) return { level: cur.level, title: cur.title, next: null, nextLevel: null, toNext: 0, pct: 100 };
  return { level: cur.level, title: cur.title, next: nxt.from, nextLevel: nxt.level, toNext: nxt.from - x, pct: Math.round(((x - cur.from) / (nxt.from - cur.from)) * 100) };
}
