import type { Glossary } from "@/data/story/author";
import type { HskStage, NpcId, PkuBackgroundId, PkuNeighborhood } from "@/types/story";

/*
 * 北京大学租房记 · Renting an Apartment Near Peking University (HSK 3 → 6).
 *
 * Student housing life in 北京市海淀区: 北大, 五道口, 中关村, 魏公村, 圆明园 and 海淀黄庄. The
 * people are original characters; the rental platforms (贝壳找房, 链家, 自如, 58同城) are named in
 * dialogue only and every listing card, rent, fee and contract below is ILLUSTRATIVE TEACHING DATA
 * drawn in our own UI, never a real listing, landlord or platform screen. The practice the story
 * teaches is real: 押一付三, 中介费, 供暖费, move-in photos, and the police accommodation
 * registration (临时住宿登记) a foreign resident completes within 24 hours of moving in.
 *
 * The world in one file: the nine roles, the nine scenes and their clickable props, the glossary,
 * and the data behind the five housing widgets.
 */

/* ------------------------------------------------------------------ roles */

export const WANG = "pku_wang" as const;
export const LI = "pku_li" as const;
export const ZHANG = "pku_zhang" as const;
export const CHEN = "pku_chen" as const;
export const ANNA = "pku_anna" as const;
export const WUYE = "pku_wuye" as const;
export const NEIGHBOR = "pku_neighbor" as const;
export const LEGAL = "pku_legal" as const;
export const OFFICE = "pku_office" as const;

export type PkuRoleId = typeof WANG | typeof LI | typeof ZHANG | typeof CHEN | typeof ANNA | typeof WUYE | typeof NEIGHBOR | typeof LEGAL | typeof OFFICE;

export interface PkuRole {
  id: PkuRoleId;
  name: string;
  title: { zh: string; en: string; vi: string };
  style: { en: string; vi: string };
}

export const PKU_ROLES: PkuRole[] = [
  { id: WANG, name: "小王", title: { zh: "学长", en: "senior student", vi: "đàn anh" }, style: { en: "Helpful PKU senior; campus and neighbourhood tips.", vi: "Đàn anh Bắc Đại nhiệt tình; mẹo về trường và khu phố." } },
  { id: LI, name: "李阿姨", title: { zh: "房东", en: "landlord", vi: "chủ nhà" }, style: { en: "Practical and direct, strict about upkeep, open to evidence.", vi: "Thực tế, thẳng thắn, khắt khe chuyện giữ nhà, nhưng chịu nghe bằng chứng." } },
  { id: ZHANG, name: "张先生", title: { zh: "房产中介", en: "real-estate agent", vi: "môi giới nhà đất" }, style: { en: "Smooth Haidian agent; quick with listings, slower with fees.", vi: "Môi giới Hải Điến khéo nói; nhanh khi giới thiệu nhà, chậm khi nói phí." } },
  { id: CHEN, name: "小陈", title: { zh: "室友", en: "roommate", vi: "bạn cùng phòng" }, style: { en: "Easy-going Beijinger, has lived here for years.", vi: "Người Bắc Kinh dễ tính, sống ở đây nhiều năm." } },
  { id: ANNA, name: "安娜", title: { zh: "留学生朋友", en: "fellow international student", vi: "bạn du học sinh" }, style: { en: "Close friend; peak-season hunts and scam listings.", vi: "Bạn thân; săn nhà mùa cao điểm và tin giả." } },
  { id: WUYE, name: "物业经理", title: { zh: "物业经理", en: "property manager", vi: "quản lý tòa nhà" }, style: { en: "By-the-book; heating, repairs and building rules.", vi: "Làm đúng quy trình; sưởi, sửa chữa và nội quy tòa nhà." } },
  { id: NEIGHBOR, name: "刘叔叔", title: { zh: "邻居", en: "neighbour", vi: "hàng xóm" }, style: { en: "Tired neighbour downstairs; firm but fair.", vi: "Hàng xóm tầng dưới đang mệt; cứng rắn nhưng công bằng." } },
  { id: LEGAL, name: "周老师", title: { zh: "法律援助顾问", en: "legal-aid adviser", vi: "cố vấn trợ giúp pháp lý" }, style: { en: "Calm and precise; contracts, rights and obligations.", vi: "Điềm tĩnh, chính xác; hợp đồng, quyền và nghĩa vụ." } },
  { id: OFFICE, name: "孙老师", title: { zh: "留学生办公室老师", en: "international student office coordinator", vi: "cán bộ văn phòng du học sinh" }, style: { en: "Warm orientation coordinator; registration and student support.", vi: "Cán bộ đón tân sinh viên; đăng ký tạm trú và hỗ trợ sinh viên." } },
];

export const pkuRoleById = (id: NpcId) => PKU_ROLES.find((r) => r.id === id);

/* ------------------------------------------------------------------ scenes & props */

export interface PkuProp {
  slot: string;
  word: string;
  pinyin?: string;
  en: string;
  vi: string;
  hsk: HskStage;
  /** x, y, w, h in stage units (viewBox 0 0 1200 675). */
  r: readonly [number, number, number, number];
}

export interface PkuScene {
  id: PkuBackgroundId;
  zh: string;
  en: string;
  vi: string;
  /** Outdoors (sky and trees) or a room. */
  outdoor?: boolean;
  props: PkuProp[];
}

export const STAGE_W = 1200;
export const STAGE_H = 675;

const p = (slot: string, word: string, en: string, vi: string, hsk: HskStage, r: readonly [number, number, number, number], pinyin?: string): PkuProp => ({ slot, word, en, vi, hsk, r, ...(pinyin ? { pinyin } : {}) });

/*
 * Props sit left of the speaking NPC (who stands at x 800–1120) and above y 500 (the dialogue
 * covers the bottom quarter). Rects never overlap, so a click always finds one prop.
 */
export const PKU_SCENES: PkuScene[] = [
  {
    id: "pku_campus",
    zh: "校园迎新广场",
    en: "Campus orientation courtyard",
    vi: "Sân đón tân sinh viên",
    outdoor: true,
    props: [
      p("gate", "校门", "campus gate", "cổng trường", 4, [30, 70, 330, 250]),
      p("banner", "横幅", "banner", "băng rôn", 6, [384, 34, 390, 60]),
      p("board", "租房信息栏", "housing notice board", "bảng tin cho thuê nhà", 5, [384, 118, 210, 180]),
      p("map", "校园地图", "campus map", "bản đồ trường", 3, [612, 124, 160, 170]),
      p("bike", "自行车", "bicycle", "xe đạp", 3, [40, 340, 200, 140]),
      p("desk", "咨询台", "information desk", "bàn tư vấn", 5, [262, 352, 300, 128]),
      p("handbook", "留学生手册", "international student handbook", "sổ tay du học sinh", 5, [586, 362, 150, 118]),
    ],
  },
  {
    id: "pku_guestroom",
    zh: "校内招待所房间",
    en: "Campus guesthouse room",
    vi: "Phòng nhà khách trong trường",
    props: [
      p("laptop", "笔记本电脑", "laptop", "máy tính xách tay", 4, [70, 140, 340, 240]),
      p("lamp", "台灯", "desk lamp", "đèn bàn", 4, [430, 120, 110, 170]),
      p("phone", "手机", "mobile phone", "điện thoại", 2, [440, 310, 96, 150]),
      p("suitcase", "行李箱", "suitcase", "vali", 4, [580, 230, 170, 250]),
      p("card", "校园卡", "campus card", "thẻ sinh viên", 4, [80, 400, 140, 72]),
      p("notes", "笔记本", "notebook", "sổ ghi chép", 3, [240, 400, 170, 72]),
    ],
  },
  {
    id: "pku_weigongcun",
    zh: "魏公村老小区",
    en: "Weigongcun walk-up flat",
    vi: "Căn hộ khu cũ Ngụy Công Thôn",
    props: [
      p("ac", "空调", "air conditioner", "máy điều hòa", 2, [50, 56, 250, 84]),
      p("receipt", "押金收据", "deposit receipt", "biên lai tiền cọc", 5, [330, 200, 120, 96]),
      p("keys", "钥匙", "key", "chìa khóa", 3, [470, 200, 84, 88]),
      p("radiator", "暖气片", "radiator", "lò sưởi", 5, [40, 330, 230, 130]),
      p("desk", "书桌", "desk", "bàn học", 3, [290, 330, 280, 150]),
      p("router", "路由器", "Wi-Fi router", "bộ phát Wi-Fi", 5, [600, 222, 150, 56]),
      p("washer", "洗衣机", "washing machine", "máy giặt", 3, [600, 286, 160, 194]),
    ],
  },
  {
    id: "pku_shared",
    zh: "合租公寓客厅",
    en: "Shared flat: living room and kitchen",
    vi: "Căn hộ ở ghép: phòng khách và bếp",
    props: [
      p("fridge", "冰箱", "fridge", "tủ lạnh", 3, [36, 120, 150, 340]),
      p("meter", "水电表", "water and electricity meters", "đồng hồ điện nước", 5, [206, 56, 160, 130]),
      p("rota", "值日表", "cleaning rota", "bảng trực nhật", 5, [386, 56, 150, 160]),
      p("agreement", "合租协议", "roommate agreement", "thỏa thuận ở ghép", 6, [556, 70, 200, 130]),
      p("stove", "灶台", "stove, cooktop", "bếp nấu", 6, [206, 270, 200, 130]),
      p("sink", "水池", "sink", "bồn rửa", 5, [420, 270, 150, 130]),
      p("sofa", "沙发", "sofa", "ghế sofa", 4, [580, 330, 200, 150]),
    ],
  },
  {
    id: "pku_agency",
    zh: "中关村租房中介",
    en: "Zhongguancun letting agency",
    vi: "Văn phòng môi giới Trung Quan Thôn",
    props: [
      p("screen", "房源展示屏", "listings display", "màn hình giới thiệu nhà", 6, [40, 56, 300, 200]),
      p("metro", "地铁线路图", "metro map", "sơ đồ tàu điện ngầm", 5, [360, 56, 230, 170]),
      p("photo", "样板间照片", "show-flat photo", "ảnh căn hộ mẫu", 6, [606, 70, 170, 140]),
      p("contract", "租赁合同", "lease contract", "hợp đồng thuê nhà", 5, [70, 330, 190, 130]),
      p("calc", "计算器", "calculator", "máy tính bỏ túi", 4, [276, 350, 110, 110]),
      p("computer", "电脑", "computer", "máy tính", 1, [400, 280, 190, 180]),
      p("card", "名片", "business card", "danh thiếp", 5, [606, 390, 140, 70]),
    ],
  },
  {
    id: "pku_studio",
    zh: "中关村单间",
    en: "Zhongguancun private room",
    vi: "Phòng riêng ở Trung Quan Thôn",
    props: [
      p("meter", "水电表", "water and electricity meters", "đồng hồ điện nước", 5, [40, 70, 130, 130]),
      p("keys", "钥匙", "key", "chìa khóa", 3, [190, 110, 80, 80]),
      p("radiator", "暖气片", "radiator", "lò sưởi", 5, [300, 222, 240, 92]),
      p("desk", "书桌", "desk", "bàn học", 3, [40, 320, 240, 150]),
      p("bed", "床", "bed", "giường", 2, [290, 340, 270, 130]),
      p("door", "房门", "door of the room", "cửa phòng", 4, [580, 60, 170, 410]),
    ],
  },
  {
    id: "pku_property",
    zh: "物业办公室",
    en: "Property office and boiler room",
    vi: "Văn phòng quản lý tòa nhà và phòng nồi hơi",
    props: [
      p("pipe", "暖气管道", "heating pipes", "đường ống sưởi", 6, [270, 30, 500, 54]),
      p("boiler", "锅炉", "boiler", "nồi hơi", 6, [30, 150, 220, 310]),
      p("thermo", "温度计", "thermometer", "nhiệt kế", 4, [270, 110, 90, 150]),
      p("notice", "供暖通知", "heating notice", "thông báo sưởi ấm", 6, [376, 104, 190, 160]),
      p("keybox", "钥匙柜", "key cabinet", "tủ chìa khóa", 5, [590, 104, 170, 180]),
      p("form", "报修单", "repair request form", "phiếu báo sửa chữa", 5, [290, 350, 170, 110]),
      p("register", "临时住宿登记表", "temporary residence registration form", "phiếu đăng ký tạm trú", 6, [480, 350, 180, 110]),
    ],
  },
  {
    id: "pku_legal",
    zh: "北大法律援助室",
    en: "PKU legal-aid room",
    vi: "Phòng trợ giúp pháp lý Bắc Đại",
    props: [
      p("shelf", "书架", "bookshelf", "giá sách", 3, [36, 60, 220, 400]),
      p("lamp", "台灯", "desk lamp", "đèn bàn", 4, [280, 170, 110, 150]),
      p("sign", "法律援助", "legal aid", "trợ giúp pháp lý", 6, [420, 70, 260, 110]),
      p("book", "法律书", "law book", "sách luật", 5, [280, 340, 130, 120]),
      p("contract", "租赁合同", "lease contract", "hợp đồng thuê nhà", 5, [430, 340, 170, 120]),
      p("form", "咨询登记表", "consultation form", "phiếu đăng ký tư vấn", 6, [616, 350, 150, 110]),
    ],
  },
  {
    id: "pku_forum",
    zh: "学生论坛大厅",
    en: "Student forum hall",
    vi: "Hội trường diễn đàn sinh viên",
    props: [
      p("screen", "投影屏幕", "projection screen", "màn chiếu", 5, [50, 40, 410, 230]),
      p("poster", "临时住宿登记表", "temporary residence registration form", "phiếu đăng ký tạm trú", 6, [636, 60, 140, 190]),
      p("mic", "话筒", "microphone", "micro", 4, [500, 180, 70, 70]),
      p("podium", "讲台", "lectern", "bục giảng", 4, [470, 258, 160, 212]),
      p("guide", "租房指南", "renting guide", "cẩm nang thuê nhà", 6, [60, 320, 170, 140]),
      p("box", "意见箱", "suggestion box", "hộp góp ý", 5, [250, 340, 140, 130]),
    ],
  },
];

export const pkuSceneById = (id: PkuBackgroundId) => PKU_SCENES.find((s) => s.id === id)!;
export const isPkuScene = (id: string): id is PkuBackgroundId => id.startsWith("pku_");

/** Stage slots in percent (the shared HOTSPOT_SLOTS shape). */
export const PKU_SLOTS: Record<PkuBackgroundId, Record<string, { x: number; y: number; w: number; h: number }>> = Object.fromEntries(
  PKU_SCENES.map((s) => [
    s.id,
    Object.fromEntries(s.props.map((pr) => [pr.slot, { x: +((pr.r[0] / STAGE_W) * 100).toFixed(2), y: +((pr.r[1] / STAGE_H) * 100).toFixed(2), w: +((pr.r[2] / STAGE_W) * 100).toFixed(2), h: +((pr.r[3] / STAGE_H) * 100).toFixed(2) }])),
  ]),
) as Record<PkuBackgroundId, Record<string, { x: number; y: number; w: number; h: number }>>;

/** Walls, floors, windows and sky: still a word on click, never a hover target. */
export const PKU_SURFACES = {
  wall: { word: "墙", en: "wall", vi: "bức tường", hsk: 3 as HskStage },
  floor: { word: "地板", en: "floor", vi: "sàn nhà", hsk: 4 as HskStage },
  window: { word: "窗户", en: "window", vi: "cửa sổ", hsk: 3 as HskStage },
  sky: { word: "天空", en: "sky", vi: "bầu trời", hsk: 4 as HskStage },
  ground: { word: "地面", en: "ground", vi: "mặt đất", hsk: 5 as HskStage },
  tree: { word: "柳树", en: "willow tree", vi: "cây liễu", hsk: 6 as HskStage },
};

/* ------------------------------------------------------------------ glossary */

/** Rental words used as hotspots or widget labels beyond the props themselves. */
const EXTRA: Glossary = {
  租房: ["rent a place", "thuê nhà", 4],
  房东: ["landlord", "chủ nhà", 5],
  押金: ["deposit", "tiền đặt cọc", 6],
  中介费: ["agency fee", "phí môi giới", 6],
  押一付三: ["one month's deposit plus three months' rent up front", "cọc một tháng, trả trước ba tháng", 6, "yā yī fù sān"],
  水电费: ["water and electricity bill", "tiền điện nước", 5],
  供暖费: ["heating fee", "phí sưởi ấm", 6],
  物业费: ["property management fee", "phí quản lý", 6],
  合租: ["share a flat", "ở ghép", 6],
  整租: ["rent a whole flat", "thuê nguyên căn", 6],
  单间: ["private room", "phòng riêng", 5],
  定金: ["holding deposit", "tiền giữ chỗ", 6],
  自然损耗: ["normal wear and tear", "hao mòn tự nhiên", 7],
  提前退租: ["end the lease early", "trả nhà trước hạn", 6],
};

export const PKU_GLOSSARY: Glossary = {
  ...EXTRA,
  ...Object.fromEntries(PKU_SCENES.flatMap((s) => s.props.map((pr) => [pr.word, (pr.pinyin ? [pr.en, pr.vi, pr.hsk, pr.pinyin] : [pr.en, pr.vi, pr.hsk]) as Glossary[string]]))),
};

/** Hotspot specs for a scene: H("pku_campus", "gate", "map") → ["gate:校门", "map:校园地图"]. */
export function H(bg: PkuBackgroundId, ...slots: string[]): string[] {
  const scene = pkuSceneById(bg);
  return slots.map((slot) => {
    const pr = scene.props.find((x) => x.slot === slot);
    if (!pr) throw new Error(`pku scene ${bg} has no prop "${slot}"`);
    return `${slot}:${pr.word}`;
  });
}

/* ------------------------------------------------------------------ widget data (illustrative) */

type T3 = { zh: string; en: string; vi: string };
const t = (zh: string, en: string, vi: string): T3 => ({ zh, en, vi });
type D2 = { en: string; vi: string };
const d = (en: string, vi: string): D2 => ({ en, vi });

/** The four platforms, named only (our own neutral cards; no real UI or logos). */
export const PLATFORMS: Array<{ id: string; zh: string; en: string }> = [
  { id: "beike", zh: "贝壳找房", en: "Beike" },
  { id: "lianjia", zh: "链家", en: "Lianjia" },
  { id: "ziroom", zh: "自如", en: "Ziroom" },
  { id: "58", zh: "58同城", en: "58.com" },
];

export interface Listing {
  id: string;
  platform: string;
  area: PkuNeighborhood | "Huilongguan";
  title: T3;
  /** 整租 / 合租 / 单间 */
  kind: "整租" | "合租" | "单间";
  rent: number;
  m2: number;
  /** Walk to the nearest metro, minutes. */
  walk: number;
  line: string;
  /** Red flags (a fake low-price ad). */
  flags?: T3[];
  /** Which widget modes show this card. */
  modes: string[];
}

/** Simulated listings (illustrative rents in CNY per month, 2026). */
export const LISTINGS: Listing[] = [
  { id: "wgc_room", platform: "beike", area: "Weigongcun", title: t("魏公村 两居室 朝南单间", "Weigongcun 2-bed, south-facing room", "Ngụy Công Thôn, 2 phòng ngủ, phòng hướng nam"), kind: "合租", rent: 3600, m2: 14, walk: 6, line: "4号线", modes: ["first"] },
  { id: "wdk_room", platform: "lianjia", area: "Wudaokou", title: t("五道口 三居室 合租次卧", "Wudaokou 3-bed, second bedroom", "Ngũ Đạo Khẩu, 3 phòng ngủ, phòng phụ"), kind: "合租", rent: 3900, m2: 12, walk: 4, line: "13号线", modes: ["first", "peak"] },
  { id: "hlg_room", platform: "58", area: "Huilongguan", title: t("回龙观 一居室 整租", "Huilongguan 1-bed, whole flat", "Hồi Long Quán, 1 phòng ngủ, nguyên căn"), kind: "整租", rent: 3300, m2: 38, walk: 15, line: "13号线", modes: ["first"] },
  { id: "zgc_studio", platform: "ziroom", area: "Zhongguancun", title: t("中关村 精装单间 独立卫浴", "Zhongguancun furnished room, own bathroom", "Trung Quan Thôn, phòng riêng có WC riêng"), kind: "单间", rent: 4600, m2: 18, walk: 5, line: "4号线", modes: ["studio"] },
  { id: "hdhz_room", platform: "beike", area: "Haidian Huangzhuang", title: t("海淀黄庄 单间 近地铁", "Haidian Huangzhuang room near the metro", "Hải Điến Hoàng Trang, phòng gần tàu điện"), kind: "单间", rent: 4900, m2: 16, walk: 3, line: "4号线 / 10号线", modes: ["studio", "peak"] },
  { id: "ymy_room", platform: "lianjia", area: "Yuanmingyuan", title: t("圆明园 老小区 单间", "Yuanmingyuan older compound, private room", "Viên Minh Viên, khu cũ, phòng riêng"), kind: "单间", rent: 3700, m2: 15, walk: 9, line: "4号线", modes: ["studio", "peak"] },
  {
    id: "fake_zgc",
    platform: "58",
    area: "Zhongguancun",
    title: t("中关村 豪华一居 拎包入住 仅限今天", "Zhongguancun luxury 1-bed, move in today only", "Trung Quan Thôn, căn 1 phòng sang trọng, chỉ hôm nay"),
    kind: "整租",
    rent: 1800,
    m2: 55,
    walk: 2,
    line: "4号线",
    flags: [
      t("价格只有附近的三分之一", "A third of the rent nearby", "Giá chỉ bằng một phần ba khu xung quanh"),
      t("要求先交2000元定金才能看房", "Wants a ¥2,000 holding deposit before a viewing", "Đòi đặt cọc 2.000 tệ trước khi xem nhà"),
      t("照片是酒店样板间，没有房产证信息", "Photos are a hotel show room; no ownership details", "Ảnh là phòng mẫu khách sạn, không có thông tin sổ đỏ"),
    ],
    modes: ["scam"],
  },
  { id: "wdk_real", platform: "beike", area: "Wudaokou", title: t("五道口 两居室 合租主卧", "Wudaokou 2-bed, master bedroom", "Ngũ Đạo Khẩu, 2 phòng ngủ, phòng chính"), kind: "合租", rent: 4300, m2: 16, walk: 6, line: "13号线", modes: ["scam"] },
  { id: "wgc_real", platform: "ziroom", area: "Weigongcun", title: t("魏公村 单间 可短租", "Weigongcun room, short lets possible", "Ngụy Công Thôn, phòng riêng, cho thuê ngắn hạn"), kind: "单间", rent: 4100, m2: 13, walk: 7, line: "4号线", modes: ["scam"] },
];

export interface Clause {
  id: string;
  title: T3;
  text: string;
  explain: D2;
  /** An unfair clause the learner should flag. */
  unfair?: boolean;
}

/** Lease clauses (illustrative wording, not a legal template). */
export const CLAUSES: Record<"basic" | "terminate", Clause[]> = {
  basic: [
    { id: "pay", title: t("付款方式", "Payment", "Thanh toán"), text: "租金按押一付三支付，押金为一个月租金，乙方每三个月付一次房租。", explain: d("One month's deposit; rent is paid three months at a time.", "Cọc một tháng; tiền nhà trả ba tháng một lần.") },
    { id: "term", title: t("租期", "Lease term", "Thời hạn thuê"), text: "租期一年，自2026年9月1日起至2027年8月31日止。", explain: d("A one-year lease, 1 Sept 2026 to 31 Aug 2027.", "Thuê một năm, từ 1/9/2026 đến 31/8/2027.") },
    { id: "early", title: t("提前退租", "Ending early", "Trả nhà trước hạn"), text: "乙方提前退租，押金不退，并须另付三个月租金作为违约金。", explain: d("Unfair: losing the deposit AND three months' rent is far beyond a usual penalty (often the deposit or one month).", "Không công bằng: mất cọc LẠI phải trả thêm ba tháng tiền nhà là quá mức phạt thông thường (thường là tiền cọc hoặc một tháng)."), unfair: true },
    { id: "wear", title: t("自然损耗", "Wear and tear", "Hao mòn tự nhiên"), text: "房屋及家具的正常使用损耗由甲方负责，人为损坏由乙方赔偿。", explain: d("Normal wear is the landlord's; damage you cause is yours.", "Hao mòn bình thường do chủ nhà chịu; hư hỏng do mình gây ra thì mình bồi thường.") },
    { id: "reg", title: t("住宿登记", "Registration", "Đăng ký tạm trú"), text: "乙方入住后24小时内到派出所办理临时住宿登记，甲方提供房产证明。", explain: d("Register at the police station within 24 hours; the landlord provides ownership papers.", "Đăng ký tạm trú ở đồn công an trong 24 giờ; chủ nhà cung cấp giấy tờ nhà.") },
  ],
  terminate: [
    { id: "term", title: t("合同期限", "Contract term", "Thời hạn hợp đồng"), text: "租期两年，自2027年9月1日起至2029年8月31日止。", explain: d("Two years; the lease is still running.", "Hai năm; hợp đồng vẫn còn hiệu lực.") },
    { id: "sell", title: t("出售房屋", "Sale of the flat", "Bán nhà"), text: "租赁期间甲方出售房屋，应提前三个月书面通知乙方，乙方在同等条件下有优先购买权。", explain: d("A sale needs three months' written notice; the sale alone does not end the lease.", "Bán nhà phải báo trước ba tháng bằng văn bản; việc bán nhà tự nó không chấm dứt hợp đồng.") },
    { id: "breach", title: t("违约责任", "Breach", "Trách nhiệm vi phạm"), text: "任何一方单方面解除合同，应向对方支付一个月租金作为违约金，并退还押金。", explain: d("Whoever ends it alone pays one month's rent and the deposit comes back.", "Bên nào đơn phương chấm dứt phải trả một tháng tiền nhà, tiền cọc được hoàn lại.") },
    { id: "anytime", title: t("补充条款", "Added clause", "Điều khoản bổ sung"), text: "甲方可随时收回房屋，乙方须在七日内搬离，不得要求任何补偿。", explain: d("Unfair: a handwritten add-on that lets the landlord take the flat back anytime with no compensation contradicts the breach clause. Ask for it to be struck out.", "Không công bằng: điều khoản viết tay cho phép chủ nhà lấy lại nhà bất cứ lúc nào không bồi thường, mâu thuẫn với điều khoản vi phạm. Yêu cầu gạch bỏ."), unfair: true },
    { id: "deposit", title: t("押金退还", "Deposit return", "Hoàn cọc"), text: "合同终止、房屋验收无误后七日内，甲方退还全部押金。", explain: d("Deposit back within seven days of a clean handover.", "Hoàn toàn bộ cọc trong bảy ngày sau khi bàn giao không có vấn đề.") },
  ],
};

export interface PhotoSpot {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** Where it sits on the little room plan (percent). */
  at: readonly [number, number];
}

/** What to photograph on move-in day. */
export const PHOTO_SPOTS: PhotoSpot[] = [
  { id: "desk", zh: "书桌划痕", en: "Desk scratches", vi: "Vết xước bàn học", at: [18, 62] },
  { id: "floor", zh: "地板痕迹", en: "Floor marks", vi: "Vết trên sàn", at: [48, 80] },
  { id: "wall", zh: "墙面污渍", en: "Wall stain", vi: "Vết bẩn trên tường", at: [70, 24] },
  { id: "water", zh: "水表读数", en: "Water meter reading", vi: "Chỉ số đồng hồ nước", at: [6, 12] },
  { id: "power", zh: "电表读数", en: "Electricity meter reading", vi: "Chỉ số đồng hồ điện", at: [6, 30] },
];

/** The landlord's move-out claims (HSK 5): the photo that answers each, or none. */
export const DAMAGE_CLAIMS: Array<{ id: string; zh: string; en: string; vi: string; photo: string | null; cost: number }> = [
  { id: "desk", zh: "书桌上有划痕", en: "Scratches on the desk", vi: "Bàn học có vết xước", photo: "desk", cost: 300 },
  { id: "floor", zh: "地板有痕迹", en: "Marks on the floor", vi: "Sàn có vết", photo: "floor", cost: 500 },
  { id: "wall", zh: "墙上有污渍", en: "A stain on the wall", vi: "Tường có vết bẩn", photo: "wall", cost: 200 },
  { id: "curtain", zh: "窗帘破了一个洞", en: "A hole in the curtain", vi: "Rèm cửa bị thủng một lỗ", photo: null, cost: 150 },
];

export interface BillLine {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** Quantity × unit price, as written on the bill. */
  qty: number;
  unit: string;
  price: number;
  /** What the bill charges. */
  billed: number;
  /** The mistake, when this line is wrong. */
  wrong?: D2;
}

/** One month's bill for the shared flat (illustrative Beijing residential rates). */
export const BILL: BillLine[] = [
  { id: "water", zh: "水费", en: "Water", vi: "Tiền nước", qty: 9, unit: "吨", price: 5, billed: 45 },
  { id: "power", zh: "电费", en: "Electricity", vi: "Tiền điện", qty: 420, unit: "度", price: 0.5, billed: 210 },
  { id: "heat", zh: "供暖费", en: "Heating", vi: "Phí sưởi", qty: 80, unit: "平米", price: 1.2, billed: 192, wrong: d("80 m² × 1.2 = 96, not 192: the heating fee was counted twice.", "80 m² × 1,2 = 96 chứ không phải 192: phí sưởi bị tính hai lần.") },
  { id: "mgmt", zh: "物业费", en: "Property fee", vi: "Phí quản lý", qty: 80, unit: "平米", price: 1.5, billed: 120 },
  { id: "net", zh: "网费", en: "Internet", vi: "Tiền mạng", qty: 1, unit: "月", price: 100, billed: 100 },
];

/** Bedrooms of the shared flat, for the 费用分摊 split. */
export const ROOMS_SPLIT: Array<{ who: string; m2: number }> = [
  { who: "小林", m2: 14 },
  { who: "小陈", m2: 16 },
  { who: "安娜", m2: 10 },
];

export interface AreaRow {
  area: PkuNeighborhood | "Huilongguan";
  zh: string;
  /** Typical private room, CNY / month (illustrative). */
  rent: number;
  /** Door-to-door minutes to PKU's east gate. */
  commute: number;
  /** Metro / bus per month. */
  fare: number;
  /** Hidden costs (heating, insulation, older wiring…) per month. */
  hidden: number;
  note: D2;
}

export const AREAS: AreaRow[] = [
  { area: "Wudaokou", zh: "五道口", rent: 4000, commute: 20, fare: 60, hidden: 80, note: d("Student hub, Line 13, lively and noisy.", "Khu sinh viên, tuyến 13, sôi động và ồn.") },
  { area: "Zhongguancun", zh: "中关村", rent: 4600, commute: 15, fare: 40, hidden: 60, note: d("Tech district, newer buildings, highest rent.", "Khu công nghệ, nhà mới hơn, giá cao nhất.") },
  { area: "Weigongcun", zh: "魏公村", rent: 3700, commute: 25, fare: 60, hidden: 150, note: d("Quiet walk-ups near Line 4; older heating.", "Nhà cũ yên tĩnh gần tuyến 4; hệ thống sưởi cũ.") },
  { area: "Yuanmingyuan", zh: "圆明园", rent: 3500, commute: 18, fare: 40, hidden: 120, note: d("Next to the old summer palace, fewer listings.", "Cạnh Viên Minh Viên, ít nhà cho thuê.") },
  { area: "Haidian Huangzhuang", zh: "海淀黄庄", rent: 4800, commute: 12, fare: 40, hidden: 60, note: d("Line 4 / Line 10 interchange, busy and convenient.", "Ga đổi tuyến 4 / 10, đông đúc và tiện.") },
  { area: "Huilongguan", zh: "回龙观", rent: 2400, commute: 60, fare: 160, hidden: 250, note: d("Outer suburb: cheap rent, long commute, poor insulation.", "Ngoại ô: rẻ, đi lại lâu, cách nhiệt kém.") },
];

/** Hourly value of a student's time used in the matrix (illustrative: about a tutoring hour). */
export const TIME_VALUE = 50;
/** School days a month for the commute total. */
export const SCHOOL_DAYS = 22;

/** Total monthly cost of an area: rent + fares + hidden costs + commute time valued at TIME_VALUE. */
export function monthlyCost(a: AreaRow, timeWeight = 1): number {
  const hours = (a.commute * 2 * SCHOOL_DAYS) / 60;
  return Math.round(a.rent + a.fare + a.hidden + hours * TIME_VALUE * timeWeight);
}
