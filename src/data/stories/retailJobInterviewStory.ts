import { expandLevel, type ArcSrc, type Duo } from "@/data/story/author";
import type { HskStage, StoryEvent, StoryLevel } from "@/types/story";
import { RJ_HSK3 } from "./retail/levels/hsk3";
import { RJ_HSK4 } from "./retail/levels/hsk4";
import { RJ_HSK5 } from "./retail/levels/hsk5";
import { RJ_HSK6 } from "./retail/levels/hsk6";
import { RJ_HSK7 } from "./retail/levels/hsk7";
import { RJ_HSK8 } from "./retail/levels/hsk8";
import { RJ_HSK9 } from "./retail/levels/hsk9";
import { RETAIL_GLOSSARY, sceneById } from "./retail/world";
import type { StoryCard, StoryMeta, StoryRewards } from "./types";

/**
 * 《中国零售行业求职冒险：从投递简历到拿到 Offer》 Retail Job Interview Adventure in China.
 *
 * HSK 3–9 (no HSK 1–2 band), 19 arcs, 110 events. The learner applies to 星禾零售集团, a FICTIONAL
 * Guangzhou retailer, as a 零售运营培训生 and follows the whole hiring cycle: job ad, resume,
 * recruiter chat, HR and operations interviews, a store walk-through, KPI case studies, the offer
 * and 五险一金. HSK 7 jumps two years ahead (the candidate is now an assistant store manager, so the
 * management-track rounds rest on real experience), and HSK 9 one more year, to a regional offer.
 *
 * Every event has three paraphrase sets (first play + two replays), each with at least one fitting
 * and one wrong reply. Candidate memory (education, strengths, salary ask, work preference…) is
 * written by replies and read by later interviewers. World data: ./retail/world.ts; dialogue:
 * ./retail/levels.
 */

export const RJ_ID = "retail-job-interview-adventure";
/** Event ids are "rjob-hsk3-arc1-e1", unique across stories. */
export const RJ_PREFIX = "rjob-";

export const RJ_TITLE = { zh: "中国零售行业求职冒险：从投递简历到拿到 Offer", en: "Retail Job Interview Adventure in China", vi: "Hành trình xin việc ngành bán lẻ ở Trung Quốc" } as const;

const SOURCES: Array<[HskStage, Duo, ArcSrc[]]> = [
  [3, ["第一次参加中国公司的面试 · Applying for your first retail job", "第一次参加中国公司的面试 · Ứng tuyển công việc bán lẻ đầu tiên"], RJ_HSK3],
  [4, ["准备一场正式的面试 · Preparing for a professional interview", "准备一场正式的面试 · Chuẩn bị cho buổi phỏng vấn chính thức"], RJ_HSK4],
  [5, ["展示零售行业的实际工作能力 · Demonstrating retail knowledge", "展示零售行业的实际工作能力 · Thể hiện năng lực bán lẻ thực tế"], RJ_HSK5],
  [6, ["应对高级面试与复杂业务问题 · Business communication and judgment", "应对高级面试与复杂业务问题 · Giao tiếp kinh doanh và phán đoán"], RJ_HSK6],
  [7, ["理解职场沟通中的潜台词 · Nuance, persuasion and workplace pragmatics", "理解职场沟通中的潜台词 · Hàm ý, thuyết phục và ngữ dụng công sở"], RJ_HSK7],
  [8, ["复杂商业情境与高层面试 · Strategic thinking and complex negotiation", "复杂商业情境与高层面试 · Tư duy chiến lược và đàm phán phức tạp"], RJ_HSK8],
  [9, ["成为真正的中国零售行业管理人才 · Leadership and professional judgment", "成为真正的中国零售行业管理人才 · Lãnh đạo và phán đoán chuyên nghiệp"], RJ_HSK9],
];

let cache: StoryLevel[] | null = null;

/** The whole campaign (expanded once, then cached). */
export function retailJobCampaign(): StoryLevel[] {
  if (!cache) cache = SOURCES.map(([level, competency, arcs]) => expandLevel(level, competency, arcs, RETAIL_GLOSSARY, RJ_PREFIX));
  return cache;
}

/** Interviewer pace: clear and a little slow at HSK 3–4, natural at 5–6, brisk executive speech at 7–9. */
export function retailNpcRate(level: HskStage): number {
  return level <= 3 ? 0.88 : level === 4 ? 0.92 : level <= 6 ? 1 : 1.05;
}

const arc = (level: HskStage, n: number) => `${RJ_PREFIX}hsk${level}-arc${n}`;

/** Ten milestones: nine badges plus 🏆 零售管理人才 for the full journey. */
export const RJ_REWARDS: StoryRewards = {
  xpPerEvent: 12,
  coinsPerArc: 60,
  badges: [
    { id: "first_application", zh: "求职新人", en: "First Application", vi: "Người mới tìm việc", emoji: "📨", arcs: [arc(3, 1)] },
    { id: "resume_pro", zh: "简历达人", en: "Resume Expert", vi: "Cao thủ viết CV", emoji: "📝", arcs: [arc(4, 1)] },
    { id: "first_interview", zh: "面试初体验", en: "First Interview", vi: "Lần đầu phỏng vấn", emoji: "🤝", arcs: [arc(3, 2)] },
    { id: "expression", zh: "表达高手", en: "Structured Interview Pro", vi: "Cao thủ diễn đạt", emoji: "🎙️", arcs: [arc(4, 2), arc(4, 3)] },
    { id: "customer_service", zh: "顾客服务专家", en: "Customer Service Expert", vi: "Chuyên gia dịch vụ khách hàng", emoji: "🛎️", arcs: [arc(5, 1)] },
    { id: "store_observer", zh: "门店运营观察员", en: "Store Operations Observer", vi: "Người quan sát vận hành cửa hàng", emoji: "🛒", arcs: [arc(5, 2)] },
    { id: "data_analyst", zh: "数据分析能手", en: "Data Analysis Expert", vi: "Cao thủ phân tích dữ liệu", emoji: "📊", arcs: [arc(5, 3), arc(6, 2)] },
    { id: "negotiator", zh: "谈判高手", en: "Negotiation Expert", vi: "Cao thủ đàm phán", emoji: "🤝", arcs: [arc(6, 3), arc(8, 3)] },
    { id: "future_manager", zh: "未来店长", en: "Future Store Manager", vi: "Cửa hàng trưởng tương lai", emoji: "🏪", arcs: [arc(7, 1), arc(8, 1)] },
  ],
  trophy: { id: "retail_leader", zh: "零售管理人才", en: "Retail Management Talent", vi: "Nhân tài quản lý bán lẻ", emoji: "🏆" },
};

/** One career-document card per arc. */
export const RJ_CARDS: Record<string, StoryCard> = {
  [arc(3, 1)]: { zh: "招聘信息", en: "Job posting", vi: "Tin tuyển dụng", icon: "📰" },
  [arc(3, 2)]: { zh: "访客牌", en: "Visitor badge", vi: "Thẻ khách", icon: "🪪" },
  [arc(4, 1)]: { zh: "个人简历", en: "Résumé", vi: "Sơ yếu lý lịch", icon: "📝" },
  [arc(4, 2)]: { zh: "名片", en: "Business card", vi: "Danh thiếp", icon: "💳" },
  [arc(4, 3)]: { zh: "面试邀请", en: "Interview invitation", vi: "Lời mời phỏng vấn", icon: "📩" },
  [arc(5, 1)]: { zh: "销售额", en: "Sales revenue", vi: "Doanh số", icon: "💹" },
  [arc(5, 2)]: { zh: "电子价签", en: "Electronic shelf label", vi: "Nhãn giá điện tử", icon: "🏷️" },
  [arc(5, 3)]: { zh: "销售报表", en: "Sales report", vi: "Báo cáo doanh số", icon: "📈" },
  [arc(6, 1)]: { zh: "客流量", en: "Foot traffic", vi: "Lưu lượng khách", icon: "🚶" },
  [arc(6, 2)]: { zh: "毛利率", en: "Gross margin", vi: "Biên lợi nhuận gộp", icon: "📊" },
  [arc(6, 3)]: { zh: "五险一金", en: "Social insurance & housing fund", vi: "Bảo hiểm & quỹ nhà ở", icon: "🛡️" },
  [arc(7, 1)]: { zh: "企业文化", en: "Company culture", vi: "Văn hóa doanh nghiệp", icon: "🏢" },
  [arc(7, 2)]: { zh: "管理理念", en: "Management philosophy", vi: "Triết lý quản lý", icon: "🧭" },
  [arc(8, 1)]: { zh: "商业模式", en: "Business model", vi: "Mô hình kinh doanh", icon: "🧩" },
  [arc(8, 2)]: { zh: "复盘", en: "Post-mortem", vi: "Rút kinh nghiệm", icon: "🔁" },
  [arc(8, 3)]: { zh: "绩效奖金", en: "Performance bonus", vi: "Thưởng hiệu suất", icon: "🎯" },
  [arc(9, 1)]: { zh: "领导判断力", en: "Leadership judgment", vi: "Óc phán đoán lãnh đạo", icon: "♟️" },
  [arc(9, 2)]: { zh: "区域战略", en: "Regional strategy", vi: "Chiến lược khu vực", icon: "🗺️" },
  [arc(9, 3)]: { zh: "录用通知书", en: "Offer letter", vi: "Thư mời nhận việc", icon: "📄" },
};

export const RJ_STORY: StoryMeta = {
  id: RJ_ID,
  titleByLang: { ...RJ_TITLE },
  taglineByLang: {
    en: "Don't just learn Chinese interview questions. Learn how to communicate, think and work in a Chinese company.",
    vi: "Đừng chỉ học câu hỏi phỏng vấn tiếng Trung. Hãy học cách giao tiếp, suy nghĩ và làm việc trong một công ty Trung Quốc.",
  },
  aboutByLang: {
    en: "Apply to 星禾零售集团, a fictional Guangzhou retailer, and follow the hiring cycle from the job ad to the offer: HSK 3 to 9, 19 arcs, 110 scenes, nine characters, one speaking per scene. Open 💼 求职模拟 any time for the job board, your Chinese resume, store KPI data, the pay sheet and your candidate profile. What you say is remembered: claim data skills and the managers will ask for numbers; ask for more pay and HR will ask why. The company, salaries, KPIs and offer terms are simulated teaching data, not a real employer's; a verbal offer is never a signed contract. Scoring is an educational model, not a hiring formula. Sounds: Oculus Audio Pack 01 (CC BY 4.0); music by Frédéric Lardon and Komiku (CC0).",
    vi: "Ứng tuyển vào 星禾零售集团, một công ty bán lẻ hư cấu ở Quảng Châu, và đi hết quy trình tuyển dụng từ tin tuyển đến offer: HSK 3 đến 9, 19 chặng, 110 cảnh, chín nhân vật, mỗi cảnh một người nói. Mở 💼 求职模拟 bất cứ lúc nào để xem bảng tin tuyển dụng, CV tiếng Trung, số liệu KPI cửa hàng, bảng lương và hồ sơ ứng viên của bạn. Điều bạn nói sẽ được nhớ: nhận giỏi số liệu thì quản lý sẽ hỏi con số; đòi lương cao thì nhân sự sẽ hỏi vì sao. Công ty, mức lương, KPI và điều khoản offer là dữ liệu mô phỏng để học, không phải của nhà tuyển dụng thật; lời mời miệng không bao giờ là hợp đồng đã ký. Cách chấm điểm là mô hình giáo dục, không phải công thức tuyển dụng. Âm thanh: Oculus Audio Pack 01 (CC BY 4.0); nhạc của Frédéric Lardon và Komiku (CC0).",
  },
  icon: "career",
  source: "Story · Retail job interview",
  tag: "retail-job",
  translationContext: "Job interview and workplace dialogue at a fictional Chinese retail company (星禾零售集团) between a job candidate and HR staff, managers and a friend",
  npcRate: retailNpcRate,
  stage: "retail",
  soundscape: "retail_hq",
  soundscapeFor: (e: StoryEvent) => sceneById(e.backgroundId as Parameters<typeof sceneById>[0])?.sound ?? "retail_hq",
  rewards: RJ_REWARDS,
  cards: RJ_CARDS,
  levels: retailJobCampaign,
};
