import { expandLevel, type Duo } from "@/data/story/author";
import type { HskStage, StoryLevel } from "@/types/story";
import { MIXUE_GLOSSARY } from "./mixue/catalog";
import { MX_HSK1 } from "./mixue/levels/hsk1";
import { MX_HSK2 } from "./mixue/levels/hsk2";
import { MX_HSK3 } from "./mixue/levels/hsk3";
import { MX_HSK4 } from "./mixue/levels/hsk4";
import { MX_HSK5 } from "./mixue/levels/hsk5";
import { MX_HSK6 } from "./mixue/levels/hsk6";
import type { StoryCard, StoryMeta, StoryRewards } from "./types";

/**
 * 《蜜雪冰城冒险：冰淇淋与饮料点单之旅》 Mixue Adventure: Ordering Ice Cream & Drinks in China
 *
 * One (fictional) Mixue kiosk on a university-district street in Chengdu. HSK 1–6, 13 arcs, 65 events:
 * from pointing at a cone to customising ice and sugar, promotions, a club order on a budget and a
 * multi-item service dispute. Nine speaking roles (店员 制作饮料的员工 朋友 同学 同事 店长 外卖骑手
 * 社团负责人 社团成员), exactly one per scene. Four environments (A outside with the 雪王 standee,
 * B inside, C ordering counter, D pickup counter) plus the 🍦 点单模拟 counter simulator.
 * World data in ./mixue/catalog.ts, dialogue in ./mixue/levels.
 */

export const MIXUE_ID = "mixue-adventure";
/** Event ids are "mx-hsk1-arc1-e1", unique across stories. */
export const MIXUE_PREFIX = "mx-";

export const MIXUE_TITLE = {
  zh: "蜜雪冰城冒险：冰淇淋与饮料点单之旅",
  en: "Mixue Adventure: Ordering Ice Cream & Drinks in China",
  vi: "Phiêu lưu ở Mixue: Gọi kem và đồ uống ở Trung Quốc",
} as const;

const SOURCES: Array<[HskStage, Duo, ArcList]> = [
  [1, ["我的第一支蜜雪冰淇淋 · Buying your first ice cream", "我的第一支蜜雪冰淇淋 · Mua cây kem Mixue đầu tiên"], MX_HSK1],
  [2, ["学会点饮料 · Ordering drinks on your own", "学会点饮料 · Tự gọi đồ uống"], MX_HSK2],
  [3, ["探索蜜雪冰城的菜单 · Exploring the menu and customising", "探索蜜雪冰城的菜单 · Khám phá thực đơn và tuỳ chỉnh"], MX_HSK3],
  [4, ["成为会点单的老顾客 · Promotions and problem-solving", "成为会点单的老顾客 · Ưu đãi và xử lý sự cố"], MX_HSK4],
  [5, ["体验真正的蜜雪冰城日常 · Natural everyday conversations", "体验真正的蜜雪冰城日常 · Hội thoại đời thường tự nhiên"], MX_HSK5],
  [6, ["蜜雪冰城消费高手 · Complex decisions and service situations", "蜜雪冰城消费高手 · Quyết định phức tạp và tình huống dịch vụ"], MX_HSK6],
];
type ArcList = typeof MX_HSK1;

let cache: StoryLevel[] | null = null;

/** The whole campaign (expanded once, then cached). */
export function mixueCampaign(): StoryLevel[] {
  if (!cache) cache = SOURCES.map(([level, competency, arcs]) => expandLevel(level, competency, arcs, MIXUE_GLOSSARY, MIXUE_PREFIX));
  return cache;
}

/** HSK 1–2 slow (0.85×), HSK 3–4 natural, HSK 5–6 natural with a little more speed. */
export function mixueNpcRate(level: HskStage): number {
  return level <= 2 ? 0.85 : level <= 4 ? 1 : 1.06;
}

/** Pinyin: always on at HSK 1–2, optional (off, one tap away) at 3–4, hidden by default at 5–6. */
export const mixuePinyin = (level: HskStage) => level <= 2;

const arc = (level: HskStage, n: number) => `${MIXUE_PREFIX}hsk${level}-arc${n}`;

/** XP per event, coins per arc, the eight Mixue badges and the final trophy. */
export const MIXUE_REWARDS: StoryRewards = {
  xpPerEvent: 10,
  coinsPerArc: 50,
  badges: [
    { id: "first_cone", zh: "第一支冰淇淋", en: "First Ice Cream", vi: "Cây kem đầu tiên", emoji: "🍦", arcs: [arc(1, 2)] },
    { id: "lemonade_fan", zh: "柠檬水爱好者", en: "Lemonade Lover", vi: "Người mê nước chanh", emoji: "🍋", arcs: [arc(2, 1)] },
    // Five arcs that each end with an order the learner placed on their own.
    { id: "order_pro", zh: "点单小能手", en: "Ordering Pro", vi: "Cao thủ gọi món", emoji: "🧾", arcs: [arc(1, 2), arc(2, 1), arc(2, 2), arc(3, 1), arc(3, 2)] },
    { id: "dessert_explorer", zh: "甜品探索家", en: "Dessert Explorer", vi: "Nhà khám phá món ngọt", emoji: "🧭", arcs: [arc(3, 1), arc(5, 1)] },
    { id: "deal_finder", zh: "优惠发现者", en: "Deal Finder", vi: "Thợ săn ưu đãi", emoji: "🏷️", arcs: [arc(4, 1)] },
    { id: "group_buyer", zh: "朋友的饮料采购员", en: "Drinks Runner for Friends", vi: "Người mua nước cho cả nhóm", emoji: "🛍️", arcs: [arc(5, 2)] },
    { id: "snow_king_fan", zh: "雪王粉丝", en: "Snow King Fan", vi: "Fan Vua Tuyết", emoji: "⛄", arcs: [arc(1, 1), arc(2, 2), arc(3, 2), arc(4, 2), arc(5, 1)] },
    { id: "communicator", zh: "沟通高手", en: "Smooth Communicator", vi: "Bậc thầy giao tiếp", emoji: "🤝", arcs: [arc(6, 3)] },
  ],
  trophy: { id: "mixue_master", zh: "蜜雪冰城消费高手", en: "Mixue Master", vi: "Cao thủ Mixue", emoji: "🏆" },
};

/** One collectible card per arc. */
export const MIXUE_CARDS: Record<string, StoryCard> = {
  [arc(1, 1)]: { zh: "雪王", en: "Snow King", vi: "Vua Tuyết", icon: "⛄" },
  [arc(1, 2)]: { zh: "甜筒", en: "Soft-serve cone", vi: "Kem ốc quế", icon: "🍦" },
  [arc(2, 1)]: { zh: "冰鲜柠檬水", en: "Fresh lemonade", vi: "Nước chanh tươi", icon: "🍋" },
  [arc(2, 2)]: { zh: "取餐号", en: "Pickup number", vi: "Số lấy đồ", icon: "🔔" },
  [arc(3, 1)]: { zh: "少糖", en: "Less sugar", vi: "Ít đường", icon: "🍬" },
  [arc(3, 2)]: { zh: "杯贴", en: "Cup label", vi: "Nhãn ly", icon: "🏷️" },
  [arc(4, 1)]: { zh: "套餐", en: "Combo", vi: "Combo", icon: "🎟️" },
  [arc(4, 2)]: { zh: "重做", en: "Remake", vi: "Làm lại", icon: "🔁" },
  [arc(5, 1)]: { zh: "新品", en: "Seasonal launch", vi: "Món mới", icon: "🍑" },
  [arc(5, 2)]: { zh: "珍珠奶茶", en: "Bubble milk tea", vi: "Trà sữa trân châu", icon: "🧋" },
  [arc(6, 1)]: { zh: "社团活动", en: "Club event", vi: "Sự kiện câu lạc bộ", icon: "🎪" },
  [arc(6, 2)]: { zh: "满减", en: "Spend-and-save", vi: "Giảm theo mức chi", icon: "🧮" },
  [arc(6, 3)]: { zh: "店长", en: "Store manager", vi: "Cửa hàng trưởng", icon: "🤝" },
};

export const MIXUE_STORY: StoryMeta = {
  id: MIXUE_ID,
  titleByLang: { ...MIXUE_TITLE },
  taglineByLang: {
    en: "Don't just learn how to order ice cream in Chinese. Experience everyday life in China, one drink at a time.",
    vi: "Không chỉ học cách gọi kem bằng tiếng Trung. Trải nghiệm đời thường ở Trung Quốc, từng ly nước một.",
  },
  aboutByLang: {
    en: "A Mixue kiosk on a Chengdu university street, nine people to talk to, and a counter simulator (🍦 点单模拟) you can open anytime: pick a cone or a drink, set ice, sugar and toppings, check the promotion rules and pay to get a pickup number. Tap anything in a scene for its word, including the Snow King (雪王) by the door. The branch, prices, promotions and order numbers are simulated for practice, not real Mixue data, and the art is original. Sounds: openly licensed recordings from Freesound (see the credits).",
    vi: "Một ki-ốt Mixue trên phố làng đại học ở Thành Đô, chín người để trò chuyện và một mô phỏng quầy gọi món (🍦 点单模拟) mở được bất cứ lúc nào: chọn kem hoặc đồ uống, chỉnh đá, đường, topping, xem điều kiện khuyến mãi và thanh toán để nhận số lấy đồ. Chạm vào bất cứ đâu trong cảnh để xem từ, kể cả Vua Tuyết (雪王) trước cửa. Cửa hàng, giá, khuyến mãi và số đơn đều là mô phỏng, không phải dữ liệu thật của Mixue, và hình vẽ là bản gốc. Âm thanh: bản ghi có giấy phép mở từ Freesound.",
  },
  icon: "icecream",
  source: "Story · Mixue",
  tag: "mixue",
  translationContext: "Ordering ice cream and drinks at a Mixue (蜜雪冰城) kiosk on a university street in Chengdu",
  npcRate: mixueNpcRate,
  pinyinFor: mixuePinyin,
  stage: "mixue",
  soundscape: "mixue_shop",
  rewards: MIXUE_REWARDS,
  skillMeters: true,
  cards: MIXUE_CARDS,
  levels: mixueCampaign,
};
