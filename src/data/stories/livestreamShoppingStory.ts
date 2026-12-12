import type { HskStage, StoryEvent } from "@/types/story";
import { LS_PREFIX, livestreamShoppingCampaign } from "@/data/story/livestreamShoppingCampaign";
import type { StoryCard, StoryMeta, StoryRewards } from "./types";

/**
 * 《中国直播间购物记：从网购新手到理性消费者》 Shopping During a Chinese Livestream: HSK 3–6,
 * 12 arcs, 58 scenes over about six months in Chengdu.
 *
 * 小林, an international student, goes from a first Douyin livestream in a bare flat to sharing an
 * anti-scam guide on 小红书, with roommate 小王, 阿杰, 婷婷, 主播小美, 客服小陈 and neighbour 王阿姨.
 * Every scene is two exchanges with three paraphrase sets; six e-commerce widgets (livestream room,
 * 快递驿站, 满减 calculator, platform comparator, 预售 timeline, 货不对板 evidence) feed what the
 * learner then says, and the shared apartment fills up with what 小林 buys.
 */

export const LS_ID = "livestream-shopping";
export { LS_PREFIX };

export const LS_TITLE = { zh: "中国直播间购物记：从网购新手到理性消费者", en: "Shopping During a Chinese Livestream: From Online Beginner to Rational Consumer", vi: "Mua sắm qua livestream Trung Quốc: từ người mới đến người tiêu dùng lý trí" } as const;

/** Clear at HSK 3, natural at 4–5, a brisk host's pace at 6. */
export function livestreamNpcRate(level: HskStage): number {
  return level <= 3 ? 0.9 : level <= 5 ? 0.98 : 1.04;
}

const arc = (level: HskStage, n: number) => `${LS_PREFIX}hsk${level}-arc${n}`;

export const LS_REWARDS: StoryRewards = {
  xpPerEvent: 12,
  coinsPerArc: 60,
  badges: [
    { id: "first_order", zh: "第一次下单", en: "First Order", vi: "Đơn đầu tiên", emoji: "🛒", arcs: [arc(3, 1)] },
    { id: "parcel_runner", zh: "取件达人", en: "Parcel Runner", vi: "Cao thủ nhận hàng", emoji: "📦", arcs: [arc(3, 2), arc(3, 3)] },
    { id: "smart_buyer", zh: "聪明买家", en: "Smart Buyer", vi: "Người mua thông minh", emoji: "💡", arcs: [arc(4, 1)] },
    { id: "double11", zh: "双十一不剁手", en: "Double 11 Survivor", vi: "Sống sót qua 11/11", emoji: "🧮", arcs: [arc(4, 2), arc(4, 3)] },
    { id: "price_checker", zh: "比价高手", en: "Price Checker", vi: "Cao thủ so giá", emoji: "🔍", arcs: [arc(5, 1), arc(5, 2)] },
    { id: "spec_reader", zh: "参数达人", en: "Spec Reader", vi: "Người đọc thông số", emoji: "📊", arcs: [arc(5, 3)] },
    { id: "rights_defender", zh: "理性维权", en: "Rights Defender", vi: "Bảo vệ quyền lợi", emoji: "⚖️", arcs: [arc(6, 1), arc(6, 2)] },
    { id: "guide_author", zh: "避坑指南作者", en: "Guide Author", vi: "Tác giả cẩm nang", emoji: "📝", arcs: [arc(6, 3)] },
  ],
  trophy: { id: "rational_consumer", zh: "理性消费者", en: "Rational Consumer", vi: "Người tiêu dùng lý trí", emoji: "🏆" },
};

export const LS_CARDS: Record<string, StoryCard> = {
  [arc(3, 1)]: { zh: "购物车", en: "Shopping cart", vi: "Giỏ hàng", icon: "🛒" },
  [arc(3, 2)]: { zh: "取件码", en: "Pickup code", vi: "Mã nhận hàng", icon: "📦" },
  [arc(3, 3)]: { zh: "灰色地垫", en: "The grey mat", vi: "Tấm thảm xám", icon: "🟫" },
  [arc(4, 1)]: { zh: "护眼台灯", en: "Eye-care lamp", vi: "Đèn bảo vệ mắt", icon: "💡" },
  [arc(4, 2)]: { zh: "满减", en: "Spend-and-save", vi: "Mua đủ giảm", icon: "🧮" },
  [arc(4, 3)]: { zh: "补发", en: "Free replacement", vi: "Gửi bù", icon: "🌀" },
  [arc(5, 1)]: { zh: "实际支付", en: "Final price", vi: "Giá thực trả", icon: "🧾" },
  [arc(5, 2)]: { zh: "尾款", en: "Balance payment", vi: "Phần còn lại", icon: "⏰" },
  [arc(5, 3)]: { zh: "吸尘器", en: "Vacuum cleaner", vi: "Máy hút bụi", icon: "🧹" },
  [arc(6, 1)]: { zh: "夸大宣传", en: "Exaggerated claims", vi: "Quảng cáo phóng đại", icon: "📢" },
  [arc(6, 2)]: { zh: "货不对板", en: "Not as described", vi: "Hàng không đúng mô tả", icon: "⚖️" },
  [arc(6, 3)]: { zh: "理性消费", en: "Rational spending", vi: "Tiêu dùng lý trí", icon: "🏡" },
};

export const LS_STORY: StoryMeta = {
  id: LS_ID,
  titleByLang: { ...LS_TITLE },
  taglineByLang: {
    en: "From your first Douyin livestream in a bare Chengdu flat to an anti-scam guide on Xiaohongshu.",
    vi: "Từ buổi livestream Douyin đầu tiên trong căn hộ trống ở Thành Đô đến cẩm nang tránh bẫy trên Xiaohongshu.",
  },
  aboutByLang: {
    en: "You are 小林, an international student in Chengdu. HSK 3 to 6, 12 chapters, 58 scenes, each with two exchanges and one speaking per exchange. Pick colours in a livestream, enter pickup codes at the parcel station, test 满减 thresholds, compare final prices across platforms, read pre-sale rules and build a 货不对板 evidence packet. Your flat fills up with what you buy. Prices, shops, parcels and reviews are simulated teaching data; real platform names appear only in dialogue.",
    vi: "Bạn là 小林, du học sinh nước ngoài ở Thành Đô. HSK 3 đến 6, 12 chương, 58 cảnh, mỗi cảnh hai lượt thoại, mỗi lượt một lần nói. Chọn màu trong phòng live, nhập mã nhận hàng, thử ngưỡng giảm giá, so giá thực trả giữa các sàn, đọc luật đặt cọc và gom bằng chứng hàng không đúng mô tả. Căn hộ đầy dần những thứ bạn mua. Giá, cửa hàng, bưu kiện và đánh giá là dữ liệu mô phỏng; tên sàn thật chỉ xuất hiện trong lời thoại.",
  },
  icon: "livestream",
  source: "Story · Livestream shopping",
  tag: "livestream-shopping",
  translationContext: "Casual dialogue about livestream e-commerce shopping in Chengdu between an international student and her roommate, friends, a livestream host, a store's customer service agent and a neighbour",
  npcRate: livestreamNpcRate,
  pinyinFor: (level) => level <= 4,
  translationsOn: true,
  stage: "livestream",
  soundscape: "retail_hq",
  soundscapeFor: (e: StoryEvent) => (e.backgroundId === "neighborhood_courier_station" || e.backgroundId === "offline_home_goods_store" ? "guangzhou_market" : "retail_hq"),
  rewards: LS_REWARDS,
  cards: LS_CARDS,
  levels: livestreamShoppingCampaign,
};
