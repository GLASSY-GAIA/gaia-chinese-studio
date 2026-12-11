import { expandLevel, withReplays, type Duo } from "@/data/story/author";
import type { HskStage, StoryLevel } from "@/types/story";
import { LUCKIN_GLOSSARY } from "./luckin/catalog";
import { LK_REPLAYS } from "./luckin/replays";
import { LK_HSK1 } from "./luckin/levels/hsk1";
import { LK_HSK2 } from "./luckin/levels/hsk2";
import { LK_HSK3 } from "./luckin/levels/hsk3";
import { LK_HSK4 } from "./luckin/levels/hsk4";
import { LK_HSK5 } from "./luckin/levels/hsk5";
import { LK_HSK6 } from "./luckin/levels/hsk6";
import type { StoryCard, StoryMeta, StoryRewards } from "./types";

/**
 * 《瑞幸咖啡冒险：在中国点一杯咖啡》 Luckin Coffee Adventure: Ordering Drinks in China
 *
 * One (fictional) Luckin branch on the ground floor of a Shanghai office building. HSK 1–6, 13 arcs,
 * 64 events: from pointing at an iced coffee to coupons, wrong orders, a team order on a budget and a
 * service dispute. Seven speaking roles (店员 咖啡师 同事 朋友 店长 主管 外卖骑手), one per scene.
 * Four environments (outside, inside, pickup counter, the office upstairs) plus the 📱 ordering app.
 * World data in ./luckin/catalog.ts, dialogue in ./luckin/levels.
 */

export const LUCKIN_ID = "luckin-coffee-adventure";
/** Event ids are "lk-hsk1-arc1-e1", unique across stories. */
export const LUCKIN_PREFIX = "lk-";

export const LUCKIN_TITLE = {
  zh: "瑞幸咖啡冒险：在中国点一杯咖啡",
  en: "Luckin Coffee Adventure: Ordering Drinks in China",
  vi: "Phiêu lưu ở Luckin Coffee: Gọi đồ uống ở Trung Quốc",
} as const;

const SOURCES: Array<[HskStage, Duo, typeof LK_HSK1]> = [
  [1, ["我的第一杯瑞幸咖啡 · Your first Luckin coffee", "我的第一杯瑞幸咖啡 · Ly Luckin đầu tiên"], LK_HSK1],
  [2, ["学会自己点咖啡 · Ordering on your own", "学会自己点咖啡 · Tự gọi cà phê"], LK_HSK2],
  [3, ["像常客一样点咖啡 · Ordering like a regular", "像常客一样点咖啡 · Gọi món như khách quen"], LK_HSK3],
  [4, ["理解优惠与处理订单问题 · Promotions and order problems", "理解优惠与处理订单问题 · Ưu đãi và sự cố đơn hàng"], LK_HSK4],
  [5, ["成为瑞幸的熟客 · Becoming a Luckin regular", "成为瑞幸的熟客 · Thành khách quen của Luckin"], LK_HSK5],
  [6, ["瑞幸咖啡消费高手 · Complex decisions and negotiation", "瑞幸咖啡消费高手 · Quyết định phức tạp và thương lượng"], LK_HSK6],
];

let cache: StoryLevel[] | null = null;

/** The whole campaign (expanded once, then cached). */
export function luckinCampaign(): StoryLevel[] {
  if (!cache) cache = SOURCES.map(([level, competency, arcs]) => expandLevel(level, competency, withReplays(arcs, LK_REPLAYS[level] ?? {}), LUCKIN_GLOSSARY, LUCKIN_PREFIX));
  return cache;
}

/** HSK 1–2 slow (0.85×), HSK 3–4 natural, HSK 5–6 natural and a little brisk. */
export function luckinNpcRate(level: HskStage): number {
  return level <= 2 ? 0.85 : level <= 4 ? 1 : 1.06;
}

/** Pinyin: always on at HSK 1–2, on (toggleable) at 3–4, hidden by default at 5–6. */
export const luckinPinyin = (level: HskStage) => level <= 4;

const arc = (level: HskStage, n: number) => `${LUCKIN_PREFIX}hsk${level}-arc${n}`;

/** XP per event, coins per arc, the eight Luckin badges and the final trophy. */
export const LUCKIN_REWARDS: StoryRewards = {
  xpPerEvent: 10,
  coinsPerArc: 50,
  badges: [
    { id: "first_cup", zh: "第一杯咖啡", en: "First Cup", vi: "Ly cà phê đầu tiên", emoji: "☕", arcs: [arc(1, 2)] },
    { id: "order_pro", zh: "点单小能手", en: "Ordering Pro", vi: "Cao thủ gọi món", emoji: "📱", arcs: [arc(2, 1), arc(2, 2)] },
    { id: "taste_explorer", zh: "口味探索家", en: "Flavour Explorer", vi: "Nhà khám phá hương vị", emoji: "🧭", arcs: [arc(3, 1), arc(5, 1)] },
    { id: "deal_finder", zh: "优惠发现者", en: "Deal Finder", vi: "Thợ săn ưu đãi", emoji: "🏷️", arcs: [arc(4, 1)] },
    { id: "coffee_expert", zh: "咖啡达人", en: "Coffee Connoisseur", vi: "Người sành cà phê", emoji: "🫘", arcs: [arc(5, 2)] },
    { id: "team_buyer", zh: "团队采购员", en: "Team Buyer", vi: "Người mua cho cả nhóm", emoji: "🧾", arcs: [arc(6, 1)] },
    { id: "regular", zh: "瑞幸常客", en: "Luckin Regular", vi: "Khách quen Luckin", emoji: "💙", arcs: [arc(1, 1), arc(2, 2), arc(3, 2), arc(4, 2)] },
    { id: "communicator", zh: "沟通高手", en: "Smooth Communicator", vi: "Bậc thầy giao tiếp", emoji: "🤝", arcs: [arc(6, 2), arc(6, 3)] },
  ],
  trophy: { id: "luckin_master", zh: "瑞幸咖啡消费高手", en: "Luckin Coffee Master", vi: "Cao thủ Luckin Coffee", emoji: "🏆" },
};

/** One collectible drink card per arc. */
export const LUCKIN_CARDS: Record<string, StoryCard> = {
  [arc(1, 1)]: { zh: "瑞幸咖啡", en: "Luckin Coffee", vi: "Luckin Coffee", icon: "🏙️" },
  [arc(1, 2)]: { zh: "拿铁", en: "Latte", vi: "Latte", icon: "☕" },
  [arc(2, 1)]: { zh: "生椰拿铁", en: "Coconut latte", vi: "Latte dừa", icon: "🥥" },
  [arc(2, 2)]: { zh: "取餐号", en: "Pickup number", vi: "Số lấy đồ", icon: "🔔" },
  [arc(3, 1)]: { zh: "燕麦奶", en: "Oat milk", vi: "Sữa yến mạch", icon: "🌾" },
  [arc(3, 2)]: { zh: "冰美式", en: "Iced Americano", vi: "Americano đá", icon: "🧊" },
  [arc(4, 1)]: { zh: "优惠券", en: "Coupon", vi: "Phiếu giảm giá", icon: "🎟️" },
  [arc(4, 2)]: { zh: "杯贴", en: "Cup label", vi: "Nhãn ly", icon: "🏷️" },
  [arc(5, 1)]: { zh: "橙C美式", en: "Orange Americano", vi: "Americano cam", icon: "🍊" },
  [arc(5, 2)]: { zh: "桂花拿铁", en: "Osmanthus latte", vi: "Latte hoa quế", icon: "🌼" },
  [arc(6, 1)]: { zh: "团队订单", en: "Team order", vi: "Đơn cả nhóm", icon: "👥" },
  [arc(6, 2)]: { zh: "满减", en: "Spend-and-save", vi: "Giảm theo mức chi", icon: "🧮" },
  [arc(6, 3)]: { zh: "店长", en: "Store manager", vi: "Cửa hàng trưởng", icon: "🤝" },
};

export const LUCKIN_STORY: StoryMeta = {
  id: LUCKIN_ID,
  titleByLang: { ...LUCKIN_TITLE },
  taglineByLang: {
    en: "Don't just learn how to order coffee in Chinese. Learn how to live everyday life in China.",
    vi: "Không chỉ học cách gọi cà phê bằng tiếng Trung, mà học cách sống đời thường ở Trung Quốc.",
  },
  aboutByLang: {
    en: "A Luckin branch in a Shanghai office building, seven people to talk to, and a working 📱 ordering app (模拟点单) you can open anytime: pick a drink, set size, ice, sugar and milk, try coupons and pay to get a pickup number. Tap anything in a scene for its word. The branch, prices, coupons and order numbers are simulated for practice, not real Luckin data. Sounds: CC0 recordings from Freesound (see the credits).",
    vi: "Một cửa hàng Luckin trong toà văn phòng ở Thượng Hải, bảy người để trò chuyện và một app gọi món 📱 (模拟点单) mở được bất cứ lúc nào: chọn món, cỡ ly, đá, đường, sữa, thử phiếu giảm giá và thanh toán để nhận số lấy đồ. Chạm vào bất cứ đâu trong cảnh để xem từ. Cửa hàng, giá, phiếu và số đơn đều là mô phỏng để luyện tập, không phải dữ liệu thật của Luckin. Âm thanh: bản ghi CC0 từ Freesound.",
  },
  icon: "cafe",
  source: "Story · Luckin Coffee",
  tag: "luckin",
  translationContext: "Ordering drinks at a Luckin Coffee branch in a Shanghai office building",
  npcRate: luckinNpcRate,
  pinyinFor: luckinPinyin,
  stage: "luckin",
  soundscape: "luckin_cafe",
  rewards: LUCKIN_REWARDS,
  skillMeters: true,
  cards: LUCKIN_CARDS,
  levels: luckinCampaign,
};
