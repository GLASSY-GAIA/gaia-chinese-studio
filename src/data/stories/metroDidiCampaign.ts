import { expandLevel, type ArcSrc, type Duo } from "@/data/story/author";
import type { HskStage, StoryEvent, StoryLevel } from "@/types/story";
import { MD_HSK3 } from "./metro/levels/hsk3";
import { MD_HSK4 } from "./metro/levels/hsk4";
import { MD_HSK5 } from "./metro/levels/hsk5";
import { MD_HSK6 } from "./metro/levels/hsk6";
import { MOBILITY_GLOSSARY, PHONE_CALLS, mobilitySceneById } from "./metro/world";
import type { StoryCard, StoryMeta, StoryRewards } from "./types";

/**
 * 《城市出行记：地铁与滴滴出行》 Metro & DiDi: Urban Mobility in Modern China.
 *
 * HSK 3–6, 14 arcs in six cities. A young professional from abroad goes from a first Shanghai metro
 * ride to debating smart-mobility policy at a Shenzhen conference. Every event is multi-turn (two
 * exchanges with the same NPC) and has three paraphrase sets for replays. Five in-scene widgets
 * (ticket machine, route planner, ride app, fare receipt, lost-item form) feed what the learner
 * picks into their spoken reply. World data: ./metro/world.ts; dialogue: ./metro/levels.
 */

export const MD_ID = "metro-didi-mobility";
/** Event ids are "md-hsk3-arc1-e1", unique across stories. */
export const MD_PREFIX = "md-";

export const MD_TITLE = { zh: "城市出行记：地铁与滴滴出行", en: "Metro & DiDi: Urban Mobility in Modern China", vi: "Hành trình đô thị: Tàu điện ngầm và DiDi" } as const;

const SOURCES: Array<[HskStage, Duo, ArcSrc[]]> = [
  [3, ["基础城市交通 · Basic urban transportation", "基础城市交通 · Giao thông đô thị cơ bản"], MD_HSK3],
  [4, ["独立出行与日常问题 · Independent travel and everyday problems", "独立出行与日常问题 · Tự đi lại và xử lý sự cố thường ngày"], MD_HSK4],
  [5, ["复杂出行与社交情境 · Complex mobility and social situations", "复杂出行与社交情境 · Đi lại phức tạp và tình huống xã hội"], MD_HSK5],
  [6, ["高级城市出行与现实决策 · Advanced mobility and real-world decisions", "高级城市出行与现实决策 · Đi lại nâng cao và ra quyết định thực tế"], MD_HSK6],
];

let cache: StoryLevel[] | null = null;

/** Phone-call scenes (滴滴客服 always): their "didn't catch that" line blames the connection. */
const withCalls = (level: number, arcs: ArcSrc[]): ArcSrc[] =>
  arcs.map((a) => ({ ...a, events: a.events.map((e) => (e.npc === "didi_support" || PHONE_CALLS.has(`hsk${level}-${a.id}-${e.id}`) ? { ...e, call: true } : e)) }));

/** The whole campaign (expanded once, then cached). */
export function metroDidiCampaign(): StoryLevel[] {
  if (!cache) cache = SOURCES.map(([level, competency, arcs]) => expandLevel(level, competency, withCalls(level, arcs), MOBILITY_GLOSSARY, MD_PREFIX));
  return cache;
}

/** Clear and a little slow at HSK 3, natural at 4–5, brisk conference speech at 6. */
export function metroNpcRate(level: HskStage): number {
  return level <= 3 ? 0.9 : level <= 5 ? 0.97 : 1.03;
}

const arc = (level: HskStage, n: number) => `${MD_PREFIX}hsk${level}-arc${n}`;

export const MD_REWARDS: StoryRewards = {
  xpPerEvent: 12,
  coinsPerArc: 50,
  badges: [
    { id: "first_ride", zh: "地铁新手", en: "First Metro Ride", vi: "Tân binh tàu điện", emoji: "🚇", arcs: [arc(3, 1)] },
    { id: "commuter", zh: "通勤达人", en: "Daily Commuter", vi: "Dân đi làm chuyên nghiệp", emoji: "🧳", arcs: [arc(3, 2)] },
    { id: "first_didi", zh: "打车入门", en: "First DiDi", vi: "Lần đầu gọi xe", emoji: "🚗", arcs: [arc(3, 3)] },
    { id: "transfer_pro", zh: "换乘高手", en: "Transfer Pro", vi: "Cao thủ chuyển tuyến", emoji: "🔀", arcs: [arc(4, 1), arc(4, 3)] },
    { id: "rain_rider", zh: "雨天出行", en: "Rainy-Day Rider", vi: "Đi lại ngày mưa", emoji: "☔", arcs: [arc(4, 2)] },
    { id: "night_owl", zh: "末班车玩家", en: "Last-Train Survivor", vi: "Kẻ đuổi chuyến tàu cuối", emoji: "🌙", arcs: [arc(5, 1)] },
    { id: "fair_fare", zh: "维权能手", en: "Fair-Fare Advocate", vi: "Người đòi quyền lợi", emoji: "🧾", arcs: [arc(5, 2), arc(6, 2)] },
    { id: "crisis", zh: "应变高手", en: "Crisis Navigator", vi: "Bậc thầy ứng biến", emoji: "🛟", arcs: [arc(5, 3), arc(5, 4), arc(6, 1), arc(6, 4)] },
    { id: "visionary", zh: "智慧交通讲者", en: "Smart-Mobility Speaker", vi: "Diễn giả giao thông thông minh", emoji: "🎤", arcs: [arc(6, 3)] },
  ],
  trophy: { id: "urban_navigator", zh: "城市出行专家", en: "Urban Mobility Expert", vi: "Chuyên gia đi lại đô thị", emoji: "🏆" },
};

export const MD_CARDS: Record<string, StoryCard> = {
  [arc(3, 1)]: { zh: "单程票", en: "Single-journey ticket", vi: "Vé một lượt", icon: "🎫" },
  [arc(3, 2)]: { zh: "早高峰", en: "Morning rush", vi: "Giờ cao điểm sáng", icon: "⏰" },
  [arc(3, 3)]: { zh: "五星好评", en: "Five-star rating", vi: "Đánh giá năm sao", icon: "⭐" },
  [arc(4, 1)]: { zh: "换乘通道", en: "Transfer passage", vi: "Lối chuyển tuyến", icon: "🔀" },
  [arc(4, 2)]: { zh: "雨伞", en: "Umbrella", vi: "Cái ô", icon: "☂️" },
  [arc(4, 3)]: { zh: "登机牌", en: "Boarding pass", vi: "Thẻ lên máy bay", icon: "🛫" },
  [arc(5, 1)]: { zh: "末班车", en: "Last train", vi: "Chuyến tàu cuối", icon: "🌙" },
  [arc(5, 2)]: { zh: "费用明细", en: "Fare breakdown", vi: "Chi tiết cước phí", icon: "🧾" },
  [arc(5, 3)]: { zh: "临时决定", en: "Snap decision", vi: "Quyết định tức thời", icon: "⚡" },
  [arc(5, 4)]: { zh: "失物招领", en: "Lost and found", vi: "Đồ thất lạc", icon: "📱" },
  [arc(6, 1)]: { zh: "城市韧性", en: "Urban resilience", vi: "Sức chống chịu đô thị", icon: "🌧️" },
  [arc(6, 2)]: { zh: "证据材料", en: "Evidence", vi: "Tài liệu bằng chứng", icon: "📎" },
  [arc(6, 3)]: { zh: "智慧交通", en: "Smart mobility", vi: "Giao thông thông minh", icon: "🛰️" },
  [arc(6, 4)]: { zh: "长效机制", en: "Lasting mechanism", vi: "Cơ chế lâu dài", icon: "🏛️" },
};

export const MD_STORY: StoryMeta = {
  id: MD_ID,
  titleByLang: { ...MD_TITLE },
  taglineByLang: {
    en: "From your first metro ticket to a smart-mobility pitch: get around China's cities in real Mandarin.",
    vi: "Từ tấm vé tàu điện đầu tiên đến bài thuyết trình giao thông thông minh: đi khắp các thành phố Trung Quốc bằng tiếng Trung thật.",
  },
  aboutByLang: {
    en: "HSK 3 to 6, 14 arcs in Shanghai, Beijing, Shenzhen, Hangzhou, Chengdu and Guangzhou. You play a young professional from abroad; 小李, 王师傅, 陈阿姨 and 小张 come back as you level up. Each scene has two exchanges: pick a reply, say it aloud (65+ to pass; three misses moves on and saves the line for SPEAKING review). Some scenes open a phone or kiosk first: the ticket machine, a route planner, the ride app, a fare receipt or a lost-item form, and what you pick goes into your reply. 高德地图, 滴滴出行, 微信支付 and 支付宝 are named as the real services people use; every screen here is an original drawing, and fares, times and rules are illustrative teaching data.",
    vi: "HSK 3 đến 6, 14 chặng ở Thượng Hải, Bắc Kinh, Thâm Quyến, Hàng Châu, Thành Đô và Quảng Châu. Bạn vào vai một người nước ngoài trẻ đi làm ở Trung Quốc; 小李, 王师傅, 陈阿姨 và 小张 sẽ quay lại khi bạn lên cấp. Mỗi cảnh có hai lượt thoại: chọn câu đáp, nói to (65+ điểm là qua; sai ba lần thì đi tiếp và câu đó vào ôn LUYỆN NÓI). Một số cảnh mở điện thoại hoặc máy bán vé trước: máy bán vé, ứng dụng chỉ đường, ứng dụng gọi xe, hóa đơn cước hoặc phiếu báo mất đồ, và lựa chọn của bạn sẽ vào câu trả lời. 高德地图, 滴滴出行, 微信支付 và 支付宝 được nhắc như dịch vụ thật mọi người dùng; mọi màn hình ở đây là hình vẽ gốc, giá vé, thời gian và quy định là dữ liệu minh họa để học.",
  },
  icon: "metro",
  source: "Story · Metro & DiDi",
  tag: "metro-didi",
  translationContext: "Everyday urban transport dialogue in mainland China (metro stations, DiDi ride-hailing, airport check-in, customer service, a transport conference) between a young professional from abroad and colleagues, drivers, station staff and friends",
  npcRate: metroNpcRate,
  pinyinFor: (level) => level <= 4,
  translationsOn: true,
  stage: "metro",
  soundscape: "retail_store",
  soundscapeFor: (e: StoryEvent) => mobilitySceneById(e.backgroundId as Parameters<typeof mobilitySceneById>[0])?.sound ?? "retail_store",
  rewards: MD_REWARDS,
  cards: MD_CARDS,
  levels: metroDidiCampaign,
};
