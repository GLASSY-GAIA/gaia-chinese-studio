import type { HskStage, StoryEvent } from "@/types/story";
import { SC_PREFIX, sichuanFoodCampaign } from "@/data/story/sichuanFoodCampaign";
import { sceneById } from "./sichuan/world";
import type { StoryCard, StoryMeta, StoryRewards } from "./types";

/**
 * 《四川街头美食探索记》 Exploring Chinese Sichuan Street Food: HSK 4–9, 16 arcs, 71 scenes.
 *
 * 小林, an international student in Chengdu, eats their way from a first bowl of 担担面 to a thesis
 * documentary about street food and city memory, with 小王, 王婆婆, 老周, 阿杰, 林教授, 安娜,
 * 刘姐 and 张大爷. Every scene is two exchanges with three paraphrase sets each; six culinary props
 * (flavour profiler, market scale, skewer counter, stall economics, review audit, storyboard) feed
 * what the learner then says. HSK 7–9 opening lines have a 🎧 Sichuan-flavoured version.
 * Curriculum: src/data/stories/sichuan/levels; campaign: src/data/story/sichuanFoodCampaign.ts.
 */

export const SC_ID = "sichuan-street-food";
export { SC_PREFIX };

export const SC_TITLE = { zh: "四川街头美食探索记", en: "Exploring Chinese Sichuan Street Food", vi: "Khám phá ẩm thực đường phố Tứ Xuyên" } as const;

/** Clear at HSK 4, natural at 5–6, brisk Chengdu pace at 7–9. */
export function sichuanNpcRate(level: HskStage): number {
  return level <= 4 ? 0.92 : level <= 6 ? 1 : 1.06;
}

const arc = (level: HskStage, n: number) => `${SC_PREFIX}hsk${level}-arc${n}`;

export const SC_REWARDS: StoryRewards = {
  xpPerEvent: 12,
  coinsPerArc: 60,
  badges: [
    { id: "first_bowl", zh: "第一碗面", en: "First Bowl", vi: "Bát mì đầu tiên", emoji: "🍜", arcs: [arc(4, 1)] },
    { id: "spice_reader", zh: "辣度达人", en: "Spice Reader", vi: "Cao thủ độ cay", emoji: "🌶️", arcs: [arc(4, 2), arc(4, 3)] },
    { id: "market_regular", zh: "菜市场熟客", en: "Market Regular", vi: "Khách quen chợ", emoji: "🧺", arcs: [arc(5, 1)] },
    { id: "food_traveller", zh: "美食旅人", en: "Food Traveller", vi: "Lữ khách ẩm thực", emoji: "🚄", arcs: [arc(5, 3), arc(6, 1)] },
    { id: "shop_insider", zh: "小店知音", en: "Small-shop Insider", vi: "Tri âm quán nhỏ", emoji: "🏮", arcs: [arc(6, 2), arc(6, 3)] },
    { id: "food_historian", zh: "饮食史学徒", en: "Food History Apprentice", vi: "Học trò sử ẩm thực", emoji: "📜", arcs: [arc(7, 1), arc(7, 2)] },
    { id: "keeper", zh: "记忆守护者", en: "Keeper of Memory", vi: "Người giữ ký ức", emoji: "🎙️", arcs: [arc(8, 1), arc(8, 2)] },
    { id: "documentarian", zh: "纪录片导演", en: "Documentary Maker", vi: "Đạo diễn phim tài liệu", emoji: "🎬", arcs: [arc(9, 1), arc(9, 2)] },
  ],
  trophy: { id: "sichuan_flavour", zh: "一口四川", en: "A Taste of Sichuan", vi: "Một miếng Tứ Xuyên", emoji: "🏆" },
};

export const SC_CARDS: Record<string, StoryCard> = {
  [arc(4, 1)]: { zh: "担担面", en: "Dan dan noodles", vi: "Mì đam đam", icon: "🍜" },
  [arc(4, 2)]: { zh: "豆花", en: "Tofu pudding", vi: "Tào phớ", icon: "🥣" },
  [arc(4, 3)]: { zh: "串串香", en: "Skewer pot", vi: "Xiên que nhúng lẩu", icon: "🍢" },
  [arc(5, 1)]: { zh: "郫县豆瓣", en: "Pixian bean paste", vi: "Tương đậu Bì Huyện", icon: "🫙" },
  [arc(5, 2)]: { zh: "龙抄手", en: "Long chaoshou wontons", vi: "Hoành thánh Long", icon: "🥟" },
  [arc(5, 3)]: { zh: "钵钵鸡", en: "Bobo chicken", vi: "Gà bát bát", icon: "🍗" },
  [arc(6, 1)]: { zh: "井盐", en: "Well salt", vi: "Muối giếng", icon: "🧂" },
  [arc(6, 2)]: { zh: "利润率", en: "Profit margin", vi: "Biên lợi nhuận", icon: "📊" },
  [arc(6, 3)]: { zh: "口碑", en: "Word of mouth", vi: "Tiếng lành", icon: "⭐" },
  [arc(7, 1)]: { zh: "海椒", en: "'Sea pepper' (chili)", vi: "Ớt 'hải tiêu'", icon: "🌶️" },
  [arc(7, 2)]: { zh: "老街", en: "Old street", vi: "Phố cũ", icon: "🏘️" },
  [arc(8, 1)]: { zh: "口述史", en: "Oral history", vi: "Lịch sử truyền miệng", icon: "🎙️" },
  [arc(8, 2)]: { zh: "数字档案", en: "Digital archive", vi: "Kho lưu trữ số", icon: "💾" },
  [arc(9, 1)]: { zh: "知情同意书", en: "Consent form", vi: "Giấy đồng ý", icon: "📝" },
  [arc(9, 2)]: { zh: "花椒", en: "Sichuan pepper", vi: "Hoa tiêu", icon: "🫚" },
  [arc(9, 3)]: { zh: "一口四川", en: "A Taste of Sichuan", vi: "Một miếng Tứ Xuyên", icon: "🎬" },
};

export const SC_STORY: StoryMeta = {
  id: SC_ID,
  titleByLang: { ...SC_TITLE },
  taglineByLang: {
    en: "From your first bowl of dan dan noodles to a documentary about a city's food memory.",
    vi: "Từ bát mì đam đam đầu tiên đến bộ phim tài liệu về ký ức ẩm thực của một thành phố.",
  },
  aboutByLang: {
    en: "You are 小林, an international student in Chengdu. HSK 4 to 9, 16 chapters, 71 scenes, each with two exchanges and one speaking per exchange. Set the heat of your noodles, weigh chilies at the market, count skewer sticks, price a bowl for a family shop, sort online reviews and cut a documentary with consent. HSK 7–9 add a 🎧 Sichuan-flavoured listening line. Prices, shops, reviews and people are simulated teaching data; real app names appear only in dialogue.",
    vi: "Bạn là 小林, du học sinh nước ngoài ở Thành Đô. HSK 4 đến 9, 16 chương, 71 cảnh, mỗi cảnh hai lượt thoại, mỗi lượt một lần nói. Chỉnh độ cay bát mì, cân ớt ngoài chợ, đếm que xiên, tính giá một bát cho quán gia đình, phân loại đánh giá trên mạng và dựng phim tài liệu có sự đồng ý. HSK 7–9 có thêm câu nghe 🎧 giọng Tứ Xuyên. Giá cả, quán, đánh giá và nhân vật là dữ liệu mô phỏng để học; tên ứng dụng thật chỉ xuất hiện trong lời thoại.",
  },
  icon: "noodles",
  source: "Story · Sichuan street food",
  tag: "sichuan-food",
  translationContext: "Casual and academic dialogue about Sichuan street food in Chengdu between an international student and friends, vendors, a noodle-shop owner and a professor",
  npcRate: sichuanNpcRate,
  stage: "sichuan",
  soundscape: "hotpot",
  soundscapeFor: (e: StoryEvent) => {
    const s = sceneById(e.backgroundId as Parameters<typeof sceneById>[0]);
    return s?.light === "night" || s?.id === "sc_wet_market" ? "guangzhou_market" : s?.light === "indoor" ? "retail_hq" : "hotpot";
  },
  rewards: SC_REWARDS,
  cards: SC_CARDS,
  levels: sichuanFoodCampaign,
};
