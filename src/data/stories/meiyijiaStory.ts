import { expandLevel, withReplays, type Duo } from "@/data/story/author";
import type { HskStage, StoryLevel } from "@/types/story";
import { MYJ_HSK1 } from "./meiyijia/levels/hsk1";
import { MYJ_HSK2 } from "./meiyijia/levels/hsk2";
import { MYJ_HSK3 } from "./meiyijia/levels/hsk3";
import { MYJ_HSK4 } from "./meiyijia/levels/hsk4";
import { MYJ_HSK5 } from "./meiyijia/levels/hsk5";
import { MYJ_HSK6 } from "./meiyijia/levels/hsk6";
import { MYJ_REPLAYS } from "./meiyijia/replays";
import { MEIYIJIA_GLOSSARY } from "./meiyijia/zones";
import type { StoryMeta, StoryRewards } from "./types";

export { BRANCH, BRANCH_SERVICES, INVENTORY, MEIYIJIA_SLOTS, SERVICE_LABEL, STATUS_LABEL, ZONES, itemById, itemsInZone, zoneById } from "./meiyijia/zones";
export type { InventoryItem, StoreZone } from "./meiyijia/zones";

/**
 * 《美宜佳便利店冒险：A Day at Meiyijia》
 *
 * One neighbourhood 美宜佳 in Dongguan, Guangdong. HSK 1–6, 13 arcs, 64 events: from buying a
 * bottle of water to promotions, faulty goods, membership, a friend's list on a budget, parcel
 * pickup, phone top-ups and a checkout dispute. One speaking character, the shop assistant (店员),
 * in the voice the learner picks. Store zones, the illustrative inventory and branch services live
 * in ./meiyijia/zones.ts; dialogue in ./meiyijia/levels.
 */

export const MEIYIJIA_ID = "meiyijia-adventure";
/** Event ids are "myj-hsk1-arc1-e1", unique across stories. */
export const MEIYIJIA_PREFIX = "myj-";

export const MEIYIJIA_TITLE = { zh: "美宜佳便利店冒险：A Day at Meiyijia", en: "A Day at Meiyijia", vi: "Một ngày ở Meiyijia" } as const;

const SOURCES: Array<[HskStage, Duo, typeof MYJ_HSK1]> = [
  [1, ["买东西 · Buying something", "买东西 · Mua đồ"], MYJ_HSK1],
  [2, ["自己买东西 · Shopping independently", "自己买东西 · Tự đi mua sắm"], MYJ_HSK2],
  [3, ["熟悉便利店生活 · Becoming a regular customer", "熟悉便利店生活 · Thành khách quen"], MYJ_HSK3],
  [4, ["处理日常购物问题 · Understanding real store situations", "处理日常购物问题 · Xử lý tình huống mua sắm thật"], MYJ_HSK4],
  [5, ["精明消费与生活服务 · Smart shopping and everyday services", "精明消费与生活服务 · Mua sắm thông minh và dịch vụ đời sống"], MYJ_HSK5],
  [6, ["便利店里的真实生活 · Living independently in China", "便利店里的真实生活 · Tự lập cuộc sống ở Trung Quốc"], MYJ_HSK6],
];

let cache: StoryLevel[] | null = null;

/** The whole campaign (expanded once, then cached). */
export function meiyijiaCampaign(): StoryLevel[] {
  if (!cache) cache = SOURCES.map(([level, competency, arcs]) => expandLevel(level, competency, withReplays(arcs, MYJ_REPLAYS[level] ?? {}), MEIYIJIA_GLOSSARY, MEIYIJIA_PREFIX));
  return cache;
}

/** Clerk pace: slow and clear at HSK 1, natural by HSK 3–4, brisk and colloquial at HSK 5–6. */
export function meiyijiaNpcRate(level: HskStage): number {
  return level <= 1 ? 0.85 : level === 2 ? 0.9 : level <= 4 ? 1 : 1.08;
}

const arc = (level: HskStage, n: number) => `${MEIYIJIA_PREFIX}hsk${level}-arc${n}`;

/** XP per event, coins per arc, five milestone badges and the final trophy. */
export const MEIYIJIA_REWARDS: StoryRewards = {
  xpPerEvent: 10,
  coinsPerArc: 50,
  badges: [
    { id: "explorer", zh: "便利店探索者", en: "Store Explorer", vi: "Nhà thám hiểm cửa hàng", emoji: "🧭", arcs: [arc(1, 1), arc(1, 2)] },
    { id: "smart_shopper", zh: "精明买家", en: "Smart Shopper", vi: "Người mua sắm thông minh", emoji: "🛒", arcs: [arc(2, 1), arc(2, 2)] },
    { id: "promo_expert", zh: "优惠达人", en: "Promotion Expert", vi: "Chuyên gia khuyến mãi", emoji: "🏷️", arcs: [arc(4, 1), arc(5, 1)] },
    { id: "independent", zh: "独立顾客", en: "Independent Customer", vi: "Khách hàng tự lập", emoji: "🧾", arcs: [arc(3, 1), arc(3, 2), arc(4, 2), arc(5, 2)] },
    { id: "community", zh: "社区生活通", en: "Community Life", vi: "Thông thạo đời sống khu phố", emoji: "🏘️", arcs: [arc(6, 1), arc(6, 2), arc(6, 3)] },
  ],
  trophy: { id: "life_expert", zh: "美宜佳生活达人", en: "Meiyijia Everyday Life Expert", vi: "Bậc thầy đời sống Meiyijia", emoji: "🏆" },
};

export const MEIYIJIA_STORY: StoryMeta = {
  id: MEIYIJIA_ID,
  titleByLang: { ...MEIYIJIA_TITLE },
  taglineByLang: {
    en: "Learn Chinese by living everyday Chinese life: water, snacks, deals, parcels and top-ups at a Dongguan corner store.",
    vi: "Học tiếng Trung bằng cách sống đời thường: nước, đồ ăn vặt, khuyến mãi, bưu kiện và nạp tiền ở một cửa hàng tiện lợi Đông Quan.",
  },
  aboutByLang: {
    en: "One neighbourhood 美宜佳 in Dongguan and one shop assistant. Explore the 8 store zones (🗺️ 逛便利店 works mid-conversation too), tap anything in the scene for its word, then talk your way through each errand. Prices and promotions are illustrative, not checked against a real branch.",
    vi: "Một cửa hàng 美宜佳 ở Đông Quan và một nhân viên. Khám phá 8 khu của cửa hàng (🗺️ 逛便利店 dùng được cả khi đang trò chuyện), chạm vào bất cứ chỗ nào trong cảnh để xem từ, rồi nói chuyện để hoàn thành từng việc. Giá và khuyến mãi chỉ mang tính minh hoạ, chưa đối chiếu với cửa hàng thật.",
  },
  icon: "store",
  source: "Story · Meiyijia",
  tag: "meiyijia",
  translationContext: "Meiyijia convenience store dialogue in Dongguan, Guangdong",
  npcRate: meiyijiaNpcRate,
  stage: "meiyijia",
  soundscape: "meiyijia",
  rewards: MEIYIJIA_REWARDS,
  levels: meiyijiaCampaign,
};
