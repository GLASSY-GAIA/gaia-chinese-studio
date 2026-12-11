import type { HskStage, StoryLevel } from "@/types/story";
import { expandLevel } from "./author";
import { GLOSSARY } from "./glossary";
import { HSK1 } from "./levels/hsk1";
import { HSK2 } from "./levels/hsk2";
import { HSK3 } from "./levels/hsk3";
import { HSK4 } from "./levels/hsk4";
import { HSK5 } from "./levels/hsk5";
import { HSK6 } from "./levels/hsk6";
import { HSK7 } from "./levels/hsk7";
import { HSK8 } from "./levels/hsk8";
import { HSK9 } from "./levels/hsk9";

/**
 * 《火锅大冒险：海底捞的一天》 Hot Pot Adventure: A Day at Haidilao.
 *
 * Nine levels (HSK 1–9), 2–8 arcs per level, 2–3 events per arc, three paraphrased variants per
 * event. The world stays the same restaurant; the language, the social stakes and the learner's
 * responsibilities grow level by level.
 */
export const CAMPAIGN_TITLE = { zh: "火锅大冒险：海底捞的一天", en: "Hot Pot Adventure: A Day at Haidilao", vi: "Phiêu lưu lẩu: Một ngày ở Haidilao" } as const;

const SOURCES: Array<[HskStage, readonly [string, string], typeof HSK1]> = [
  [1, ["Basic survival communication", "Giao tiếp sinh tồn cơ bản"], HSK1],
  [2, ["Simple dining interactions", "Giao tiếp đơn giản khi ăn uống"], HSK2],
  [3, ["Independent ordering", "Tự gọi món"], HSK3],
  [4, ["Managing a complete dining experience", "Tự xoay xở cả bữa ăn"], HSK4],
  [5, ["Natural conversations and problem-solving", "Hội thoại tự nhiên và giải quyết vấn đề"], HSK5],
  [6, ["Complex social and practical interactions", "Tình huống xã hội và thực tế phức tạp"], HSK6],
  [7, ["Nuanced communication and cultural awareness", "Giao tiếp tinh tế và hiểu biết văn hoá"], HSK7],
  [8, ["Advanced negotiation and interpersonal dynamics", "Thương lượng nâng cao và quan hệ giữa người với người"], HSK8],
  [9, ["Near-native interaction and spontaneous communication", "Giao tiếp gần như bản ngữ và ứng biến"], HSK9],
];

let cache: StoryLevel[] | null = null;

/** The whole campaign (expanded once, then cached). */
export function haidilaoCampaign(): StoryLevel[] {
  if (!cache) cache = SOURCES.map(([level, competency, arcs]) => expandLevel(level, competency, arcs, GLOSSARY));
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
