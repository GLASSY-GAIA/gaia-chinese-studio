import { expandLevel, type ArcSrc, type Duo, type Tri } from "@/data/story/author";
import type { HskStage, StoryLevel } from "@/types/story";
import { PKU_HSK3 } from "./pku/levels/hsk3";
import { PKU_HSK4 } from "./pku/levels/hsk4";
import { PKU_HSK5 } from "./pku/levels/hsk5";
import { PKU_HSK6 } from "./pku/levels/hsk6";
import { PKU_GLOSSARY } from "./pku/world";
import type { StoryCard, StoryMeta, StoryRewards } from "./types";

/**
 * 《北京大学租房记》 Renting an Apartment Near Peking University (HSK 3 → 6).
 *
 * 小林, an international student at 北大, goes from a first room in 魏公村 / 五道口 to a lease dispute
 * and a peer-verified housing network for new international students. 4 stages, 9 arcs, 36 events;
 * every event plays two spoken exchanges (a prop task first where it has one) with three paraphrase
 * sets each, so 108 opening variants and 108 follow-up variants. Five housing widgets live in
 * src/components/story/PkuRentalProps.tsx. World data: ./pku/world.ts; dialogue: ./pku/levels.
 *
 * Scenario memory reuses the shared `candidate` record with pku_* keys (pku_area, pku_receipt,
 * pku_photos), so the move-in photos of HSK 4 come back as evidence in HSK 5.
 */

export const PKU_ID = "pku-rental-adventure";
/** Event ids are "pku-hsk3-arc1-e1", unique across stories. */
export const PKU_PREFIX = "pku-";

export const PKU_TITLE = { zh: "北京大学租房记", en: "Renting an Apartment Near Peking University", vi: "Chuyện thuê nhà gần Đại học Bắc Kinh" } as const;

const SOURCES: Array<[HskStage, Duo, ArcSrc[]]> = [
  [3, ["在北京找房子 · Finding my first apartment in Beijing", "在北京找房子 · Tìm căn nhà đầu tiên ở Bắc Kinh"], PKU_HSK3],
  [4, ["适应北京的租房生活 · Settling into apartment life", "适应北京的租房生活 · Quen với cuộc sống thuê nhà"], PKU_HSK4],
  [5, ["租房纠纷与独立生活 · Rental disputes and independent living", "租房纠纷与独立生活 · Tranh chấp thuê nhà và sống tự lập"], PKU_HSK5],
  [6, ["北京租房市场与住房选择 · Complex housing decisions and the Beijing market", "北京租房市场与住房选择 · Quyết định nhà ở và thị trường Bắc Kinh"], PKU_HSK6],
];

let cache: StoryLevel[] | null = null;

/** The whole campaign (expanded once, then cached). */
/** Clarification lines for the confused NPC (no "noisy shop" here: campus, flats and offices). */
const PKU_HUH: Record<"low" | "high", Tri[]> = {
  low: [
    ["不好意思，我没听清楚，你可以再说一遍吗？", "Sorry, I didn't catch that. Could you say it again?", "Xin lỗi, mình nghe không rõ, bạn nói lại được không?"],
    ["嗯？你说什么？慢一点说就好。", "Hm? What did you say? Just say it a little slower.", "Hả? Bạn nói gì vậy? Nói chậm một chút là được."],
    ["对不起，我没听懂，请再说一次，好吗？", "Sorry, I didn't understand. Could you say it once more?", "Xin lỗi, mình chưa hiểu. Nói lại một lần nữa nhé?"],
  ],
  high: [
    ["不好意思，刚才那句我没听明白，您能再说一遍吗？", "Sorry, I didn't follow that last sentence. Could you say it again?", "Xin lỗi, câu vừa rồi tôi chưa hiểu, anh/chị nói lại được không?"],
    ["您的意思我大概懂，但想确认一下，您能换个说法吗？", "I think I get the gist, but to be sure, could you put it another way?", "Ý anh/chị tôi hiểu đại khái, nhưng muốn xác nhận, anh/chị nói cách khác được không?"],
    ["嗯？我怕听岔了，您再讲一下？", "Hm? I'm afraid I misheard. Could you run that by me again?", "Hả? Tôi sợ nghe nhầm, anh/chị nói lại nhé?"],
  ],
};

export function pkuRentalCampaign(): StoryLevel[] {
  if (!cache) cache = SOURCES.map(([level, competency, arcs]) => expandLevel(level, competency, arcs, PKU_GLOSSARY, PKU_PREFIX, level <= 4 ? PKU_HUH.low : PKU_HUH.high));
  return cache;
}

/** Clear and a little slow at HSK 3, natural from HSK 5. */
export const pkuNpcRate = (level: HskStage) => (level <= 3 ? 0.88 : level === 4 ? 0.94 : 1);
/** 拼 on by default at HSK 3–4; off (toggleable) at HSK 5–6. */
export const pkuPinyinFor = (level: HskStage) => level <= 4;

const arc = (level: HskStage, n: number) => `${PKU_PREFIX}hsk${level}-arc${n}`;

export const PKU_REWARDS: StoryRewards = {
  xpPerEvent: 12,
  coinsPerArc: 60,
  badges: [
    { id: "first_room", zh: "租房新手", en: "First Room", vi: "Lần đầu thuê nhà", emoji: "🔑", arcs: [arc(3, 1), arc(3, 2)] },
    { id: "contract_reader", zh: "合同达人", en: "Contract Reader", vi: "Cao thủ đọc hợp đồng", emoji: "📜", arcs: [arc(4, 1)] },
    { id: "good_tenant", zh: "靠谱租客", en: "Reliable Tenant", vi: "Người thuê đáng tin", emoji: "🏠", arcs: [arc(4, 2)] },
    { id: "evidence", zh: "证据在手", en: "Evidence in Hand", vi: "Có bằng chứng trong tay", emoji: "📷", arcs: [arc(5, 1)] },
    { id: "scam_spotter", zh: "火眼金睛", en: "Scam Spotter", vi: "Mắt tinh phát hiện lừa đảo", emoji: "🔍", arcs: [arc(5, 2)] },
    { id: "negotiator", zh: "谈判高手", en: "Negotiator", vi: "Cao thủ đàm phán", emoji: "⚖️", arcs: [arc(6, 1)] },
    { id: "market_analyst", zh: "市场分析师", en: "Market Analyst", vi: "Nhà phân tích thị trường", emoji: "📊", arcs: [arc(6, 2)] },
  ],
  trophy: { id: "housing_guide", zh: "留学生租房向导", en: "Housing Guide for International Students", vi: "Người dẫn đường thuê nhà cho du học sinh", emoji: "🏆" },
};

export const PKU_CARDS: Record<string, StoryCard> = {
  [arc(3, 1)]: { zh: "校园地图", en: "Campus map", vi: "Bản đồ trường", icon: "🗺️" },
  [arc(3, 2)]: { zh: "押金收据", en: "Deposit receipt", vi: "Biên lai tiền cọc", icon: "🧾" },
  [arc(4, 1)]: { zh: "租赁合同", en: "Lease contract", vi: "Hợp đồng thuê nhà", icon: "📜" },
  [arc(4, 2)]: { zh: "报修单", en: "Repair form", vi: "Phiếu báo sửa", icon: "🔧" },
  [arc(5, 1)]: { zh: "入住记录", en: "Move-in record", vi: "Hồ sơ vào ở", icon: "📷" },
  [arc(5, 2)]: { zh: "合租协议", en: "Roommate agreement", vi: "Thỏa thuận ở ghép", icon: "🤝" },
  [arc(6, 1)]: { zh: "书面协议", en: "Written settlement", vi: "Thỏa thuận văn bản", icon: "✍️" },
  [arc(6, 2)]: { zh: "地铁线路图", en: "Metro map", vi: "Sơ đồ tàu điện", icon: "🚇" },
  [arc(6, 3)]: { zh: "租房指南", en: "Renting guide", vi: "Cẩm nang thuê nhà", icon: "📘" },
};

export const PKU_STORY: StoryMeta = {
  id: PKU_ID,
  titleByLang: { ...PKU_TITLE },
  taglineByLang: {
    en: "From a first room in Haidian to a lease dispute and a guide for new students: real renting Chinese, HSK 3 to 6.",
    vi: "Từ căn phòng đầu tiên ở Hải Điến đến tranh chấp hợp đồng và cẩm nang cho tân sinh viên: tiếng Trung thuê nhà thật, HSK 3 đến 6.",
  },
  aboutByLang: {
    en: "小林, an international student at 北大, rents in 五道口, 魏公村 and 中关村: 4 stages, 9 arcs, 36 scenes, two spoken exchanges each and three new phrasings on every replay. Five housing tools open inside scenes: a listing browser (spot the fake ad), a lease inspector, move-in photos that come back as evidence, a utility-bill checker and a neighbourhood cost matrix. Platform names (贝壳找房, 链家, 自如, 58同城) appear in dialogue only; every listing, rent, fee and contract is illustrative teaching data, not legal advice. The characters are original. Foreign residents really do register with the local police within 24 hours of moving in (临时住宿登记).",
    vi: "小林, du học sinh ở Bắc Đại, thuê nhà ở Ngũ Đạo Khẩu, Ngụy Công Thôn và Trung Quan Thôn: 4 chặng, 9 phần, 36 cảnh, mỗi cảnh hai lượt nói và ba cách diễn đạt mới mỗi lần chơi lại. Năm công cụ nhà ở mở ngay trong cảnh: duyệt tin cho thuê (tìm tin giả), đọc hợp đồng, ảnh lúc vào ở trở thành bằng chứng, kiểm tra hóa đơn điện nước và bảng so sánh chi phí khu vực. Tên nền tảng (贝壳找房, 链家, 自如, 58同城) chỉ xuất hiện trong hội thoại; mọi tin cho thuê, giá, phí và hợp đồng là dữ liệu minh họa để học, không phải tư vấn pháp lý. Nhân vật là hư cấu. Người nước ngoài thực sự phải đăng ký tạm trú với công an trong 24 giờ sau khi vào ở (临时住宿登记).",
  },
  icon: "home",
  source: "Story · PKU rental",
  tag: "pku-rental",
  translationContext: "Conversations about renting a flat near Peking University in Beijing's Haidian district between an international student and a senior student, landlord, letting agent, roommates, property manager, neighbour, legal-aid adviser and university staff",
  npcRate: pkuNpcRate,
  pinyinFor: pkuPinyinFor,
  stage: "pku",
  soundscape: "retail_hq",
  rewards: PKU_REWARDS,
  cards: PKU_CARDS,
  levels: pkuRentalCampaign,
};
