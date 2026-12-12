import type { MenuCategory, MenuItem, SauceItem } from "@/types/story";

/*
 * The ordering tablet (点餐平板) and DIY sauce bar (蘸料台) of the story's branch.
 *
 * The dishes, tab order and prices follow Haidilao Vietnam's printed menu (haidilaohotpot.vn/vi/thuc-don,
 * itemised copy read 2026-12-12): every dish on it carries its VND price in `vnd`. The story is set in
 * Chengdu, so the tablet charges yuan: ¥ = VND ÷ 3,600, rounded. Where the menu prints only a half
 * portion or a "from" price, that is the half price and the full portion is twice it. A few classic
 * Sichuan dishes the stories need (麻辣锅's cousins, 黄喉, 酸梅汤…) are not on the Vietnamese menu; they
 * have no `vnd` and a simulated price, and the UI marks them so.
 */

export const MENU_TABS: Array<{ id: MenuCategory; zh: string; pinyin: string; byLang: Record<string, string> }> = [
  { id: "broths", zh: "锅底", pinyin: "guōdǐ", byLang: { en: "Soup bases", vi: "Nước lẩu" } },
  { id: "meats", zh: "肉类", pinyin: "ròulèi", byLang: { en: "Meat", vi: "Thịt" } },
  { id: "offal", zh: "毛肚内脏", pinyin: "máodǔ nèizàng", byLang: { en: "Tripe & offal", vi: "Lá sách & lòng" } },
  { id: "seafood", zh: "海鲜", pinyin: "hǎixiān", byLang: { en: "Seafood", vi: "Hải sản" } },
  { id: "veggies", zh: "蔬菜菌菇", pinyin: "shūcài jūngū", byLang: { en: "Veg, mushrooms & tofu", vi: "Rau, nấm & đậu phụ" } },
  { id: "staples", zh: "主食小吃", pinyin: "zhǔshí xiǎochī", byLang: { en: "Noodles & sides", vi: "Mì, miến & món kèm" } },
  { id: "drinks", zh: "甜品饮品", pinyin: "tiánpǐn yǐnpǐn", byLang: { en: "Desserts & drinks", vi: "Tráng miệng & đồ uống" } },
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
  dessert: ["甜品", "Desserts", "Tráng miệng"],
  drink: ["饮品", "Drinks", "Đồ uống"],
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
  extra: { spice?: MenuItem["spice"]; cook?: Tag; group?: Tag; vnd?: number; vndHalf?: boolean } = {},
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
  ...(extra.vnd != null ? { vnd: extra.vnd, ...(extra.vndHalf ? { vndIsHalf: true } : {}) } : {}),
});

/** VND → whole yuan at 3,600 ₫ per ¥. */
const cny = (vnd: number) => Math.round(vnd / 3600);
/** A dish the menu prices once: full price only. */
const one = (vnd: number) => [cny(vnd), undefined, { vnd }] as const;
/** A dish the menu prices by its half portion ("nửa phần" / "từ …"): full = 2 × half. */
const half = (vnd: number) => [cny(vnd) * 2, cny(vnd), { vnd, vndHalf: true }] as const;

const sec = (n: number): Tag => [`${n}秒`, `${n} s`, `${n} giây`];
const min = (n: number): Tag => [`${n}分钟`, `${n} min`, `${n} phút`];

/** A dish priced from the Vietnamese menu: [full ¥, half ¥, VND]. */
function mv(
  id: string,
  category: MenuCategory,
  zh: string,
  pinyin: string,
  en: string,
  vi: string,
  price: readonly [number, number | undefined, { vnd: number; vndHalf?: boolean }],
  icon: string,
  hskLevel: MenuItem["hskLevel"],
  extra: { spice?: MenuItem["spice"]; cook?: Tag; group?: Tag } = {},
): MenuItem {
  return m(id, category, zh, pinyin, en, vi, price[0], price[1], icon, hskLevel, { ...extra, ...price[2] });
}

export const MENU: MenuItem[] = [
  // 锅底 Nước lẩu, spice 0–3 (the twin and four-grid pots hold several broths)
  mv("mala_pot", "broths", "麻辣锅", "málà guō", "Mala spicy chili-oil broth", "Lẩu dầu cay Mala", one(75600), "pot_mala", 4, { spice: 3 }),
  mv("milk_mala_pot", "broths", "牛奶麻辣锅", "niúnǎi málà guō", "Creamy milk mala broth", "Lẩu sữa Mala", one(64800), "pot_butter", 5, { spice: 2 }),
  mv("tomato_pot", "broths", "番茄锅", "fānqié guō", "Tomato broth", "Lẩu cà chua", one(54000), "pot_tomato", 2, { spice: 0 }),
  mv("mushroom_pot", "broths", "菌汤锅", "jūntāng guō", "Light mushroom broth", "Lẩu nấm thanh nhẹ", one(64800), "pot_mushroom", 4, { spice: 0 }),
  mv("tomyum_pot", "broths", "冬阴功锅", "dōngyīngōng guō", "Thai tom yum broth", "Lẩu Thái", one(54000), "pot_tomato", 6, { spice: 2 }),
  mv("collagen_pot", "broths", "胶原蛋白锅", "jiāoyuán dànbái guō", "Collagen broth", "Lẩu collagen", one(86400), "pot_chicken", 6, { spice: 0 }),
  mv("beef_bone_pot", "broths", "牛骨汤锅", "niúgǔtāng guō", "Beef bone broth", "Lẩu nước dùng xương bò", one(64800), "pot_clear", 5, { spice: 0 }),
  mv("herbal_pot", "broths", "养生药膳锅", "yǎngshēng yàoshàn guō", "Herbal broth", "Lẩu thảo dược", one(43200), "pot_mushroom", 6, { spice: 0 }),
  mv("sour_spicy_pot", "broths", "五彩酸辣锅", "wǔcǎi suānlà guō", "Five-colour hot & sour veg broth", "Lẩu rau củ chua cay ngũ sắc", one(75600), "pot_tomato", 6, { spice: 2 }),
  m("butter_pot", "broths", "牛油锅", "niúyóu guō", "Beef-tallow spicy broth", "Lẩu mỡ bò cay", 21, undefined, "pot_butter", 5, { spice: 3 }),
  m("clear_pot", "broths", "清汤锅", "qīngtāng guō", "Clear broth", "Lẩu nước trong", 12, undefined, "pot_clear", 3, { spice: 0 }),
  m("sanxian_pot", "broths", "三鲜锅", "sānxiān guō", "Three-delicacy broth", "Lẩu tam tiên", 15, undefined, "pot_chicken", 4, { spice: 0 }),
  m("yuanyang_pot", "broths", "鸳鸯锅", "yuānyāng guō", "Twin pot (two broths)", "Nồi uyên ương (hai vị)", 30, undefined, "pot_twin", 3, { spice: 1 }),
  m("quad_pot", "broths", "四宫格锅", "sìgōnggé guō", "Four-grid pot (four broths)", "Nồi bốn ngăn (bốn vị)", 48, undefined, "pot_quad", 6, { spice: 2 }),
  // 肉类 Thịt
  mv("fatty_beef", "meats", "肥牛", "féiniú", "Haidilao fatty beef", "Thịt bò Haidilao", half(129600), "beef_slices", 3, { cook: sec(30), group: G.beef }),
  mv("snowflake_beef", "meats", "雪花牛肉", "xuěhuā niúròu", "Fresh snowflake beef slices", "Thịt bò bông tuyết tươi thái lát", one(162000), "wagyu", 5, { cook: sec(20), group: G.beef }),
  mv("tender_beef", "meats", "嫩牛肉", "nèn niúròu", "Honey-marinated tender beef", "Bò phi lê sốt mật ong", one(129600), "beef_bowl", 4, { cook: min(1), group: G.beef }),
  mv("lamb_roll", "meats", "羊肉卷", "yángròu juǎn", "Haidilao lamb rolls", "Thịt cừu Haidilao", half(129600), "pork_slices", 4, { cook: sec(30), group: G.lamb }),
  mv("pork_collar", "meats", "猪梅花肉", "zhū méihuā ròu", "Pork collar slices", "Nạc dăm heo", half(86400), "pork_slices", 5, { cook: min(2), group: G.pork }),
  mv("pork_belly", "meats", "五花肉", "wǔhuāròu", "Pork belly slices", "Ba chỉ heo", half(64800), "pork_slices", 4, { cook: min(2), group: G.pork }),
  // 毛肚内脏 Lá sách & lòng (listed under Thịt on the Vietnamese menu)
  mv("beef_tripe", "offal", "毛肚", "máodǔ", "Thousand-layer beef tripe", "Lá sách thiên tầng", one(162000), "tripe", 4, { cook: ["七上八下·15秒", "15 s: dip it 7 up, 8 down", "15 giây: nhúng lên xuống 7–8 lần"], group: G.offal }),
  mv("duck_intestine", "offal", "鸭肠", "yācháng", "Duck intestines", "Ruột vịt", half(108000), "duck_intestine", 6, { cook: sec(10), group: G.offal }),
  mv("pork_kidney", "offal", "腰花", "yāohuā", "Pork kidney", "Cật heo", half(97200), "aorta", 6, { cook: sec(30), group: G.offal }),
  mv("duck_blood", "offal", "鸭血", "yāxuè", "Duck blood tofu", "Huyết vịt", one(86400), "duck_blood", 5, { cook: min(3), group: G.offal }),
  m("beef_aorta", "offal", "黄喉", "huánghóu", "Beef aorta", "Cuống tim bò", 30, 15, "aorta", 6, { cook: min(1), group: G.offal }),
  // 海鲜 Hải sản
  mv("jade_shrimp", "seafood", "翡翠虾", "fěicuì xiā", "Jade shrimp", "Tôm phỉ thúy", half(108000), "shrimp_paste", 6, { cook: min(2), group: G.seafood }),
  mv("shrimp_platter", "seafood", "虾滑拼盘", "xiāhuá pīnpán", "Mixed shrimp paste platter", "Tôm băm tổng hợp", one(216000), "shrimp_paste", 5, { cook: min(2), group: G.seafood }),
  mv("shrimp_paste", "seafood", "虾滑", "xiāhuá", "Golden shrimp paste", "Chả tôm Kim Ngọc Mãn Đường", half(108000), "shrimp_paste", 3, { cook: min(2), group: G.seafood }),
  mv("tilapia", "seafood", "鲷鱼片", "diāoyú piàn", "Red tilapia slices", "Cá diêu hồng", half(129600), "fish_slices", 6, { cook: min(1), group: G.seafood }),
  mv("fish_slices", "seafood", "鱼片", "yúpiàn", "Haidilao basa fillet", "Cá basa phi lê Haidilao", half(108000), "fish_slices", 3, { cook: min(1), group: G.seafood }),
  mv("squid", "seafood", "墨鱼仔", "mòyúzǎi", "Baby cuttlefish", "Mực nang baby", one(129600), "squid", 6, { cook: sec(40), group: G.seafood }),
  mv("roe_pouch", "seafood", "鱼子福袋", "yúzǐ fúdài", "Lucky fish-roe pouches", "Túi tiền may mắn trứng cá", half(108000), "dumplings", 6, { cook: min(3), group: G.balls }),
  mv("roe_fuzhu", "seafood", "鱼子腐竹", "yúzǐ fǔzhú", "Tofu-skin rolls with fish roe", "Phù trúc trứng cá", half(75600), "tofu_roll", 6, { cook: min(2), group: G.balls }),
  mv("fish_tofu", "seafood", "鱼豆腐", "yú dòufu", "Fish tofu", "Đậu phụ cá", half(48600), "tofu", 4, { cook: min(2), group: G.balls }),
  m("beef_balls", "seafood", "牛肉丸", "niúròu wán", "Beef balls", "Bò viên", 24, 12, "meatballs", 3, { cook: min(3), group: G.balls }),
  m("fish_balls", "seafood", "鱼丸", "yú wán", "Fish balls", "Cá viên", 20, 10, "meatballs", 3, { cook: min(3), group: G.balls }),
  // 蔬菜菌菇 Rau, nấm & đậu phụ
  mv("veg_platter", "veggies", "蔬菜拼盘", "shūcài pīnpán", "Mixed vegetable platter", "Rau thập cẩm", one(64800), "greens", 3, { cook: min(2), group: G.veg }),
  mv("spinach", "veggies", "菠菜", "bōcài", "Spinach", "Rau bó xôi", half(37800), "greens", 4, { cook: sec(30), group: G.veg }),
  mv("malabar_spinach", "veggies", "木耳菜", "mù'ěrcài", "Malabar spinach", "Rau mồng tơi", one(27000), "greens", 6, { cook: sec(30), group: G.veg }),
  mv("water_spinach", "veggies", "空心菜", "kōngxīncài", "Water spinach", "Rau muống", one(27000), "greens", 5, { cook: sec(30), group: G.veg }),
  mv("bok_choy", "veggies", "上海青", "shànghǎiqīng", "Bok choy", "Cải thìa", one(27000), "cabbage", 5, { cook: min(1), group: G.veg }),
  m("lettuce", "veggies", "生菜", "shēngcài", "Lettuce", "Xà lách", 8, undefined, "greens", 3, { cook: sec(20), group: G.veg }),
  m("napa_cabbage", "veggies", "白菜", "báicài", "Napa cabbage", "Cải thảo", 8, undefined, "cabbage", 2, { cook: min(2), group: G.veg }),
  mv("wild_mushrooms", "veggies", "菌菇拼盘", "jūngū pīnpán", "Premium wild mushroom platter", "Nấm rừng thượng hạng tổng hợp", one(108000), "enoki", 5, { cook: min(3), group: G.mushroom }),
  mv("white_beech", "veggies", "白玉菇", "báiyùgū", "White beech mushrooms", "Nấm bạch tuyết", one(64800), "enoki", 6, { cook: min(2), group: G.mushroom }),
  mv("shiitake", "veggies", "香菇", "xiānggū", "Shiitake mushrooms", "Nấm hương", half(37800), "enoki", 4, { cook: min(3), group: G.mushroom }),
  mv("enoki", "veggies", "金针菇", "jīnzhēngū", "Enoki mushrooms", "Nấm kim châm", half(32400), "enoki", 4, { cook: min(2), group: G.mushroom }),
  mv("cheese_tofu", "veggies", "芝士豆腐", "zhīshì dòufu", "Cheese tofu", "Đậu phụ phô mai", half(64800), "tofu", 5, { cook: min(3), group: G.tofu }),
  mv("tofu_skin", "veggies", "豆皮", "dòupí", "Rolled tofu skin", "Đậu phụ ky cuộn", half(64800), "tofu_roll", 4, { cook: min(1), group: G.tofu }),
  mv("fuzhu", "veggies", "腐竹", "fǔzhú", "Dried tofu sticks", "Phù trúc", one(54000), "tofu_roll", 6, { cook: min(2), group: G.tofu }),
  m("tofu", "veggies", "豆腐", "dòufu", "Tofu", "Đậu hũ", 8, undefined, "tofu", 2, { cook: min(3), group: G.tofu }),
  m("frozen_tofu", "veggies", "冻豆腐", "dòng dòufu", "Frozen tofu", "Đậu hũ đông", 9, undefined, "tofu", 5, { cook: min(4), group: G.tofu }),
  mv("potato_slices", "veggies", "土豆片", "tǔdòu piàn", "Potato slices", "Khoai tây", one(43200), "potato", 3, { cook: min(4), group: G.veg }),
  mv("corn", "veggies", "玉米", "yùmǐ", "Sweet corn", "Bắp Mỹ", half(37800), "corn", 3, { cook: min(5), group: G.veg }),
  m("lotus_root", "veggies", "藕片", "ǒu piàn", "Lotus root slices", "Ngó sen lát", 9, undefined, "lotus", 6, { cook: min(3), group: G.veg }),
  // 主食小吃 Mì, bún, miến & món kèm
  mv("hand_pulled", "staples", "拉面", "lāmiàn", "Haidilao dancing noodles (show)", "Múa mì Haidilao", one(21600), "noodle_long", 4, { cook: min(2), group: G.noodles }),
  mv("konjac", "staples", "魔芋丝", "móyù sī", "Konjac noodles", "Bún sợi nưa", half(43200), "noodles", 6, { cook: min(2), group: G.noodles }),
  mv("wide_noodles", "staples", "宽粉", "kuānfěn", "Sweet-potato noodles", "Miến khoai lang", half(27000), "noodles", 5, { cook: min(5), group: G.noodles }),
  mv("glass_noodles", "staples", "粉丝", "fěnsī", "Glass noodles", "Miến dong", one(32400), "noodles", 4, { cook: min(2), group: G.noodles }),
  mv("instant_noodles", "staples", "方便面", "fāngbiànmiàn", "Instant noodles", "Mì ăn liền", one(10800), "noodles", 3, { cook: min(3), group: G.noodles }),
  mv("fried_mantou", "staples", "炸馒头", "zhá mántou", "Fried mantou buns", "Màn thầu chiên", one(43200), "dumplings", 4, { group: G.special }),
  mv("mini_youtiao", "staples", "小油条", "xiǎo yóutiáo", "Mini fried dough sticks", "Bánh quẩy nhỏ", one(43200), "gluten_puff", 5, { cook: sec(10), group: G.special }),
  mv("egg_dumplings", "staples", "蛋饺", "dànjiǎo", "Egg dumplings", "Hoành thánh trứng", one(54000), "dumplings", 5, { cook: min(3), group: G.special }),
  // 甜品饮品 Tráng miệng & đồ uống
  mv("cheese_snowball", "drinks", "拉丝芝士球", "lāsī zhīshì qiú", "Stretchy cheese snowballs", "Bánh cầu tuyết phô mai kéo sợi", one(64800), "dumplings", 6, { group: G.dessert }),
  mv("brown_sugar_ciba", "drinks", "红糖糍粑", "hóngtáng cíbā", "Brown-sugar rice cakes", "Bánh gạo nếp nhân đường đỏ", one(64800), "ciba", 5, { group: G.dessert }),
  mv("herbal_tea", "drinks", "凉茶", "liángchá", "Herbal tea (Wanglaoji)", "Trà thảo mộc Wanglaoji", one(33000), "sour_plum", 4, { group: G.drink }),
  mv("cola", "drinks", "可乐", "kělè", "Cola (330 ml)", "Coca-Cola Light 330ml", one(33000), "beer", 2, { group: G.drink }),
  mv("mineral_water", "drinks", "矿泉水", "kuàngquánshuǐ", "Bottled water", "Nước suối Dasani", one(10800), "lemon_water", 3, { group: G.drink }),
  m("sour_plum", "drinks", "酸梅汤", "suānméitāng", "Sour plum drink", "Nước ô mai", 9, undefined, "sour_plum", 2, { group: G.drink }),
  m("lemon_water", "drinks", "柠檬水", "níngméng shuǐ", "Lemon-mint water (free)", "Nước chanh bạc hà (miễn phí)", 0, undefined, "lemon_water", 2, { group: G.drink }),
  m("soy_milk", "drinks", "豆浆", "dòujiāng", "Soy milk (free)", "Sữa đậu nành (miễn phí)", 0, undefined, "soy_milk", 3, { group: G.drink }),
  m("beer", "drinks", "啤酒", "píjiǔ", "Beer", "Bia", 9, undefined, "beer", 2, { group: G.drink }),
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
