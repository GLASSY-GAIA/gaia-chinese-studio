import type { Glossary } from "@/data/story/author";
import type { HskStage, MobilityBackgroundId, MobilityCity, MobilityNpcId, NpcId } from "@/types/story";

/*
 * 《城市出行记：地铁与滴滴出行》 · the world in one file.
 *
 * The protagonist is a young Vietnamese professional working in mainland China (never drawn: the
 * learner sees through their eyes). Four characters recur across the levels (小李, 王师傅, 陈阿姨,
 * 小张); four situational roles staff the stations, the airport, the ride-hailing helpline and the
 * conference stage. 高德地图, 滴滴出行, 微信支付 and 支付宝 are named in dialogue as the real
 * services people use; every screen, logo and receipt in the scenes is an original drawing, never
 * a copy of their UI. Fares, times and policies are illustrative teaching data.
 */

/* ------------------------------------------------------------------ cast */

export const XIAOLI = "colleague_xiaoli" as const;
export const WANG = "driver_wang" as const;
export const CHEN = "auntie_chen" as const;
export const ZHANG = "friend_xiaozhang" as const;
export const STAFF = "metro_staff" as const;
export const AIRPORT = "airport_staff" as const;
export const SUPPORT = "didi_support" as const;
export const SPEAKER = "panel_speaker" as const;

export interface MobilityRole {
  id: MobilityNpcId;
  name: string;
  title: { zh: string; en: string; vi: string };
  /** HSK bands the character appears in. */
  levels: HskStage[];
  /** How they talk. */
  style: { en: string; vi: string };
  /** Recurring cast (true) or a situational role. */
  recurring: boolean;
}

export const MOBILITY_ROLES: MobilityRole[] = [
  { id: XIAOLI, name: "小李", title: { zh: "同事", en: "colleague", vi: "đồng nghiệp" }, levels: [3, 4, 5, 6], recurring: true, style: { en: "Friendly office colleague; commutes by metro every day and knows every shortcut.", vi: "Đồng nghiệp thân thiện; ngày nào cũng đi tàu điện ngầm, thuộc mọi lối tắt." } },
  { id: WANG, name: "王师傅", title: { zh: "滴滴司机", en: "DiDi driver", vi: "tài xế DiDi" }, levels: [3, 4, 5], recurring: true, style: { en: "Talkative, experienced driver: food tips, traffic opinions, honest about tolls.", vi: "Tài xế lâu năm, hay chuyện: mách quán ăn, bàn chuyện kẹt xe, nói thật về phí cầu đường." } },
  { id: CHEN, name: "陈阿姨", title: { zh: "本地阿姨", en: "local auntie", vi: "cô người địa phương" }, levels: [3, 6], recurring: true, style: { en: "Warm elderly local; helps you on your first ride, later needs your help.", vi: "Cô lớn tuổi người địa phương, ấm áp; giúp bạn chuyến đầu tiên, sau này lại cần bạn giúp." } },
  { id: ZHANG, name: "小张", title: { zh: "好朋友", en: "close friend", vi: "bạn thân" }, levels: [3, 4, 5], recurring: true, style: { en: "Close friend who loves concerts, shopping and exploring the city; casual and quick.", vi: "Bạn thân mê concert, mua sắm và khám phá thành phố; nói chuyện thoải mái, nhanh." } },
  { id: STAFF, name: "地铁工作人员", title: { zh: "地铁工作人员", en: "metro staff", vi: "nhân viên tàu điện ngầm" }, levels: [3, 4, 5, 6], recurring: false, style: { en: "Clear, patient, slightly hurried at rush hour; uses station vocabulary.", vi: "Rõ ràng, kiên nhẫn, giờ cao điểm thì hơi vội; dùng từ ngữ nhà ga." } },
  { id: AIRPORT, name: "机场地勤", title: { zh: "机场地勤", en: "airport check-in agent", vi: "nhân viên mặt đất sân bay" }, levels: [4], recurring: false, style: { en: "Polite service register: 您, 请, 稍等一下.", vi: "Giọng phục vụ lịch sự: 您, 请, 稍等一下." } },
  { id: SUPPORT, name: "滴滴客服", title: { zh: "滴滴客服", en: "DiDi customer support", vi: "tổng đài DiDi" }, levels: [4, 5, 6], recurring: false, style: { en: "Scripted but helpful; procedure words (核实, 审核, 处理结果).", vi: "Nói theo kịch bản nhưng nhiệt tình; dùng từ thủ tục (核实, 审核, 处理结果)." } },
  { id: SPEAKER, name: "交通专家", title: { zh: "交通专家", en: "transport expert", vi: "chuyên gia giao thông" }, levels: [6], recurring: false, style: { en: "Conference register: data, policy, trade-offs, pointed questions.", vi: "Giọng hội thảo: số liệu, chính sách, đánh đổi, câu hỏi sắc." } },
];

export const MOBILITY_ROLE_IDS = MOBILITY_ROLES.map((r) => r.id);
export const mobilityRole = (id: NpcId) => MOBILITY_ROLES.find((r) => r.id === id);
export const isMobilityNpc = (id: string): id is MobilityNpcId => (MOBILITY_ROLE_IDS as string[]).includes(id);

/* ------------------------------------------------------------------ cities & arcs */

export const CITY_NAMES: Record<MobilityCity, { zh: string; en: string; vi: string }> = {
  Shanghai: { zh: "上海", en: "Shanghai", vi: "Thượng Hải" },
  Beijing: { zh: "北京", en: "Beijing", vi: "Bắc Kinh" },
  Shenzhen: { zh: "深圳", en: "Shenzhen", vi: "Thâm Quyến" },
  Hangzhou: { zh: "杭州", en: "Hangzhou", vi: "Hàng Châu" },
  Chengdu: { zh: "成都", en: "Chengdu", vi: "Thành Đô" },
  Guangzhou: { zh: "广州", en: "Guangzhou", vi: "Quảng Châu" },
};

/** The city of each arc ("hsk3-arc1"), shown on the scene chip. */
export const ARC_CITY: Record<string, MobilityCity> = {
  "hsk3-arc1": "Shanghai",
  "hsk3-arc2": "Shenzhen",
  "hsk3-arc3": "Chengdu",
  "hsk4-arc1": "Beijing",
  "hsk4-arc2": "Hangzhou",
  "hsk4-arc3": "Guangzhou",
  "hsk5-arc1": "Shanghai",
  "hsk5-arc2": "Shenzhen",
  "hsk5-arc3": "Chengdu",
  "hsk5-arc4": "Beijing",
  "hsk6-arc1": "Shanghai",
  "hsk6-arc2": "Hangzhou",
  "hsk6-arc3": "Shenzhen",
  "hsk6-arc4": "Beijing",
};

/**
 * Scenes where the NPC talks over the phone (a call card on the stage instead of a person in the
 * room). 滴滴客服 is always on the phone. Keys are event ids without the story prefix.
 */
export const PHONE_CALLS = new Set([
  "hsk3-arc3-e2",
  "hsk4-arc1-e1",
  "hsk4-arc1-e3",
  "hsk4-arc2-e2",
  "hsk4-arc3-e1",
  "hsk5-arc1-e4",
  "hsk5-arc3-e2",
]);

/* ------------------------------------------------------------------ scenes & props */

/** One clickable thing in a scene: its word and where it sits on the 1200 × 675 stage. */
export interface MobilityProp {
  slot: string;
  word: string;
  pinyin?: string;
  en: string;
  vi: string;
  hsk: HskStage;
  /** x, y, w, h in stage units (viewBox 0 0 1200 675): the box the drawing fits in. */
  r: readonly [number, number, number, number];
}

export type MobilityMood = "day" | "rush" | "evening" | "night" | "rain" | "indoor" | "stage";

export interface MobilityScene {
  id: MobilityBackgroundId;
  zh: string;
  en: string;
  vi: string;
  /** Light and weather. */
  mood: MobilityMood;
  /** Indoor station / terminal crowd, or a quiet room. */
  sound: "retail_store" | "retail_hq";
  props: MobilityProp[];
}

export const STAGE_W = 1200;
export const STAGE_H = 675;

const p = (slot: string, word: string, en: string, vi: string, hsk: HskStage, r: readonly [number, number, number, number], pinyin?: string): MobilityProp => ({ slot, word, en, vi, hsk, r, ...(pinyin ? { pinyin } : {}) });

/*
 * Props sit left of x 780 (the speaking NPC stands at x 800–1120) and above y 500 (the dialogue
 * covers the bottom quarter). Boxes never overlap, so a click always finds one prop.
 */
export const MOBILITY_SCENES: MobilityScene[] = [
  {
    id: "shanghai_metro_entrance",
    zh: "人民广场地铁站入口",
    en: "Metro entrance, People's Square",
    vi: "Lối vào ga tàu điện, Quảng trường Nhân Dân",
    mood: "day",
    sound: "retail_store",
    props: [
      p("sign", "地铁站", "metro station", "ga tàu điện ngầm", 3, [60, 160, 230, 84]),
      p("entrance", "入口", "entrance", "lối vào", 3, [300, 200, 220, 230]),
      p("arrow", "指示牌", "direction sign", "biển chỉ dẫn", 4, [650, 40, 130, 372]),
      p("crossing", "路口", "intersection", "ngã tư", 3, [40, 440, 260, 56]),
      p("bike", "共享单车", "shared bike", "xe đạp công cộng", 5, [60, 315, 210, 115]),
      p("tree", "梧桐树", "plane tree", "cây ngô đồng", 6, [520, 110, 130, 305]),
    ],
  },
  {
    id: "metro_ticket_hall",
    zh: "地铁站厅",
    en: "Metro ticket hall",
    vi: "Sảnh bán vé ga tàu điện",
    mood: "indoor",
    sound: "retail_store",
    props: [
      p("machine", "自动售票机", "ticket vending machine", "máy bán vé tự động", 5, [60, 190, 200, 290]),
      p("map", "线路图", "route map", "bản đồ tuyến", 4, [290, 40, 300, 110]),
      p("fares", "票价表", "fare table", "bảng giá vé", 4, [610, 40, 150, 130]),
      p("qr", "乘车码", "ride QR code", "mã QR đi tàu", 5, [290, 190, 110, 130]),
      p("gate", "闸机", "fare gate", "cửa soát vé", 5, [420, 320, 340, 160]),
      p("ticket", "单程票", "single-journey ticket", "vé một lượt", 4, [600, 288, 64, 32]),
    ],
  },
  {
    id: "metro_platform_train",
    zh: "地铁站台",
    en: "Metro platform",
    vi: "Sân ga tàu điện",
    mood: "indoor",
    sound: "retail_store",
    props: [
      p("screen", "站台屏幕", "platform display", "màn hình sân ga", 5, [70, 40, 260, 100]),
      p("map", "线路图", "route map", "bản đồ tuyến", 4, [520, 40, 240, 110]),
      p("doors", "屏蔽门", "platform screen doors", "cửa chắn sân ga", 6, [60, 170, 440, 270]),
      p("seat", "座位", "seat", "chỗ ngồi", 3, [530, 330, 220, 110]),
      p("line", "安全线", "safety line", "vạch an toàn", 5, [60, 452, 690, 40]),
      p("clock", "时间", "time, clock", "thời gian, đồng hồ", 2, [560, 180, 120, 120]),
    ],
  },
  {
    id: "shenzhen_office_exit",
    zh: "地铁出口 · 写字楼",
    en: "Metro exit by the office towers",
    vi: "Cửa ra ga tàu cạnh khu văn phòng",
    mood: "day",
    sound: "retail_hq",
    props: [
      p("tower", "写字楼", "office building", "tòa văn phòng", 5, [40, 20, 280, 360]),
      p("exit", "出口", "exit", "lối ra", 3, [350, 60, 190, 330]),
      p("bus", "公交站", "bus stop", "trạm xe buýt", 4, [560, 160, 200, 230]),
      p("coffee", "咖啡", "coffee", "cà phê", 2, [404, 392, 32, 42]),
      p("bike", "共享单车", "shared bike", "xe đạp công cộng", 5, [60, 380, 230, 115]),
      p("watch", "手表", "watch", "đồng hồ đeo tay", 3, [452, 410, 46, 24]),
    ],
  },
  {
    id: "chengdu_didi_pickup",
    zh: "商场门口上车点",
    en: "Pickup point outside the mall",
    vi: "Điểm đón trước trung tâm thương mại",
    mood: "day",
    sound: "retail_store",
    props: [
      p("mall", "商场", "shopping mall", "trung tâm thương mại", 3, [40, 30, 380, 270]),
      p("pin", "上车点", "pickup point", "điểm đón", 4, [600, 170, 80, 232]),
      p("plate", "车牌号", "licence plate number", "biển số xe", 5, [60, 320, 380, 170]),
      p("panda", "熊猫", "panda", "gấu trúc", 3, [690, 220, 90, 182]),
      p("phone", "手机", "mobile phone", "điện thoại", 2, [496, 318, 28, 46]),
      p("door", "门口", "doorway, entrance", "cửa", 3, [440, 140, 130, 160]),
    ],
  },
  {
    id: "didi_car_interior",
    zh: "滴滴车内",
    en: "Inside the DiDi car",
    vi: "Trong xe DiDi",
    mood: "day",
    sound: "retail_hq",
    props: [
      p("nav", "导航", "navigation", "chỉ đường", 4, [330, 160, 170, 156]),
      p("window", "车窗", "car window", "cửa kính xe", 4, [40, 40, 270, 200]),
      p("wheel", "方向盘", "steering wheel", "vô lăng", 5, [560, 210, 200, 200]),
      p("belt", "安全带", "seat belt", "dây an toàn", 4, [60, 270, 140, 220]),
      p("umbrella", "雨伞", "umbrella", "cái ô", 3, [220, 380, 260, 70]),
      p("receipt", "行程单", "trip receipt", "hóa đơn chuyến đi", 5, [212, 262, 96, 56]),
    ],
  },
  {
    id: "beijing_transfer_hub",
    zh: "换乘大厅",
    en: "Transfer concourse",
    vi: "Sảnh chuyển tuyến",
    mood: "indoor",
    sound: "retail_store",
    props: [
      p("transfer", "换乘通道", "transfer passage", "lối chuyển tuyến", 5, [60, 50, 320, 100]),
      p("escalator", "扶梯", "escalator", "thang cuốn", 5, [60, 180, 290, 280]),
      p("exitsign", "出站", "exit the station", "ra khỏi ga", 4, [410, 50, 170, 100]),
      p("gate", "闸机", "fare gate", "cửa soát vé", 5, [380, 300, 270, 170]),
      p("map", "线路图", "route map", "bản đồ tuyến", 4, [600, 150, 160, 120]),
      p("phone", "手机", "mobile phone", "điện thoại", 2, [696, 286, 34, 56]),
    ],
  },
  {
    id: "rainy_hangzhou_street",
    zh: "雨中的街口",
    en: "Rainy street corner",
    vi: "Góc phố trong mưa",
    mood: "rain",
    sound: "retail_store",
    props: [
      p("store", "便利店", "convenience store", "cửa hàng tiện lợi", 4, [40, 70, 290, 280]),
      p("umbrella", "雨伞", "umbrella", "cái ô", 3, [348, 226, 46, 94]),
      p("plate", "车牌号", "licence plate number", "biển số xe", 5, [360, 320, 380, 160]),
      p("lamp", "路灯", "street lamp", "đèn đường", 4, [570, 40, 90, 260]),
      p("puddle", "水坑", "puddle", "vũng nước", 6, [60, 440, 260, 50]),
      p("tower", "写字楼", "office building", "tòa văn phòng", 5, [680, 40, 90, 250]),
    ],
  },
  {
    id: "guangzhou_airport_terminal",
    zh: "白云机场航站楼",
    en: "Baiyun Airport terminal",
    vi: "Nhà ga sân bay Bạch Vân",
    mood: "indoor",
    sound: "retail_store",
    props: [
      p("board", "航班信息", "flight information", "thông tin chuyến bay", 5, [50, 40, 320, 120]),
      p("counter", "值机柜台", "check-in counter", "quầy làm thủ tục", 5, [50, 300, 340, 145]),
      p("security", "安检", "security check", "kiểm tra an ninh", 5, [420, 50, 200, 100]),
      p("suitcase", "行李箱", "suitcase", "va li", 4, [430, 270, 130, 200]),
      p("pass", "登机牌", "boarding pass", "thẻ lên máy bay", 5, [236, 254, 118, 46]),
      p("express", "机场快线", "airport express", "tuyến tàu sân bay", 6, [640, 170, 120, 272]),
    ],
  },
  {
    id: "night_concert_station",
    zh: "演唱会散场后的地铁站",
    en: "Metro station after the concert",
    vi: "Ga tàu điện sau buổi hòa nhạc",
    mood: "night",
    sound: "retail_store",
    props: [
      p("venue", "演唱会", "concert", "buổi hòa nhạc", 4, [40, 30, 340, 220]),
      p("lasttrain", "末班车", "last train", "chuyến tàu cuối", 5, [440, 60, 200, 130]),
      p("barrier", "栏杆", "queue barrier", "lan can xếp hàng", 5, [50, 324, 400, 116]),
      p("xray", "安检", "security check", "kiểm tra an ninh", 5, [480, 280, 280, 160]),
      p("lightstick", "荧光棒", "glow stick", "que phát sáng", 6, [580, 258, 80, 22]),
      p("sign", "限流", "crowd-flow control", "hạn chế lưu lượng", 6, [60, 268, 230, 56]),
    ],
  },
  {
    id: "metro_lost_and_found",
    zh: "失物招领处",
    en: "Lost-and-found office",
    vi: "Phòng giữ đồ thất lạc",
    mood: "indoor",
    sound: "retail_hq",
    props: [
      p("sign", "失物招领处", "lost-and-found office", "phòng giữ đồ thất lạc", 6, [60, 40, 360, 80]),
      p("desk", "服务台", "service counter", "quầy dịch vụ", 5, [60, 330, 470, 150]),
      p("phone", "手机", "mobile phone", "điện thoại", 2, [486, 222, 52, 78]),
      p("umbrella", "雨伞", "umbrella", "cái ô", 3, [570, 152, 76, 148]),
      p("form", "登记表", "registration form", "phiếu đăng ký", 6, [330, 282, 112, 48]),
      p("bag", "背包", "backpack", "ba lô", 4, [660, 180, 100, 120]),
      p("id", "身份证", "ID card", "căn cước công dân", 4, [130, 294, 64, 36]),
    ],
  },
  {
    id: "tech_conference_stage",
    zh: "智慧交通大会",
    en: "Smart-mobility conference",
    vi: "Hội nghị giao thông thông minh",
    mood: "stage",
    sound: "retail_hq",
    props: [
      p("screen", "大屏幕", "big screen", "màn hình lớn", 5, [60, 40, 500, 260]),
      p("podium", "讲台", "lectern", "bục giảng", 6, [590, 250, 170, 220]),
      p("mic", "话筒", "microphone", "micro", 5, [616, 150, 60, 100]),
      p("audience", "观众", "audience", "khán giả", 5, [40, 400, 520, 90]),
      p("badge", "胸牌", "name badge", "thẻ đeo ngực", 6, [690, 220, 62, 30]),
      p("chart", "数据", "data", "dữ liệu", 4, [60, 320, 170, 66]),
    ],
  },
];

/**
 * Things the room art draws that are not clickable but set the scale and hold props up: the
 * passing delivery rider (local box 220 × 200), café tables, benches, a charging kiosk. Stage
 * units like the props. src/data/story/scenePhysics.ts checks them with the props.
 */
export const METRO_DECOR: Partial<Record<MobilityBackgroundId, Record<string, readonly [number, number, number, number]>>> = {
  shanghai_metro_entrance: { rider: [580, 446, 176, 160] },
  shenzhen_office_exit: { rider: [590, 410, 165, 150], table: [384, 430, 136, 72] },
  chengdu_didi_pickup: { rider: [470, 410, 154, 140], bench: [452, 364, 124, 48], facade: [425, 100, 160, 200] },
  rainy_hangzhou_street: { rider: [200, 300, 110, 100] },
  beijing_transfer_hub: { kiosk: [668, 342, 92, 122] },
  night_concert_station: { station: [410, 20, 370, 400] },
};

export const MOBILITY_SCENE_IDS = MOBILITY_SCENES.map((s) => s.id);
export const mobilitySceneById = (id: MobilityBackgroundId) => MOBILITY_SCENES.find((s) => s.id === id)!;
export const isMobilityScene = (id: string): id is MobilityBackgroundId => (MOBILITY_SCENE_IDS as string[]).includes(id);

/** Stage slots in percent (the shared HOTSPOT_SLOTS shape). */
export const MOBILITY_SLOTS: Record<MobilityBackgroundId, Record<string, { x: number; y: number; w: number; h: number }>> = Object.fromEntries(
  MOBILITY_SCENES.map((s) => [
    s.id,
    Object.fromEntries(s.props.map((pr) => [pr.slot, { x: +((pr.r[0] / STAGE_W) * 100).toFixed(2), y: +((pr.r[1] / STAGE_H) * 100).toFixed(2), w: +((pr.r[2] / STAGE_W) * 100).toFixed(2), h: +((pr.r[3] / STAGE_H) * 100).toFixed(2) }])),
  ]),
) as Record<MobilityBackgroundId, Record<string, { x: number; y: number; w: number; h: number }>>;

/* ------------------------------------------------------------------ glossary */

export const MOBILITY_GLOSSARY: Glossary = Object.fromEntries(
  MOBILITY_SCENES.flatMap((s) => s.props.map((pr) => [pr.word, (pr.pinyin ? [pr.en, pr.vi, pr.hsk, pr.pinyin] : [pr.en, pr.vi, pr.hsk]) as Glossary[string]])),
);

/** Hotspot specs for a scene: H("metro_ticket_hall", "machine", "qr") → ["machine:自动售票机", "qr:乘车码"]. */
export function H(bg: MobilityBackgroundId, ...slots: string[]): string[] {
  const scene = mobilitySceneById(bg);
  return slots.map((slot) => {
    const pr = scene.props.find((x) => x.slot === slot);
    if (!pr) throw new Error(`metro scene ${bg} has no prop "${slot}"`);
    return `${slot}:${pr.word}`;
  });
}

/* ------------------------------------------------------------------ widget data (illustrative) */

/** Shanghai Line 1 / 2 stations on the ticket machine; fares are illustrative. */
export const TICKET_STATIONS: Array<{ zh: string; en: string; vi: string; line: number; fare: number }> = [
  { zh: "人民广场", en: "People's Square", vi: "Quảng trường Nhân Dân", line: 1, fare: 3 },
  { zh: "南京东路", en: "East Nanjing Road", vi: "Đường Nam Kinh Đông", line: 2, fare: 3 },
  { zh: "陆家嘴", en: "Lujiazui", vi: "Lục Gia Chủy", line: 2, fare: 4 },
  { zh: "徐家汇", en: "Xujiahui", vi: "Từ Gia Hối", line: 1, fare: 4 },
  { zh: "上海火车站", en: "Shanghai Railway Station", vi: "Ga tàu hỏa Thượng Hải", line: 1, fare: 3 },
  { zh: "虹桥火车站", en: "Hongqiao Railway Station", vi: "Ga Hồng Kiều", line: 2, fare: 6 },
];

/** A route option on the 🧭 route planner. */
export interface RouteOption {
  id: string;
  mode: "metro" | "didi" | "bus" | "walk" | "airport_express";
  zh: string;
  en: string;
  vi: string;
  minutes: number;
  cost: number;
  /** Transfers, a surge multiplier, a crowd level… shown as chips. */
  notes: Array<{ zh: string; en: string; vi: string; warn?: boolean }>;
}

const n = (zh: string, en: string, vi: string, warn?: boolean) => ({ zh, en, vi, ...(warn ? { warn } : {}) });

/** Route sets by scenario (contextData.routes on the prop). */
export const ROUTE_SETS: Record<string, { from: { zh: string; en: string; vi: string }; to: { zh: string; en: string; vi: string }; options: RouteOption[] }> = {
  beijing_sanlitun: {
    from: { zh: "北京南站", en: "Beijing South Railway Station", vi: "Ga Nam Bắc Kinh" },
    to: { zh: "三里屯", en: "Sanlitun", vi: "Tam Lý Đồn" },
    options: [
      { id: "metro", mode: "metro", zh: "坐地铁", en: "take the metro", vi: "đi tàu điện", minutes: 48, cost: 5, notes: [n("换乘两次", "2 transfers", "chuyển tuyến 2 lần"), n("准时", "on time", "đúng giờ")] },
      { id: "didi", mode: "didi", zh: "打车", en: "take a DiDi", vi: "gọi DiDi", minutes: 65, cost: 58, notes: [n("二环拥堵", "jam on the 2nd Ring Road", "kẹt xe Vành đai 2", true), n("预计等待8分钟", "8-min wait", "chờ khoảng 8 phút")] },
      { id: "bus", mode: "bus", zh: "坐公交", en: "take the bus", vi: "đi xe buýt", minutes: 80, cost: 2, notes: [n("换乘一次", "1 transfer", "chuyển 1 lần"), n("堵车", "traffic", "kẹt xe", true)] },
    ],
  },
  guangzhou_airport: {
    from: { zh: "天河公寓", en: "your flat in Tianhe", vi: "căn hộ ở Thiên Hà" },
    to: { zh: "白云机场二号航站楼", en: "Baiyun Airport T2", vi: "Sân bay Bạch Vân nhà ga 2" },
    options: [
      { id: "express", mode: "airport_express", zh: "坐地铁", en: "take the metro", vi: "đi tàu điện", minutes: 55, cost: 7, notes: [n("首班车6:00", "first train 6:00", "chuyến đầu 6:00"), n("行李多要换乘", "transfer with heavy bags", "đổi tuyến khi nhiều hành lý", true)] },
      { id: "didi", mode: "didi", zh: "打车", en: "take a DiDi", vi: "gọi DiDi", minutes: 40, cost: 95, notes: [n("可以门口上车", "door-to-door pickup", "đón tận cửa"), n("含高速费", "toll included", "gồm phí cao tốc")] },
    ],
  },
  shanghai_storm: {
    from: { zh: "静安寺办公室", en: "office at Jing'an Temple", vi: "văn phòng ở chùa Tĩnh An" },
    to: { zh: "徐家汇的家", en: "home in Xujiahui", vi: "nhà ở Từ Gia Hối" },
    options: [
      { id: "metro", mode: "metro", zh: "坐地铁", en: "take the metro", vi: "đi tàu điện", minutes: 35, cost: 4, notes: [n("2号线正常", "Line 2 running", "tuyến 2 bình thường"), n("走路12分钟到站", "12-min walk to the station", "đi bộ 12 phút ra ga", true)] },
      { id: "didi", mode: "didi", zh: "打车", en: "take a DiDi", vi: "gọi DiDi", minutes: 50, cost: 86, notes: [n("动态调价1.8倍", "surge ×1.8", "tăng giá ×1,8", true), n("排队第37位", "37th in the queue", "xếp hàng thứ 37", true)] },
      { id: "walk", mode: "walk", zh: "走路", en: "walk", vi: "đi bộ", minutes: 70, cost: 0, notes: [n("暴雨积水", "flooded streets", "đường ngập", true)] },
    ],
  },
  beijing_outage: {
    from: { zh: "回龙观", en: "Huilongguan", vi: "Hồi Long Quán" },
    to: { zh: "国贸", en: "Guomao", vi: "Quốc Mậu" },
    options: [
      { id: "bus", mode: "bus", zh: "坐公交", en: "take the bus", vi: "đi xe buýt", minutes: 30, cost: 2, notes: [n("临时接驳公交", "temporary shuttle bus", "xe buýt trung chuyển tạm"), n("到西二旗换乘", "change at Xi'erqi", "đổi ở Tây Nhị Kỳ")] },
      { id: "metro", mode: "metro", zh: "坐地铁", en: "take the metro", vi: "đi tàu điện", minutes: 45, cost: 6, notes: [n("13号线信号故障", "Line 13 signal fault", "tuyến 13 lỗi tín hiệu", true), n("10号线正常", "Line 10 running", "tuyến 10 bình thường")] },
      { id: "didi", mode: "didi", zh: "打车", en: "take a DiDi", vi: "gọi DiDi", minutes: 75, cost: 140, notes: [n("需求激增", "demand spike", "nhu cầu tăng vọt", true), n("运力不足", "not enough cars", "thiếu xe", true)] },
    ],
  },
};

/** Pickup pins on the 🚗 ride app, by scenario (contextData.pickups). */
export const PICKUP_SETS: Record<string, { destination: { zh: string; en: string; vi: string }; pins: Array<{ id: string; zh: string; en: string; vi: string; wait: number; crowd: "low" | "mid" | "high" }>; fares: Array<{ id: string; zh: string; en: string; vi: string; price: number }> }> = {
  chengdu_mall: {
    destination: { zh: "太古里", en: "Taikoo Li mall", vi: "TTTM Taikoo Li" },
    pins: [
      { id: "north", zh: "地铁站B口", en: "metro exit B", vi: "cửa B ga tàu", wait: 3, crowd: "low" },
      { id: "main", zh: "小区大门口", en: "the main gate", vi: "cổng chính khu nhà", wait: 6, crowd: "high" },
      { id: "store", zh: "便利店门口", en: "outside the convenience store", vi: "trước cửa hàng tiện lợi", wait: 4, crowd: "mid" },
    ],
    fares: [
      { id: "express", zh: "快车", en: "Express", vi: "Xe nhanh", price: 23 },
      { id: "pool", zh: "拼车", en: "Pool", vi: "Đi chung", price: 16 },
    ],
  },
  hangzhou_rush: {
    destination: { zh: "西湖边的家", en: "home by West Lake", vi: "nhà gần Tây Hồ" },
    pins: [
      { id: "store", zh: "便利店门口", en: "outside the convenience store", vi: "trước cửa hàng tiện lợi", wait: 9, crowd: "mid" },
      { id: "lobby", zh: "写字楼大门口", en: "the office lobby door", vi: "cửa sảnh tòa nhà", wait: 18, crowd: "high" },
      { id: "side", zh: "东门辅路", en: "the side road at the east gate", vi: "đường nhánh cổng Đông", wait: 7, crowd: "low" },
    ],
    fares: [
      { id: "express", zh: "快车", en: "Express", vi: "Xe nhanh", price: 42 },
      { id: "comfort", zh: "优享", en: "Comfort", vi: "Thoải mái", price: 55 },
    ],
  },
  shanghai_night: {
    destination: { zh: "静安的家", en: "home in Jing'an", vi: "nhà ở Tĩnh An" },
    pins: [
      { id: "west", zh: "西广场", en: "West Plaza", vi: "Quảng trường Tây", wait: 12, crowd: "mid" },
      { id: "gate", zh: "体育场正门", en: "the stadium's main gate", vi: "cổng chính sân vận động", wait: 25, crowd: "high" },
      { id: "hotel", zh: "酒店门口", en: "outside the hotel", vi: "trước khách sạn", wait: 8, crowd: "low" },
    ],
    fares: [
      { id: "pool", zh: "拼车", en: "Pool", vi: "Đi chung", price: 38 },
      { id: "express", zh: "快车", en: "Express", vi: "Xe nhanh", price: 64 },
    ],
  },
};

/** One line of a ride receipt on the 🧾 fare-dispute screen. */
export interface FareLine {
  zh: string;
  en: string;
  vi: string;
  amount: number;
  /** A charge the learner can flag as questionable. */
  disputable?: boolean;
  /** How the charge is named out loud when it is not its receipt label. */
  say?: { zh: string; en: string; vi: string };
}

export const FARE_SETS: Record<string, { estimate: number; lines: FareLine[]; note?: { zh: string; en: string; vi: string } }> = {
  shenzhen_toll: {
    estimate: 48,
    lines: [
      { zh: "起步价", en: "base fare", vi: "giá mở cửa", amount: 12 },
      { zh: "里程费", en: "distance fee", vi: "phí quãng đường", amount: 31 },
      { zh: "时长费", en: "time fee", vi: "phí thời gian", amount: 9 },
      { zh: "高速费", en: "highway toll", vi: "phí cao tốc", amount: 25, disputable: true },
      { zh: "远途费", en: "long-distance fee", vi: "phí đường dài", amount: 6, disputable: true },
    ],
  },
  hangzhou_cancel: {
    estimate: 36,
    lines: [
      { zh: "订单状态：司机已到达", en: "order status: driver arrived", vi: "trạng thái: tài xế đã đến", amount: 0 },
      { zh: "取消费用", en: "cancellation fee", vi: "phí hủy chuyến", amount: 8, disputable: true },
      { zh: "等待费", en: "waiting fee", vi: "phí chờ", amount: 3, disputable: true },
    ],
    note: { zh: "司机原因取消，乘客不承担取消费用", en: "Cancelled by the driver: the rider pays no cancellation fee", vi: "Tài xế hủy: hành khách không chịu phí hủy" },
  },
  hangzhou_detour: {
    estimate: 41,
    lines: [
      { zh: "起步价", en: "base fare", vi: "giá mở cửa", amount: 11 },
      { zh: "里程费（绕行4.6公里）", en: "distance (4.6 km detour)", vi: "quãng đường (đi vòng 4,6 km)", amount: 38, disputable: true, say: { zh: "绕路的里程费", en: "detour distance fee", vi: "phí quãng đường đi vòng" } },
      { zh: "时长费", en: "time fee", vi: "phí thời gian", amount: 12 },
      { zh: "过路费", en: "road toll", vi: "phí cầu đường", amount: 5 },
    ],
  },
};

/** What can go on the lost-item form. */
export const LOST_FORM = {
  items: [
    { id: "phone", zh: "手机", en: "phone", vi: "điện thoại" },
    { id: "umbrella", zh: "雨伞", en: "umbrella", vi: "cái ô" },
    { id: "bag", zh: "背包", en: "backpack", vi: "ba lô" },
  ],
  colors: [
    { id: "black", zh: "黑色", en: "black", vi: "màu đen" },
    { id: "blue", zh: "蓝色", en: "blue", vi: "màu xanh dương" },
    { id: "pink", zh: "粉色", en: "pink", vi: "màu hồng" },
  ],
  lines: [
    { id: "l4", zh: "4号线", en: "Line 4", vi: "tuyến 4" },
    { id: "l10", zh: "10号线", en: "Line 10", vi: "tuyến 10" },
    { id: "l2", zh: "2号线", en: "Line 2", vi: "tuyến 2" },
  ],
  directions: [
    { id: "n", zh: "往北", en: "northbound", vi: "hướng bắc" },
    { id: "s", zh: "往南", en: "southbound", vi: "hướng nam" },
  ],
} as const;

/** The ride-hailing car's licence plate in each scene: the DiDi app and the driver read it out, so the art shows the same one. */
export const CAR_PLATES: Partial<Record<string, string>> = {
  chengdu_didi_pickup: "川A·D2815",
  rainy_hangzhou_street: "浙A·8K526",
};
