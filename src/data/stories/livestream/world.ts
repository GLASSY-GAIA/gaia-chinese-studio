import type { Glossary } from "@/data/story/author";
import type { ApartmentFurnishingState, HskStage, LivestreamBackgroundId, NpcId } from "@/types/story";

/*
 * 《中国直播间购物记：从网购新手到理性消费者》 · the world in one file.
 *
 * The learner plays 小林, an international university student in Chengdu, over about six months and four
 * HSK bands (3 → 6). Six people speak to them; seven scenes draw their clickable things inside their
 * own rectangle on a 1200 × 675 stage. The shared apartment starts bare (bed and desk) and fills up
 * with what 小林 buys, level after level. Prices, shops, parcels and reviews are illustrative teaching
 * data; real platform names (淘宝, 抖音, 京东, 小红书, 拼多多) appear only in dialogue.
 */

/* ------------------------------------------------------------------ cast */

export const WANG = "ls_wang" as const;
export const JIE = "ls_jie" as const;
export const TING = "ls_tingting" as const;
export const HOST = "ls_host" as const;
export const CS = "ls_cs" as const;
export const AYI = "ls_ayi" as const;

export type LivestreamRoleId = typeof WANG | typeof JIE | typeof TING | typeof HOST | typeof CS | typeof AYI;

export interface LivestreamRole {
  id: LivestreamRoleId;
  name: string;
  pinyin: string;
  title: { zh: string; en: string; vi: string };
  bio: { en: string; vi: string };
}

export const LIVESTREAM_ROLES: LivestreamRole[] = [
  { id: WANG, name: "小王", pinyin: "Xiǎo Wáng", title: { zh: "室友", en: "roommate", vi: "bạn cùng phòng" }, bio: { en: "小林's practical Chinese roommate who knows 淘宝 and 抖音 inside out; shows 小林 livestream shopping and becomes an equal shopping partner.", vi: "Bạn cùng phòng người Trung Quốc thực tế, rành 淘宝 và 抖音; dạy 小林 mua sắm qua livestream rồi thành bạn đồng hành ngang hàng." } },
  { id: JIE, name: "阿杰", pinyin: "Ā Jié", title: { zh: "大学同学", en: "university friend", vi: "bạn đại học" }, bio: { en: "Tech-savvy friend who checks 产品参数, 历史价格 and 夸大宣传 before anyone pays.", vi: "Bạn rành công nghệ, luôn kiểm tra thông số, lịch sử giá và quảng cáo phóng đại trước khi trả tiền." } },
  { id: TING, name: "婷婷", pinyin: "Tíngting", title: { zh: "好朋友", en: "close friend", vi: "bạn thân" }, bio: { en: "Follows 小红书 home-decor influencers, loves bundle deals and viral gadgets, and learns budgeting from 小林.", vi: "Theo dõi các blogger trang trí nhà trên 小红书, mê combo và đồ hot trend, dần học cách chi tiêu hợp lý từ 小林." } },
  { id: HOST, name: "主播小美", pinyin: "Zhǔbō Xiǎoměi", title: { zh: "直播间主播", en: "livestream host", vi: "người dẫn livestream" }, bio: { en: "Energetic household-goods host: demos, 倒计时 countdowns, 满减 thresholds and flash discounts.", vi: "Người dẫn livestream đồ gia dụng năng nổ: demo sản phẩm, đếm ngược, ngưỡng giảm giá và giảm giá chớp nhoáng." } },
  { id: CS, name: "客服小陈", pinyin: "Kèfú Xiǎochén", title: { zh: "店铺客服", en: "customer service", vi: "chăm sóc khách hàng" }, bio: { en: "The store's customer-service agent, on chat and phone: a colour mix-up, a cracked fan, a missed 尾款 and a 货不对板 chair.", vi: "Nhân viên chăm sóc khách hàng qua chat và điện thoại: nhầm màu, quạt nứt, lỡ hạn trả phần còn lại và chiếc ghế hàng không đúng mô tả." } },
  { id: AYI, name: "王阿姨", pinyin: "Wáng Āyí", title: { zh: "邻居阿姨", en: "neighbour", vi: "cô hàng xóm" }, bio: { en: "Experienced neighbour across the hall who compares real shops with livestreams and knows 消费者权益.", vi: "Cô hàng xóm từng trải, hay so sánh cửa hàng thật với livestream và hiểu rõ quyền lợi người tiêu dùng." } },
];

export const roleById = (id: NpcId) => LIVESTREAM_ROLES.find((r) => r.id === id);

/* ------------------------------------------------------------------ scenes & props */

export interface LivestreamProp {
  slot: string;
  word: string;
  pinyin?: string;
  en: string;
  vi: string;
  hsk: HskStage;
  /** x, y, w, h in stage units (viewBox 0 0 1200 675). */
  r: readonly [number, number, number, number];
}

export interface LivestreamScene {
  id: LivestreamBackgroundId;
  zh: string;
  en: string;
  vi: string;
  light: "evening" | "day" | "studio" | "indoor";
  props: LivestreamProp[];
}

export const STAGE_W = 1200;
export const STAGE_H = 675;

const p = (slot: string, word: string, en: string, vi: string, hsk: HskStage, r: readonly [number, number, number, number], pinyin?: string): LivestreamProp => ({ slot, word, en, vi, hsk, r, ...(pinyin ? { pinyin } : {}) });

/*
 * Every scene keeps its props left of x 780 (the NPC stands at x 800–1120), between the HUD band
 * (y ≥ 92) and the dialogue (y ≤ 530). Rects never overlap: things on furniture sit above its top line.
 */
const APARTMENT_PROPS: LivestreamProp[] = [
  p("hangers", "衣架", "clothes hangers on a rail", "móc treo quần áo", 4, [40, 120, 150, 96]),
  p("curtain", "窗帘", "curtains", "rèm cửa", 5, [262, 100, 40, 176]),
  p("window", "窗户", "window", "cửa sổ", 3, [306, 108, 150, 150]),
  p("bedding", "床上用品", "bedding (sheet, quilt, pillow)", "chăn ga gối", 6, [26, 276, 216, 56], "chuángshàng yòngpǐn"),
  p("bed", "床", "bed", "giường", 2, [16, 330, 236, 150]),
  p("storage", "收纳盒", "storage box", "hộp đựng đồ", 6, [268, 250, 74, 36], "shōunàhé"),
  p("shelf", "置物架", "multi-tier storage shelf", "kệ để đồ nhiều tầng", 6, [262, 286, 86, 190], "zhìwùjià"),
  p("basket", "洗衣篮", "laundry basket", "giỏ đựng đồ giặt", 5, [352, 410, 50, 70]),
  p("chair", "人体工学椅", "ergonomic chair", "ghế công thái học", 7, [404, 276, 104, 204], "réntǐ gōngxué yǐ"),
  p("vacuum", "吸尘器", "cordless vacuum cleaner", "máy hút bụi không dây", 6, [512, 312, 26, 168]),
  p("lamp", "台灯", "desk lamp", "đèn bàn", 4, [548, 214, 54, 86]),
  p("phone", "手机", "mobile phone", "điện thoại", 2, [608, 280, 32, 20]),
  p("fan", "电风扇", "electric fan", "quạt điện", 4, [644, 218, 60, 82]),
  p("cups", "茶杯", "ceramic tea cups", "tách trà gốm", 3, [708, 268, 50, 32]),
  p("desk", "书桌", "desk", "bàn học", 3, [540, 300, 220, 180]),
  p("mat", "地垫", "floor mat", "thảm trải sàn", 5, [120, 486, 230, 34]),
  p("trash", "垃圾桶", "trash bin", "thùng rác", 4, [440, 486, 40, 44]),
];

/** What the bare apartment has on move-in day: a bed, a desk, the old lamp and fan, the phone. */
export const BARE_SLOTS = ["window", "bed", "desk", "lamp", "phone", "fan"] as const;

export const LIVESTREAM_SCENES: LivestreamScene[] = [
  {
    id: "chengdu_apartment_bare",
    zh: "成都的出租房（刚搬进来）",
    en: "Rented flat in Chengdu (just moved in)",
    vi: "Căn hộ thuê ở Thành Đô (mới dọn vào)",
    light: "evening",
    props: APARTMENT_PROPS.filter((x) => (BARE_SLOTS as readonly string[]).includes(x.slot)),
  },
  {
    id: "chengdu_apartment_furnished",
    zh: "成都的出租房",
    en: "The Chengdu flat",
    vi: "Căn hộ ở Thành Đô",
    light: "evening",
    props: APARTMENT_PROPS,
  },
  {
    id: "douyin_livestream_studio",
    zh: "家居好物直播间",
    en: "Home-goods livestream studio",
    vi: "Phòng livestream đồ gia dụng",
    light: "studio",
    props: [
      p("live", "直播中", "live now", "đang phát trực tiếp", 4, [40, 100, 140, 48], "zhíbō zhōng"),
      p("screen", "公屏", "public comment screen", "màn hình bình luận", 6, [40, 166, 190, 130], "gōngpíng"),
      p("cart", "购物车", "shopping cart (the 🛒 link)", "giỏ hàng", 4, [250, 100, 150, 56]),
      p("timer", "倒计时", "countdown", "đếm ngược", 5, [420, 100, 150, 64], "dàojìshí"),
      p("tripod", "手机支架", "phone on a tripod", "giá đỡ điện thoại", 5, [70, 320, 70, 160], "shǒujī zhījià"),
      p("cups", "茶杯", "ceramic tea cups", "tách trà gốm", 3, [226, 306, 64, 44]),
      p("basket", "洗衣篮", "laundry basket", "giỏ đựng đồ giặt", 5, [306, 272, 76, 78]),
      p("lamp", "台灯", "desk lamp", "đèn bàn", 4, [398, 262, 54, 88]),
      p("box", "包装盒", "product box", "hộp sản phẩm", 5, [468, 300, 72, 50], "bāozhuānghé"),
      p("mic", "麦克风", "microphone", "micro", 5, [552, 290, 34, 60], "màikèfēng"),
      p("table", "展示台", "demo table", "bàn trưng bày", 6, [210, 350, 390, 130]),
      p("ringlight", "补光灯", "ring light", "đèn bổ sáng", 7, [618, 120, 120, 360], "bǔguāngdēng"),
    ],
  },
  {
    id: "neighborhood_courier_station",
    zh: "小区快递驿站",
    en: "Neighbourhood parcel station",
    vi: "Trạm nhận bưu kiện trong khu",
    light: "day",
    props: [
      p("sign", "快递驿站", "parcel pickup station", "trạm nhận bưu kiện", 5, [60, 96, 320, 56], "kuàidì yìzhàn"),
      p("notice", "取件码", "pickup code notice", "mã nhận hàng", 5, [400, 104, 170, 90], "qǔjiànmǎ"),
      p("shelves", "货架", "parcel shelves", "kệ hàng", 5, [30, 170, 300, 310]),
      p("scanner", "扫码枪", "barcode scanner", "súng quét mã", 6, [384, 300, 60, 40], "sǎomǎqiāng"),
      p("parcel", "包裹", "parcel", "bưu kiện", 4, [456, 276, 110, 64]),
      p("monitor", "电脑", "computer", "máy tính", 2, [580, 262, 74, 78]),
      p("counter", "服务台", "service counter", "quầy dịch vụ", 5, [370, 340, 300, 140]),
      p("trolley", "手推车", "hand trolley", "xe đẩy tay", 5, [690, 370, 90, 110], "shǒutuīchē"),
    ],
  },
  {
    id: "offline_home_goods_store",
    zh: "家居生活馆",
    en: "Home-goods store",
    vi: "Cửa hàng đồ gia dụng",
    light: "day",
    props: [
      p("sign", "家居生活馆", "home-goods store", "cửa hàng đồ gia dụng", 5, [60, 96, 300, 54], "jiājū shēnghuóguǎn"),
      p("shelf", "货架", "store shelf", "kệ hàng", 5, [30, 166, 270, 314]),
      p("lamp", "台灯", "desk lamp", "đèn bàn", 4, [336, 270, 56, 90]),
      p("cups", "杯子", "cups", "cốc", 1, [404, 318, 60, 42]),
      p("storage", "收纳盒", "storage box", "hộp đựng đồ", 6, [476, 296, 70, 64], "shōunàhé"),
      p("tag", "价签", "price tag", "thẻ giá", 6, [560, 320, 46, 40]),
      p("table", "展示台", "display table", "bàn trưng bày", 6, [320, 360, 300, 120]),
      p("vacuum", "吸尘器", "vacuum cleaner", "máy hút bụi", 6, [640, 300, 40, 180]),
      p("trolley", "购物车", "shopping trolley", "xe đẩy mua sắm", 4, [690, 370, 90, 110]),
    ],
  },
  {
    id: "university_campus_cafe",
    zh: "校园咖啡馆",
    en: "Campus café",
    vi: "Quán cà phê trong trường",
    light: "day",
    props: [
      p("window", "窗户", "window", "cửa sổ", 3, [40, 100, 260, 190]),
      p("menu", "菜单", "menu board", "bảng thực đơn", 3, [330, 100, 170, 120]),
      p("poster", "海报", "poster", "áp phích", 5, [520, 104, 120, 150]),
      p("plant", "植物", "potted plant", "chậu cây", 4, [40, 320, 80, 160]),
      p("laptop", "笔记本电脑", "laptop", "máy tính xách tay", 4, [190, 306, 120, 64]),
      p("coffee", "咖啡", "coffee", "cà phê", 2, [330, 326, 40, 44]),
      p("notebook", "笔记本", "notebook", "sổ tay", 3, [390, 350, 70, 20]),
      p("phone", "手机", "mobile phone", "điện thoại", 2, [480, 350, 34, 20]),
      p("table", "桌子", "table", "cái bàn", 1, [160, 370, 420, 110]),
      p("chair", "椅子", "chair", "cái ghế", 1, [600, 330, 110, 150]),
    ],
  },
  {
    id: "neighbor_hallway",
    zh: "楼道（王阿姨家门口）",
    en: "Hallway outside Wang Ayi's door",
    vi: "Hành lang trước cửa nhà cô Vương",
    light: "indoor",
    props: [
      p("door", "门", "front door", "cửa ra vào", 2, [80, 130, 170, 350]),
      p("notice", "公告栏", "notice board", "bảng thông báo", 6, [290, 110, 200, 130], "gōnggàolán"),
      p("meter", "电表箱", "electricity meter box", "hộp công tơ điện", 7, [520, 110, 100, 110], "diànbiǎoxiāng"),
      p("shoerack", "鞋架", "shoe rack", "kệ giày", 5, [280, 370, 170, 110]),
      p("plant", "盆栽", "potted plant", "chậu cây", 6, [470, 380, 70, 100]),
      p("parcel", "快递", "delivered parcel", "bưu kiện", 4, [560, 430, 80, 50]),
      p("stairs", "楼梯", "stairs", "cầu thang", 4, [660, 200, 120, 280]),
    ],
  },
];

export const sceneById = (id: LivestreamBackgroundId) => LIVESTREAM_SCENES.find((s) => s.id === id)!;
export const isLivestreamScene = (id: string): id is LivestreamBackgroundId => LIVESTREAM_SCENES.some((s) => s.id === id);
export const isApartment = (id: string) => id === "chengdu_apartment_bare" || id === "chengdu_apartment_furnished";

/** Stage slots in percent (the shared HOTSPOT_SLOTS shape). */
export const LIVESTREAM_SLOTS: Record<LivestreamBackgroundId, Record<string, { x: number; y: number; w: number; h: number }>> = Object.fromEntries(
  LIVESTREAM_SCENES.map((s) => [
    s.id,
    Object.fromEntries(s.props.map((pr) => [pr.slot, { x: +((pr.r[0] / STAGE_W) * 100).toFixed(2), y: +((pr.r[1] / STAGE_H) * 100).toFixed(2), w: +((pr.r[2] / STAGE_W) * 100).toFixed(2), h: +((pr.r[3] / STAGE_H) * 100).toFixed(2) }])),
  ]),
) as Record<LivestreamBackgroundId, Record<string, { x: number; y: number; w: number; h: number }>>;

export const LIVESTREAM_GLOSSARY: Glossary = Object.fromEntries(
  LIVESTREAM_SCENES.flatMap((s) => s.props.map((pr) => [pr.word, (pr.pinyin ? [pr.en, pr.vi, pr.hsk, pr.pinyin] : [pr.en, pr.vi, pr.hsk]) as Glossary[string]])),
);

/** Hotspot specs for a scene: H("douyin_livestream_studio", "cups") → ["cups:茶杯"]. */
export function H(bg: LivestreamBackgroundId, ...slots: string[]): string[] {
  const scene = sceneById(bg);
  return slots.map((slot) => {
    const pr = scene.props.find((x) => x.slot === slot);
    if (!pr) throw new Error(`livestream scene ${bg} has no prop "${slot}"`);
    return `${slot}:${pr.word}`;
  });
}

/* ------------------------------------------------------------------ the apartment over six months */

/**
 * When each thing is in 小林's room, by event: visible from `from` (inclusive) until `until`
 * (exclusive). Bought things appear once they are delivered and unboxed; the 货不对板 chair is in
 * the room for the dispute and gone once it has been sent back.
 */
export interface ApartmentItem {
  slot: string;
  zh: string;
  en: string;
  vi: string;
  from?: string;
  until?: string;
}

const ev = (level: number, arc: number, e: number) => `ls-hsk${level}-arc${arc}-e${e}`;

export const APARTMENT_ITEMS: ApartmentItem[] = [
  { slot: "window", zh: "窗户", en: "window", vi: "cửa sổ" },
  { slot: "bed", zh: "床", en: "bed", vi: "giường" },
  { slot: "desk", zh: "书桌", en: "desk", vi: "bàn học" },
  { slot: "phone", zh: "手机", en: "phone", vi: "điện thoại" },
  { slot: "lamp", zh: "台灯", en: "desk lamp", vi: "đèn bàn" },
  { slot: "fan", zh: "电风扇", en: "electric fan", vi: "quạt điện" },
  // HSK 3: the first livestream orders arrive (cups and basket, then the rest with the grey mat)
  { slot: "cups", zh: "茶杯", en: "ceramic cups", vi: "tách gốm", from: ev(3, 3, 1) },
  { slot: "basket", zh: "洗衣篮", en: "white-and-pink laundry basket", vi: "giỏ đồ giặt trắng hồng", from: ev(3, 3, 1) },
  { slot: "mat", zh: "灰色地垫", en: "grey floor mat (the colour mix-up)", vi: "thảm xám (vụ nhầm màu)", from: ev(3, 3, 1) },
  { slot: "hangers", zh: "衣架", en: "hangers", vi: "móc treo", from: ev(3, 3, 1) },
  { slot: "storage", zh: "收纳盒", en: "storage box", vi: "hộp đựng đồ", from: ev(3, 3, 1) },
  { slot: "trash", zh: "垃圾桶", en: "trash bin", vi: "thùng rác", from: ev(3, 3, 1) },
  // HSK 4: Double 11 brings curtains and bedding
  { slot: "curtain", zh: "窗帘", en: "curtains", vi: "rèm cửa", from: ev(4, 3, 1) },
  { slot: "bedding", zh: "床上用品", en: "bedding", vi: "chăn ga gối", from: ev(4, 3, 1) },
  // HSK 5: the storage shelf, then the cordless vacuum
  { slot: "shelf", zh: "置物架", en: "storage shelf", vi: "kệ để đồ", from: ev(5, 2, 1) },
  { slot: "vacuum", zh: "吸尘器", en: "cordless vacuum", vi: "máy hút bụi không dây", from: ev(5, 3, 5) },
  // HSK 6: the 货不对板 ergonomic chair, sent back after the platform rules
  { slot: "chair", zh: "人体工学椅", en: "ergonomic chair (being returned)", vi: "ghế công thái học (đang trả lại)", from: ev(6, 2, 1), until: ev(6, 3, 1) },
];

/** The dimmable USB lamp replaces the old dim one after the HSK 4 order; the quiet fan replaces the cracked one. */
export const LAMP_UPGRADE = ev(4, 2, 1);
export const FAN_UPGRADE = ev(4, 3, 5);

const key = (id: string) => {
  const m = /hsk(\d)-arc(\d+)-e(\d+)/.exec(id);
  return m ? Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3]) : -1;
};
/** Play order of two livestream event ids (follow-up turn ids "-t2" sort with their scene). */
export const eventOrder = (a: string, b: string) => key(a) - key(b);

export interface ApartmentLook {
  slots: Set<string>;
  lamp: "old" | "new";
  fan: "old" | "new";
}

/** What the room looks like while an event is played (deterministic: the story so far). */
export function apartmentAt(eventId: string | null | undefined): ApartmentLook {
  const k = eventId ? key(eventId) : -1;
  const slots = new Set<string>();
  for (const it of APARTMENT_ITEMS) {
    const from = it.from ? key(it.from) : -Infinity;
    const until = it.until ? key(it.until) : Infinity;
    if (k >= from && k < until) slots.add(it.slot);
  }
  return { slots, lamp: k >= key(LAMP_UPGRADE) ? "new" : "old", fan: k >= key(FAN_UPGRADE) ? "new" : "old" };
}

export const APARTMENT_STORAGE_KEY = "gaia_zh_studio_livestream_apartment_state";

/** The state saved when an event is finished (whatever the room holds from the next scene on). */
export function apartmentStateAfter(eventId: string): ApartmentFurnishingState {
  const m = /hsk(\d)-arc(\d+)-e(\d+)/.exec(eventId);
  const next = m ? `ls-hsk${m[1]}-arc${m[2]}-e${Number(m[3]) + 1}` : eventId;
  const look = apartmentAt(next);
  const items = [...look.slots];
  if (look.lamp === "new") items.push("lamp:usb");
  if (look.fan === "new") items.push("fan:quiet");
  return { items, lastEventId: eventId, updatedAt: Date.now() };
}

export function saveApartmentState(eventId: string): void {
  if (typeof window === "undefined" || !/^ls-/.test(eventId)) return;
  try {
    const prev = loadApartmentState();
    // Replaying an earlier scene never takes furniture away from a room that has moved on.
    if (prev?.lastEventId && eventOrder(prev.lastEventId, eventId) > 0) return;
    window.localStorage.setItem(APARTMENT_STORAGE_KEY, JSON.stringify(apartmentStateAfter(eventId)));
  } catch {
    /* storage full or blocked: the room is still drawn from the story position */
  }
}

export function loadApartmentState(): ApartmentFurnishingState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(APARTMENT_STORAGE_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as ApartmentFurnishingState;
    return Array.isArray(v.items) ? v : null;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ 5-category household catalog */

export type HouseholdCategory = "bedroom" | "kitchen" | "cleaning" | "furniture" | "appliance";

export interface HouseholdWord {
  zh: string;
  en: string;
  vi: string;
}

const hw = (zh: string, en: string, vi: string): HouseholdWord => ({ zh, en, vi });

export const HOUSEHOLD_CATALOG: Record<HouseholdCategory, { zh: string; en: string; vi: string; items: HouseholdWord[] }> = {
  bedroom: {
    zh: "卧室与床上用品",
    en: "Bedroom & bedding",
    vi: "Phòng ngủ & chăn ga",
    items: [hw("床单", "bedsheet", "ga trải giường"), hw("被子", "quilt", "chăn"), hw("枕头", "pillow", "gối"), hw("枕套", "pillowcase", "vỏ gối"), hw("床垫", "mattress", "nệm"), hw("毛毯", "blanket", "chăn lông"), hw("衣架", "hanger", "móc áo"), hw("衣柜", "wardrobe", "tủ quần áo"), hw("收纳箱", "storage chest", "thùng đựng đồ"), hw("窗帘", "curtain", "rèm cửa")],
  },
  kitchen: {
    zh: "厨房与餐具",
    en: "Kitchen & dining",
    vi: "Nhà bếp & bát đĩa",
    items: [hw("碗", "bowl", "bát"), hw("盘子", "plate", "đĩa"), hw("筷子", "chopsticks", "đũa"), hw("勺子", "spoon", "thìa"), hw("杯子", "cup", "cốc"), hw("水壶", "kettle", "ấm nước"), hw("电饭煲", "rice cooker", "nồi cơm điện"), hw("微波炉", "microwave", "lò vi sóng"), hw("菜刀", "kitchen knife", "dao thái"), hw("砧板", "chopping board", "thớt"), hw("保鲜盒", "food container", "hộp đựng thực phẩm"), hw("垃圾桶", "trash bin", "thùng rác")],
  },
  cleaning: {
    zh: "清洁与洗衣",
    en: "Cleaning & laundry",
    vi: "Dọn dẹp & giặt giũ",
    items: [hw("扫把", "broom", "chổi"), hw("拖把", "mop", "cây lau nhà"), hw("吸尘器", "vacuum cleaner", "máy hút bụi"), hw("洗衣篮", "laundry basket", "giỏ đồ giặt"), hw("洗衣液", "laundry liquid", "nước giặt"), hw("抹布", "cleaning cloth", "giẻ lau"), hw("清洁剂", "detergent", "chất tẩy rửa"), hw("晾衣架", "drying rack", "giá phơi đồ"), hw("除尘工具", "dusting tool", "dụng cụ phủi bụi")],
  },
  furniture: {
    zh: "家具与收纳",
    en: "Furniture & storage",
    vi: "Nội thất & lưu trữ",
    items: [hw("书桌", "desk", "bàn học"), hw("椅子", "chair", "ghế"), hw("台灯", "desk lamp", "đèn bàn"), hw("置物架", "storage shelf", "kệ để đồ"), hw("鞋架", "shoe rack", "kệ giày"), hw("衣帽架", "coat stand", "cây treo quần áo"), hw("抽屉柜", "chest of drawers", "tủ ngăn kéo"), hw("收纳盒", "storage box", "hộp đựng đồ"), hw("折叠桌", "folding table", "bàn gấp")],
  },
  appliance: {
    zh: "家用电器",
    en: "Electrical appliances",
    vi: "Đồ điện gia dụng",
    items: [hw("电风扇", "electric fan", "quạt điện"), hw("空气净化器", "air purifier", "máy lọc không khí"), hw("加湿器", "humidifier", "máy tạo ẩm"), hw("电热水壶", "electric kettle", "ấm siêu tốc"), hw("吹风机", "hair dryer", "máy sấy tóc"), hw("电磁炉", "induction cooker", "bếp từ"), hw("小冰箱", "mini fridge", "tủ lạnh mini"), hw("除湿机", "dehumidifier", "máy hút ẩm"), hw("多功能清洁机", "multi-function cleaning machine", "máy vệ sinh đa năng")],
  },
};

/** Host and viewer phrases heard in the 公屏 and the host's patter. */
export const HOST_PHRASES = ["欢迎来到直播间！", "宝子们，看一下这个！", "今天给大家带来一款……", "这个价格真的很划算！", "直播间专属优惠", "现在下单还可以享受优惠。", "库存不多了！", "喜欢的朋友可以点一下购物车。", "先领券，再下单！", "大家可以看一下细节。", "有问题可以打在公屏上。", "这款产品特别适合小户型。"];
export const VIEWER_PHRASES = ["这个有多大？", "有其他颜色吗？", "包邮吗？", "什么时候发货？", "这个可以退吗？", "有没有优惠券？", "能不能便宜一点？", "这个材质怎么样？", "是正品吗？", "可以发一下实物图吗？", "我已经拍了。", "先加购，等活动。", "有保修吗？", "这个型号有什么区别？"];

/* ------------------------------------------------------------------ the livestream room */

export interface LiveProduct {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** 原价 and the livestream price, yuan (simulated). */
  was: number;
  price: number;
  colors: Array<{ zh: string; en: string; vi: string; hex: string }>;
  sizes?: Array<{ zh: string; en: string; vi: string }>;
  /** Measure word for the quantity ("一套", "一个", "一盏"). */
  unit: string;
  /** Questions the learner can post on the 公屏 about this product. */
  ask: Array<{ zh: string; en: string; vi: string; answer: string }>;
}

const PINK = { zh: "粉色", en: "pink", vi: "hồng", hex: "#F6A6B8" };
const WHITE = { zh: "白色", en: "white", vi: "trắng", hex: "#FBFAF6" };
const GREY = { zh: "灰色", en: "grey", vi: "xám", hex: "#A9A7AE" };
const BLUE = { zh: "蓝色", en: "blue", vi: "xanh dương", hex: "#8EB8DE" };

export const LIVE_PRODUCTS: LiveProduct[] = [
  {
    id: "cups",
    zh: "陶瓷茶杯两只装",
    en: "Two ceramic tea cups",
    vi: "Bộ hai tách trà gốm",
    was: 39,
    price: 19.9,
    colors: [PINK, WHITE, BLUE],
    unit: "套",
    ask: [
      { zh: "这个杯子可以泡茶吗？", en: "Can I make tea in these cups?", vi: "Cốc này pha trà được không?", answer: "可以，陶瓷的，耐高温。" },
      { zh: "有没有粉色的？", en: "Is there a pink one?", vi: "Có màu hồng không?", answer: "有粉色、白色和蓝色。" },
      { zh: "包邮吗？", en: "Is shipping free?", vi: "Có miễn phí ship không?", answer: "直播间下单包邮。" },
    ],
  },
  {
    id: "basket",
    zh: "折叠洗衣篮",
    en: "Folding laundry basket",
    vi: "Giỏ đồ giặt gấp gọn",
    was: 45,
    price: 29.9,
    colors: [WHITE, PINK],
    sizes: [
      { zh: "大号", en: "large", vi: "cỡ lớn" },
      { zh: "小号", en: "small", vi: "cỡ nhỏ" },
    ],
    unit: "个",
    ask: [
      { zh: "大号的适合两个人用吗？", en: "Is the large one enough for two people?", vi: "Cỡ lớn có đủ cho hai người dùng không?", answer: "大号的两个人用刚好。" },
      { zh: "这个是什么材料的？", en: "What material is it?", vi: "Cái này làm bằng chất liệu gì?", answer: "是加厚的塑料，可以折叠。" },
      { zh: "什么时候发货？", en: "When does it ship?", vi: "Khi nào gửi hàng?", answer: "四十八小时内发货。" },
    ],
  },
  {
    id: "lamp69",
    zh: "USB充电护眼台灯",
    en: "USB rechargeable eye-care desk lamp",
    vi: "Đèn bàn bảo vệ mắt sạc USB",
    was: 99,
    price: 69,
    colors: [WHITE, GREY],
    unit: "盏",
    ask: [
      { zh: "这个台灯可以边充边用吗？", en: "Can I use this lamp while it charges?", vi: "Đèn này vừa sạc vừa dùng được không?", answer: "可以边充边用，不伤电池。" },
      { zh: "亮度可以调节吗？", en: "Is the brightness adjustable?", vi: "Độ sáng có chỉnh được không?", answer: "三档亮度，无级调节。" },
      { zh: "充满电能用多久？", en: "How long does a full charge last?", vi: "Sạc đầy dùng được bao lâu?", answer: "中等亮度能用六个小时左右。" },
    ],
  },
];

export const LIVE_COMMENTS = ["这个颜色好好看！", "主播，包邮吗？", "已拍，期待！", "可以发一下实物图吗？", "宝子们冲！", "有保修吗？", "先加购，等活动。", "这个材质怎么样？"];

/* ------------------------------------------------------------------ 快递驿站 */

export interface Parcel {
  id: string;
  code: string;
  zh: string;
  en: string;
  vi: string;
  /** Shelf and row on the station's shelves. */
  shelf: string;
  /** What the box holds when it is opened, and whether it arrived damaged. */
  contents: string;
  damaged?: boolean;
}

export const PARCELS: Parcel[] = [
  { id: "cups", code: "6-2-3018", zh: "茶杯", en: "tea cups", vi: "tách trà", shelf: "6号架 第2层", contents: "两只粉色陶瓷茶杯，完好" },
  { id: "basket", code: "6-3-1125", zh: "洗衣篮", en: "laundry basket", vi: "giỏ đồ giặt", shelf: "6号架 第3层", contents: "白色大号洗衣篮，带粉色提手" },
  { id: "fan", code: "8-1-4402", zh: "电风扇", en: "electric fan", vi: "quạt điện", shelf: "8号架 第1层", contents: "台式电风扇，外壳有一道裂缝", damaged: true },
];

/* ------------------------------------------------------------------ 双十一 满减 */

export interface DealItem {
  id: string;
  zh: string;
  en: string;
  vi: string;
  price: number;
  /** Something 小林 really needs (the focused list). */
  needed: boolean;
}

export const DOUBLE11_ITEMS: DealItem[] = [
  { id: "curtain", zh: "遮光窗帘", en: "blackout curtains", vi: "rèm cản sáng", price: 129, needed: true },
  { id: "sheet", zh: "纯棉床单", en: "cotton bedsheet", vi: "ga giường cotton", price: 89, needed: true },
  { id: "pillow", zh: "枕头", en: "pillow", vi: "gối", price: 39, needed: true },
  { id: "storage", zh: "收纳箱", en: "storage chest", vi: "thùng đựng đồ", price: 45, needed: true },
  { id: "blanket", zh: "毛毯", en: "blanket", vi: "chăn lông", price: 79, needed: false },
  { id: "humidifier", zh: "加湿器", en: "humidifier", vi: "máy tạo ẩm", price: 99, needed: false },
];

/** Platform 满300减50 and a store coupon 满199减20; they stack (simulated rules). */
export const COUPONS = [
  { id: "platform", zh: "平台满300减50", en: "platform: ¥50 off ¥300", vi: "sàn: giảm 50 khi đủ 300", min: 300, off: 50 },
  { id: "store", zh: "店铺满199减20", en: "store: ¥20 off ¥199", vi: "cửa hàng: giảm 20 khi đủ 199", min: 199, off: 20 },
] as const;

/** The 3-piece bedding bundle vs buying only the pillow and the sheet. */
export const BUNDLE = { zh: "床品三件套（床单＋枕头＋毛毯）", en: "3-piece bedding set (sheet + pillow + blanket)", vi: "Bộ ga gối 3 món (ga + gối + chăn lông)", price: 159, parts: ["sheet", "pillow", "blanket"] } as const;

export function manjianTotal(ids: string[], claimed: string[]): { subtotal: number; off: number; total: number } {
  const subtotal = DOUBLE11_ITEMS.filter((i) => ids.includes(i.id)).reduce((n, i) => n + i.price, 0);
  let off = 0;
  for (const c of COUPONS) if (claimed.includes(c.id) && subtotal >= c.min) off += c.off;
  return { subtotal, off, total: subtotal - off };
}

/* ------------------------------------------------------------------ platform comparator */

export interface PlatformOffer {
  platform: "淘宝" | "抖音" | "京东" | "拼多多";
  /** Shop name shown (fictional). */
  shop: string;
  price: number;
  shipping: number;
  /** Store rating out of 5 and monthly sales. */
  rating: number;
  sales: number;
  /** Share of negative reviews, percent. */
  bad: number;
  /** After-sales promise. */
  guarantee: { zh: string; en: string; vi: string };
  /** What the buyer photos show. */
  photos: { zh: string; en: string; vi: string };
}

export interface CompareSet {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** What the learner is asked to pick: the cheapest final price, the most reliable shop, or the honest price. */
  goal: "final_price" | "reliable" | "history" | "warranty" | "guide";
  offers: PlatformOffer[];
  /** 历史价格: the last six months' prices (yuan), oldest first, and the "原价" the host claims. */
  history?: { months: number[]; claimed: number; live: number };
  /** The correct pick (offer index). */
  best: number;
  why: { zh: string; en: string; vi: string };
}

const g = (zh: string, en: string, vi: string) => ({ zh, en, vi });

export const COMPARE_SETS: CompareSet[] = [
  {
    id: "shelf",
    zh: "四层置物架（同款）",
    en: "Four-tier storage shelf (same model)",
    vi: "Kệ để đồ 4 tầng (cùng mẫu)",
    goal: "final_price",
    offers: [
      { platform: "淘宝", shop: "简居家居店", price: 89, shipping: 10, rating: 4.7, sales: 3200, bad: 3, guarantee: g("七天无理由退货", "7-day no-reason returns", "đổi trả 7 ngày không cần lý do"), photos: g("买家秀和图片一样", "buyer photos match the listing", "ảnh người mua giống ảnh mẫu") },
      { platform: "抖音", shop: "小美家居直播间", price: 79, shipping: 15, rating: 4.6, sales: 5100, bad: 4, guarantee: g("七天无理由退货", "7-day no-reason returns", "đổi trả 7 ngày không cần lý do"), photos: g("买家秀颜色偏暗", "buyer photos look darker", "ảnh người mua màu tối hơn") },
      { platform: "京东", shop: "京东自营", price: 92, shipping: 0, rating: 4.9, sales: 1800, bad: 1, guarantee: g("包邮，次日达", "free shipping, next-day delivery", "miễn phí ship, giao hôm sau"), photos: g("买家秀很清楚", "clear buyer photos", "ảnh người mua rõ ràng") },
    ],
    best: 2,
    why: g("售价最低不等于实际支付最低：79＋15＝94，89＋10＝99，京东92包邮最便宜。", "The lowest sticker price isn't the lowest final price: 79 + 15 = 94, 89 + 10 = 99, JD's 92 with free shipping is cheapest.", "Giá niêm yết thấp nhất chưa chắc là giá trả thấp nhất: 79 + 15 = 94, 89 + 10 = 99, JD 92 miễn ship là rẻ nhất."),
  },
  {
    id: "reputation",
    zh: "四层置物架（三家店铺）",
    en: "Storage shelf (three shops)",
    vi: "Kệ để đồ (ba cửa hàng)",
    goal: "reliable",
    offers: [
      { platform: "拼多多", shop: "好物特价仓", price: 59, shipping: 0, rating: 4.1, sales: 12000, bad: 14, guarantee: g("不支持七天无理由", "no 7-day returns", "không hỗ trợ đổi trả 7 ngày"), photos: g("差评说螺丝少了", "bad reviews: missing screws", "đánh giá xấu: thiếu ốc vít") },
      { platform: "淘宝", shop: "简居家居店", price: 89, shipping: 10, rating: 4.8, sales: 3200, bad: 2, guarantee: g("七天无理由＋运费险", "7-day returns + return-shipping insurance", "đổi trả 7 ngày + bảo hiểm phí ship"), photos: g("买家秀和图片一样", "buyer photos match the listing", "ảnh người mua giống ảnh mẫu") },
      { platform: "抖音", shop: "爆款收纳直播间", price: 69, shipping: 12, rating: 4.3, sales: 26000, bad: 9, guarantee: g("七天无理由退货", "7-day returns", "đổi trả 7 ngày"), photos: g("很多评价是“默认好评”", "many reviews are auto-generated", "nhiều đánh giá là 'đánh giá tốt mặc định'") },
    ],
    best: 1,
    why: g("销量高不等于可靠：差评少、有运费险、买家秀一致的店更稳妥。", "High sales don't mean reliable: few bad reviews, return insurance and honest buyer photos are safer.", "Bán chạy chưa chắc đáng tin: ít đánh giá xấu, có bảo hiểm phí ship và ảnh thật khớp thì an toàn hơn."),
  },
  {
    id: "history",
    zh: "多功能料理锅",
    en: "Multi-function cooking pot",
    vi: "Nồi nấu đa năng",
    goal: "history",
    offers: [{ platform: "抖音", shop: "小美家居直播间", price: 349, shipping: 0, rating: 4.6, sales: 8000, bad: 5, guarantee: g("七天无理由退货", "7-day returns", "đổi trả 7 ngày"), photos: g("买家秀正常", "normal buyer photos", "ảnh người mua bình thường") }],
    history: { months: [339, 329, 349, 335, 359, 349], claimed: 599, live: 349 },
    best: 0,
    why: g("半年来一直卖三百四左右，“原价599”是虚高，优惠幅度几乎为零。", "It has sold for about 340 all year; the '¥599 original price' is inflated and the discount is close to zero.", "Nửa năm nay đều bán khoảng 340, 'giá gốc 599' là bị đội lên, mức giảm gần như bằng không."),
  },
  {
    id: "vacuum",
    zh: "无线吸尘器（两款型号）",
    en: "Cordless vacuum (two models)",
    vi: "Máy hút bụi không dây (hai mẫu)",
    goal: "warranty",
    offers: [
      { platform: "抖音", shop: "A款 · 基础版", price: 699, shipping: 0, rating: 4.5, sales: 9000, bad: 6, guarantee: g("整机保修一年，电池不可更换", "1-year warranty, battery not replaceable", "bảo hành 1 năm, pin không thay được"), photos: g("续航二十五分钟，噪音大一点", "25-minute runtime, a bit louder", "dùng 25 phút, hơi ồn") },
      { platform: "京东", shop: "B款 · 标准版", price: 899, shipping: 0, rating: 4.8, sales: 4200, bad: 2, guarantee: g("整机保修两年，电池可单独更换", "2-year warranty, replaceable battery", "bảo hành 2 năm, pin thay riêng được"), photos: g("续航四十分钟，滤网可水洗", "40-minute runtime, washable filter", "dùng 40 phút, lưới lọc rửa được") },
    ],
    best: 1,
    why: g("贵两百，但保修长一年、电池能换、续航更久，算下来性价比更高。", "¥200 more, but a year's longer warranty, a replaceable battery and longer runtime: better value overall.", "Đắt hơn 200, nhưng bảo hành thêm một năm, pin thay được, dùng lâu hơn: đáng tiền hơn."),
  },
  {
    id: "guide",
    zh: "家居用品对比表",
    en: "Household goods comparison sheet",
    vi: "Bảng so sánh đồ gia dụng",
    goal: "guide",
    offers: [],
    best: 0,
    why: g("好的对比表写清材质、尺寸、店铺评分、保修和运费，并注明信息来源。", "A good sheet lists material, size, shop rating, warranty and shipping, and names its sources.", "Bảng so sánh tốt ghi rõ chất liệu, kích thước, điểm cửa hàng, bảo hành, phí ship và nguồn thông tin."),
  },
];

/** The criteria a fair comparison sheet uses; the distractors are opinions, not data. */
export const GUIDE_CRITERIA = [
  { id: "material", zh: "材质", en: "material", vi: "chất liệu", ok: true },
  { id: "size", zh: "尺寸", en: "dimensions", vi: "kích thước", ok: true },
  { id: "rating", zh: "店铺评分", en: "shop rating", vi: "điểm cửa hàng", ok: true },
  { id: "warranty", zh: "保修", en: "warranty", vi: "bảo hành", ok: true },
  { id: "shipping", zh: "运费", en: "shipping", vi: "phí vận chuyển", ok: true },
  { id: "host", zh: "主播好不好看", en: "how good-looking the host is", vi: "người dẫn có xinh không", ok: false },
  { id: "hype", zh: "直播间人多不多", en: "how crowded the stream is", vi: "phòng live có đông không", ok: false },
] as const;

/* ------------------------------------------------------------------ 预售 */

export const PRESALE = {
  item: { zh: "扫地机器人（预售）", en: "Robot vacuum (pre-sale)", vi: "Robot hút bụi (đặt trước)" },
  deposit: 50,
  /** 定金膨胀: the 50 deposit counts as 100 off when the balance is paid on time. */
  depositWorth: 100,
  price: 1299,
  steps: [
    { id: "deposit", zh: "付定金", en: "Pay the deposit", vi: "Trả tiền cọc", when: "10月24日 20:00" },
    { id: "balance", zh: "付尾款", en: "Pay the balance", vi: "Trả phần còn lại", when: "11月1日 0:00 – 11月3日 23:59" },
    { id: "ship", zh: "发货", en: "Ships", vi: "Gửi hàng", when: "11月5日前" },
  ],
  rules: [
    { id: "nonrefund", zh: "因个人原因未付尾款，定金不退。", en: "If you don't pay the balance for personal reasons, the deposit is not refunded.", vi: "Không trả phần còn lại vì lý do cá nhân thì không hoàn cọc.", key: true },
    { id: "seller", zh: "因商家原因无法发货，定金全额退还。", en: "If the seller can't ship, the deposit is refunded in full.", vi: "Người bán không giao được thì hoàn cọc toàn bộ.", key: true },
    { id: "window", zh: "尾款只能在规定时间内支付。", en: "The balance can only be paid inside the window.", vi: "Phần còn lại chỉ trả được trong khung giờ quy định.", key: true },
    { id: "color", zh: "定金页面的颜色以实物为准。", en: "Colours on the deposit page are indicative.", vi: "Màu sắc trên trang cọc chỉ mang tính tham khảo.", key: false },
  ],
} as const;

/* ------------------------------------------------------------------ 货不对板 evidence */

export interface EvidenceItem {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** Proves the mismatch (a fact), or is noise (a feeling, a threat, someone else's purchase). */
  valid: boolean;
  /** Needed when the platform steps in (the record of the deal itself). */
  platform?: boolean;
}

export const EVIDENCE: EvidenceItem[] = [
  { id: "detail", zh: "详情页截图：承重150公斤、铝合金脚", en: "Listing screenshot: 150 kg load, aluminium base", vi: "Ảnh chụp trang chi tiết: chịu tải 150 kg, chân hợp kim nhôm", valid: true },
  { id: "unbox", zh: "开箱照片：塑料脚、网布起球", en: "Unboxing photos: plastic base, pilling mesh", vi: "Ảnh mở hộp: chân nhựa, lưới bị xù", valid: true },
  { id: "label", zh: "椅子底部标签：承重100公斤", en: "Label under the seat: 100 kg load", vi: "Nhãn dưới ghế: chịu tải 100 kg", valid: true },
  { id: "order", zh: "交易记录和订单号", en: "Transaction record and order number", vi: "Lịch sử giao dịch và mã đơn", valid: true, platform: true },
  { id: "clip", zh: "直播回放片段：主播说“铝合金脚”", en: "Livestream replay clip: host says 'aluminium base'", vi: "Đoạn phát lại livestream: người dẫn nói 'chân hợp kim nhôm'", valid: true, platform: true },
  { id: "chat", zh: "和客服的聊天记录", en: "Chat history with customer service", vi: "Lịch sử chat với chăm sóc khách hàng", valid: true, platform: true },
  { id: "angry", zh: "一段很生气的长文", en: "A long angry rant", vi: "Một bài viết dài đầy bực tức", valid: false },
  { id: "threat", zh: "“不退款就给差评”的消息", en: "A 'refund or I'll leave a bad review' message", vi: "Tin nhắn 'không hoàn tiền thì đánh giá xấu'", valid: false },
  { id: "selfie", zh: "坐在椅子上的自拍", en: "A selfie sitting in the chair", vi: "Ảnh tự sướng ngồi trên ghế", valid: false },
];
