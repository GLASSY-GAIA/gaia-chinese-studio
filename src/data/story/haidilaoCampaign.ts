import type { HskStage, StoryLevel } from "@/types/story";
import { expandLevel, withReplays } from "./author";
import { HDL_REPLAYS } from "@/data/stories/haidilao/replays";
import { GLOSSARY } from "./glossary";
import { HSK1 } from "@/data/stories/haidilao/levels/hsk1";
import { HSK2 } from "@/data/stories/haidilao/levels/hsk2";
import { HSK3 } from "@/data/stories/haidilao/levels/hsk3";
import { HSK4 } from "@/data/stories/haidilao/levels/hsk4";
import { HSK5 } from "@/data/stories/haidilao/levels/hsk5";
import { HSK6 } from "@/data/stories/haidilao/levels/hsk6";
import { HSK7 } from "@/data/stories/haidilao/levels/hsk7";
import { HSK8 } from "@/data/stories/haidilao/levels/hsk8";
import { HSK9 } from "@/data/stories/haidilao/levels/hsk9";

/**
 * 海底捞火锅冒险 · A Hotpot Adventure at Haidilao (海底捞真实生活体验).
 *
 * One Chengdu branch on a busy Friday or Saturday evening, HSK 1–9: 19 arcs, 106 events. Every
 * level walks the same loop (arrive → queue → wait → seated → explore → soup → order → sauce →
 * cook → staff → pay → reflect); the language, the social stakes and the learner's
 * responsibilities grow level by level.
 */
export const CAMPAIGN_TITLE = { zh: "海底捞火锅冒险", en: "A Hotpot Adventure at Haidilao", vi: "Phiêu lưu lẩu ở Haidilao" } as const;
export const CAMPAIGN_SUBTITLE = { zh: "海底捞真实生活体验", en: "Real life at Haidilao", vi: "Trải nghiệm đời thực ở Haidilao" } as const;

const SOURCES: Array<[HskStage, readonly [string, string], typeof HSK1]> = [
  [1, ["第一次吃火锅 · My first hotpot", "第一次吃火锅 · Lần đầu ăn lẩu"], HSK1],
  [2, ["学会点火锅 · Learning to order hotpot", "学会点火锅 · Học gọi lẩu"], HSK2],
  [3, ["独立吃火锅 · Hotpot on your own", "独立吃火锅 · Tự đi ăn lẩu"], HSK3],
  [4, ["熟悉海底捞的用餐流程 · The Haidilao dining routine", "熟悉海底捞的用餐流程 · Quen quy trình ăn ở Haidilao"], HSK4],
  [5, ["和朋友一起吃火锅 · Hotpot with friends", "和朋友一起吃火锅 · Ăn lẩu cùng bạn bè"], HSK5],
  [6, ["成熟的火锅消费者 · An experienced hotpot customer", "成熟的火锅消费者 · Khách ăn lẩu sành sỏi"], HSK6],
  [7, ["懂得人情世故 · Reading the room", "懂得人情世故 · Hiểu chuyện đối nhân xử thế"], HSK7],
  [8, ["处理复杂情况 · Handling complex situations", "处理复杂情况 · Xử lý tình huống phức tạp"], HSK8],
  [9, ["火锅达人 · Hotpot master", "火锅达人 · Cao thủ lẩu"], HSK9],
];

let cache: StoryLevel[] | null = null;

/** The whole campaign (expanded once, then cached). */
export function haidilaoCampaign(): StoryLevel[] {
  if (!cache) cache = SOURCES.map(([level, competency, arcs]) => expandLevel(level, competency, withReplays(arcs, HDL_REPLAYS[level] ?? {}), GLOSSARY));
  return cache;
}

export function findEvent(eventId: string) {
  for (const level of haidilaoCampaign())
    for (const arc of level.arcs) {
      const event = arc.events.find((e) => e.id === eventId);
      if (event) return { level, arc, event };
    }
  return null;
}
