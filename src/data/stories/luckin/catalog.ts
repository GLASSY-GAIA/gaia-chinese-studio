import { toPinyin, type Glossary } from "@/data/story/author";
import type { DialogueTurn, DialogueVariant, HskStage, LuckinZoneId, NpcId, SceneHotspot, StoryEvent } from "@/types/story";

/*
 * 瑞幸咖啡 (Luckin Coffee) world: the four environments, where every prop sits on the stage, the drink
 * and customization catalog, the simulated coupons, and the branch record.
 *
 * Geometry is authored ONCE, in the scene's own units (viewBox 0 0 1200 675). The art draws each prop
 * as <g data-prop-id> inside that rectangle and the hotspot uses the same rectangle (as % of the
 * stage), so what you see is exactly what you can click.
 *
 * Prices, coupons and promotions are SIMULATED teaching data for a fictional Shanghai branch. They are
 * typed with source + verificationDate (null) so the UI can say so; nothing here is presented as a
 * confirmed current price or offer of a real store. Order numbers and checkout are fictional.
 */

export const SCENE_W = 1200;
export const SCENE_H = 675;

export type Rect = { x: number; y: number; w: number; h: number };

/** Scene units → stage percentages (hotspot bounds). */
export const pct = (r: Rect) => ({ x: (r.x / SCENE_W) * 100, y: (r.y / SCENE_H) * 100, w: (r.w / SCENE_W) * 100, h: (r.h / SCENE_H) * 100 });

/* ------------------------------------------------------------------ environments */

export interface LuckinZone {
  id: LuckinZoneId;
  zh: string;
  pinyin: string;
  en: string;
  vi: string;
  emoji: string;
}

/** The four environments. The 📱 ordering simulator (环境 C) is an overlay on top of any of them. */
export const LUCKIN_ZONES: LuckinZone[] = [
  { id: "lk_outside", zh: "瑞幸门店外", pinyin: "Ruìxìng méndiàn wài", en: "Outside the branch", vi: "Bên ngoài cửa hàng", emoji: "🏙️" },
  { id: "lk_inside", zh: "瑞幸门店内", pinyin: "Ruìxìng méndiàn nèi", en: "Inside the branch", vi: "Bên trong cửa hàng", emoji: "☕" },
  { id: "lk_pickup", zh: "取餐台", pinyin: "qǔcān tái", en: "Pickup counter", vi: "Quầy lấy đồ", emoji: "🔔" },
  { id: "lk_office", zh: "办公室", pinyin: "bàngōngshì", en: "The office upstairs", vi: "Văn phòng trên lầu", emoji: "🏢" },
];

export const isLuckinZoneId = (id: string): id is LuckinZoneId => id.startsWith("lk_");
export const luckinZoneById = (id: LuckinZoneId) => LUCKIN_ZONES.find((z) => z.id === id)!;

/* ------------------------------------------------------------------ props (one source of geometry) */

/** What the art draws in a slot. Drink cups are drawn from the drink's own look. */
export type PropArtKind =
  | "sign"
  | "door"
  | "poster"
  | "qr"
  | "bags"
  | "scooter"
  | "menu_screen"
  | "machine"
  | "grinder"
  | "milk"
  | "oat"
  | "beans"
  | "counter_pad"
  | "cup"
  | "pickup_screen"
  | "label"
  | "straws"
  | "whiteboard"
  | "laptop"
  | "phone"
  | "clock";

export interface LuckinProp {
  /** Slot id (unique within the zone). */
  slot: string;
  rect: Rect;
  art: PropArtKind;
  /** The word the prop teaches when an event doesn't put another word on it. */
  word: string;
}

const p = (slot: string, x: number, y: number, w: number, h: number, art: PropArtKind, word: string): LuckinProp => ({ slot, rect: { x, y, w, h }, art, word });

/**
 * Props per environment. Everything stays left of the NPC (x < 790) and above the dialogue (y < 505),
 * and the upper-left band (y < 34) stays empty for the HUD.
 */
export const LUCKIN_PROPS: Record<LuckinZoneId, LuckinProp[]> = {
  lk_outside: [
    p("sign", 70, 52, 430, 74, "sign", "瑞幸咖啡"),
    p("door", 210, 150, 170, 316, "door", "门店"),
    p("poster", 40, 280, 130, 200, "poster", "新品"),
    p("qr", 404, 330, 72, 100, "qr", "扫码点单"),
    p("bags", 510, 318, 120, 112, "bags", "外卖袋"),
    p("scooter", 600, 360, 190, 140, "scooter", "电动车"),
  ],
  lk_inside: [
    p("menu_screen", 40, 78, 360, 128, "menu_screen", "菜单屏幕"),
    p("milk", 430, 96, 70, 92, "milk", "牛奶"),
    p("oat", 516, 96, 70, 92, "oat", "燕麦奶"),
    p("beans", 602, 104, 110, 84, "beans", "咖啡豆"),
    p("machine", 420, 230, 210, 150, "machine", "咖啡机"),
    p("grinder", 640, 226, 90, 154, "grinder", "磨豆机"),
    p("cup1", 70, 304, 76, 104, "cup", "美式咖啡"),
    p("cup2", 160, 300, 76, 108, "cup", "拿铁"),
    p("counter_pad", 250, 330, 110, 80, "counter_pad", "点单台"),
    p("qr", 368, 310, 64, 98, "qr", "扫码点单"),
  ],
  lk_pickup: [
    p("pickup_screen", 40, 78, 380, 144, "pickup_screen", "取餐屏"),
    p("cup1", 70, 300, 76, 108, "cup", "生椰拿铁"),
    p("cup2", 160, 300, 76, 108, "cup", "蓝莓拿铁"),
    p("cup3", 250, 300, 76, 108, "cup", "厚乳拿铁"),
    p("label", 352, 286, 104, 122, "label", "杯贴"),
    p("bags", 480, 296, 124, 112, "bags", "外卖袋"),
    p("straws", 630, 300, 76, 108, "straws", "吸管"),
  ],
  lk_office: [
    p("whiteboard", 40, 78, 330, 152, "whiteboard", "白板"),
    p("clock", 400, 78, 124, 99, "clock", "时钟"),
    p("cup1", 90, 316, 76, 104, "cup", "拿铁"),
    p("laptop", 250, 300, 190, 120, "laptop", "笔记本电脑"),
    p("phone", 470, 352, 64, 72, "phone", "手机"),
    p("cup2", 560, 316, 76, 104, "cup", "冰美式"),
  ],
};

/** Hotspot slots (% of the stage) for scenes.ts: derived from the same rectangles the art uses. */
export const LUCKIN_SLOTS: Record<LuckinZoneId, Record<string, { x: number; y: number; w: number; h: number }>> = Object.fromEntries(
  Object.entries(LUCKIN_PROPS).map(([zone, props]) => [zone, Object.fromEntries(props.map((pr) => [pr.slot, pct(pr.rect)]))]),
) as Record<LuckinZoneId, Record<string, { x: number; y: number; w: number; h: number }>>;

export const propAt = (zone: LuckinZoneId, slot: string) => LUCKIN_PROPS[zone].find((pr) => pr.slot === slot);

/* ------------------------------------------------------------------ drinks */

export type DrinkCategory = "coffee" | "latte" | "tea" | "milk";
export type Temp = "冰" | "热" | "少冰" | "去冰";
export type Sweet = "正常糖" | "少糖" | "无糖";
export type Milk = "牛奶" | "燕麦奶" | "厚乳";
export type Size = "大杯" | "小杯";
export type Strength = "标准" | "浓一点";

export interface Drink {
  id: string;
  zh: string;
  pinyin: string;
  en: string;
  vi: string;
  category: DrinkCategory;
  /** The cup the art draws: espresso brown, milky beige, coconut white, tea gold, milk white. */
  look: "black" | "milky" | "coconut" | "thick" | "tea" | "milk" | "orange" | "osmanthus" | "berry" | "strawberry";
  ingredients: Array<{ zh: string; en: string; vi: string }>;
  caffeine: boolean;
  /** Valid customizations for this drink only (the simulator shows nothing else). */
  temps: Temp[];
  sweets: Sweet[];
  milks: Milk[];
  sizes: Size[];
  strengths: Strength[];
  /** Simulated list price (原价) for a 大杯; 小杯 is ¥3 less. */
  price: number;
  /** Flavour notes for the detail page (HSK 3+). */
  notes: { zh: string; en: string; vi: string };
  hsk: HskStage;
  /** Limited / seasonal launch (新品). */
  isNew?: boolean;
  source: "simulated";
  verificationDate: null;
}

const D = (d: Omit<Drink, "source" | "verificationDate">): Drink => ({ ...d, source: "simulated", verificationDate: null });
const I = (zh: string, en: string, vi: string) => ({ zh, en, vi });
const ESPRESSO = I("浓缩咖啡", "espresso", "cà phê espresso");
const WATER = I("水", "water", "nước");
const MILK = I("牛奶", "milk", "sữa");
const ICE = I("冰块", "ice", "đá");

export const DRINKS: Drink[] = [
  D({ id: "americano", zh: "美式咖啡", pinyin: "měishì kāfēi", en: "Americano", vi: "Cà phê Americano", category: "coffee", look: "black", ingredients: [ESPRESSO, WATER], caffeine: true, temps: ["冰", "热", "少冰", "去冰"], sweets: ["无糖", "少糖"], milks: [], sizes: ["大杯", "小杯"], strengths: ["标准", "浓一点"], price: 24, notes: I("苦一点，很清爽，没有奶。", "A bit bitter, very clean, no milk.", "Hơi đắng, rất thanh, không có sữa."), hsk: 2 }),
  D({ id: "latte", zh: "拿铁", pinyin: "nátiě", en: "Latte", vi: "Latte", category: "latte", look: "milky", ingredients: [ESPRESSO, MILK], caffeine: true, temps: ["冰", "热", "少冰", "去冰"], sweets: ["无糖", "少糖", "正常糖"], milks: ["牛奶", "燕麦奶", "厚乳"], sizes: ["大杯", "小杯"], strengths: ["标准", "浓一点"], price: 27, notes: I("奶香很浓，不太苦。", "Creamy and milky, not very bitter.", "Thơm sữa, không đắng lắm."), hsk: 3 }),
  D({ id: "coconut_latte", zh: "生椰拿铁", pinyin: "shēngyē nátiě", en: "Fresh coconut latte", vi: "Latte dừa tươi", category: "latte", look: "coconut", ingredients: [ESPRESSO, I("生椰浆", "fresh coconut milk", "nước cốt dừa tươi"), ICE], caffeine: true, temps: ["冰", "热", "少冰"], sweets: ["正常糖", "少糖", "无糖"], milks: [], sizes: ["大杯", "小杯"], strengths: ["标准", "浓一点"], price: 29, notes: I("椰香很浓，口感顺滑，偏甜。", "Strong coconut aroma, smooth, on the sweet side.", "Thơm dừa đậm, mượt, hơi ngọt."), hsk: 5 }),
  D({ id: "thick_latte", zh: "厚乳拿铁", pinyin: "hòurǔ nátiě", en: "Thick-milk latte", vi: "Latte sữa đặc béo", category: "latte", look: "thick", ingredients: [ESPRESSO, I("厚乳", "extra-rich milk", "sữa béo đặc")], caffeine: true, temps: ["冰", "热", "少冰"], sweets: ["正常糖", "少糖", "无糖"], milks: ["厚乳"], sizes: ["大杯", "小杯"], strengths: ["标准", "浓一点"], price: 29, notes: I("奶味很重，很香，有点儿甜。", "Very rich milk, fragrant, a little sweet.", "Vị sữa đậm, rất thơm, hơi ngọt."), hsk: 5 }),
  D({ id: "orange_americano", zh: "橙C美式", pinyin: "chéng C měishì", en: "Orange Americano", vi: "Americano cam", category: "coffee", look: "orange", ingredients: [ESPRESSO, I("橙汁", "orange juice", "nước cam"), ICE], caffeine: true, temps: ["冰", "少冰"], sweets: ["正常糖", "少糖"], milks: [], sizes: ["大杯"], strengths: ["标准"], price: 26, notes: I("酸酸甜甜，很清爽，夏天很受欢迎。", "Sweet and tangy, refreshing, a summer favourite.", "Chua chua ngọt ngọt, mát, được ưa chuộng mùa hè."), hsk: 4 }),
  D({ id: "jasmine_tea", zh: "茉莉花茶", pinyin: "mòlìhuā chá", en: "Jasmine tea", vi: "Trà hoa nhài", category: "tea", look: "tea", ingredients: [I("茉莉花茶", "jasmine tea", "trà hoa nhài"), ICE], caffeine: false, temps: ["冰", "热", "少冰", "去冰"], sweets: ["正常糖", "少糖", "无糖"], milks: [], sizes: ["大杯", "小杯"], strengths: [], price: 19, notes: I("花香很淡，不含咖啡。", "Lightly floral, no coffee in it.", "Hương hoa nhẹ, không có cà phê."), hsk: 3 }),
  D({ id: "milk", zh: "牛奶", pinyin: "niúnǎi", en: "Milk", vi: "Sữa", category: "milk", look: "milk", ingredients: [MILK], caffeine: false, temps: ["冰", "热"], sweets: ["无糖", "少糖"], milks: ["牛奶", "燕麦奶"], sizes: ["大杯", "小杯"], strengths: [], price: 15, notes: I("纯牛奶，没有咖啡。", "Plain milk, no coffee.", "Sữa nguyên chất, không có cà phê."), hsk: 1 }),
  D({ id: "osmanthus_latte", zh: "桂花拿铁", pinyin: "guìhuā nátiě", en: "Osmanthus latte (seasonal)", vi: "Latte hoa quế (theo mùa)", category: "latte", look: "osmanthus", ingredients: [ESPRESSO, MILK, I("桂花酱", "osmanthus syrup", "mứt hoa quế")], caffeine: true, temps: ["冰", "热"], sweets: ["正常糖", "少糖"], milks: ["牛奶", "燕麦奶"], sizes: ["大杯"], strengths: ["标准"], price: 32, notes: I("秋季限定，有桂花的香味，回味有点甜。", "Autumn limited edition: osmanthus aroma, a sweet finish.", "Giới hạn mùa thu: thơm hoa quế, hậu vị hơi ngọt."), hsk: 6, isNew: true }),
  D({ id: "blueberry_latte", zh: "蓝莓拿铁", pinyin: "lánméi nátiě", en: "Blueberry latte", vi: "Latte việt quất", category: "latte", look: "berry", ingredients: [ESPRESSO, MILK, I("蓝莓酱", "blueberry jam", "mứt việt quất"), ICE], caffeine: true, temps: ["冰", "少冰"], sweets: ["正常糖", "少糖"], milks: ["牛奶", "燕麦奶"], sizes: ["大杯"], strengths: ["标准"], price: 31, notes: I("果香很浓，颜色很好看，偏甜。", "Fruity, pretty to look at, on the sweet side.", "Thơm vị trái cây, màu đẹp, hơi ngọt."), hsk: 5 }),
  D({ id: "strawberry_milk", zh: "草莓牛奶", pinyin: "cǎoméi niúnǎi", en: "Strawberry milk", vi: "Sữa dâu", category: "milk", look: "strawberry", ingredients: [MILK, I("草莓酱", "strawberry jam", "mứt dâu"), ICE], caffeine: false, temps: ["冰", "少冰"], sweets: ["正常糖", "少糖"], milks: ["牛奶", "燕麦奶"], sizes: ["大杯", "小杯"], strengths: [], price: 22, notes: I("酸酸甜甜的，没有咖啡。", "Sweet and a little tart, no coffee.", "Chua chua ngọt ngọt, không có cà phê."), hsk: 3 }),
];

export const drinkById = (id: string) => DRINKS.find((d) => d.id === id);
export const drinkByZh = (zh: string) => DRINKS.find((d) => d.zh === zh);

export const CATEGORY_LABEL: Record<DrinkCategory, { zh: string; en: string; vi: string }> = {
  coffee: { zh: "咖啡", en: "Coffee", vi: "Cà phê" },
  latte: { zh: "拿铁", en: "Lattes", vi: "Latte" },
  tea: { zh: "茶饮料", en: "Tea", vi: "Trà" },
  milk: { zh: "牛奶", en: "Milk", vi: "Sữa" },
};

/** Pinyin / meaning for every customization pill (tooltips in the simulator). */
export const OPTION_GLOSS: Record<string, { pinyin: string; en: string; vi: string }> = {
  大杯: { pinyin: "dà bēi", en: "large cup", vi: "ly lớn" },
  小杯: { pinyin: "xiǎo bēi", en: "small cup", vi: "ly nhỏ" },
  冰: { pinyin: "bīng", en: "iced", vi: "đá" },
  热: { pinyin: "rè", en: "hot", vi: "nóng" },
  少冰: { pinyin: "shǎo bīng", en: "less ice", vi: "ít đá" },
  去冰: { pinyin: "qù bīng", en: "no ice (chilled)", vi: "bỏ đá (lạnh)" },
  正常糖: { pinyin: "zhèngcháng táng", en: "regular sugar", vi: "đường bình thường" },
  少糖: { pinyin: "shǎo táng", en: "less sugar", vi: "ít đường" },
  无糖: { pinyin: "wú táng", en: "no sugar", vi: "không đường" },
  牛奶: { pinyin: "niúnǎi", en: "milk", vi: "sữa" },
  燕麦奶: { pinyin: "yànmài nǎi", en: "oat milk", vi: "sữa yến mạch" },
  厚乳: { pinyin: "hòurǔ", en: "extra-rich milk", vi: "sữa béo đặc" },
  标准: { pinyin: "biāozhǔn", en: "standard strength", vi: "độ đậm tiêu chuẩn" },
  浓一点: { pinyin: "nóng yìdiǎn", en: "a bit stronger (extra shot)", vi: "đậm hơn (thêm shot)" },
  自取: { pinyin: "zìqǔ", en: "self-pickup", vi: "tự đến lấy" },
  外卖: { pinyin: "wàimài", en: "delivery", vi: "giao tận nơi" },
};

/** A customised drink line, e.g. 一杯大杯冰的少糖生椰拿铁. */
export interface DrinkChoice {
  drink: string;
  size: Size;
  temp: Temp;
  sweet: Sweet;
  milk?: Milk;
  strength?: Strength;
  qty: number;
}

export const TEMP_ZH: Record<Temp, string> = { 冰: "冰的", 热: "热的", 少冰: "少冰", 去冰: "去冰" };
const TEMP_EN: Record<Temp, [string, string]> = { 冰: ["iced", "đá"], 热: ["hot", "nóng"], 少冰: ["less-ice", "ít đá"], 去冰: ["no-ice", "bỏ đá"] };
const SWEET_EN: Record<Sweet, [string, string]> = { 正常糖: ["regular-sugar", "đường bình thường"], 少糖: ["less-sugar", "ít đường"], 无糖: ["sugar-free", "không đường"] };
const ZH_COUNT = ["零", "一", "两", "三", "四", "五", "六", "七", "八", "九", "十"];

/** Default options for a drink, nudged by what the learner usually orders. */
export function defaultChoice(d: Drink, pref?: { temp?: string | null; sweet?: string | null; milk?: string | null }): DrinkChoice {
  const pick = <T extends string>(list: T[], want: string | null | undefined, fallback: T): T => (want && (list as string[]).includes(want) ? (want as T) : list.includes(fallback) ? fallback : list[0]);
  return {
    drink: d.id,
    size: d.sizes[0],
    temp: pick(d.temps, pref?.temp, "冰"),
    sweet: pick(d.sweets, pref?.sweet, d.sweets[0]),
    ...(d.milks.length > 1 ? { milk: pick(d.milks, pref?.milk, d.milks[0]) } : {}),
    ...(d.strengths.length ? { strength: "标准" as Strength } : {}),
    qty: 1,
  };
}

/** Unit price of a customised drink (小杯 ¥3 less; 燕麦奶 / 厚乳 swap +¥2; extra shot +¥3). */
export function unitPrice(c: DrinkChoice): number {
  const d = drinkById(c.drink);
  if (!d) return 0;
  let price = d.price - (c.size === "小杯" ? 3 : 0);
  if (c.milk && c.milk !== d.milks[0]) price += 2;
  if (c.strength === "浓一点") price += 3;
  return price;
}

/** 一杯大杯冰的少糖生椰拿铁 / two iced less-sugar coconut lattes. */
export function choiceText(c: DrinkChoice): { zh: string; en: string; vi: string } {
  const d = drinkById(c.drink)!;
  const milkZh = c.milk && c.milk !== d.milks[0] ? `换${c.milk}的` : "";
  const strongZh = c.strength === "浓一点" ? "加浓的" : "";
  const zh = `${ZH_COUNT[c.qty] ?? c.qty}杯${d.sizes.length > 1 ? c.size : ""}${TEMP_ZH[c.temp]}${c.sweet === "正常糖" ? "" : c.sweet}${milkZh}${strongZh}${d.zh}`;
  const milkEn = c.milk && c.milk !== d.milks[0] ? ` with ${OPTION_GLOSS[c.milk].en}` : "";
  const milkVi = c.milk && c.milk !== d.milks[0] ? ` với ${OPTION_GLOSS[c.milk].vi}` : "";
  const n = c.qty === 1 ? "a" : String(c.qty);
  const en = `${n} ${d.sizes.length > 1 ? (c.size === "大杯" ? "large " : "small ") : ""}${TEMP_EN[c.temp][0]} ${c.sweet === "正常糖" ? "" : SWEET_EN[c.sweet][0] + " "}${d.en.replace(/ \(.*\)$/, "").toLowerCase()}${c.qty > 1 ? "s" : ""}${milkEn}`;
  const vi = `${c.qty} ly ${d.vi.replace(/ \(.*\)$/, "").toLowerCase()} ${TEMP_EN[c.temp][1]}${c.sweet === "正常糖" ? "" : ", " + SWEET_EN[c.sweet][1]}${d.sizes.length > 1 ? (c.size === "大杯" ? ", ly lớn" : ", ly nhỏ") : ""}${milkVi}`;
  return { zh, en, vi };
}

/* ------------------------------------------------------------------ coupons & promotions */

export interface Coupon {
  id: string;
  kind: "优惠券" | "满减" | "限时优惠" | "会员价";
  zh: string;
  en: string;
  vi: string;
  /** Terms the learner can open: 使用条件 · 有效期 · 指定商品. */
  terms: { zh: string; en: string; vi: string };
  validity: string;
  /** Drinks it applies to (empty = all drinks). */
  eligible: string[];
  /** Drinks explicitly excluded (shown in the terms). */
  excluded?: string[];
  /** Minimum cart spend for 满减. */
  minSpend?: number;
  /** Money off (满减 / 优惠券). */
  off?: number;
  /** Fixed price for one eligible cup (e.g. ¥9.9). */
  fixedPrice?: number;
  /** Percentage paid (0.8 = 8折). */
  rate?: number;
  /** Only valid in this time window (the simulator's clock is 10:15, morning rush). */
  window?: [number, number];
  /** Needs a 会员 account (the learner is a member from HSK 4). */
  member?: boolean;
  hsk: HskStage;
  source: "simulated";
}

const C = (c: Omit<Coupon, "source">): Coupon => ({ ...c, source: "simulated" });

export const COUPONS: Coupon[] = [
  C({ id: "new99", kind: "优惠券", zh: "新人专享 9.9元 一杯", en: "New customer: one cup for ¥9.9", vi: "Khách mới: một ly 9,9 tệ", terms: I("限指定商品：美式咖啡、拿铁、生椰拿铁。每单限用一张，不可与其他优惠同时使用。", "Selected drinks only: Americano, latte, coconut latte. One per order; can't be combined with other offers.", "Chỉ áp dụng: Americano, latte, latte dừa. Mỗi đơn một phiếu; không dùng chung ưu đãi khác."), validity: "领取后7天内有效", eligible: ["americano", "latte", "coconut_latte"], excluded: ["thick_latte", "osmanthus_latte"], fixedPrice: 9.9, hsk: 2 }),
  C({ id: "minus5", kind: "满减", zh: "满30减5", en: "¥5 off orders of ¥30+", vi: "Giảm 5 tệ cho đơn từ 30 tệ", terms: I("订单原价满30元可用，全场饮品适用。", "Usable when the order totals ¥30 or more at list price. All drinks.", "Dùng khi đơn đạt 30 tệ theo giá gốc. Mọi đồ uống."), validity: "本周日23:59前有效", eligible: [], minSpend: 30, off: 5, hsk: 4 }),
  C({ id: "tea_pm", kind: "限时优惠", zh: "下午茶 茶饮8折", en: "Afternoon tea: 20% off tea", vi: "Trà chiều: trà giảm 20%", terms: I("仅限每天14:00–17:00使用，仅限茶饮。", "Daily 14:00–17:00 only, tea drinks only.", "Chỉ 14:00–17:00 mỗi ngày, chỉ đồ uống trà."), validity: "每天14:00–17:00", eligible: ["jasmine_tea"], rate: 0.8, window: [14, 17], hsk: 4 }),
  C({ id: "member_thick", kind: "会员价", zh: "会员价 厚乳拿铁 16.9元", en: "Member price: thick-milk latte ¥16.9", vi: "Giá thành viên: latte sữa béo 16,9 tệ", terms: I("会员专享，限厚乳拿铁，每天限一杯。", "Members only, thick-milk latte only, one cup a day.", "Chỉ thành viên, chỉ latte sữa béo, mỗi ngày một ly."), validity: "本月有效", eligible: ["thick_latte"], fixedPrice: 16.9, member: true, hsk: 4 }),
  C({ id: "team100", kind: "满减", zh: "满100减20", en: "¥20 off orders of ¥100+", vi: "Giảm 20 tệ cho đơn từ 100 tệ", terms: I("订单原价满100元可用，新品除外。", "Orders of ¥100+ at list price; new launches excluded.", "Đơn từ 100 tệ theo giá gốc; không áp dụng món mới."), validity: "本月底前有效", eligible: [], excluded: ["osmanthus_latte"], minSpend: 100, off: 20, hsk: 6 }),
  C({ id: "flash", kind: "限时优惠", zh: "全场5折 限时抢！", en: "Flash sale: everything 50% off!", vi: "Flash sale: mọi món giảm 50%!", terms: I("仅限新品桂花拿铁，限每天前100单，原价满50元可用。", "Seasonal osmanthus latte only, first 100 orders a day, orders of ¥50+ at list price.", "Chỉ latte hoa quế mới, 100 đơn đầu mỗi ngày, đơn từ 50 tệ theo giá gốc."), validity: "今天23:59前有效", eligible: ["osmanthus_latte"], minSpend: 50, rate: 0.5, hsk: 6 }),
];

export const couponById = (id: string) => COUPONS.find((c) => c.id === id);

/** The simulated clock in the ordering app (a weekday morning rush). */
export const APP_HOUR = 10.25;

export interface CouponCheck {
  ok: boolean;
  /** Why not, in the app's own words. */
  reason?: { zh: string; en: string; vi: string };
  /** Discount in yuan when ok. */
  saving: number;
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/** Cart list price (原价). */
export const cartTotal = (lines: DrinkChoice[]) => round1(lines.reduce((s, c) => s + unitPrice(c) * c.qty, 0));

/** Does a coupon apply to this cart, and how much does it save? */
export function checkCoupon(coupon: Coupon, lines: DrinkChoice[], member = true, hour = APP_HOUR): CouponCheck {
  const total = cartTotal(lines);
  if (coupon.window && (hour < coupon.window[0] || hour >= coupon.window[1])) return { ok: false, saving: 0, reason: I("不在活动时间内", "Outside the offer's hours", "Ngoài khung giờ ưu đãi") };
  if (coupon.member && !member) return { ok: false, saving: 0, reason: I("仅限会员使用", "Members only", "Chỉ dành cho thành viên") };
  const fits = (c: DrinkChoice) => (coupon.eligible.length ? coupon.eligible.includes(c.drink) : true) && !coupon.excluded?.includes(c.drink);
  const ok = lines.filter(fits);
  if (!ok.length) return { ok: false, saving: 0, reason: I("购物车里没有指定商品", "No eligible drink in the cart", "Giỏ hàng không có món được áp dụng") };
  if (coupon.minSpend && total < coupon.minSpend) return { ok: false, saving: 0, reason: { zh: `还差${round1(coupon.minSpend - total)}元才满${coupon.minSpend}`, en: `¥${round1(coupon.minSpend - total)} short of ¥${coupon.minSpend}`, vi: `Còn thiếu ${round1(coupon.minSpend - total)} tệ để đủ ${coupon.minSpend} tệ` } };
  if (coupon.fixedPrice != null) {
    const best = Math.max(...ok.map(unitPrice));
    return { ok: true, saving: round1(Math.max(0, best - coupon.fixedPrice)) };
  }
  if (coupon.rate != null) return { ok: true, saving: round1(ok.reduce((s, c) => s + unitPrice(c) * c.qty, 0) * (1 - coupon.rate)) };
  return { ok: true, saving: coupon.off ?? 0 };
}

/* ------------------------------------------------------------------ branch */

export const LUCKIN_BRANCH = {
  brand: "Luckin Coffee / 瑞幸咖啡",
  city: "上海 Shanghai",
  branch: "静安寺写字楼店（虚构门店）",
  address: "上海市静安区 · 写字楼一层（虚构地址，仅供练习）",
  storeType: "快取店 (pickup-first store in an office building)",
  orderingMethod: ["瑞幸App", "微信小程序", "门店扫码点单", "点单台"],
  pickupMethod: ["自取", "外卖"],
  source: "simulated teaching data (drinks modelled on Luckin's public menu categories; prices and offers invented)",
  verificationDate: null as string | null,
};

/* ------------------------------------------------------------------ NPC roles */

/** The seven speaking roles (one speaks per scene). */
export const LUCKIN_NPCS = {
  clerk: "lk_clerk",
  barista: "lk_barista",
  coworker: "lk_coworker",
  friend: "lk_friend",
  manager: "lk_manager",
  supervisor: "lk_supervisor",
  rider: "lk_rider",
} as const satisfies Record<string, NpcId>;

/* ------------------------------------------------------------------ glossary */

/** Every word a Luckin hotspot can teach: [English, Vietnamese, HSK, pinyin]. */
export const LUCKIN_GLOSSARY: Glossary = {
  瑞幸咖啡: ["Luckin Coffee (café chain)", "Luckin Coffee (chuỗi cà phê)", 1, "Ruìxìng kāfēi"],
  咖啡: ["coffee", "cà phê", 1, "kāfēi"],
  门店: ["store, branch", "cửa hàng, chi nhánh", 5, "méndiàn"],
  新品: ["new product, new launch", "sản phẩm mới", 5, "xīnpǐn"],
  海报: ["poster", "áp phích", 5, "hǎibào"],
  扫码点单: ["scan the code to order", "quét mã để gọi món", 4, "sǎo mǎ diǎn dān"],
  外卖袋: ["delivery bag", "túi giao hàng", 5, "wàimài dài"],
  外卖: ["delivery, takeaway", "giao đồ ăn, mang đi", 4, "wàimài"],
  电动车: ["e-bike, electric scooter", "xe máy điện", 5, "diàndòngchē"],
  菜单: ["menu", "thực đơn", 3, "càidān"],
  菜单屏幕: ["menu screen", "màn hình thực đơn", 4, "càidān píngmù"],
  咖啡机: ["coffee machine", "máy pha cà phê", 3, "kāfēijī"],
  磨豆机: ["coffee grinder", "máy xay hạt", 6, "mòdòujī"],
  咖啡豆: ["coffee beans", "hạt cà phê", 4, "kāfēidòu"],
  点单台: ["ordering counter", "quầy gọi món", 5, "diǎndān tái"],
  取餐屏: ["pickup screen", "màn hình lấy đồ", 5, "qǔcān píng"],
  取餐号: ["pickup number", "số lấy đồ", 4, "qǔcān hào"],
  杯贴: ["cup label (sticker)", "nhãn dán ly", 6, "bēitiē"],
  吸管: ["straw", "ống hút", 5, "xīguǎn"],
  白板: ["whiteboard", "bảng trắng", 5, "báibǎn"],
  时钟: ["clock", "đồng hồ", 4, "shízhōng"],
  笔记本电脑: ["laptop", "máy tính xách tay", 4, "bǐjìběn diànnǎo"],
  手机: ["mobile phone", "điện thoại", 2, "shǒujī"],
  茶: ["tea", "trà", 1, "chá"],
  冰: ["ice; iced", "đá; lạnh", 3, "bīng"],
  热: ["hot", "nóng", 1, "rè"],
  杯: ["cup (measure word)", "ly, cốc (lượng từ)", 1, "bēi"],
  大杯: ["large cup", "ly lớn", 2, "dà bēi"],
  小杯: ["small cup", "ly nhỏ", 2, "xiǎo bēi"],
  少糖: ["less sugar", "ít đường", 3, "shǎo táng"],
  优惠券: ["coupon", "phiếu giảm giá", 4, "yōuhuìquàn"],
  满减: ["spend-X-save-Y discount", "giảm giá khi đủ mức chi", 6, "mǎnjiǎn"],
  实付金额: ["amount actually paid", "số tiền thực trả", 6, "shífù jīn'é"],
  办公室: ["office", "văn phòng", 3, "bàngōngshì"],
  ...Object.fromEntries(DRINKS.map((d) => [d.zh, [d.en, d.vi, d.hsk, d.pinyin] as const])),
  冰美式: ["iced Americano", "Americano đá", 3, "bīng měishì"],
  热拿铁: ["hot latte", "latte nóng", 3, "rè nátiě"],
  燕麦奶: ["oat milk", "sữa yến mạch", 5, "yànmàinǎi"],
  牛奶: ["milk", "sữa", 1, "niúnǎi"],
  厚乳: ["thick milk (extra-creamy)", "sữa béo đặc", 6, "hòurǔ"],
};

/** Which drink a cup hotspot draws ("冰美式" is an iced Americano). */
export function cupLook(word: string): { look: Drink["look"]; iced: boolean } {
  if (word === "冰美式") return { look: "black", iced: true };
  if (word === "热拿铁") return { look: "milky", iced: false };
  const d = drinkByZh(word);
  if (!d) return { look: "milky", iced: false };
  // Iced is the house style (layered, marbled cups); plain Americano and milk come in hot paper cups.
  return { look: d.look, iced: !["americano", "milk"].includes(d.id) };
}

/**
 * Hotspot specs for a dialogue scene: "menu_screen" uses the slot's own word, "cup1@生椰拿铁" puts
 * another word on a slot (cups take any drink).
 */
export function LK(zone: LuckinZoneId, ...specs: string[]): string[] {
  return specs.map((spec) => {
    const [slot, word] = spec.includes("@") ? (spec.split("@") as [string, string]) : [spec, null];
    const prop = propAt(zone, slot);
    if (!prop) throw new Error(`luckin zone ${zone} has no prop slot "${slot}"`);
    const w = word ?? prop.word;
    if (!LUCKIN_GLOSSARY[w]) throw new Error(`luckin glossary is missing "${w}"`);
    return `${slot}:${w}`;
  });
}

/** Pickup numbers (A057, B018…) an event's dialogue mentions, so the pickup screen can show them. */
export function orderCodesIn(event: StoryEvent): string[] {
  const lines: string[] = [];
  const add = (v: DialogueVariant | DialogueTurn) => lines.push(v.npcLine.chinese, v.npcFollowUpSuccess.chinese, ...v.options.map((o) => o.chineseTemplate));
  for (const v of event.variants) {
    add(v);
    v.turns?.forEach(add);
  }
  event.followUps?.forEach((turn) => turn.forEach(add));
  return [...new Set(lines.join(" ").match(/(?<![A-Za-z0-9])[A-Z]\d{3}(?!\d)/g) ?? [])];
}

/** Every drawn prop of a zone as a hotspot, so each answers with its own word (walk mode and dialogue scenes). */
export function luckinZoneHotspots(zone: LuckinZoneId): SceneHotspot[] {
  return LUCKIN_PROPS[zone].map((p) => {
    const g = LUCKIN_GLOSSARY[p.word];
    return { id: `${zone}-walk-${p.slot}`, word: p.word, pinyin: g?.[3] ?? toPinyin(p.word), glossByLang: { en: g?.[0] ?? "", vi: g?.[1] ?? "" }, hskLevel: g?.[2] ?? 3, bounds: pct(p.rect) };
  });
}
