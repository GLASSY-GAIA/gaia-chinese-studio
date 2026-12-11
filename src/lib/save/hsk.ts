import { EDITION } from "@/config/appEdition";
import { levelLabel } from "@/config/editions";
import type { ContentSentence, SavedItem } from "../types/domain";

/**
 * The [HSK X] badges of a saved item: the two hardest HSK levels among its words (what the card
 * header shows, and what the "Mọi HSK" filter matches). 7 stands for HSK 7-9.
 */
export function itemHskLevels(item: SavedItem, sentence?: ContentSentence): number[] {
  const fromTokens = sentence?.tokens.map((t) => t.hsk).filter((h): h is NonNullable<typeof h> => h != null) ?? [];
  const all = fromTokens.length ? fromTokens : (item.search?.hskLevels ?? []);
  return [...new Set(all.map(Number))].sort((a, b) => a - b).slice(-2);
}

export type HskFilter = "any" | "none" | "1" | "2" | "3" | "4" | "5" | "6";

export function matchesHsk(levels: number[], filter: HskFilter): boolean {
  if (filter === "any") return true;
  if (filter === "none") return levels.length === 0;
  return levels.includes(Number(filter));
}

/** The level badge text in this app: HSK 1–6 / 7-9, JLPT N5–N1, TOPIK 1–6. */
export const hskLabel = (h: number) => (EDITION.level.name === "HSK" ? (h === 7 ? "HSK 7-9" : `HSK ${h}`) : levelLabel(EDITION, h));
