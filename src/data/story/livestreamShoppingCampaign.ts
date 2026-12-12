import type { Duo } from "@/data/story/author";
import { expandScenes, type ArcScenes } from "@/data/stories/livestream/author";
import { LS_HSK3 } from "@/data/stories/livestream/levels/hsk3";
import { LS_HSK4 } from "@/data/stories/livestream/levels/hsk4";
import { LS_HSK5 } from "@/data/stories/livestream/levels/hsk5";
import { LS_HSK6 } from "@/data/stories/livestream/levels/hsk6";
import type { HskStage, StoryLevel } from "@/types/story";

/**
 * 《中国直播间购物记：从网购新手到理性消费者》 Shopping During a Chinese Livestream: HSK 3–6,
 * 12 arcs, 58 scenes, two exchanges each, three paraphrase sets per exchange. Dialogue lives in
 * src/data/stories/livestream/levels; world data (cast, scenes, apartment timeline, widget data)
 * in ../stories/livestream/world.ts.
 */
export const LS_PREFIX = "ls-";

const SOURCES: Array<[HskStage, Duo, ArcScenes[]]> = [
  [3, ["发现直播购物 · Discovering livestream shopping (month 1)", "发现直播购物 · Khám phá mua sắm qua livestream (tháng 1)"], LS_HSK3],
  [4, ["学会聪明购物 · Learning to shop smart (months 2–3)", "学会聪明购物 · Học cách mua sắm thông minh (tháng 2–3)"], LS_HSK4],
  [5, ["成为有经验的网购达人 · An experienced online shopper (months 4–5)", "成为有经验的网购达人 · Thành người mua online có kinh nghiệm (tháng 4–5)"], LS_HSK5],
  [6, ["批判性思维与消费者权益保护 · Critical thinking and consumer rights (month 6+)", "批判性思维与消费者权益保护 · Tư duy phản biện và quyền lợi người tiêu dùng (tháng 6+)"], LS_HSK6],
];

let cache: StoryLevel[] | null = null;

/** The whole campaign (expanded once, then cached). */
export function livestreamShoppingCampaign(): StoryLevel[] {
  if (!cache) cache = SOURCES.filter(([, , arcs]) => arcs.length).map(([level, competency, arcs]) => expandScenes(level, competency, arcs, LS_PREFIX));
  return cache;
}
