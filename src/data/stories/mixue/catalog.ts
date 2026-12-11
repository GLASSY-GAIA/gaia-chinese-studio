import type { Glossary } from "@/data/story/author";
import type { HskStage, MixueZoneId, NpcId } from "@/types/story";

/*
 * 蜜雪冰城 (Mixue) world: the four environments, where every prop sits on the 1200 × 675 stage, the
 * illustrative product catalog, the simulated promotions and the branch record.
 *
 * Prices and promotions are ILLUSTRATIVE teaching data for a fictional branch. They are typed with
 * the branch/product schema (source + verificationDate: null) so the UI can say so, and nothing is
 * shown as a confirmed real-world price, kiosk or permanent promotion.
 *
 * Every rectangle here is used twice: the art draws the prop inside it (MixueArt.tsx) and the
 * hotspot hit-target starts from it, so the click area matches the drawing.
 */

export const SCENE_W = 1200;
export const SCENE_H = 675;

export type Rect = { x: number; y: number; w: number; h: number };

/** Scene units → % of the stage (what SceneHotspot.bounds uses). */
export const pct = (r: Rect) => ({ x: (r.x / SCENE_W) * 100, y: (r.y / SCENE_H) * 100, w: (r.w / SCENE_W) * 100, h: (r.h / SCENE_H) * 100 });

/* ------------------------------------------------------------------ environments */

export interface MixueZone {
  id: MixueZoneId;
  zh: string;
  pinyin: string;
  en: string;
  vi: string;
  emoji: string;
  letter: "A" | "B" | "C" | "D";
}

export const MIXUE_ZONES: MixueZone[] = [
  { id: "mx_outside", letter: "A", zh: "蜜雪冰城门店外", pinyin: "Mìxuě Bīngchéng méndiàn wài", en: "Outside the Mixue store", vi: "Bên ngoài cửa hàng Mixue", emoji: "🏙️" },
  { id: "mx_inside", letter: "B", zh: "蜜雪冰城门店内", pinyin: "Mìxuě Bīngchéng méndiàn nèi", en: "Inside the Mixue store", vi: "Bên trong cửa hàng Mixue", emoji: "🍦" },
  { id: "mx_counter", letter: "C", zh: "点单台", pinyin: "diǎndān tái", en: "Ordering counter", vi: "Quầy gọi món", emoji: "🧾" },
  { id: "mx_pickup", letter: "D", zh: "取餐台", pinyin: "qǔcān tái", en: "Pickup counter", vi: "Quầy lấy đồ", emoji: "🥤" },
];

export const isMixueZoneId = (id: string): id is MixueZoneId => id.startsWith("mx_");
export const mixueZoneById = (id: MixueZoneId) => MIXUE_ZONES.find((z) => z.id === id)!;

/* ------------------------------------------------------------------ props */

export type MixueArtKind =
  | "sign"
  | "lightbox"
  | "door"
  | "snow_king"
  | "poster"
  | "rider"
  | "menu_board"
  | "softserve"
  | "shaker"
  | "ice_bin"
  | "lemons"
  | "cup_stack"
  | "sealer"
  | "pickup_shelf"
  | "price_card"
  | "promo_tent"
  | "cone"
  | "register"
  | "qr"
  | "receipt"
  | "queue_sign"
  | "pickup_screen"
  | "cup"
  | "label"
  | "bag"
  | "straws";

export interface MixueProp {
  /** Prop id (unique within the environment): the <g data-prop-id> and the hotspot slot. */
  slot: string;
  rect: Rect;
  art: MixueArtKind;
  /** The word the prop teaches when an event doesn't put another word on it. */
  word: string;
}

const p = (slot: string, x: number, y: number, w: number, h: number, art: MixueArtKind, word: string): MixueProp => ({ slot, rect: { x, y, w, h }, art, word });

/**
 * Props per environment. Everything stays left of the NPC (x < 790), above the dialogue (y < 505),
 * and below the HUD band (y ≥ 36). Rectangles never overlap inside an environment
 * (tests/mixue-story.test.ts checks it, and auditStageHitboxes re-checks the drawn silhouettes).
 */
export const MIXUE_PROPS: Record<MixueZoneId, MixueProp[]> = {
  mx_outside: [
    p("sign", 40, 40, 540, 80, "sign", "蜜雪冰城"),
    p("lightbox", 40, 140, 150, 196, "lightbox", "菜单灯箱"),
    p("door", 206, 140, 172, 312, "door", "门口"),
    p("snow_king", 392, 184, 136, 276, "snow_king", "雪王"),
    p("poster", 40, 352, 150, 136, "poster", "活动海报"),
    p("rider", 548, 268, 236, 226, "rider", "外卖骑手"),
  ],
  mx_inside: [
    p("menu", 40, 40, 450, 132, "menu_board", "菜单"),
    p("softserve", 516, 56, 150, 236, "softserve", "冰淇淋机"),
    p("shaker", 680, 160, 100, 132, "shaker", "雪克杯"),
    p("ice", 40, 196, 140, 112, "ice_bin", "冰块"),
    p("lemons", 192, 206, 130, 102, "lemons", "柠檬"),
    p("cups", 334, 190, 116, 118, "cup_stack", "杯子"),
    p("sealer", 40, 332, 150, 156, "sealer", "封口机"),
    p("pickup_shelf", 520, 316, 262, 170, "pickup_shelf", "取餐区"),
  ],
  mx_counter: [
    p("menu", 40, 40, 430, 150, "menu_board", "菜单"),
    p("price", 486, 56, 140, 118, "price_card", "价格"),
    p("promo", 640, 46, 140, 172, "promo_tent", "优惠"),
    p("cone", 40, 222, 104, 176, "cone", "甜筒"),
    p("register", 160, 246, 170, 150, "register", "收银机"),
    p("qr", 344, 242, 112, 156, "qr", "付款码"),
    p("receipt", 470, 262, 108, 132, "receipt", "小票"),
    p("queue", 600, 250, 180, 236, "queue_sign", "排队"),
  ],
  mx_pickup: [
    p("screen", 40, 40, 400, 150, "pickup_screen", "取餐号"),
    p("cone", 40, 232, 92, 180, "cone", "甜筒"),
    p("lemonade", 144, 232, 92, 180, "cup", "冰鲜柠檬水"),
    p("fruittea", 248, 232, 92, 180, "cup", "果茶"),
    p("milktea", 352, 232, 92, 180, "cup", "珍珠奶茶"),
    p("label", 460, 252, 104, 120, "label", "杯贴"),
    p("bag", 580, 220, 120, 190, "bag", "打包袋"),
    p("straws", 714, 236, 66, 170, "straws", "吸管"),
  ],
};

/** Hotspot slots (% of the stage) for scenes.ts: the same rectangles the art uses. */
export const MIXUE_SLOTS: Record<MixueZoneId, Record<string, { x: number; y: number; w: number; h: number }>> = Object.fromEntries(
  Object.entries(MIXUE_PROPS).map(([zone, props]) => [zone, Object.fromEntries(props.map((pr) => [pr.slot, pct(pr.rect)]))]),
) as Record<MixueZoneId, Record<string, { x: number; y: number; w: number; h: number }>>;

export const mixuePropAt = (zone: MixueZoneId, slot: string) => MIXUE_PROPS[zone].find((pr) => pr.slot === slot);

/** Where the speaking NPC stands (scene units): x 796–1141, waist at the bottom edge. */
export const MIXUE_NPC_RECT: Rect = { x: 812, y: 150, w: 316, h: 525 };

/* ------------------------------------------------------------------ surfaces */

type SurfaceWord = readonly [word: string, en: string, vi: string, hsk: HskStage];
export interface MixueSurface {
  rect: Rect;
  word: SurfaceWord;
}

const S = {
  sky: ["天空", "sky", "bầu trời", 5],
  street: ["街道", "street", "đường phố", 4],
  pavement: ["人行道", "pavement, sidewalk", "vỉa hè", 6],
  campus: ["校园", "campus", "khuôn viên trường", 4],
  tree: ["树", "tree", "cái cây", 3],
  wall: ["墙", "wall", "bức tường", 3],
  floor: ["地板", "floor", "sàn nhà", 4],
  ceiling: ["天花板", "ceiling", "trần nhà", 6],
  lamp: ["灯", "light, lamp", "đèn", 3],
  counter: ["柜台", "counter", "quầy", 5],
  window: ["窗户", "window", "cửa sổ", 3],
  tile: ["瓷砖", "tile", "gạch men", 7],
  awning: ["遮阳棚", "sun awning", "mái che nắng", 7],
} as const satisfies Record<string, SurfaceWord>;

const s = (x: number, y: number, w: number, h: number, word: SurfaceWord): MixueSurface => ({ rect: { x, y, w, h }, word });

/**
 * Everything that isn't a prop or the NPC still teaches a word: checked in order, first hit wins;
 * below the floor line it is the floor (地板 / 人行道), above it the wall (墙 / 天空).
 */
export const MIXUE_SURFACES: Record<MixueZoneId, { floorY: number; floor: SurfaceWord; wall: SurfaceWord; zones: MixueSurface[] }> = {
  mx_outside: {
    floorY: 460,
    floor: S.pavement,
    wall: S.wall,
    zones: [s(0, 0, 1200, 36, S.sky), s(600, 0, 600, 260, S.campus), s(0, 120, 600, 20, S.awning), s(0, 560, 1200, 115, S.street)],
  },
  mx_inside: { floorY: 500, floor: S.floor, wall: S.wall, zones: [s(0, 0, 1200, 30, S.lamp), s(0, 300, 800, 200, S.counter)] },
  mx_counter: { floorY: 500, floor: S.floor, wall: S.wall, zones: [s(0, 0, 1200, 30, S.lamp), s(0, 396, 800, 104, S.counter)] },
  mx_pickup: { floorY: 500, floor: S.floor, wall: S.tile, zones: [s(0, 0, 1200, 30, S.lamp), s(0, 410, 800, 90, S.counter), s(800, 40, 400, 200, S.window)] },
};

/** The surface word at a point (scene units). */
export function mixueSurfaceAt(zone: MixueZoneId, x: number, y: number): SurfaceWord {
  const map = MIXUE_SURFACES[zone];
  const hit = map.zones.find((z) => x >= z.rect.x && x <= z.rect.x + z.rect.w && y >= z.rect.y && y <= z.rect.y + z.rect.h);
  return hit ? hit.word : y >= map.floorY ? map.floor : map.wall;
}

/* ------------------------------------------------------------------ products */

export type MixueCategory = "icecream" | "lemonade" | "fruittea" | "milktea" | "seasonal";
export type IceLevel = "冰的" | "少冰" | "去冰" | "常温" | "热的";
export type Sweetness = "正常糖" | "少糖" | "不加糖";
export type Topping = "珍珠" | "椰果" | "奶盖";

/** One product record, in the branch/product schema the spec asks for. */
export interface MixueProduct {
  id: string;
  brand: "Mixue / 蜜雪冰城";
  productName: string;
  pinyin: string;
  en: string;
  vi: string;
  category: MixueCategory;
  hsk: HskStage;
  ingredients: string[];
  /** What can be changed on this product (empty = nothing). */
  customization: { ice?: IceLevel[]; sweet?: Sweetness[]; toppings?: Topping[] };
  /** Illustrative CNY price (never shown as a real current price). */
  price: number;
  /** Promotion ids this product is eligible for. */
  promotion: string[];
  /** Cup / cone drawing. */
  look: "cone" | "sundae" | "lemon" | "passion" | "tea" | "milktea" | "peach";
  source: string;
  verificationDate: string | null;
}

const SIM = "simulated teaching data (product types modelled on Mixue's public menu categories; prices and offers invented)";

const prod = (
  id: string,
  productName: string,
  pinyin: string,
  en: string,
  vi: string,
  category: MixueCategory,
  hsk: HskStage,
  price: number,
  look: MixueProduct["look"],
  ingredients: string[],
  customization: MixueProduct["customization"],
  promotion: string[],
): MixueProduct => ({ id, brand: "Mixue / 蜜雪冰城", productName, pinyin, en, vi, category, hsk, price, look, ingredients, customization, promotion, source: SIM, verificationDate: null });

const DRINK_ICE: IceLevel[] = ["冰的", "少冰", "去冰", "常温"];
const SWEET: Sweetness[] = ["正常糖", "少糖", "不加糖"];

export const PRODUCTS: MixueProduct[] = [
  prod("cone", "甜筒", "tiántǒng", "soft-serve cone", "kem ốc quế", "icecream", 2, 2, "cone", ["牛奶", "奶油"], {}, ["cone_half", "combo"]),
  prod("sundae", "圣代", "shèngdài", "sundae", "kem ly sundae", "icecream", 4, 6, "sundae", ["冰淇淋", "果酱"], {}, ["spend20"]),
  prod("lemonade", "冰鲜柠檬水", "bīngxiān níngméngshuǐ", "fresh iced lemonade", "nước chanh tươi", "lemonade", 3, 4, "lemon", ["柠檬", "糖", "冰"], { ice: DRINK_ICE, sweet: SWEET }, ["combo", "spend20"]),
  prod("lemon_tea", "柠檬红茶", "níngméng hóngchá", "lemon black tea", "hồng trà chanh", "fruittea", 3, 5, "tea", ["红茶", "柠檬"], { ice: [...DRINK_ICE, "热的"], sweet: SWEET }, ["spend20"]),
  prod("passion", "百香果果茶", "bǎixiāngguǒ guǒchá", "passion-fruit tea", "trà chanh dây", "fruittea", 4, 7, "passion", ["百香果", "绿茶"], { ice: DRINK_ICE, sweet: ["正常糖", "少糖"], toppings: ["椰果"] }, ["spend20"]),
  prod("pearl", "珍珠奶茶", "zhēnzhū nǎichá", "bubble milk tea", "trà sữa trân châu", "milktea", 3, 7, "milktea", ["红茶", "牛奶", "珍珠"], { ice: [...DRINK_ICE, "热的"], sweet: SWEET, toppings: ["珍珠", "椰果", "奶盖"] }, ["spend20"]),
  prod("coconut_tea", "椰果奶茶", "yēguǒ nǎichá", "coconut-jelly milk tea", "trà sữa thạch dừa", "milktea", 4, 7, "milktea", ["红茶", "牛奶", "椰果"], { ice: [...DRINK_ICE, "热的"], sweet: SWEET, toppings: ["珍珠", "椰果"] }, ["spend20"]),
  prod("peach", "桃桃冰沙", "táotáo bīngshā", "peach slush (seasonal)", "đá xay đào (mùa này)", "seasonal", 5, 8, "peach", ["桃子", "冰沙"], { ice: ["冰的"], sweet: ["正常糖", "少糖"] }, ["new_coupon"]),
];

export const productById = (id: string) => PRODUCTS.find((d) => d.id === id);
export const productByName = (zh: string) => PRODUCTS.find((d) => d.productName === zh);

export const CATEGORY_LABEL: Record<MixueCategory, { zh: string; en: string; vi: string; emoji: string }> = {
  icecream: { zh: "冰淇淋", en: "Ice cream", vi: "Kem", emoji: "🍦" },
  lemonade: { zh: "冰鲜柠檬水", en: "Lemonade", vi: "Nước chanh", emoji: "🍋" },
  fruittea: { zh: "果茶", en: "Fruit tea", vi: "Trà trái cây", emoji: "🍑" },
  milktea: { zh: "奶茶", en: "Milk tea", vi: "Trà sữa", emoji: "🧋" },
  seasonal: { zh: "新品", en: "Seasonal", vi: "Món mới", emoji: "✨" },
};

/** Pinyin and glosses for the customization chips. */
export const OPTION_GLOSS: Record<string, { pinyin: string; en: string; vi: string }> = {
  冰的: { pinyin: "bīng de", en: "iced", vi: "lạnh, có đá" },
  少冰: { pinyin: "shǎo bīng", en: "less ice", vi: "ít đá" },
  去冰: { pinyin: "qù bīng", en: "no ice", vi: "không đá" },
  常温: { pinyin: "chángwēn", en: "room temperature", vi: "nhiệt độ thường" },
  热的: { pinyin: "rè de", en: "hot", vi: "nóng" },
  正常糖: { pinyin: "zhèngcháng táng", en: "normal sugar", vi: "đường bình thường" },
  少糖: { pinyin: "shǎo táng", en: "less sugar", vi: "ít đường" },
  不加糖: { pinyin: "bù jiā táng", en: "no added sugar", vi: "không thêm đường" },
  珍珠: { pinyin: "zhēnzhū", en: "tapioca pearls", vi: "trân châu" },
  椰果: { pinyin: "yēguǒ", en: "coconut jelly", vi: "thạch dừa" },
  奶盖: { pinyin: "nǎigài", en: "cream-cheese foam", vi: "kem cheese (váng sữa)" },
};

export const TOPPING_PRICE = 1;

/** One line of the order. */
export interface OrderLine {
  product: string;
  ice: IceLevel | null;
  sweet: Sweetness | null;
  toppings: Topping[];
  qty: number;
}

/** The product's defaults, nudged by what the learner usually picks. */
export function defaultLine(d: MixueProduct, pref?: { ice?: string | null; sweet?: string | null }): OrderLine {
  const ice = d.customization.ice?.length ? ((pref?.ice && d.customization.ice.includes(pref.ice as IceLevel) ? pref.ice : d.customization.ice[0]) as IceLevel) : null;
  const sweet = d.customization.sweet?.length ? ((pref?.sweet && d.customization.sweet.includes(pref.sweet as Sweetness) ? pref.sweet : d.customization.sweet[0]) as Sweetness) : null;
  return { product: d.id, ice, sweet, toppings: [], qty: 1 };
}

export const round1 = (n: number) => Math.round(n * 10) / 10;

export function linePrice(l: OrderLine): number {
  const d = productById(l.product);
  return d ? round1(d.price + l.toppings.length * TOPPING_PRICE) : 0;
}

const MEASURE: Record<MixueCategory, string> = { icecream: "支", lemonade: "杯", fruittea: "杯", milktea: "杯", seasonal: "杯" };
const ZH_NUM = ["零", "一", "两", "三", "四", "五", "六", "七", "八", "九", "十"];
export const zhNum = (n: number) => ZH_NUM[n] ?? String(n);

/** "一杯少冰少糖的冰鲜柠檬水" / "a less-ice, less-sugar fresh iced lemonade". */
export function lineText(l: OrderLine): { zh: string; en: string; vi: string } {
  const d = productById(l.product)!;
  const mods = [l.ice && l.ice !== d.customization.ice?.[0] ? l.ice : null, l.sweet && l.sweet !== "正常糖" ? l.sweet : null].filter(Boolean) as string[];
  const measure = d.category === "icecream" && d.id === "sundae" ? "个" : MEASURE[d.category];
  const top = l.toppings.length ? `加${l.toppings.join("加")}` : "";
  const zh = `${zhNum(l.qty)}${measure}${mods.length ? `${mods.join("")}的` : ""}${d.productName}${top ? `，${top}` : ""}`;
  const g = (lang: "en" | "vi") => [...mods.map((m) => OPTION_GLOSS[m][lang]), d[lang]].join(lang === "en" ? " " : ", ") + (l.toppings.length ? (lang === "en" ? ` with ${l.toppings.map((t) => OPTION_GLOSS[t].en).join(" and ")}` : ` thêm ${l.toppings.map((t) => OPTION_GLOSS[t].vi).join(" và ")}`) : "");
  return { zh, en: `${l.qty} × ${g("en")}`, vi: `${l.qty} × ${g("vi")}` };
}

/* ------------------------------------------------------------------ promotions */

export type PromoKind = "优惠券" | "满减" | "特价" | "套餐";

/** A simulated promotion with its terms (指定产品 / 活动期间 / 数量限制). */
export interface MixuePromo {
  id: string;
  kind: PromoKind;
  zh: string;
  en: string;
  vi: string;
  /** Products it applies to (empty = all except `excluded`). */
  eligible: string[];
  excluded?: string[];
  /** Spend threshold in CNY (满减). */
  minSpend?: number;
  /** Max discounted items per order (数量限制). */
  limit?: number;
  /** Hours it runs, 24 h (活动期间). */
  hours?: [number, number];
  terms: { zh: string; en: string; vi: string };
}

export const PROMOS: MixuePromo[] = [
  {
    id: "cone_half",
    kind: "特价",
    zh: "甜筒第二支半价",
    en: "Second cone half price",
    vi: "Cây kem thứ hai giảm nửa giá",
    eligible: ["cone"],
    limit: 2,
    hours: [14, 18],
    terms: { zh: "指定产品：甜筒；活动期间：每天14:00–18:00；数量限制：每单限两支。", en: "Eligible: cones only · Runs daily 14:00–18:00 · Limit: 2 cones per order.", vi: "Áp dụng: chỉ kem ốc quế · Thời gian: 14:00–18:00 mỗi ngày · Giới hạn: 2 cây mỗi đơn." },
  },
  {
    id: "combo",
    kind: "套餐",
    zh: "柠檬水+甜筒 套餐5元",
    en: "Lemonade + cone combo for ¥5",
    vi: "Combo nước chanh + kem ốc quế 5 tệ",
    eligible: ["lemonade", "cone"],
    limit: 1,
    terms: { zh: "指定产品：冰鲜柠檬水一杯+甜筒一支；数量限制：每单限一套；不能和其他优惠一起用。", en: "Eligible: 1 lemonade + 1 cone · Limit: 1 combo per order · Can't be combined with other offers.", vi: "Áp dụng: 1 nước chanh + 1 kem · Giới hạn: 1 combo mỗi đơn · Không dùng chung ưu đãi khác." },
  },
  {
    id: "spend20",
    kind: "满减",
    zh: "满20减3",
    en: "¥3 off when you spend ¥20",
    vi: "Giảm 3 tệ cho đơn từ 20 tệ",
    eligible: [],
    excluded: ["peach"],
    minSpend: 20,
    terms: { zh: "指定产品：新品除外；满20元可用；活动期间：本周；每单限用一次。", en: "Eligible: everything except seasonal items · Spend ¥20+ · Runs this week · Once per order.", vi: "Áp dụng: mọi món trừ món mới · Đơn từ 20 tệ · Trong tuần này · Mỗi đơn một lần." },
  },
  {
    id: "new_coupon",
    kind: "优惠券",
    zh: "新品尝鲜券 减2元",
    en: "New-item coupon: ¥2 off",
    vi: "Phiếu thử món mới: giảm 2 tệ",
    eligible: ["peach"],
    limit: 1,
    terms: { zh: "指定产品：桃桃冰沙；数量限制：每单限一杯；活动期间：新品上市期间。", en: "Eligible: peach slush only · Limit: 1 drink per order · While the launch lasts.", vi: "Áp dụng: chỉ đá xay đào · Giới hạn: 1 ly mỗi đơn · Trong thời gian ra mắt." },
  },
];

export const promoById = (id: string) => PROMOS.find((c) => c.id === id);

/** The simulated branch clock (3 pm on a summer afternoon) for 活动期间 checks. */
export const SHOP_HOUR = 15;

export interface PromoCheck {
  ok: boolean;
  discount: number;
  /** Why it doesn't apply, when it doesn't. */
  reason?: { zh: string; en: string; vi: string };
}

export const subtotal = (lines: OrderLine[]) => round1(lines.reduce((sum, l) => sum + linePrice(l) * l.qty, 0));

/** Does a promotion apply to this order, and how much does it take off? */
export function checkPromo(promo: MixuePromo, lines: OrderLine[], hour = SHOP_HOUR): PromoCheck {
  const fits = (id: string) => (promo.eligible.length ? promo.eligible.includes(id) : !promo.excluded?.includes(id));
  const eligibleLines = lines.filter((l) => fits(l.product));
  if (promo.hours && (hour < promo.hours[0] || hour >= promo.hours[1]))
    return { ok: false, discount: 0, reason: { zh: "现在不在活动期间。", en: "The offer isn't running right now.", vi: "Hiện không trong thời gian khuyến mãi." } };
  if (!eligibleLines.length)
    return { ok: false, discount: 0, reason: { zh: "这单里没有指定产品。", en: "Nothing in this order is an eligible item.", vi: "Đơn này không có món được áp dụng." } };
  switch (promo.id) {
    case "cone_half": {
      const cones = eligibleLines.reduce((n, l) => n + l.qty, 0);
      if (cones < 2) return { ok: false, discount: 0, reason: { zh: "要买两支甜筒才有第二支半价。", en: "You need two cones for the second to be half price.", vi: "Phải mua hai cây kem thì cây thứ hai mới giảm nửa giá." } };
      return { ok: true, discount: round1((productById("cone")!.price / 2) * Math.min(1, Math.floor(Math.min(cones, promo.limit ?? cones) / 2))) };
    }
    case "combo": {
      const has = (id: string) => lines.some((l) => l.product === id && l.qty > 0);
      if (!has("lemonade") || !has("cone")) return { ok: false, discount: 0, reason: { zh: "套餐要一杯柠檬水加一支甜筒。", en: "The combo needs one lemonade and one cone.", vi: "Combo cần một nước chanh và một kem ốc quế." } };
      const lemon = lines.find((l) => l.product === "lemonade")!;
      const normal = linePrice(lemon) + productById("cone")!.price;
      return { ok: true, discount: round1(Math.max(0, normal - 5)) };
    }
    case "spend20": {
      const base = round1(eligibleLines.reduce((sum, l) => sum + linePrice(l) * l.qty, 0));
      if (base < (promo.minSpend ?? 0)) return { ok: false, discount: 0, reason: { zh: `指定产品还差${round1((promo.minSpend ?? 0) - base)}元才满20。`, en: `Eligible items are ¥${round1((promo.minSpend ?? 0) - base)} short of ¥20.`, vi: `Món được áp dụng còn thiếu ${round1((promo.minSpend ?? 0) - base)} tệ mới đủ 20.` } };
      return { ok: true, discount: 3 };
    }
    case "new_coupon":
      return { ok: true, discount: 2 };
    default:
      return { ok: false, discount: 0 };
  }
}

/** A fictional pickup number (取餐号): three digits, never a real order. */
export function pickupNumber(seed = Date.now()): string {
  return String(100 + (Math.abs(Math.floor(seed / 97)) % 900));
}

/* ------------------------------------------------------------------ branch */

/** The branch record (fictional): see MixueProduct for the product rows. */
export const MIXUE_BRANCH = {
  brand: "Mixue / 蜜雪冰城",
  city: "成都 Chengdu",
  branch: "大学城店（虚构门店）",
  address: "成都市 · 大学城步行街（虚构地址，仅供练习）",
  storeType: "街边快取店 (street-front quick-service kiosk, no seating)",
  orderingMethod: ["点单台", "门店扫码点单（视门店情况而定）"],
  pickupMethod: ["取餐台叫号"],
  payment: ["现金", "扫码付款"],
  source: SIM,
  verificationDate: null as string | null,
};

/* ------------------------------------------------------------------ NPC roles */

/** The nine speaking roles (exactly one speaks per scene). */
export const MIXUE_NPCS = {
  staff: "mx_staff",
  maker: "mx_maker",
  friend: "mx_friend",
  classmate: "mx_classmate",
  coworker: "mx_coworker",
  manager: "mx_manager",
  rider: "mx_rider",
  lead: "mx_club_lead",
  member: "mx_club_member",
} as const satisfies Record<string, NpcId>;

/* ------------------------------------------------------------------ glossary */

/** Every word a Mixue hotspot can teach: [English, Vietnamese, HSK, pinyin]. */
export const MIXUE_GLOSSARY: Glossary = {
  蜜雪冰城: ["Mixue (ice cream & tea chain)", "Mixue (chuỗi kem & trà)", 3, "Mìxuě Bīngchéng"],
  招牌: ["shop sign", "biển hiệu", 6, "zhāopai"],
  菜单灯箱: ["illuminated menu lightbox", "hộp đèn thực đơn", 6, "càidān dēngxiāng"],
  门口: ["entrance, doorway", "cửa ra vào", 2, "ménkǒu"],
  雪王: ["Snow King (Mixue's mascot)", "Vua Tuyết (linh vật Mixue)", 4, "Xuě Wáng"],
  吉祥物: ["mascot", "linh vật", 6, "jíxiángwù"],
  活动海报: ["promotion poster", "áp phích khuyến mãi", 5, "huódòng hǎibào"],
  外卖骑手: ["delivery rider", "shipper giao đồ ăn", 6, "wàimài qíshǒu"],
  外卖: ["delivery, takeaway", "đồ giao tận nơi", 4, "wàimài"],
  菜单: ["menu", "thực đơn", 3, "càidān"],
  冰淇淋机: ["soft-serve machine", "máy làm kem", 5, "bīngqílín jī"],
  冰淇淋: ["ice cream", "kem", 2, "bīngqílín"],
  雪克杯: ["cocktail shaker (for drinks)", "bình lắc pha chế", 6, "xuěkè bēi"],
  冰块: ["ice cubes", "đá viên", 3, "bīngkuài"],
  柠檬: ["lemon", "chanh vàng", 3, "níngméng"],
  杯子: ["cup", "cái cốc", 1, "bēizi"],
  封口机: ["cup-sealing machine", "máy dán miệng ly", 6, "fēngkǒu jī"],
  取餐区: ["pickup area", "khu lấy đồ", 5, "qǔcān qū"],
  价格: ["price", "giá cả", 4, "jiàgé"],
  优惠: ["discount, special offer", "ưu đãi", 4, "yōuhuì"],
  优惠券: ["coupon", "phiếu giảm giá", 4, "yōuhuìquàn"],
  满减: ["spend-X-save-Y discount", "giảm khi đủ mức chi", 6, "mǎnjiǎn"],
  特价: ["special price", "giá đặc biệt", 5, "tèjià"],
  套餐: ["combo, set meal", "combo, suất", 5, "tàocān"],
  甜筒: ["soft-serve cone", "kem ốc quế", 2, "tiántǒng"],
  收银机: ["cash register", "máy tính tiền", 5, "shōuyínjī"],
  付款码: ["payment QR code", "mã QR thanh toán", 4, "fùkuǎnmǎ"],
  扫码: ["scan the code", "quét mã", 3, "sǎo mǎ"],
  现金: ["cash", "tiền mặt", 4, "xiànjīn"],
  小票: ["receipt", "hoá đơn nhỏ", 5, "xiǎopiào"],
  排队: ["queue, line up", "xếp hàng", 4, "páiduì"],
  取餐号: ["pickup number", "số lấy đồ", 4, "qǔcān hào"],
  杯贴: ["cup label (sticker)", "nhãn dán ly", 6, "bēitiē"],
  打包袋: ["takeaway bag", "túi mang về", 5, "dǎbāo dài"],
  吸管: ["straw", "ống hút", 5, "xīguǎn"],
  饮料: ["drink", "đồ uống", 2, "yǐnliào"],
  奶茶: ["milk tea", "trà sữa", 2, "nǎichá"],
  果茶: ["fruit tea", "trà trái cây", 3, "guǒchá"],
  柠檬水: ["lemonade", "nước chanh", 2, "níngméng shuǐ"],
  皇冠: ["crown", "vương miện", 6, "huángguān"],
  店员: ["store employee", "nhân viên cửa hàng", 3, "diànyuán"],
  ...Object.fromEntries(PRODUCTS.map((d) => [d.productName, [d.en, d.vi, d.hsk, d.pinyin] as const])),
};

/** The 雪王 dictionary card: headword, breakdown, cultural note, related words and the example. */
export const SNOW_KING_ENTRY = {
  word: "雪王",
  pinyin: "Xuě Wáng",
  pos: { en: "Proper noun · brand mascot", vi: "Danh từ riêng · linh vật thương hiệu" },
  tooltip: { en: "Snow King (Mixue mascot)", vi: "Vua Tuyết (linh vật Mixue)" },
  breakdown: [
    { zh: "雪", pinyin: "xuě", en: "snow", vi: "tuyết" },
    { zh: "王", pinyin: "wáng", en: "king", vi: "vua" },
  ],
  note: {
    en: "雪王 is the snowman mascot of 蜜雪冰城 (Mixue): a crowned snowman with a red cape and an ice-cream sceptre. You see him on standees outside the shops and printed on cups all over China, and people use 雪王 as a nickname for the brand itself (去雪王那儿买杯柠檬水). The figure drawn here is an original illustration in that spirit, not the official character.",
    vi: "雪王 là linh vật người tuyết của 蜜雪冰城 (Mixue): một người tuyết đội vương miện, khoác áo choàng đỏ, cầm quyền trượng kem. Bạn thấy nó trên các tấm standee trước cửa hàng và in trên ly khắp Trung Quốc, và người ta còn gọi luôn thương hiệu là 雪王 (去雪王那儿买杯柠檬水). Hình vẽ ở đây là minh hoạ gốc theo tinh thần đó, không phải nhân vật chính thức.",
  },
  related: [
    { zh: "吉祥物", pinyin: "jíxiángwù", en: "mascot", vi: "linh vật" },
    { zh: "皇冠", pinyin: "huángguān", en: "crown", vi: "vương miện" },
    { zh: "冰淇淋", pinyin: "bīngqílín", en: "ice cream", vi: "kem" },
  ],
  example: {
    zh: "蜜雪冰城门口有一个很可爱的雪王。",
    pinyin: "Mìxuě Bīngchéng ménkǒu yǒu yí gè hěn kě'ài de Xuě Wáng.",
    en: "There is a very cute Snow King mascot at the entrance of Mixue.",
    vi: "Trước cửa Mixue có một chú Vua Tuyết rất dễ thương.",
  },
} as const;

/**
 * Hotspot specs for a dialogue scene: "menu" uses the prop's own word, "lemonade@果茶" puts another
 * word on a prop (cups and the cone take any product).
 */
export function MX(zone: MixueZoneId, ...specs: string[]): string[] {
  return specs.map((spec) => {
    const [slot, word] = spec.includes("@") ? (spec.split("@") as [string, string]) : [spec, null];
    const prop = mixuePropAt(zone, slot);
    if (!prop) throw new Error(`mixue zone ${zone} has no prop "${slot}"`);
    const w = word ?? prop.word;
    if (!MIXUE_GLOSSARY[w]) throw new Error(`mixue glossary is missing "${w}"`);
    return `${slot}:${w}`;
  });
}
