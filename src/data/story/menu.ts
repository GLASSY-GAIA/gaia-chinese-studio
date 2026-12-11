import type { MenuCategory, MenuItem, SauceItem } from "@/types/story";

/*
 * The ordering tablet (点餐平板) and DIY sauce bar (蘸料台) of the story's simulated Chengdu branch.
 *
 * Dish names are real hot pot dishes; PRICES ARE SIMULATED for learning (see branch.ts): they are
 * in a realistic range but are not a real branch's menu, and the UI says so.
 */

export const MENU_TABS: Array<{ id: MenuCategory; zh: string; pinyin: string; byLang: Record<string, string> }> = [
  { id: "broths", zh: "锅底", pinyin: "guōdǐ", byLang: { en: "Soup bases", vi: "Nước lẩu" } },
  { id: "meats", zh: "肉类", pinyin: "ròulèi", byLang: { en: "Meat", vi: "Thịt" } },
  { id: "seafood", zh: "海鲜丸类", pinyin: "hǎixiān wánlèi", byLang: { en: "Seafood & balls", vi: "Hải sản & viên" } },
  { id: "offal", zh: "毛肚内脏", pinyin: "máodǔ nèizàng", byLang: { en: "Tripe & offal", vi: "Sách & nội tạng" } },
  { id: "veggies", zh: "素菜", pinyin: "sùcài", byLang: { en: "Veg, mushrooms & tofu", vi: "Rau, nấm & đậu" } },
  { id: "staples", zh: "主食特色", pinyin: "zhǔshí tèsè", byLang: { en: "Noodles & specials", vi: "Mì & món đặc biệt" } },
  { id: "drinks", zh: "饮品", pinyin: "yǐnpǐn", byLang: { en: "Drinks", vi: "Đồ uống" } },
];

type Tag = readonly [zh: string, en: string, vi: string];
const G = {
  beef: ["牛肉", "Beef", "Bò"],
  lamb: ["羊肉", "Lamb", "Cừu"],
  pork: ["猪肉", "Pork", "Heo"],
  seafood: ["海鲜", "Seafood", "Hải sản"],
  balls: ["丸子", "Meatballs", "Viên"],
  offal: ["内脏", "Offal", "Nội tạng"],
  veg: ["蔬菜", "Vegetables", "Rau"],
  mushroom: ["菌菇", "Mushrooms", "Nấm"],
  tofu: ["豆制品", "Tofu", "Đậu"],
  noodles: ["粉面", "Noodles", "Mì & miến"],
  special: ["特色", "Specials", "Đặc biệt"],
} as const satisfies Record<string, Tag>;

const m = (
  id: string,
  category: MenuCategory,
  zh: string,
  pinyin: string,
  en: string,
  vi: string,
  price: number,
  halfPrice: number | undefined,
  icon: string,
  hskLevel: MenuItem["hskLevel"],
  extra: { spice?: MenuItem["spice"]; cook?: Tag; group?: Tag } = {},
): MenuItem => ({
  id,
  category,
  zh,
  pinyin,
  nameByLang: { en, vi },
  price,
  ...(halfPrice != null ? { halfPrice } : {}),
  icon,
  hskLevel,
  ...(extra.spice != null ? { spice: extra.spice } : {}),
  ...(extra.cook ? { cookTimeByLang: { zh: extra.cook[0], en: extra.cook[1], vi: extra.cook[2] } } : {}),
  ...(extra.group ? { groupByLang: { zh: extra.group[0], en: extra.group[1], vi: extra.group[2] } } : {}),
});

const sec = (n: number): Tag => [`${n}秒`, `${n} s`, `${n} giây`];
const min = (n: number): Tag => [`${n}分钟`, `${n} min`, `${n} phút`];

export const MENU: MenuItem[] = [
  // 锅底 Soup bases, spice 0–3 (the twin and four-grid pots hold several broths)
  m("mala_pot", "broths", "麻辣锅", "málà guō", "Sichuan mala broth", "Lẩu cay tê Tứ Xuyên", 52, undefined, "pot_mala", 4, { spice: 3 }),
  m("tomato_pot", "broths", "番茄锅", "fānqié guō", "Tomato broth", "Lẩu cà chua", 38, undefined, "pot_tomato", 2, { spice: 0 }),
  m("mushroom_pot", "broths", "菌汤锅", "jūntāng guō", "Mushroom broth", "Lẩu nấm", 38, undefined, "pot_mushroom", 4, { spice: 0 }),
  m("clear_pot", "broths", "清汤锅", "qīngtāng guō", "Clear broth", "Lẩu nước trong", 28, undefined, "pot_clear", 3, { spice: 0 }),
  m("butter_pot", "broths", "牛油锅", "niúyóu guō", "Beef-tallow spicy broth", "Lẩu mỡ bò cay", 58, undefined, "pot_butter", 5, { spice: 3 }),
  m("sanxian_pot", "broths", "三鲜锅", "sānxiān guō", "Three-delicacy broth", "Lẩu tam tiên", 32, undefined, "pot_chicken", 4, { spice: 0 }),
  m("quad_pot", "broths", "四宫格锅", "sìgōnggé guō", "Four-grid pot (four broths)", "Nồi bốn ngăn (bốn vị)", 68, undefined, "pot_quad", 6, { spice: 2 }),
  m("yuanyang_pot", "broths", "鸳鸯锅", "yuānyāng guō", "Twin pot (two broths)", "Nồi uyên ương (hai vị)", 58, undefined, "pot_twin", 3, { spice: 1 }),
  // 肉类 Meat
  m("fatty_beef", "meats", "肥牛", "féiniú", "Fatty beef slices", "Bò béo", 58, 30, "beef_slices", 3, { cook: sec(30), group: G.beef }),
  m("tender_beef", "meats", "嫩牛肉", "nèn niúròu", "Tender marinated beef", "Bò mềm tẩm", 48, 26, "beef_bowl", 4, { cook: min(1), group: G.beef }),
  m("lamb_roll", "meats", "羊肉卷", "yángròu juǎn", "Lamb rolls", "Thịt cừu cuộn", 52, 28, "pork_slices", 4, { cook: sec(30), group: G.lamb }),
  m("pork_belly", "meats", "五花肉", "wǔhuāròu", "Pork belly slices", "Ba chỉ heo", 42, 22, "pork_slices", 4, { cook: min(2), group: G.pork }),
  // 海鲜丸类 Seafood & balls
  m("shrimp_paste", "seafood", "虾滑", "xiāhuá", "Shrimp paste", "Chả tôm viên", 48, 26, "shrimp_paste", 3, { cook: min(2), group: G.seafood }),
  m("fish_slices", "seafood", "鱼片", "yúpiàn", "Fish slices", "Cá phi lê", 38, 20, "fish_slices", 3, { cook: min(1), group: G.seafood }),
  m("squid", "seafood", "鱿鱼", "yóuyú", "Squid", "Mực", 36, 19, "squid", 5, { cook: sec(40), group: G.seafood }),
  m("beef_balls", "seafood", "牛肉丸", "niúròu wán", "Beef balls", "Bò viên", 32, 17, "meatballs", 3, { cook: min(3), group: G.balls }),
  m("fish_balls", "seafood", "鱼丸", "yú wán", "Fish balls", "Cá viên", 28, 15, "meatballs", 3, { cook: min(3), group: G.balls }),
  // 毛肚内脏 Tripe & offal
  m("beef_tripe", "offal", "毛肚", "máodǔ", "Beef tripe", "Sách bò", 62, 33, "tripe", 4, { cook: ["七上八下·15秒", "15 s: dip it 7 up, 8 down", "15 giây: nhúng lên xuống 7–8 lần"], group: G.offal }),
  m("duck_intestine", "offal", "鸭肠", "yācháng", "Duck intestines", "Ruột vịt", 38, 20, "duck_intestine", 6, { cook: sec(10), group: G.offal }),
  m("beef_aorta", "offal", "黄喉", "huánghóu", "Beef aorta", "Cuống tim bò", 38, 20, "aorta", 6, { cook: min(1), group: G.offal }),
  m("duck_blood", "offal", "鸭血", "yāxuè", "Duck blood tofu", "Tiết vịt", 22, 12, "duck_blood", 5, { cook: min(3), group: G.special }),
  // 素菜 Veg, mushrooms & tofu
  m("lettuce", "veggies", "生菜", "shēngcài", "Lettuce", "Xà lách", 12, 7, "greens", 3, { cook: sec(20), group: G.veg }),
  m("spinach", "veggies", "菠菜", "bōcài", "Spinach", "Rau chân vịt", 14, 8, "greens", 4, { cook: sec(30), group: G.veg }),
  m("napa_cabbage", "veggies", "白菜", "báicài", "Napa cabbage", "Cải thảo", 12, 7, "cabbage", 2, { cook: min(2), group: G.veg }),
  m("enoki", "veggies", "金针菇", "jīnzhēngū", "Enoki mushrooms", "Nấm kim châm", 18, 10, "enoki", 4, { cook: min(2), group: G.mushroom }),
  m("shiitake", "veggies", "香菇", "xiānggū", "Shiitake mushrooms", "Nấm hương", 18, 10, "enoki", 4, { cook: min(3), group: G.mushroom }),
  m("tofu", "veggies", "豆腐", "dòufu", "Tofu", "Đậu hũ", 14, 8, "tofu", 2, { cook: min(3), group: G.tofu }),
  m("frozen_tofu", "veggies", "冻豆腐", "dòng dòufu", "Frozen tofu", "Đậu hũ đông", 16, 9, "tofu", 5, { cook: min(4), group: G.tofu }),
  m("tofu_skin", "veggies", "豆皮", "dòupí", "Tofu skin", "Váng đậu", 16, 9, "tofu_roll", 4, { cook: min(1), group: G.tofu }),
  // 主食特色 Noodles & specials
  m("wide_noodles", "staples", "宽粉", "kuānfěn", "Wide sweet-potato noodles", "Miến dẹt", 14, 8, "noodles", 5, { cook: min(5), group: G.noodles }),
  m("instant_noodles", "staples", "方便面", "fāngbiànmiàn", "Instant noodles", "Mì gói", 8, undefined, "noodles", 3, { cook: min(3), group: G.noodles }),
  m("hand_pulled", "staples", "拉面", "lāmiàn", "Hand-pulled noodles (dancing-noodle show)", "Mì kéo tay (biểu diễn múa mì)", 12, undefined, "noodle_long", 4, { cook: min(2), group: G.noodles }),
  m("potato_slices", "staples", "土豆片", "tǔdòu piàn", "Potato slices", "Khoai tây lát", 14, 8, "potato", 3, { cook: min(4), group: G.special }),
  m("lotus_root", "staples", "藕片", "ǒu piàn", "Lotus root slices", "Ngó sen lát", 16, 9, "lotus", 6, { cook: min(3), group: G.special }),
  // 饮品 Drinks
  m("sour_plum", "drinks", "酸梅汤", "suānméitāng", "Sour plum drink", "Nước ô mai", 18, undefined, "sour_plum", 2),
  m("lemon_water", "drinks", "柠檬水", "níngméng shuǐ", "Lemon water (free)", "Nước chanh (miễn phí)", 0, undefined, "lemon_water", 2),
  m("soy_milk", "drinks", "豆浆", "dòujiāng", "Soy milk", "Sữa đậu nành", 15, undefined, "soy_milk", 3),
  m("beer", "drinks", "啤酒", "píjiǔ", "Beer", "Bia", 15, undefined, "beer", 2),
];

export const menuById = (id: string) => MENU.find((d) => d.id === id);

/** The self-serve sauce fee (小料费), per person, CNY. */
export const SAUCE_FEE = 10;

const s = (id: string, zh: string, pinyin: string, en: string, vi: string, icon: string, hskLevel: SauceItem["hskLevel"]): SauceItem => ({
  id,
  zh,
  pinyin,
  nameByLang: { en, vi },
  icon,
  hskLevel,
});

export const SAUCES: SauceItem[] = [
  s("sesame_oil", "香油", "xiāngyóu", "sesame oil", "dầu mè", "sauce_oil", 4),
  s("garlic", "蒜泥", "suànní", "minced garlic", "tỏi băm", "sauce_garlic", 5),
  s("cilantro", "香菜", "xiāngcài", "coriander", "ngò rí", "sauce_cilantro", 4),
  s("scallion", "葱花", "cōnghuā", "chopped scallion", "hành lá", "sauce_scallion", 4),
  s("sesame", "芝麻酱", "zhīmajiàng", "sesame paste", "sốt mè", "sauce_sesame", 4),
  s("soy", "生抽", "shēngchōu", "light soy sauce", "xì dầu", "sauce_oil", 6),
  s("oyster", "蚝油", "háoyóu", "oyster sauce", "dầu hào", "sauce_beef", 6),
  s("chili", "小米辣", "xiǎomǐlà", "bird's-eye chili", "ớt hiểm", "sauce_chili", 5),
  s("peanut", "花生碎", "huāshēng suì", "crushed peanuts", "đậu phộng giã", "sauce_sesame", 5),
  s("vinegar", "醋", "cù", "vinegar", "giấm", "sauce_oil", 4),
  s("chili_powder", "辣椒面", "làjiāo miàn", "chili powder", "ớt bột", "sauce_chili", 5),
];
