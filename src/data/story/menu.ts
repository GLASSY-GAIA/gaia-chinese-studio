import type { MenuCategory, MenuItem, SauceItem } from "@/types/story";

/*
 * The Haidilao ordering tablet (海底捞点餐平板) and DIY sauce bar (小料台).
 *
 * Dishes are real Haidilao menu items (mainland China menu and haidilaohotpot.vn/vi/thuc-don).
 * Prices are typical mainland-China reference prices in CNY; they vary by city and season, and
 * the story uses them only so ordering, half portions (半份) and bill talk feel real.
 */

export const MENU_TABS: Array<{ id: MenuCategory; zh: string; pinyin: string; byLang: Record<string, string> }> = [
  { id: "broths", zh: "锅底", pinyin: "guōdǐ", byLang: { en: "Soup Bases", vi: "Nước lẩu" } },
  { id: "meats", zh: "肉类", pinyin: "ròulèi", byLang: { en: "Meats", vi: "Thịt" } },
  { id: "signatures", zh: "招牌菜", pinyin: "zhāopáicài", byLang: { en: "Signatures", vi: "Món đặc trưng" } },
  { id: "veggies", zh: "蔬菜", pinyin: "shūcài", byLang: { en: "Veggies", vi: "Rau" } },
  { id: "drinks", zh: "饮品", pinyin: "yǐnpǐn", byLang: { en: "Drinks", vi: "Đồ uống" } },
];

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
): MenuItem => ({ id, category, zh, pinyin, nameByLang: { en, vi }, price, ...(halfPrice != null ? { halfPrice } : {}), icon, hskLevel });

export const MENU: MenuItem[] = [
  // 锅底 Soup bases (whole pots; the twin pot 鸳鸯锅 holds two)
  m("tomato_pot", "broths", "番茄锅", "fānqié guō", "Tomato broth", "Lẩu cà chua", 38, undefined, "pot_tomato", 2),
  m("sanxian_pot", "broths", "三鲜锅", "sānxiān guō", "Three-delicacy clear broth", "Lẩu tam tiên", 28, undefined, "pot_clear", 3),
  m("yuanyang_pot", "broths", "鸳鸯锅", "yuānyāng guō", "Twin pot (two broths)", "Nồi uyên ương (hai vị)", 58, undefined, "pot_twin", 3),
  m("mala_pot", "broths", "清油麻辣锅", "qīngyóu málà guō", "Sichuan clear-oil mala broth", "Lẩu cay tê dầu trong", 48, undefined, "pot_mala", 5),
  m("mushroom_pot", "broths", "菌汤锅", "jūntāng guō", "Wild mushroom broth", "Lẩu nấm", 38, undefined, "pot_mushroom", 4),
  m("pork_tripe_chicken_pot", "broths", "猪肚鸡锅", "zhūdǔjī guō", "Pork-tripe chicken broth", "Lẩu gà bao tử heo", 68, undefined, "pot_chicken", 6),
  // 肉类 Meats
  m("fatty_beef", "meats", "精品肥牛", "jīngpǐn féiniú", "Premium fatty beef", "Bò béo thượng hạng", 62, 33, "beef_slices", 3),
  m("pork_collar", "meats", "猪梅花肉", "zhū méihuā ròu", "Pork collar", "Thịt nạc vai heo", 46, 25, "pork_slices", 4),
  m("wagyu", "meats", "日本和牛", "Rìběn hé niú", "Japanese Wagyu", "Bò Wagyu Nhật", 198, 108, "wagyu", 5),
  m("beef_tripe", "meats", "捞派毛肚", "lāopài máodǔ", "Haidilao beef tripe", "Sách bò Haidilao", 68, 36, "tripe", 4),
  m("smooth_beef", "meats", "捞派滑牛肉", "lāopài huá niúròu", "Haidilao tender marinated beef", "Bò mềm tẩm Haidilao", 48, 26, "beef_bowl", 4),
  m("beef_aorta", "meats", "黄喉", "huánghóu", "Beef aorta", "Cuống tim bò", 38, 20, "aorta", 6),
  m("duck_intestine", "meats", "鸭肠", "yācháng", "Duck intestines", "Ruột vịt", 38, 20, "duck_intestine", 6),
  m("basa_fish", "meats", "巴沙鱼片", "bāshā yúpiàn", "Basa fish slices", "Cá basa phi lê", 36, 19, "fish_slices", 5),
  // 招牌菜 Signatures
  m("shrimp_paste", "signatures", "招牌虾滑", "zhāopái xiāhuá", "Signature shrimp paste", "Chả tôm đặc trưng", 46, 25, "shrimp_paste", 3),
  m("tofu_rolls", "signatures", "响铃卷", "xiǎnglíng juǎn", "Crispy tofu-skin rolls", "Cuốn đậu hũ giòn", 28, 15, "tofu_roll", 5),
  m("kungfu_noodles", "signatures", "捞派捞面", "lāopài lāomiàn", "Kung Fu dancing noodles", "Mì múa Haidilao", 12, undefined, "noodles", 4),
  m("brown_sugar_ciba", "signatures", "红糖糍粑", "hóngtáng cíbā", "Brown-sugar rice cakes", "Bánh nếp đường nâu", 28, 15, "ciba", 4),
  m("gluten_puffs", "signatures", "油面筋", "yóu miànjīn", "Fried gluten puffs", "Mì căn chiên", 12, 7, "gluten_puff", 6),
  // 蔬菜 Veggies
  m("baby_cabbage", "veggies", "娃娃菜", "wáwácài", "Baby cabbage", "Cải thảo non", 18, 10, "cabbage", 2),
  m("frozen_tofu", "veggies", "冻豆腐", "dòng dòufu", "Frozen tofu", "Đậu hũ đông", 16, 9, "tofu", 5),
  m("potato_slices", "veggies", "土豆片", "tǔdòu piàn", "Potato slices", "Khoai tây lát", 14, 8, "potato", 3),
  m("enoki", "veggies", "金针菇", "jīnzhēngū", "Enoki mushrooms", "Nấm kim châm", 18, 10, "enoki", 4),
  m("corn", "veggies", "玉米", "yùmǐ", "Sweet corn", "Bắp ngọt", 14, 8, "corn", 3),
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
  s("sesame", "芝麻酱", "zhīmajiàng", "sesame paste", "sốt mè", "sauce_sesame", 3),
  s("garlic", "蒜泥", "suànní", "minced garlic", "tỏi băm", "sauce_garlic", 3),
  s("cilantro", "香菜", "xiāngcài", "cilantro", "ngò rí", "sauce_cilantro", 3),
  s("scallion", "葱花", "cōnghuā", "chopped scallion", "hành lá", "sauce_scallion", 3),
  s("chili", "小米辣", "xiǎomǐlà", "bird's-eye chili", "ớt hiểm", "sauce_chili", 4),
  s("beef_bits", "牛肉粒", "niúròu lì", "diced beef", "bò hạt lựu", "sauce_beef", 3),
  s("sesame_oil", "香油", "xiāngyóu", "sesame oil", "dầu mè", "sauce_oil", 3),
];
