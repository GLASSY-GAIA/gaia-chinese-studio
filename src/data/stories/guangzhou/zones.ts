import type { Glossary } from "@/data/story/author";
import type { HskStage, MarketZoneId, NpcId } from "@/types/story";

/*
 * 广州菜市场 (a neighbourhood wet market in Guangzhou): the ten zones, where things sit on the 16:9
 * stage, the seven stallholders and the ingredient catalog.
 *
 * Every price here is ILLUSTRATIVE teaching data for a fictional market. Rows carry the product
 * record schema (source + verificationDate) so the UI can say so; nothing is ever shown as a confirmed
 * real-world Guangzhou price. Seasonal stock is illustrative too.
 */

export type Bounds = { x: number; y: number; w: number; h: number };

export const MARKET_NAME = "东山街市 (示例街市)";

/* ------------------------------------------------------------------ vendors */

export type VendorRole = "veg" | "fruit" | "meat" | "seafood" | "tofu" | "dry" | "deli";

export interface Vendor {
  id: NpcId;
  role: VendorRole;
  /** The role word (菜贩, 水果摊老板 …). */
  zh: string;
  en: string;
  vi: string;
  /** How they talk (shown on the hub "about" and used when writing lines). */
  style: { en: string; vi: string };
}

export const VENDORS: Vendor[] = [
  { id: "gzm_veg", role: "veg", zh: "菜贩", en: "vegetable vendor", vi: "người bán rau", style: { en: "Friendly, quick and practical; short, brisk phrases.", vi: "Thân thiện, nhanh nhẹn, thực tế; câu ngắn gọn." } },
  { id: "gzm_fruit", role: "fruit", zh: "水果摊老板", en: "fruit stall owner", vi: "chủ sạp trái cây", style: { en: "Cheerful and persuasive; knows which fruit is sweet this week.", vi: "Vui vẻ, khéo mời; biết tuần này quả nào ngọt." } },
  { id: "gzm_meat", role: "meat", zh: "肉摊老板", en: "butcher", vi: "chủ sạp thịt", style: { en: "Direct and experienced; talks cuts and chopping.", vi: "Thẳng thắn, nhiều kinh nghiệm; rành phần thịt và cách chặt." } },
  { id: "gzm_seafood", role: "seafood", zh: "海鲜摊老板", en: "seafood stall owner", vi: "chủ sạp hải sản", style: { en: "Practical and hands-on; freshness and cleaning fish.", vi: "Thực tế, tháo vát; rành độ tươi và làm cá." } },
  { id: "gzm_tofu", role: "tofu", zh: "豆腐摊老板", en: "tofu stall owner", vi: "chủ sạp đậu phụ", style: { en: "Calm, friendly and straightforward.", vi: "Điềm tĩnh, thân thiện, thẳng thắn." } },
  { id: "gzm_dry", role: "dry", zh: "干货摊老板", en: "dry goods seller", vi: "chủ sạp đồ khô", style: { en: "Patient; knows Cantonese soup herbs and dried goods.", vi: "Kiên nhẫn; rành thảo mộc nấu canh Quảng Đông và đồ khô." } },
  { id: "gzm_deli", role: "deli", zh: "熟食摊老板", en: "roast meat seller", vi: "chủ sạp đồ quay", style: { en: "Busy and efficient; used to regulars.", vi: "Bận rộn, nhanh gọn; quen với khách ruột." } },
];

export const vendorById = (id: NpcId) => VENDORS.find((v) => v.id === id);
export const VEG = "gzm_veg" as const;
export const FRUIT = "gzm_fruit" as const;
export const MEAT = "gzm_meat" as const;
export const SEA = "gzm_seafood" as const;
export const TOFU = "gzm_tofu" as const;
export const DRY = "gzm_dry" as const;
export const DELI = "gzm_deli" as const;

/* ------------------------------------------------------------------ zones */

export interface MarketZone {
  id: MarketZoneId;
  order: number;
  zh: string;
  pinyin: string;
  en: string;
  vi: string;
  /** Short label for the zone switcher chip. */
  short: string;
  emoji: string;
  /** The stallholder who works this zone (entrance, scale and payment have none of their own). */
  vendor?: NpcId;
}

export const MARKET_ZONES: MarketZone[] = [
  { id: "gzm_entrance", order: 1, zh: "街市入口", pinyin: "jiēshì rùkǒu", en: "Market entrance", vi: "Cổng chợ", short: "入口", emoji: "⛩️" },
  { id: "gzm_veg", order: 2, zh: "蔬菜区", pinyin: "shūcài qū", en: "Vegetable stalls", vi: "Khu rau củ", short: "蔬菜", emoji: "🥬", vendor: VEG },
  { id: "gzm_fruit", order: 3, zh: "水果区", pinyin: "shuǐguǒ qū", en: "Fruit stalls", vi: "Khu trái cây", short: "水果", emoji: "🍊", vendor: FRUIT },
  { id: "gzm_meat", order: 4, zh: "肉类区", pinyin: "ròulèi qū", en: "Meat stalls", vi: "Khu thịt", short: "肉类", emoji: "🥩", vendor: MEAT },
  { id: "gzm_seafood", order: 5, zh: "海鲜区", pinyin: "hǎixiān qū", en: "Seafood stalls", vi: "Khu hải sản", short: "海鲜", emoji: "🐟", vendor: SEA },
  { id: "gzm_tofu", order: 6, zh: "豆制品区", pinyin: "dòuzhìpǐn qū", en: "Tofu & bean products", vi: "Khu đậu phụ & đồ từ đậu", short: "豆腐", emoji: "⬜", vendor: TOFU },
  { id: "gzm_dry", order: 7, zh: "干货·菌菇·调料区", pinyin: "gānhuò · jūngū · tiáoliào qū", en: "Dry goods, mushrooms & seasonings", vi: "Đồ khô, nấm & gia vị", short: "干货", emoji: "🍄", vendor: DRY },
  { id: "gzm_deli", order: 8, zh: "熟食区", pinyin: "shúshí qū", en: "Roast & prepared food", vi: "Khu đồ quay & đồ chín", short: "熟食", emoji: "🦆", vendor: DELI },
  { id: "gzm_scale", order: 9, zh: "电子秤过秤区", pinyin: "diànzǐchèng guòchèng qū", en: "Electronic scale station", vi: "Khu cân điện tử", short: "过秤", emoji: "⚖️" },
  { id: "gzm_pay", order: 10, zh: "扫码付款与打包区", pinyin: "sǎomǎ fùkuǎn yǔ dǎbāo qū", en: "Payment & packing", vi: "Quét mã thanh toán & đóng gói", short: "付款", emoji: "📱" },
];

export const marketZoneById = (id: MarketZoneId) => MARKET_ZONES.find((z) => z.id === id)!;
export const isMarketZoneId = (id: string): id is MarketZoneId => id.startsWith("gzm_");

/* ------------------------------------------------------------------ stage slots */

/**
 * A grid of product slots on the left ~63% of the stage (the stallholder stands on the right).
 * Rows sit above the dialogue box.
 */
function grid(cols: number, rows: number[] = [13, 36, 59], x0 = 3, x1 = 63): Record<string, Bounds> {
  const step = (x1 - x0) / cols;
  const out: Record<string, Bounds> = {};
  rows.forEach((y, r) => {
    for (let c = 0; c < cols; c++) out[`g${r * cols + c + 1}`] = { x: +(x0 + c * step).toFixed(2), y, w: +(step - 1.6).toFixed(2), h: 19 };
  });
  return out;
}

/**
 * Only things for sale sit in the product grid (g1, g2, ...). Everything else has a place of its own:
 *   - on the counter top under the shelves (prep bench, chopping block, tasting plate, free 姜葱 "gift" slots),
 *   - "tank" / "tray" / "display": an empty container of the stall itself (no goods drawn in it),
 *   - "floor": standing on the floor in front of the stall (the wet-floor sign),
 *   - "c1" / "c2": things the shopper carries (their bag, something bought at another stall), shown in
 *     their own shopping basket in front of the stall, never in the vendor's crates.
 */
const CARRY: Record<string, Bounds> = {
  c1: { x: 7.5, y: 73, w: 8, h: 17 },
  c2: { x: 15.5, y: 73, w: 8, h: 17 },
};
/** Slots that are an empty container of the stall itself. */
export const CONTAINER_SLOTS = new Set(["tank", "tray", "display"]);
/** Free extras the vendor hands over (送): drawn without a price. */
export const isGiftSlot = (slot: string) => /^gift\d$/.test(slot);
/** The shopper's own things. */
export const isCarrySlot = (slot: string) => /^c\d$/.test(slot);

function without(g: Record<string, Bounds>, ...keys: string[]) {
  const out = { ...g };
  for (const k of keys) delete out[k];
  return out;
}

export const MARKET_SLOTS: Record<MarketZoneId, Record<string, Bounds>> = {
  gzm_entrance: {
    sign: { x: 6, y: 2, w: 54, h: 13 },
    hours: { x: 3, y: 22, w: 13, h: 18 },
    map: { x: 47, y: 22, w: 15, h: 20 },
    g1: { x: 3, y: 58, w: 13.5, h: 19 },
    g2: { x: 18.5, y: 58, w: 13.5, h: 19 },
    g3: { x: 34, y: 58, w: 13.5, h: 19 },
    // the shopping trolley stands on the floor in front of the stall (like the wet-floor sign), not on the food table
    trolley: { x: 48, y: 40, w: 15, h: 54 },
  },
  gzm_veg: { ...grid(4), ...CARRY },
  // 11 fruits; the tasting plate sits on the counter where a 12th basket would be.
  gzm_fruit: { ...without(grid(4), "g12"), sample: grid(4).g12, ...CARRY },
  // 10 cuts on two steel shelves; the chopping block and the prep-service board stand on the counter.
  gzm_meat: {
    ...grid(5, [13, 36], 5),
    block: { x: 5, y: 60, w: 17, h: 18 },
    prep: { x: 24, y: 56, w: 15, h: 22 },
    ...CARRY,
  },
  // 7 kinds of seafood + one empty aerated tank; below them the stainless prep bench (sink, scaling,
  // gutting) and a small free bundle of ginger and spring onion; the wet-floor sign stands on the floor.
  gzm_seafood: {
    ...without(grid(4, [13, 36], 5), "g8"),
    tank: grid(4, [13, 36], 5).g8,
    sink: { x: 3, y: 59, w: 15, h: 19 },
    descale: { x: 19.5, y: 61, w: 12, h: 17 },
    gut: { x: 33, y: 61, w: 12, h: 17 },
    gift1: { x: 47, y: 63, w: 7.5, h: 15 },
    gift2: { x: 55, y: 63, w: 7.5, h: 15 },
    floor: { x: 5, y: 71, w: 7, h: 23 },
  },
  // 7 tofu goods + an empty wooden tray; extras (送) on the counter.
  gzm_tofu: {
    ...without(grid(4, [13, 36]), "g8"),
    tray: grid(4, [13, 36]).g8,
    gift1: { x: 40, y: 62, w: 10, h: 16 },
    gift2: { x: 51, y: 62, w: 10, h: 16 },
    ...CARRY,
  },
  gzm_dry: { ...grid(6), ...CARRY },
  // 6 roast meats behind glass, an empty glass section, and the chopping block on the counter.
  gzm_deli: {
    ...without(grid(4, [13, 36]), "g7", "g8"),
    display: { ...grid(4, [13, 36]).g7, w: grid(4, [13, 36]).g8.x + grid(4, [13, 36]).g8.w - grid(4, [13, 36]).g7.x },
    chop: { x: 3, y: 60, w: 19, h: 18 },
    ...CARRY,
  },
  gzm_scale: {
    chart: { x: 3, y: 10, w: 21, h: 30 },
    price: { x: 26, y: 12, w: 12, h: 16 },
    display: { x: 40, y: 12, w: 22, h: 16 },
    scale: { x: 26, y: 34, w: 36, h: 26 },
    pan: { x: 33, y: 33, w: 18, h: 14 },
    bag: { x: 3, y: 58, w: 13.5, h: 19 },
    goods: { x: 18.5, y: 58, w: 13.5, h: 19 },
  },
  gzm_pay: {
    wechat: { x: 3, y: 30, w: 12, h: 22 },
    alipay: { x: 16.5, y: 30, w: 12, h: 22 },
    speaker: { x: 30, y: 36, w: 10, h: 16 },
    cash: { x: 42, y: 36, w: 12, h: 16 },
    bag: { x: 3, y: 58, w: 13.5, h: 19 },
    ecobag: { x: 18.5, y: 58, w: 13.5, h: 19 },
    goods: { x: 34, y: 58, w: 13.5, h: 19 },
    change: { x: 51, y: 64, w: 9, h: 13 },
  },
};

/* ------------------------------------------------------------------ seasons */

export type Season = "spring" | "summer" | "autumn" | "winter";
export const SEASONS: Array<{ id: Season; zh: string; en: string; vi: string; emoji: string }> = [
  { id: "spring", zh: "春", en: "Spring", vi: "Xuân", emoji: "🌱" },
  { id: "summer", zh: "夏", en: "Summer", vi: "Hạ", emoji: "☀️" },
  { id: "autumn", zh: "秋", en: "Autumn", vi: "Thu", emoji: "🍂" },
  { id: "winter", zh: "冬", en: "Winter", vi: "Đông", emoji: "❄️" },
];

/** The season of a month (1–12), Guangzhou-style: spring Mar–May, summer Jun–Aug, autumn Sep–Nov. */
export function seasonOf(month: number): Season {
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  return "winter";
}

/* ------------------------------------------------------------------ catalog */

export type Availability = "available" | "out_of_stock" | "unknown";
export type Unit = "斤" | "两" | "块" | "条" | "把" | "个" | "只" | "根" | "包" | "瓶" | "盒" | "—";

/** One ingredient (or fixture) record. Prices are illustrative, never confirmed real prices. */
export interface MarketProduct {
  id: string;
  marketName: string;
  city: "Guangzhou";
  section: MarketZoneId;
  /** The stallholder role who sells it ("—" for fixtures). */
  vendor: string;
  productName: string;
  pinyin: string;
  en: string;
  vi: string;
  category: string;
  /** Typical Cantonese cooking uses. */
  usesByLang: { en: string; vi: string } | null;
  origin: string;
  unit: Unit;
  /** CNY per unit; 0 for fixtures and services. Illustrative. */
  price: number;
  availability: Availability;
  /** Seasonal stock (illustrative); "all" = all year. */
  season: Season | "all";
  source: "illustrative" | "market_visit";
  /** ISO date the row was checked at a real market; null for illustrative rows. */
  verificationDate: string | null;
  slot: string;
  /** Drawing id in src/components/story/art/GuangzhouMarketArt.tsx. */
  icon: string;
  hsk: HskStage;
}

type Row = [id: string, zh: string, pinyin: string, en: string, vi: string, unit: Unit, price: number, zone: MarketZoneId, slot: string, icon: string, hsk: HskStage, uses?: readonly [string, string], extra?: { season?: Season; origin?: string; availability?: Availability; category?: string }];

const ROWS: Row[] = [
  // 1 · entrance
  ["sign", "街市", "jiēshì", "wet market (Cantonese word for 菜市场)", "chợ (cách nói Quảng Đông của 菜市场)", "—", 0, "gzm_entrance", "sign", "sign", 7],
  ["hours", "营业时间", "yíngyè shíjiān", "opening hours", "giờ mở cửa", "—", 0, "gzm_entrance", "hours", "hours", 4],
  ["map", "导览图", "dǎolǎntú", "market directory map", "sơ đồ chợ", "—", 0, "gzm_entrance", "map", "map", 6],
  ["cheung_fun", "肠粉", "chángfěn", "rice-noodle rolls (Cantonese breakfast)", "bánh cuốn Quảng Đông (bữa sáng)", "盒", 8, "gzm_entrance", "g1", "cheung_fun", 5, ["Steamed to order at breakfast stalls, with soy sauce.", "Hấp tại chỗ ở sạp ăn sáng, rưới xì dầu."]],
  ["youtiao", "油条", "yóutiáo", "fried dough stick", "quẩy", "根", 2, "gzm_entrance", "g2", "youtiao", 4, ["Eaten with congee or soy milk.", "Ăn kèm cháo hoặc sữa đậu nành."]],
  ["congee", "白粥", "báizhōu", "plain rice congee", "cháo trắng", "个", 3, "gzm_entrance", "g3", "congee", 4, ["A light breakfast; add youtiao or pickles.", "Bữa sáng thanh đạm; ăn với quẩy hoặc dưa."]],
  ["trolley", "买菜车", "mǎicài chē", "shopping trolley", "xe kéo đi chợ", "—", 0, "gzm_entrance", "trolley", "trolley", 5],
  // 2 · vegetables
  ["choy_sum", "菜心", "càixīn", "choy sum (flowering Chinese cabbage)", "cải ngồng", "斤", 6, "gzm_veg", "g1", "choy_sum", 4, ["Stir-frying with garlic, blanching with oyster sauce.", "Xào tỏi, chần rồi rưới dầu hào."], { season: "spring" }],
  ["lettuce", "生菜", "shēngcài", "lettuce", "xà lách", "斤", 5, "gzm_veg", "g2", "lettuce", 3, ["Blanched with oyster sauce; quick stir-fry.", "Chần với dầu hào; xào nhanh."]],
  ["napa", "白菜", "báicài", "Chinese cabbage (napa)", "cải thảo", "斤", 3, "gzm_veg", "g3", "napa", 1, ["Soups, stews, stir-fried with vinegar.", "Nấu canh, hầm, xào chua."], { season: "winter" }],
  ["water_spinach", "空心菜", "kōngxīncài", "water spinach", "rau muống", "斤", 5, "gzm_veg", "g4", "water_spinach", 5, ["Stir-fried with garlic or fermented bean curd.", "Xào tỏi hoặc chao."]],
  ["winter_melon", "冬瓜", "dōngguā", "winter melon", "bí đao", "斤", 2.5, "gzm_veg", "g5", "winter_melon", 4, ["Summer soup with pork ribs; cooling.", "Canh mùa hè với sườn; giải nhiệt."], { season: "summer" }],
  ["bitter_melon", "苦瓜", "kǔguā", "bitter melon", "mướp đắng (khổ qua)", "斤", 6, "gzm_veg", "g6", "bitter_melon", 5, ["Stir-fried with egg or beef; cooling soups.", "Xào trứng hoặc thịt bò; nấu canh giải nhiệt."], { season: "summer" }],
  ["lotus_root", "莲藕", "lián'ǒu", "lotus root", "củ sen", "斤", 8, "gzm_veg", "g7", "lotus_root", 6, ["Slow-simmered with pork bones; crisp stir-fry.", "Hầm với xương heo; xào giòn."], { season: "autumn" }],
  ["corn", "玉米", "yùmǐ", "sweet corn", "ngô (bắp)", "根", 3, "gzm_veg", "g8", "corn", 3, ["Sweet soup base with carrot and ribs.", "Làm ngọt nước canh với cà rốt và sườn."]],
  ["bamboo", "春笋", "chūnsǔn", "spring bamboo shoots", "măng xuân", "斤", 12, "gzm_veg", "g9", "bamboo", 6, ["Braised or stir-fried with pork.", "Kho hoặc xào thịt."], { season: "spring" }],
  ["radish", "萝卜", "luóbo", "white radish (daikon)", "củ cải trắng", "斤", 2.5, "gzm_veg", "g10", "radish", 4, ["Beef brisket stew; turnip cake.", "Hầm nạm bò; bánh củ cải."], { season: "winter" }],
  ["tomato", "西红柿", "xīhóngshì", "tomato", "cà chua", "斤", 6, "gzm_veg", "g11", "tomato", 2, ["Stir-fried with egg; soups.", "Xào trứng; nấu canh."]],
  ["potato", "土豆", "tǔdòu", "potato", "khoai tây", "斤", 3, "gzm_veg", "g12", "potato", 3, ["Shredded stir-fry; stews.", "Xào sợi; hầm."]],
  // 3 · fruit
  ["banana", "香蕉", "xiāngjiāo", "banana", "chuối", "斤", 4, "gzm_fruit", "g1", "banana", 1, ["Eaten fresh.", "Ăn tươi."]],
  ["apple", "苹果", "píngguǒ", "apple", "táo", "斤", 7, "gzm_fruit", "g2", "apple", 1, ["Eaten fresh; also in sweet soups.", "Ăn tươi; nấu chè."]],
  ["orange", "橙子", "chéngzi", "orange", "cam", "斤", 6, "gzm_fruit", "g3", "orange", 2, ["Eaten fresh; a classic winter fruit.", "Ăn tươi; trái cây mùa đông."], { season: "winter" }],
  ["lychee", "荔枝", "lìzhī", "lychee", "vải", "斤", 15, "gzm_fruit", "g4", "lychee", 5, ["Eaten fresh in early summer; Guangdong's star fruit.", "Ăn tươi đầu hè; đặc sản Quảng Đông."], { season: "summer", origin: "增城 (illustrative)" }],
  ["mango", "芒果", "mángguǒ", "mango", "xoài", "斤", 10, "gzm_fruit", "g5", "mango", 4, ["Eaten fresh; mango desserts.", "Ăn tươi; làm tráng miệng."], { season: "summer" }],
  ["pomelo", "柚子", "yòuzi", "pomelo", "bưởi", "个", 12, "gzm_fruit", "g6", "pomelo", 5, ["Eaten fresh around Mid-Autumn; peel for sweet soup.", "Ăn dịp Trung thu; vỏ nấu chè."], { season: "autumn" }],
  ["strawberry", "草莓", "cǎoméi", "strawberry", "dâu tây", "盒", 25, "gzm_fruit", "g7", "strawberry", 4, ["Eaten fresh.", "Ăn tươi."], { season: "spring" }],
  ["persimmon", "柿子", "shìzi", "persimmon", "hồng", "斤", 6, "gzm_fruit", "g8", "persimmon", 6, ["Eaten fresh in autumn.", "Ăn tươi vào mùa thu."], { season: "autumn" }],
  ["longan", "龙眼", "lóngyǎn", "longan", "nhãn", "斤", 12, "gzm_fruit", "g9", "longan", 6, ["Eaten fresh; dried for soups.", "Ăn tươi; phơi khô nấu canh."], { season: "summer" }],
  ["grape", "葡萄", "pútao", "grapes", "nho", "斤", 10, "gzm_fruit", "g10", "grape", 3, ["Eaten fresh.", "Ăn tươi."]],
  ["watermelon", "西瓜", "xīguā", "watermelon", "dưa hấu", "斤", 3, "gzm_fruit", "g11", "watermelon", 2, ["Eaten fresh in summer.", "Ăn tươi mùa hè."], { season: "summer" }],
  ["sample", "试吃", "shìchī", "free tasting sample", "đồ ăn thử", "—", 0, "gzm_fruit", "sample", "sample", 5],
  // 4 · meat
  ["pork", "猪肉", "zhūròu", "pork", "thịt heo", "斤", 16, "gzm_meat", "g1", "pork", 2, ["Stir-fries, steamed minced pork, soups.", "Xào, thịt băm hấp, nấu canh."], { origin: "本地 (illustrative)" }],
  ["lean_pork", "瘦肉", "shòuròu", "lean pork", "thịt nạc", "斤", 18, "gzm_meat", "g2", "lean_pork", 4, ["Slow-cooked soups; tender slices for stir-fry.", "Canh hầm; thái mỏng để xào."]],
  ["pork_belly", "五花肉", "wǔhuāròu", "pork belly", "thịt ba chỉ", "斤", 17, "gzm_meat", "g3", "pork_belly", 6, ["Red-braised (红烧); roast pork.", "Kho tàu (红烧); heo quay."]],
  ["ribs", "排骨", "páigǔ", "pork spare ribs", "sườn heo", "斤", 28, "gzm_meat", "g4", "ribs", 4, ["Soup with winter melon or lotus root; steamed with black beans.", "Nấu canh bí đao hoặc củ sen; hấp tàu xì."]],
  ["beef", "牛肉", "niúròu", "beef", "thịt bò", "斤", 45, "gzm_meat", "g5", "beef", 2, ["Stir-fried with choy sum; brisket stew.", "Xào cải ngồng; hầm nạm."]],
  ["chicken", "鸡肉", "jīròu", "chicken", "thịt gà", "斤", 22, "gzm_meat", "g6", "chicken", 2, ["White-cut chicken (白切鸡), soups.", "Gà luộc kiểu Quảng (白切鸡), nấu canh."]],
  ["wings", "鸡翅", "jīchì", "chicken wings", "cánh gà", "斤", 24, "gzm_meat", "g7", "wings", 4, ["Braised in cola or soy sauce.", "Kho coca hoặc xì dầu."]],
  ["pork_bones", "猪骨", "zhūgǔ", "pork bones (for stock)", "xương heo (nấu nước dùng)", "斤", 12, "gzm_meat", "g8", "pork_bones", 6, ["The base of slow-simmered Cantonese soup.", "Nền của canh hầm Quảng Đông."]],
  ["block", "砧板", "zhēnbǎn", "chopping block", "thớt", "—", 0, "gzm_meat", "block", "block", 6],
  ["prep", "加工服务", "jiāgōng fúwù", "prep service: 切片 slice · 切块 cube · 剁成小块 chop small · 去皮 skin · 去骨 debone", "dịch vụ sơ chế: 切片 thái lát · 切块 cắt miếng · 剁成小块 chặt nhỏ · 去皮 lạng da · 去骨 rút xương", "—", 0, "gzm_meat", "prep", "prep_meat", 6],
  ["mince", "肉末", "ròumò", "minced pork", "thịt băm", "斤", 18, "gzm_meat", "g9", "mince", 5, ["Steamed pork patty; mapo tofu.", "Chả thịt hấp; đậu phụ Tứ Xuyên."]],
  ["trotters", "猪蹄", "zhūtí", "pig's trotters", "giò heo", "斤", 20, "gzm_meat", "g10", "trotters", 7, ["Braised with ginger and vinegar; soups.", "Kho gừng giấm; nấu canh."]],
  // 5 · seafood
  ["bass", "鲈鱼", "lúyú", "sea bass", "cá vược", "斤", 22, "gzm_seafood", "g1", "bass", 5, ["Steamed whole with ginger and scallion (清蒸).", "Hấp nguyên con với gừng hành (清蒸)."]],
  ["crucian", "鲫鱼", "jìyú", "crucian carp", "cá diếc", "斤", 14, "gzm_seafood", "g2", "crucian", 7, ["Milky fish soup with tofu (many small bones).", "Canh cá nấu đậu phụ, nước trắng (nhiều xương dăm)."]],
  ["shrimp", "鲜虾", "xiānxiā", "fresh live shrimp", "tôm tươi", "斤", 40, "gzm_seafood", "g3", "shrimp", 5, ["Boiled plain (白灼) with soy dip.", "Luộc (白灼) chấm xì dầu."]],
  ["crab", "蟹", "xiè", "crab", "cua", "斤", 60, "gzm_seafood", "g4", "crab", 6, ["Steamed; ginger-scallion stir-fry.", "Hấp; xào gừng hành."], { availability: "out_of_stock" }],
  ["squid", "鱿鱼", "yóuyú", "squid", "mực", "斤", 25, "gzm_seafood", "g5", "squid", 6, ["Stir-fried with celery; grilled.", "Xào cần tây; nướng."]],
  ["clams", "花甲", "huājiǎ", "clams (Cantonese name)", "nghêu (tên Quảng Đông)", "斤", 10, "gzm_seafood", "g6", "clams", 7, ["Stir-fried with black-bean sauce; vermicelli.", "Xào sốt đậu đen; nấu miến."]],
  ["tank", "鱼缸", "yúgāng", "aerated fish tank", "bể cá có sủi oxy", "—", 0, "gzm_seafood", "tank", "tank", 6],
  ["wet_floor", "小心地滑", "xiǎoxīn dì huá", "caution: wet floor", "cẩn thận sàn trơn", "—", 0, "gzm_seafood", "floor", "wet_floor", 5],
  ["scale_off", "去鳞", "qù lín", "scale (a fish)", "đánh vảy", "—", 0, "gzm_seafood", "descale", "descale", 7],
  ["gut", "去内脏", "qù nèizàng", "gut (a fish)", "bỏ ruột", "—", 0, "gzm_seafood", "gut", "gut", 7],
  ["rinse", "清洗", "qīngxǐ", "rinse, clean", "rửa sạch", "—", 0, "gzm_seafood", "sink", "rinse", 5],
  ["grouper", "石斑鱼", "shíbānyú", "grouper", "cá mú", "斤", 68, "gzm_seafood", "g7", "grouper", 8, ["Banquet fish, steamed whole.", "Cá đãi tiệc, hấp nguyên con."]],
  // 6 · tofu
  ["tofu", "豆腐", "dòufu", "tofu (firm, Cantonese 布包豆腐 style)", "đậu phụ", "块", 1.5, "gzm_tofu", "g1", "tofu", 2, ["Pan-fried, braised, stuffed with fish paste.", "Rán, kho, nhồi chả cá."]],
  ["silken", "嫩豆腐", "nèn dòufu", "silken tofu", "đậu phụ non", "盒", 2.5, "gzm_tofu", "g2", "silken", 4, ["Steamed with minced pork; fish soup.", "Hấp thịt băm; canh cá."]],
  ["tofu_skin", "豆皮", "dòupí", "tofu skin", "váng đậu", "斤", 12, "gzm_tofu", "g3", "tofu_skin", 6, ["Rolls, hot pot, cold dishes.", "Cuốn, nhúng lẩu, trộn."]],
  ["yuba", "腐竹", "fǔzhú", "dried yuba sticks", "tàu hũ ky que", "斤", 20, "gzm_tofu", "g4", "yuba", 7, ["Soaked, then braised or in congee with gingko.", "Ngâm rồi kho, hoặc nấu cháo bạch quả."]],
  ["tofu_puff", "豆腐泡", "dòufupào", "fried tofu puffs", "đậu phụ chiên phồng", "斤", 10, "gzm_tofu", "g5", "tofu_puff", 6, ["Braised; stuffed with meat.", "Kho; nhồi thịt."]],
  ["soy_milk", "豆浆", "dòujiāng", "fresh soy milk", "sữa đậu nành", "瓶", 3, "gzm_tofu", "g6", "soy_milk", 3, ["Breakfast drink, hot or cold.", "Đồ uống bữa sáng, nóng hoặc lạnh."]],
  ["tofu_tray", "木盘", "mùpán", "wooden tray", "khay gỗ", "—", 0, "gzm_tofu", "tray", "tray", 7],
  ["fried_tofu", "炸豆腐", "zhá dòufu", "deep-fried tofu cubes", "đậu phụ rán", "块", 1, "gzm_tofu", "g7", "fried_tofu", 5, ["Braised with pork; stuffed (酿豆腐).", "Kho thịt; nhồi (酿豆腐)."]],
  // 7 · dry goods, mushrooms & seasonings
  ["chenpi", "陈皮", "chénpí", "aged tangerine peel", "vỏ quýt khô lâu năm", "两", 15, "gzm_dry", "g1", "chenpi", 8, ["A little in soups, red-bean sweet soup, steamed fish; aroma, not bulk.", "Chút ít cho canh, chè đậu đỏ, cá hấp; tạo hương, không làm chủ liệu."], { origin: "新会 (illustrative)" }],
  ["scallop", "瑶柱", "yáozhù", "dried scallops (conpoy)", "sò điệp khô", "两", 25, "gzm_dry", "g2", "scallop", 9, ["Umami for soups and congee; soak first.", "Tạo vị ngọt cho canh và cháo; ngâm trước."], { availability: "out_of_stock" }],
  ["dates", "红枣", "hóngzǎo", "red dates (jujubes)", "táo đỏ", "斤", 15, "gzm_dry", "g3", "dates", 6, ["Sweetness and colour in soups.", "Tạo ngọt và màu cho canh."]],
  ["goji", "枸杞", "gǒuqǐ", "goji berries", "kỷ tử", "斤", 40, "gzm_dry", "g4", "goji", 7, ["Added near the end of soups.", "Cho vào cuối khi nấu canh."]],
  ["dried_shiitake", "干香菇", "gān xiānggū", "dried shiitake", "nấm đông cô khô", "斤", 50, "gzm_dry", "g5", "dried_shiitake", 6, ["Soaked; braises, steamed chicken.", "Ngâm; kho, gà hấp."]],
  ["rice", "米", "mǐ", "rice", "gạo", "斤", 3.5, "gzm_dry", "g6", "rice", 1, ["Steamed rice; congee.", "Cơm; cháo."]],
  ["shiitake", "香菇", "xiānggū", "fresh shiitake", "nấm hương tươi", "斤", 12, "gzm_dry", "g7", "shiitake", 5, ["Stir-fried with greens; soups.", "Xào rau; nấu canh."]],
  ["enoki", "金针菇", "jīnzhēngū", "enoki mushrooms", "nấm kim châm", "包", 3, "gzm_dry", "g8", "enoki", 6, ["Hot pot; steamed with garlic.", "Lẩu; hấp tỏi."]],
  ["oyster_mush", "平菇", "pínggū", "oyster mushrooms", "nấm sò", "斤", 8, "gzm_dry", "g9", "oyster_mush", 7, ["Stir-fried; soups.", "Xào; nấu canh."]],
  ["sand_ginger", "沙姜", "shājiāng", "sand ginger", "địa liền (sa khương)", "两", 3, "gzm_dry", "g10", "sand_ginger", 8, ["Dip for white-cut chicken; salt-baked chicken.", "Chấm gà luộc; gà hấp muối."]],
  ["ginger", "姜", "jiāng", "ginger", "gừng", "两", 1, "gzm_dry", "g11", "ginger", 4, ["With steamed fish, soups, stir-fries.", "Dùng với cá hấp, canh, món xào."]],
  ["scallion", "葱", "cōng", "spring onion", "hành lá", "把", 2, "gzm_dry", "g12", "scallion", 4, ["Garnish; ginger-scallion oil.", "Rắc lên món ăn; dầu gừng hành."]],
  ["soy", "酱油", "jiàngyóu", "soy sauce", "xì dầu", "瓶", 12, "gzm_dry", "g13", "soy", 3, ["Seasoning; steamed-fish soy.", "Nêm nếm; xì dầu hấp cá."]],
  ["oyster_sauce", "蚝油", "háoyóu", "oyster sauce", "dầu hào", "瓶", 10, "gzm_dry", "g14", "oyster_sauce", 6, ["Over blanched greens; stir-fries.", "Rưới rau chần; món xào."]],
  ["salt", "盐", "yán", "salt", "muối", "包", 2, "gzm_dry", "g15", "salt", 3, ["Basic seasoning.", "Gia vị cơ bản."]],
  ["sugar", "糖", "táng", "sugar", "đường", "包", 6, "gzm_dry", "g16", "sugar", 3, ["Sweet soups; a pinch in stir-fries.", "Chè; một chút cho món xào."]],
  ["pepper", "胡椒", "hújiāo", "white pepper", "hạt tiêu trắng", "瓶", 8, "gzm_dry", "g17", "pepper", 5, ["Pork-tripe soup; congee.", "Canh bao tử heo; cháo."]],
  ["garlic", "蒜", "suàn", "garlic", "tỏi", "两", 1, "gzm_dry", "g18", "garlic", 5, ["Stir-fried greens; steamed seafood.", "Xào rau; hải sản hấp."]],
  // 8 · deli
  ["roast_duck", "烧鸭", "shāoyā", "Cantonese roast duck", "vịt quay Quảng Đông", "斤", 40, "gzm_deli", "g1", "roast_duck", 6, ["Chopped (斩件) and served with plum sauce.", "Chặt miếng (斩件), chấm sốt mận."]],
  ["char_siu", "叉烧", "chāshāo", "char siu (barbecued pork)", "xá xíu", "斤", 45, "gzm_deli", "g2", "char_siu", 6, ["With rice; in buns; fried rice.", "Ăn cơm; làm nhân bánh bao; cơm chiên."]],
  ["lou_mei", "卤味", "lǔwèi", "braised soy-spiced meats", "đồ kho ngũ vị", "斤", 30, "gzm_deli", "g3", "lou_mei", 7, ["A cold platter; with rice or beer.", "Đĩa nguội; ăn cơm hoặc nhắm bia."]],
  ["white_chicken", "白切鸡", "báiqiējī", "white-cut poached chicken", "gà luộc kiểu Quảng", "斤", 35, "gzm_deli", "g4", "white_chicken", 7, ["With ginger-scallion or sand-ginger dip.", "Chấm gừng hành hoặc địa liền."]],
  ["roast_pork", "烧肉", "shāoròu", "crispy roast pork", "heo quay da giòn", "斤", 48, "gzm_deli", "g5", "roast_pork", 7, ["Chopped; offerings; with mustard.", "Chặt miếng; cúng; chấm mù tạt."]],
  ["soy_chicken", "豉油鸡", "chǐyóujī", "soy sauce chicken", "gà xì dầu", "斤", 32, "gzm_deli", "g6", "soy_chicken", 8, ["With rice; a family favourite.", "Ăn cơm; món gia đình."]],
  ["display", "玻璃柜", "bōlíguì", "glass display case", "tủ kính", "—", 0, "gzm_deli", "display", "display", 6],
  ["chop", "斩件", "zhǎnjiàn", "chopped into pieces (to order)", "chặt miếng (theo yêu cầu)", "—", 0, "gzm_deli", "chop", "chop", 8],
  // 9 · scale station
  ["scale", "电子秤", "diànzǐchèng", "electronic scale", "cân điện tử", "—", 0, "gzm_scale", "scale", "scale", 5],
  ["weight", "重量", "zhòngliàng", "weight", "trọng lượng", "—", 0, "gzm_scale", "display", "scale_display", 4],
  ["unit_price", "单价", "dānjià", "unit price (元/斤)", "đơn giá (tệ/cân)", "—", 0, "gzm_scale", "price", "price_card", 6],
  ["jin_chart", "斤两对照表", "jīn liǎng duìzhàobiǎo", "jin–liang conversion chart", "bảng quy đổi cân – lạng", "—", 0, "gzm_scale", "chart", "jin_chart", 7],
  ["scale_bag", "塑料袋", "sùliàodài", "plastic bag", "túi ni lông", "个", 0, "gzm_scale", "bag", "bag", 5],
  // 10 · payment & packing
  ["wechat_pay", "微信支付", "Wēixìn zhīfù", "WeChat Pay", "thanh toán WeChat", "—", 0, "gzm_pay", "wechat", "wechat_qr", 3],
  ["alipay", "支付宝", "Zhīfùbǎo", "Alipay", "Alipay", "—", 0, "gzm_pay", "alipay", "alipay_qr", 3],
  ["speaker", "收款音箱", "shōukuǎn yīnxiāng", "payment speaker (announces the amount)", "loa báo nhận tiền", "—", 0, "gzm_pay", "speaker", "speaker", 7],
  ["cash", "现金", "xiànjīn", "cash", "tiền mặt", "—", 0, "gzm_pay", "cash", "cash", 4],
  ["pay_bag", "袋子", "dàizi", "bag", "cái túi", "个", 0, "gzm_pay", "bag", "bag", 3],
  ["eco_bag", "环保袋", "huánbǎodài", "reusable shopping bag", "túi bảo vệ môi trường", "个", 0, "gzm_pay", "ecobag", "ecobag", 6],
  ["change", "零钱", "língqián", "small change", "tiền lẻ", "—", 0, "gzm_pay", "change", "change", 5],
  ["separate", "分开装", "fēnkāi zhuāng", "pack separately (meat apart from vegetables)", "đựng riêng (thịt riêng với rau)", "—", 0, "gzm_pay", "goods", "separate", 6],
];

const VENDOR_ROLE: Partial<Record<MarketZoneId, string>> = { gzm_veg: "菜贩", gzm_fruit: "水果摊老板", gzm_meat: "肉摊老板", gzm_seafood: "海鲜摊老板", gzm_tofu: "豆腐摊老板", gzm_dry: "干货摊老板", gzm_deli: "熟食摊老板", gzm_entrance: "早餐摊" };

export const MARKET_CATALOG: MarketProduct[] = ROWS.map(([id, zh, pinyin, en, vi, unit, price, section, slot, icon, hsk, uses, extra]) => ({
  id,
  marketName: MARKET_NAME,
  city: "Guangzhou",
  section,
  vendor: price > 0 ? VENDOR_ROLE[section] ?? "—" : "—",
  productName: zh,
  pinyin,
  en,
  vi,
  category: extra?.category ?? marketZoneById(section).zh,
  usesByLang: uses ? { en: uses[0], vi: uses[1] } : null,
  origin: extra?.origin ?? "unknown",
  unit,
  price,
  availability: extra?.availability ?? "unknown",
  season: extra?.season ?? "all",
  source: "illustrative",
  verificationDate: null,
  slot,
  icon,
  hsk,
}));

export const productById = (id: string) => MARKET_CATALOG.find((p) => p.id === id);
export const productByName = (zh: string) => MARKET_CATALOG.find((p) => p.productName === zh);
export const productByIcon = (icon: string) => MARKET_CATALOG.find((p) => p.icon === icon);
export const productsInZone = (zone: MarketZoneId) => MARKET_CATALOG.filter((p) => p.section === zone);
export const isSellableProduct = (p: MarketProduct) => p.price > 0;

/** In season, out of season, or all-year (illustrative). */
export function seasonStatus(p: MarketProduct, season: Season): "in" | "out" | "all" {
  if (p.season === "all") return "all";
  return p.season === season ? "in" : "out";
}

/** "菜心多少钱一斤？" style example sentence for a product card. */
export function exampleSentence(p: MarketProduct): string {
  if (p.price <= 0) return `请问，${p.productName}在哪里？`;
  if (p.unit === "斤" || p.unit === "两") return `${p.productName}多少钱一${p.unit}？`;
  return `${p.productName}多少钱一${p.unit}？`;
}

/* ------------------------------------------------------------------ glossary */

export const MARKET_GLOSSARY: Glossary = Object.fromEntries(MARKET_CATALOG.map((p) => [p.productName, [p.en, p.vi, p.hsk, p.pinyin] as const]));

/** The drawing for a hotspot word. */
export const MARKET_WORD_ICON: Record<string, string> = Object.fromEntries(MARKET_CATALOG.map((p) => [p.productName, p.icon]));

/**
 * Hotspot specs for a dialogue scene from catalog ids: "choy_sum" puts 菜心 on its own slot,
 * "pan@choy_sum" puts it on another slot of the scene (e.g. on the scale pan).
 */
export function G(...ids: string[]): string[] {
  return ids.map((spec) => {
    const [slot, id] = spec.includes("@") ? (spec.split("@") as [string, string]) : [null, spec];
    const p = productById(id);
    if (!p) throw new Error(`guangzhou market catalog has no "${id}"`);
    return `${slot ?? p.slot}:${p.productName}`;
  });
}
