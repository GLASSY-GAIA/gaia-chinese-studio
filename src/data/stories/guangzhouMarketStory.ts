import { expandLevel, withReplays, type ArcSrc, type Duo } from "@/data/story/author";
import { GZM_REPLAYS } from "./guangzhou/replays";
import type { HskStage, StoryLevel } from "@/types/story";
import { GZM_HSK1 } from "./guangzhou/levels/hsk1";
import { GZM_HSK2 } from "./guangzhou/levels/hsk2";
import { GZM_HSK3 } from "./guangzhou/levels/hsk3";
import { GZM_HSK4 } from "./guangzhou/levels/hsk4";
import { GZM_HSK5 } from "./guangzhou/levels/hsk5";
import { GZM_HSK6 } from "./guangzhou/levels/hsk6";
import { GZM_HSK7 } from "./guangzhou/levels/hsk7";
import { GZM_HSK8 } from "./guangzhou/levels/hsk8";
import { GZM_HSK9 } from "./guangzhou/levels/hsk9";
import { MARKET_GLOSSARY } from "./guangzhou/zones";
import type { StoryCard, StoryMeta, StoryRewards } from "./types";

/**
 * 《广州菜市场冒险：A Day at a Local Market in Guangzhou》
 *
 * One neighbourhood wet market (街市) in Guangzhou. HSK 1–9, 19 arcs, 106 events: from pointing at
 * bananas to weighing in 斤 and 两, asking for fish to be cleaned, planning a Cantonese soup,
 * settling a weight dispute and talking about market culture. Seven vendors, one speaking per
 * scene. Zones, the illustrative catalogue and the seasons live in ./guangzhou/zones.ts; dialogue
 * in ./guangzhou/levels.
 */

export const GZM_ID = "guangzhou-market-adventure";
/** Event ids are "gzm-hsk1-arc1-e1", unique across stories. */
export const GZM_PREFIX = "gzm-";

export const GZM_TITLE = { zh: "广州菜市场冒险：A Day at a Local Market in Guangzhou", en: "A Day at a Local Market in Guangzhou", vi: "Một ngày ở chợ Quảng Châu" } as const;

const SOURCES: Array<[HskStage, Duo, ArcSrc[]]> = [
  [1, ["买水果和蔬菜 · Buying fruits and vegetables", "买水果和蔬菜 · Mua trái cây và rau"], GZM_HSK1],
  [2, ["学会买菜 · Learning to buy ingredients", "学会买菜 · Học cách đi chợ"], GZM_HSK2],
  [3, ["自己买菜 · Shopping for ingredients on your own", "自己买菜 · Tự đi chợ"], GZM_HSK3],
  [4, ["熟悉广州菜市场 · Getting familiar with Guangzhou markets", "熟悉广州菜市场 · Làm quen chợ Quảng Châu"], GZM_HSK4],
  [5, ["精明买菜与生活经验 · Smart shopping and local experience", "精明买菜与生活经验 · Đi chợ khôn ngoan và kinh nghiệm sống"], GZM_HSK5],
  [6, ["熟练采购与食材管理 · Advanced shopping and ingredient management", "熟练采购与食材管理 · Mua sắm thành thạo và quản lý nguyên liệu"], GZM_HSK6],
  [7, ["像广州人一样买菜 · Shopping like a Guangzhou resident", "像广州人一样买菜 · Đi chợ như người Quảng Châu"], GZM_HSK7],
  [8, ["复杂采购与沟通 · Complex purchasing and communication", "复杂采购与沟通 · Mua sắm phức tạp và giao tiếp"], GZM_HSK8],
  [9, ["深入广州街市生活 · Experiencing local Guangzhou market life", "深入广州街市生活 · Trải nghiệm đời sống chợ Quảng Châu"], GZM_HSK9],
];

let cache: StoryLevel[] | null = null;

/** The whole campaign (expanded once, then cached). */
export function guangzhouMarketCampaign(): StoryLevel[] {
  if (!cache) cache = SOURCES.map(([level, competency, arcs]) => expandLevel(level, competency, withReplays(arcs, GZM_REPLAYS[level] ?? {}), MARKET_GLOSSARY, GZM_PREFIX));
  return cache;
}

/** Vendor pace: slow and clear at HSK 1 (0.85×), natural in the middle, brisk market speech at HSK 7–9. */
export function guangzhouMarketNpcRate(level: HskStage): number {
  return level <= 1 ? 0.85 : level === 2 ? 0.9 : level <= 6 ? 1 : 1.05;
}

const arc = (level: HskStage, n: number) => `${GZM_PREFIX}hsk${level}-arc${n}`;

/** XP per event, coins per arc, six market achievements and 🏆 广州街坊 for finishing HSK 1–9. */
export const GZM_REWARDS: StoryRewards = {
  xpPerEvent: 10,
  coinsPerArc: 50,
  badges: [
    { id: "fruit", zh: "水果小达人", en: "Fruit Shopping Beginner", vi: "Nhà mua trái cây nhí", emoji: "🍎", arcs: [arc(1, 1), arc(2, 2)] },
    { id: "first_shop", zh: "买菜新手", en: "First-Time Market Shopper", vi: "Người mới đi chợ", emoji: "🥬", arcs: [arc(1, 2), arc(2, 1), arc(3, 1)] },
    { id: "seafood", zh: "海鲜识货王", en: "Seafood Expert", vi: "Vua sành hải sản", emoji: "🐟", arcs: [arc(3, 2), arc(6, 2), arc(8, 2)] },
    { id: "buyer", zh: "采购高手", en: "Shopping Expert", vi: "Cao thủ đi chợ", emoji: "🥩", arcs: [arc(5, 1), arc(6, 1), arc(8, 1)] },
    { id: "soup", zh: "煲汤达人", en: "Cantonese Soup Expert", vi: "Chuyên gia nấu canh Quảng", emoji: "🍲", arcs: [arc(4, 1), arc(7, 2), arc(9, 2)] },
    { id: "talker", zh: "街市沟通高手", en: "Market Communication Expert", vi: "Cao thủ giao tiếp ở chợ", emoji: "🗣️", arcs: [arc(4, 2), arc(5, 2), arc(7, 1), arc(9, 1)] },
  ],
  trophy: { id: "jiefong", zh: "广州街坊", en: "Guangzhou Local Insider", vi: "Hàng xóm Quảng Châu", emoji: "🏆" },
};

/** One market ingredient card per arc. */
export const GZM_CARDS: Record<string, StoryCard> = {
  [arc(1, 1)]: { zh: "香蕉", en: "Banana", vi: "Chuối", icon: "🍌" },
  [arc(1, 2)]: { zh: "白菜", en: "Napa cabbage", vi: "Cải thảo", icon: "🥬" },
  [arc(2, 1)]: { zh: "豆腐", en: "Tofu", vi: "Đậu phụ", icon: "🧈" },
  [arc(2, 2)]: { zh: "荔枝", en: "Lychee", vi: "Vải", icon: "🍒" },
  [arc(3, 1)]: { zh: "菜心", en: "Choy sum", vi: "Cải ngồng", icon: "🥬" },
  [arc(3, 2)]: { zh: "鲈鱼", en: "Sea bass", vi: "Cá vược", icon: "🐟" },
  [arc(4, 1)]: { zh: "冬瓜", en: "Winter melon", vi: "Bí đao", icon: "🍈" },
  [arc(4, 2)]: { zh: "电子秤", en: "Electronic scale", vi: "Cân điện tử", icon: "⚖️" },
  [arc(5, 1)]: { zh: "排骨", en: "Pork ribs", vi: "Sườn heo", icon: "🍖" },
  [arc(5, 2)]: { zh: "空心菜", en: "Water spinach", vi: "Rau muống", icon: "🌿" },
  [arc(6, 1)]: { zh: "鲜虾", en: "Fresh shrimp", vi: "Tôm tươi", icon: "🦐" },
  [arc(6, 2)]: { zh: "石斑鱼", en: "Grouper", vi: "Cá mú", icon: "🐠" },
  [arc(7, 1)]: { zh: "芒果", en: "Mango", vi: "Xoài", icon: "🥭" },
  [arc(7, 2)]: { zh: "陈皮", en: "Aged tangerine peel", vi: "Trần bì", icon: "🍊" },
  [arc(8, 1)]: { zh: "莲藕", en: "Lotus root", vi: "Củ sen", icon: "🪷" },
  [arc(8, 2)]: { zh: "花甲", en: "Clams", vi: "Nghêu", icon: "🐚" },
  [arc(9, 1)]: { zh: "烧鸭", en: "Roast duck", vi: "Vịt quay", icon: "🦆" },
  [arc(9, 2)]: { zh: "瑶柱", en: "Dried scallop", vi: "Sò điệp khô", icon: "🦪" },
  [arc(9, 3)]: { zh: "老火汤", en: "Slow-cooked soup", vi: "Canh hầm lửa nhỏ", icon: "🍲" },
};

export const GZM_STORY: StoryMeta = {
  id: GZM_ID,
  titleByLang: { ...GZM_TITLE },
  taglineByLang: {
    en: "Don't just memorise food words: shop, weigh in 斤 and 两, and talk like a local at a Guangzhou wet market.",
    vi: "Đừng chỉ học thuộc từ vựng đồ ăn: đi chợ, cân theo 斤 và 两, và nói chuyện như người địa phương ở chợ Quảng Châu.",
  },
  aboutByLang: {
    en: "One neighbourhood wet market in Guangzhou and seven vendors. Explore the 10 market zones (🗺️ 逛菜市场 works mid-conversation too), tap anything in the scene for its word, and use the scale to feel what 半斤, 一斤 and 两斤 really weigh (1 斤 = 500 g = 10 两). From HSK 7 you can listen to optional Cantonese phrases. Prices, origins and seasonal stock are illustrative, not checked against a real market. Sounds: \"HK fish market\" by lancelindley, \"Calm Acoustic Guitar for Serene Moments\" by Gustavo_Alivera and \"Notification Chime\" by Sirkoto51 (CC BY 4.0, Freesound), plus CC0 recordings by LOVEBURD, HerrLevin_ and probskay.",
    vi: "Một chợ khu phố ở Quảng Châu và bảy người bán. Khám phá 10 khu chợ (🗺️ 逛菜市场 dùng được cả khi đang trò chuyện), chạm vào bất cứ chỗ nào trong cảnh để xem từ, và dùng cân để cảm nhận 半斤, 一斤 và 两斤 nặng thế nào (1 斤 = 500 g = 10 两). Từ HSK 7 có thể nghe thêm các câu tiếng Quảng (không bắt buộc). Giá, xuất xứ và hàng theo mùa chỉ mang tính minh hoạ, chưa đối chiếu với chợ thật. Âm thanh: \"HK fish market\" của lancelindley, \"Calm Acoustic Guitar for Serene Moments\" của Gustavo_Alivera và \"Notification Chime\" của Sirkoto51 (CC BY 4.0, Freesound), cùng các bản ghi CC0 của LOVEBURD, HerrLevin_ và probskay.",
  },
  icon: "market",
  source: "Story · Guangzhou market",
  tag: "guangzhou-market",
  translationContext: "Guangzhou wet market (菜市场) dialogue between a shopper and Cantonese vendors",
  npcRate: guangzhouMarketNpcRate,
  stage: "market",
  soundscape: "guangzhou_market",
  rewards: GZM_REWARDS,
  cards: GZM_CARDS,
  levels: guangzhouMarketCampaign,
};
