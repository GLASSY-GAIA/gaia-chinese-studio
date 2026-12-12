import type { HskStage, StoryEvent } from "@/types/story";
import { GD_PREFIX, guangdongFactoryCampaign } from "@/data/story/guangdongFactoryCampaign";
import type { StoryCard, StoryMeta, StoryRewards } from "./types";

/**
 * 《广东工厂参观记：从第一次拜访到国际采购合作》 Visiting a Chinese Factory in Guangdong: HSK 3–7,
 * 15 arcs, 84 scenes over 12–18 months between Ho Chi Minh City and Dongguan, Guangzhou, Foshan and
 * Shenzhen.
 *
 * 小林, a young graduate at a Ho Chi Minh City sourcing company, goes from a first factory visit to leading a
 * co-developed fan and humidifier collection, with 陈经理, 阿明, 王总, 李工, 张主管, 刘小姐, 赵经理,
 * 黄师傅 and 林总. Every scene is two exchanges with three paraphrase sets; six manufacturing and
 * trade widgets (fan inspector, 报价单 & 起订量, 生产排期, 根本原因 matrix, supplier scorecard,
 * Incoterms & export documents) feed what the learner then says, and the project board in the
 * Ho Chi Minh City office fills up as the sourcing project moves on.
 */

export const GD_ID = "guangdong-factory";
export { GD_PREFIX };

export const GD_TITLE = { zh: "广东工厂参观记：从第一次拜访到国际采购合作", en: "Visiting a Chinese Factory in Guangdong: From First Visit to International Sourcing Cooperation", vi: "Tham quan nhà máy ở Quảng Đông: từ lần đầu ghé thăm đến hợp tác thu mua quốc tế" } as const;

/** Clear at HSK 3, natural at 4–5, a brisk meeting pace at 6–7. */
export function guangdongNpcRate(level: HskStage): number {
  return level <= 3 ? 0.9 : level <= 5 ? 0.98 : 1.04;
}

const arc = (level: HskStage, n: number) => `${GD_PREFIX}hsk${level}-arc${n}`;

export const GD_REWARDS: StoryRewards = {
  xpPerEvent: 12,
  coinsPerArc: 60,
  badges: [
    { id: "first_visit", zh: "第一次拜访", en: "First Visit", vi: "Lần đầu ghé thăm", emoji: "🏭", arcs: [arc(3, 1), arc(3, 2), arc(3, 3)] },
    { id: "sample_eye", zh: "样品把关人", en: "Sample Evaluator", vi: "Người thẩm định mẫu", emoji: "🔍", arcs: [arc(4, 1), arc(4, 3)] },
    { id: "trial_order", zh: "试订单谈判", en: "Trial Order Negotiator", vi: "Người đàm phán đơn thử", emoji: "🧾", arcs: [arc(4, 2)] },
    { id: "first_shipment", zh: "首批出货", en: "First Shipment", vi: "Lô hàng đầu tiên", emoji: "🚢", arcs: [arc(5, 1), arc(5, 2), arc(5, 3)] },
    { id: "root_cause", zh: "根本原因调查员", en: "Root-Cause Investigator", vi: "Người điều tra nguyên nhân gốc", emoji: "🧪", arcs: [arc(6, 1), arc(6, 2)] },
    { id: "resilience", zh: "供应链韧性", en: "Supply-Chain Resilience", vi: "Chuỗi cung ứng bền vững", emoji: "🔗", arcs: [arc(6, 3)] },
    { id: "codeveloper", zh: "新品共同开发", en: "Co-Developer", vi: "Đồng phát triển sản phẩm", emoji: "🛠️", arcs: [arc(7, 1)] },
    { id: "partner", zh: "战略伙伴", en: "Strategic Partner", vi: "Đối tác chiến lược", emoji: "🤝", arcs: [arc(7, 2), arc(7, 3)] },
  ],
  trophy: { id: "sourcing_coordinator", zh: "国际采购项目负责人", en: "International Sourcing Project Lead", vi: "Trưởng dự án thu mua quốc tế", emoji: "🏆" },
};

export const GD_CARDS: Record<string, StoryCard> = {
  [arc(3, 1)]: { zh: "出差", en: "Business trip", vi: "Đi công tác", icon: "✈️" },
  [arc(3, 2)]: { zh: "名片", en: "Business card", vi: "Danh thiếp", icon: "📇" },
  [arc(3, 3)]: { zh: "车间", en: "Workshop", vi: "Phân xưởng", icon: "🏭" },
  [arc(4, 1)]: { zh: "零部件", en: "Components", vi: "Linh kiện", icon: "⚙️" },
  [arc(4, 2)]: { zh: "起订量", en: "Minimum order", vi: "Số lượng tối thiểu", icon: "🧾" },
  [arc(4, 3)]: { zh: "样品确认", en: "Sample approval", vi: "Duyệt mẫu", icon: "✅" },
  [arc(5, 1)]: { zh: "生产排期", en: "Production schedule", vi: "Lịch sản xuất", icon: "📅" },
  [arc(5, 2)]: { zh: "复检", en: "Re-inspection", vi: "Tái kiểm", icon: "🔍" },
  [arc(5, 3)]: { zh: "商业发票", en: "Commercial invoice", vi: "Hóa đơn thương mại", icon: "🚢" },
  [arc(6, 1)]: { zh: "批量折扣", en: "Volume discount", vi: "Chiết khấu số lượng", icon: "📈" },
  [arc(6, 2)]: { zh: "根本原因", en: "Root cause", vi: "Nguyên nhân gốc", icon: "🧪" },
  [arc(6, 3)]: { zh: "备选供应商", en: "Backup supplier", vi: "Nhà cung cấp dự phòng", icon: "🔗" },
  [arc(7, 1)]: { zh: "样机", en: "Prototype", vi: "Máy mẫu", icon: "🛠️" },
  [arc(7, 2)]: { zh: "质量协议", en: "Quality agreement", vi: "Thỏa thuận chất lượng", icon: "🤝" },
  [arc(7, 3)]: { zh: "分批发货", en: "Phased shipments", vi: "Giao hàng nhiều đợt", icon: "🏆" },
};

const QUIET = new Set(["hcmc_trading_office", "dongguan_conference_room", "dongguan_business_hotel", "dongguan_factory_showroom"]);

export const GD_STORY: StoryMeta = {
  id: GD_ID,
  titleByLang: { ...GD_TITLE },
  taglineByLang: {
    en: "From a first visit to a Dongguan appliance factory to leading a cross-border product launch.",
    vi: "Từ lần đầu thăm nhà máy đồ gia dụng ở Đông Quản đến dẫn dắt ra mắt sản phẩm xuyên biên giới.",
  },
  aboutByLang: {
    en: "You are 小林, a young graduate working at a Ho Chi Minh City sourcing company. HSK 3 to 7, 15 chapters, 84 scenes, each with two exchanges and one speaking per exchange. Name a fan's parts, test samples, negotiate 起订量 and 报价单, schedule production around a shortage, trace a motor-noise root cause, score two suppliers and check export documents for Vietnam. The project board in your office fills up as the order moves on. Factories, prices, lots and documents are simulated teaching data.",
    vi: "Bạn là 小林, một cử nhân trẻ làm ở công ty thu mua tại TP.HCM. HSK 3 đến 7, 15 chương, 84 cảnh, mỗi cảnh hai lượt thoại, mỗi lượt một lần nói. Gọi tên bộ phận quạt, thử mẫu, đàm phán số lượng tối thiểu và báo giá, xếp lịch sản xuất khi thiếu linh kiện, truy nguyên nhân lỗi ồn động cơ, chấm điểm hai nhà cung cấp và kiểm chứng từ xuất khẩu sang Việt Nam. Bảng dự án trong văn phòng đầy dần theo tiến độ đơn hàng. Nhà máy, giá, lô hàng và chứng từ là dữ liệu mô phỏng.",
  },
  icon: "factory",
  source: "Story · Guangdong factory",
  tag: "guangdong-factory",
  translationContext: "Business dialogue about sourcing household appliances from a factory in Guangdong between a young buyer at a Ho Chi Minh City company and their manager, colleague, the factory owner, engineers, supervisors, sales and quality staff",
  npcRate: guangdongNpcRate,
  pinyinFor: (level) => level <= 4,
  translationsOn: true,
  stage: "guangdong",
  soundscape: "retail_hq",
  soundscapeFor: (e: StoryEvent) => (QUIET.has(e.backgroundId) ? "retail_hq" : "retail_store"),
  rewards: GD_REWARDS,
  cards: GD_CARDS,
  levels: guangdongFactoryCampaign,
};
