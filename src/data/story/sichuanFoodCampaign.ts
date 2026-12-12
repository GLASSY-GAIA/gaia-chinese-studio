import type { Duo } from "@/data/story/author";
import { expandScenes, type ArcScenes } from "@/data/stories/sichuan/author";
import { SC_HSK4 } from "@/data/stories/sichuan/levels/hsk4";
import { SC_HSK5 } from "@/data/stories/sichuan/levels/hsk5";
import { SC_HSK6 } from "@/data/stories/sichuan/levels/hsk6";
import { SC_HSK7 } from "@/data/stories/sichuan/levels/hsk7";
import { SC_HSK8 } from "@/data/stories/sichuan/levels/hsk8";
import { SC_HSK9 } from "@/data/stories/sichuan/levels/hsk9";
import type { HskStage, StoryLevel } from "@/types/story";

/**
 * 《四川街头美食探索记》 Exploring Chinese Sichuan Street Food: HSK 4–9, 16 arcs, 71 scenes, two
 * exchanges each. Dialogue lives in src/data/stories/sichuan/levels; world data in ../world.ts.
 */
export const SC_PREFIX = "sc-";

const SOURCES: Array<[HskStage, Duo, ArcScenes[]]> = [
  [4, ["在成都吃第一碗面 · Ordering, tasting and describing flavours", "在成都吃第一碗面 · Gọi món, nếm và tả hương vị"], SC_HSK4],
  [5, ["菜市场、厨房和老街 · Markets, home cooking and food travel", "菜市场、厨房和老街 · Chợ, bếp nhà và du lịch ẩm thực"], SC_HSK5],
  [6, ["深入四川各地的饮食文化 · Regional cuisine and small-business life", "深入四川各地的饮食文化 · Ẩm thực vùng miền và đời sống tiểu thương"], SC_HSK6],
  [7, ["川菜的历史与城市记忆 · History, migration and urban memory", "川菜的历史与城市记忆 · Lịch sử, di dân và ký ức đô thị"], SC_HSK7],
  [8, ["传承、转型与街头美食的未来 · Heritage, change and the future of street food", "传承、转型与街头美食的未来 · Kế thừa, chuyển mình và tương lai ẩm thực đường phố"], SC_HSK8],
  [9, ["一口四川：街头烟火与时代记忆 · Authenticity, food abroad and the thesis film", "一口四川：街头烟火与时代记忆 · Tính chân thực, ẩm thực xa xứ và bộ phim luận văn"], SC_HSK9],
];

let cache: StoryLevel[] | null = null;

/** The whole campaign (expanded once, then cached). */
export function sichuanFoodCampaign(): StoryLevel[] {
  if (!cache) cache = SOURCES.map(([level, competency, arcs]) => expandScenes(level, competency, arcs, SC_PREFIX));
  return cache;
}
