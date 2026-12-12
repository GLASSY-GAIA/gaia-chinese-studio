import type { HskStage, MeiyijiaZoneId, ServiceStatus, StoreService } from "@/types/story";
import type { Glossary } from "@/data/story/author";

/*
 * 美宜佳 (Meiyijia) store world: the eight zones, where things sit on the 16:9 stage, the branch
 * inventory and the branch services.
 *
 * Prices and promotions here are ILLUSTRATIVE teaching data for a fictional neighbourhood branch in
 * Dongguan. They are typed with the branch inventory schema (source + verificationDate) so the UI
 * can say so, and nothing is ever shown as confirmed real-world stock.
 */

export type Bounds = { x: number; y: number; w: number; h: number };

/* ------------------------------------------------------------------ zones */

export interface StoreZone {
  id: MeiyijiaZoneId;
  order: number;
  zh: string;
  pinyin: string;
  en: string;
  vi: string;
  /** Short label for the zone switcher chip. */
  short: string;
  emoji: string;
  /** Branch services this zone hosts (status pill on the zone). */
  services?: StoreService[];
}

export const ZONES: StoreZone[] = [
  { id: "myj_storefront", order: 1, zh: "店门口与招牌", pinyin: "diàn ménkǒu yǔ zhāopai", en: "Storefront & entrance", vi: "Cửa hàng & biển hiệu", short: "门口", emoji: "🏪" },
  { id: "myj_drinks", order: 2, zh: "饮料冷柜", pinyin: "yǐnliào lěngguì", en: "Drink refrigerator", vi: "Tủ lạnh đồ uống", short: "饮料", emoji: "🥤" },
  { id: "myj_snacks", order: 3, zh: "零食货架", pinyin: "língshí huòjià", en: "Snack shelves", vi: "Kệ đồ ăn vặt", short: "零食", emoji: "🍪" },
  { id: "myj_instant", order: 4, zh: "方便食品与热水区", pinyin: "fāngbiàn shípǐn yǔ rèshuǐ qū", en: "Instant food & hot water", vi: "Đồ ăn liền & nước nóng", short: "速食", emoji: "🍜", services: ["food_heating", "hot_water"] },
  { id: "myj_daily", order: 5, zh: "日用品与冷冻区", pinyin: "rìyòngpǐn yǔ lěngdòng qū", en: "Daily needs & freezer", vi: "Đồ dùng hằng ngày & tủ đông", short: "日用", emoji: "🧴" },
  { id: "myj_promo", order: 6, zh: "优惠活动区", pinyin: "yōuhuì huódòng qū", en: "Promotion display", vi: "Khu khuyến mãi", short: "优惠", emoji: "🏷️", services: ["membership"] },
  { id: "myj_cashier", order: 7, zh: "收银台", pinyin: "shōuyíntái", en: "Cashier counter", vi: "Quầy thu ngân", short: "收银", emoji: "💳" },
  { id: "myj_parcel", order: 8, zh: "快递与便民服务台", pinyin: "kuàidì yǔ biànmín fúwù tái", en: "Parcel & services counter", vi: "Quầy bưu kiện & dịch vụ tiện ích", short: "快递", emoji: "📦", services: ["parcel_pickup", "mobile_topup", "utility_payment"] },
];

export const zoneById = (id: MeiyijiaZoneId) => ZONES.find((z) => z.id === id)!;

/* ------------------------------------------------------------------ stage slots */

/** Shelf grid: 4 columns × 3 rows on the left ~63% of the stage (the clerk stands on the right). */
const COLS = [3, 18.5, 34, 49.5];
const ROWS = [13, 36, 59];
const grid = (rows = ROWS): Record<string, Bounds> => {
  const out: Record<string, Bounds> = {};
  rows.forEach((y, r) => COLS.forEach((x, c) => (out[`g${r * 4 + c + 1}`] = { x, y, w: 13.5, h: 19 })));
  return out;
};

export const MEIYIJIA_SLOTS: Record<MeiyijiaZoneId, Record<string, Bounds>> = {
  myj_storefront: {
    sign: { x: 4, y: 3, w: 56, h: 13 },
    door: { x: 20, y: 24, w: 26, h: 52 },
    hours: { x: 48, y: 28, w: 13, h: 16 },
    aframe: { x: 3, y: 50, w: 14, h: 28 },
    ac: { x: 48, y: 50, w: 13, h: 14 },
  },
  myj_drinks: { sign: { x: 3, y: 1, w: 60, h: 9 }, ...grid() },
  myj_snacks: { sign: { x: 3, y: 1, w: 60, h: 9 }, ...grid() },
  myj_instant: {
    sign: { x: 3, y: 1, w: 60, h: 9 },
    ...grid([13, 36]),
    microwave: { x: 3, y: 58, w: 18, h: 20 },
    hotwater: { x: 24, y: 56, w: 12, h: 22 },
    g9: { x: 38, y: 60, w: 12, h: 17 },
    g10: { x: 51, y: 60, w: 12, h: 17 },
  },
  myj_daily: { sign: { x: 3, y: 1, w: 60, h: 9 }, ...grid() },
  myj_promo: {
    poster: { x: 3, y: 9, w: 30, h: 36 },
    rules: { x: 35, y: 9, w: 28, h: 20 },
    coupon: { x: 35, y: 31, w: 13, h: 16 },
    expiry: { x: 50, y: 31, w: 13, h: 14 },
    e1: { x: 3, y: 58, w: 14, h: 19 },
    e2: { x: 18.5, y: 58, w: 14, h: 19 },
    e3: { x: 34, y: 58, w: 14, h: 19 },
    e4: { x: 49.5, y: 58, w: 13.5, h: 19 },
  },
  myj_cashier: {
    sign: { x: 18, y: 2, w: 34, h: 11 },
    // everything stands on the counter top (y 58%); each icon is a square of side min(w, h)
    wechat: { x: 2, y: 42, w: 9, h: 16 },
    alipay: { x: 11.5, y: 42, w: 9, h: 16 },
    scanner: { x: 21, y: 43.8, w: 8, h: 14.2 },
    pos: { x: 29.5, y: 40.2, w: 10, h: 17.8 },
    receipt: { x: 40, y: 45.6, w: 7, h: 12.4 },
    goods: { x: 47.5, y: 41.1, w: 9.5, h: 16.9 },
    bag: { x: 57.5, y: 42, w: 9, h: 16 },
  },
  myj_parcel: {
    shelf: { x: 3, y: 10, w: 38, h: 40 },
    code: { x: 44, y: 10, w: 19, h: 18 },
    topup: { x: 44, y: 31, w: 19, h: 18 },
    parcel: { x: 3, y: 58, w: 15, h: 19 },
    scanner: { x: 21, y: 63.7, w: 7.5, h: 13.3 },
    phone: { x: 35, y: 65.9, w: 6.25, h: 11.1 },
    receipt: { x: 48, y: 64.8, w: 6.9, h: 12.2 },
  },
};

/* ------------------------------------------------------------------ inventory */

export type Availability = "in_stock" | "out_of_stock" | "unknown";

/** Branch inventory schema (one row per shelf item). */
export interface InventoryItem {
  id: string;
  storeName: "美宜佳";
  city: "Dongguan";
  /** Fictional teaching branch. */
  branch: string;
  productName: string;
  pinyin: string;
  en: string;
  vi: string;
  category: string;
  size: string;
  /** CNY, illustrative. */
  price: number;
  promotion: string | null;
  availability: Availability;
  /** Where the row comes from; "illustrative" = written for the lesson, not checked against a real shelf. */
  source: "illustrative" | "store_visit" | "official_site";
  /** ISO date the row was checked in a real store; null for illustrative rows. */
  verificationDate: string | null;
  zone: MeiyijiaZoneId;
  slot: string;
  /** Drawing id in src/components/story/art/MeiyijiaArt.tsx. */
  icon: string;
  hsk: HskStage;
}

export const BRANCH = "东城社区店 (示例门店)";

type Row = [id: string, zh: string, pinyin: string, en: string, vi: string, category: string, size: string, price: number, promo: string | null, zone: MeiyijiaZoneId, slot: string, icon: string, hsk: HskStage, availability?: Availability];

const ROWS_SRC: Row[] = [
  // Zone 2 · drinks
  ["water", "矿泉水", "kuàngquánshuǐ", "mineral water", "nước khoáng", "饮料", "550ml", 2, null, "myj_drinks", "g1", "water", 1],
  ["cola", "可乐", "kělè", "cola", "cô-ca", "饮料", "330ml", 3.5, null, "myj_drinks", "g2", "cola", 2],
  ["sprite", "雪碧", "xuěbì", "Sprite (lemon-lime soda)", "Sprite (nước chanh có ga)", "饮料", "330ml", 3.5, null, "myj_drinks", "g3", "sprite", 3],
  ["juice", "果汁", "guǒzhī", "fruit juice", "nước ép trái cây", "饮料", "450ml", 5, "第二件半价", "myj_drinks", "g4", "juice", 2],
  ["green_tea", "绿茶", "lǜchá", "bottled green tea (lightly sweet)", "trà xanh đóng chai (ngọt nhẹ)", "茶饮料", "500ml", 3.5, null, "myj_drinks", "g5", "green_tea", 1],
  ["ice_tea", "冰红茶", "bīnghóngchá", "iced black tea (sweet)", "hồng trà đá (ngọt)", "茶饮料", "500ml", 3.5, "买一送一", "myj_drinks", "g6", "ice_tea", 3],
  ["coffee", "咖啡", "kāfēi", "bottled coffee", "cà phê đóng chai", "饮料", "280ml", 6, null, "myj_drinks", "g7", "coffee", 2],
  ["milk_tea", "瓶装奶茶", "píngzhuāng nǎichá", "bottled milk tea", "trà sữa đóng chai", "饮料", "500ml", 6, null, "myj_drinks", "g8", "milk_tea", 3],
  ["milk", "牛奶", "niúnǎi", "milk", "sữa", "乳制品", "250ml", 4.5, null, "myj_drinks", "g9", "milk", 1],
  ["yogurt", "酸奶", "suānnǎi", "yogurt drink", "sữa chua uống", "乳制品", "200g", 6.5, null, "myj_drinks", "g10", "yogurt", 3],
  ["big_water", "大瓶矿泉水", "dà píng kuàngquánshuǐ", "large bottle of mineral water", "chai nước khoáng lớn", "饮料", "1.5L", 4, null, "myj_drinks", "g11", "big_water", 2],
  ["lemon_tea", "柠檬茶", "níngméngchá", "lemon tea (Guangdong favourite)", "trà chanh (món quen thuộc ở Quảng Đông)", "茶饮料", "500ml", 5, null, "myj_drinks", "g12", "lemon_tea", 4],
  // Zone 3 · snacks
  ["chips", "薯片", "shǔpiàn", "potato chips", "khoai tây chiên", "零食", "70g", 6.5, "第二件半价", "myj_snacks", "g1", "chips", 1],
  ["chips_spicy", "麻辣味薯片", "málà wèi shǔpiàn", "mala-flavoured chips", "khoai tây chiên vị cay tê", "零食", "70g", 6.5, null, "myj_snacks", "g2", "chips_spicy", 4, "out_of_stock"],
  ["cookies", "饼干", "bǐnggān", "biscuits, cookies", "bánh quy", "零食", "100g", 5, "买一送一", "myj_snacks", "g3", "cookies", 1],
  ["chocolate", "巧克力", "qiǎokèlì", "chocolate", "sô-cô-la", "零食", "43g", 8, null, "myj_snacks", "g4", "chocolate", 3],
  ["spicy_strip", "辣条", "làtiáo", "spicy gluten strips", "que cay", "零食", "60g", 3, null, "myj_snacks", "g5", "spicy_strip", 4],
  ["nuts", "坚果", "jiānguǒ", "mixed nuts", "hạt dinh dưỡng", "零食", "30g", 7, null, "myj_snacks", "g6", "nuts", 5],
  ["gum", "口香糖", "kǒuxiāngtáng", "chewing gum", "kẹo cao su", "零食", "12粒", 3, null, "myj_snacks", "g7", "gum", 4],
  ["bread", "面包", "miànbāo", "bread", "bánh mì", "零食", "90g", 4.5, null, "myj_snacks", "g8", "bread", 1],
  ["chips_big", "大包薯片", "dà bāo shǔpiàn", "family-size chips", "khoai tây chiên gói lớn", "零食", "135g", 11, null, "myj_snacks", "g9", "chips_big", 4],
  ["cookies_small", "小包饼干", "xiǎo bāo bǐnggān", "small pack of biscuits", "bánh quy gói nhỏ", "零食", "50g", 3, null, "myj_snacks", "g10", "cookies_small", 4],
  ["candy", "糖果", "tángguǒ", "candy", "kẹo", "零食", "60g", 4, null, "myj_snacks", "g11", "candy", 3],
  ["seeds", "瓜子", "guāzǐ", "sunflower seeds", "hạt hướng dương", "零食", "100g", 5, null, "myj_snacks", "g12", "seeds", 4],
  // Zone 4 · instant food & hot water
  ["noodles", "红烧牛肉面", "hóngshāo niúròu miàn", "braised-beef instant noodles (not spicy)", "mì bò hầm (không cay)", "方便面", "桶装", 4.5, null, "myj_instant", "g1", "noodles", 2],
  ["noodles_spicy", "香辣牛肉面", "xiānglà niúròu miàn", "spicy beef instant noodles", "mì bò cay", "方便面", "桶装", 4.5, null, "myj_instant", "g2", "noodles_spicy", 2],
  ["self_heat", "自热火锅", "zìrè huǒguō", "self-heating hot pot", "lẩu tự sôi", "自热食品", "盒装", 25, null, "myj_instant", "g3", "self_heat", 5],
  ["sausage", "火腿肠", "huǒtuǐcháng", "ham sausage", "xúc xích", "方便食品", "根装", 2, null, "myj_instant", "g4", "sausage", 3],
  ["rice_ball", "饭团", "fàntuán", "rice ball (onigiri)", "cơm nắm", "鲜食", "1个", 7, null, "myj_instant", "g5", "rice_ball", 3],
  ["bento", "便当", "biàndāng", "chilled boxed meal (bento)", "cơm hộp ướp lạnh", "鲜食", "盒装", 15, null, "myj_instant", "g6", "bento", 3],
  ["sandwich", "三明治", "sānmíngzhì", "sandwich", "bánh sandwich", "鲜食", "1个", 8, null, "myj_instant", "g7", "sandwich", 3],
  ["egg", "茶叶蛋", "cháyè dàn", "tea egg", "trứng luộc trà", "鲜食", "1个", 2, null, "myj_instant", "g8", "egg", 4],
  ["microwave", "微波炉", "wēibōlú", "microwave oven", "lò vi sóng", "设备", "—", 0, null, "myj_instant", "microwave", "microwave", 3],
  ["hotwater", "热水机", "rèshuǐ jī", "hot-water dispenser", "máy nước nóng", "设备", "—", 0, null, "myj_instant", "hotwater", "hotwater", 2],
  ["chopsticks", "一次性筷子", "yícìxìng kuàizi", "disposable chopsticks", "đũa dùng một lần", "餐具", "1双", 0, null, "myj_instant", "g9", "chopsticks", 4],
  ["fork", "叉子", "chāzi", "plastic fork", "nĩa nhựa", "餐具", "1个", 0, null, "myj_instant", "g10", "fork", 3],
  // Zone 5 · daily needs & freezer
  ["tissue", "纸巾", "zhǐjīn", "tissues", "khăn giấy", "日用品", "10包", 6, null, "myj_daily", "g1", "tissue", 3],
  ["toothbrush", "牙刷", "yáshuā", "toothbrush", "bàn chải đánh răng", "个人护理", "1支", 8, null, "myj_daily", "g2", "toothbrush", 3],
  ["toothpaste", "牙膏", "yágāo", "toothpaste", "kem đánh răng", "个人护理", "90g", 12, null, "myj_daily", "g3", "toothpaste", 3],
  ["wipes", "湿巾", "shījīn", "wet wipes", "khăn ướt", "日用品", "10片", 4, null, "myj_daily", "g4", "wipes", 4],
  ["shampoo", "洗发水", "xǐfàshuǐ", "shampoo", "dầu gội", "个人护理", "200ml", 25, null, "myj_daily", "g5", "shampoo", 4],
  ["shampoo_small", "旅行装洗发水", "lǚxíng zhuāng xǐfàshuǐ", "travel-size shampoo", "dầu gội cỡ du lịch", "个人护理", "50ml", 9, null, "myj_daily", "g6", "shampoo_small", 5],
  ["hand_cream", "护手霜", "hùshǒushuāng", "hand cream", "kem dưỡng da tay", "个人护理", "50g", 15, null, "myj_daily", "g7", "hand_cream", 5],
  ["umbrella", "雨伞", "yǔsǎn", "umbrella", "ô, dù", "日用品", "1把", 25, null, "myj_daily", "g8", "umbrella", 3],
  ["ice_cream", "冰淇淋", "bīngqílín", "ice cream", "kem", "冷冻", "1支", 5, null, "myj_daily", "g9", "ice_cream", 3],
  ["ice_cream_box", "盒装冰淇淋", "hézhuāng bīngqílín", "tub of ice cream", "kem hộp", "冷冻", "1盒", 12, null, "myj_daily", "g10", "ice_cream_box", 4],
  ["dumplings", "速冻饺子", "sùdòng jiǎozi", "frozen dumplings", "sủi cảo đông lạnh", "速冻食品", "500g", 18, null, "myj_daily", "g11", "dumplings", 4],
  ["ice", "冰块", "bīngkuài", "bag of ice", "đá viên", "冷冻", "1袋", 3, null, "myj_daily", "g12", "ice", 3],
  // Zone 6 · promotion display
  ["promo_poster", "优惠活动", "yōuhuì huódòng", "promotion, special offer", "chương trình khuyến mãi", "促销", "—", 0, "满30减5", "myj_promo", "poster", "promo_poster", 4],
  ["promo_rules", "活动规则", "huódòng guīzé", "promotion rules (the fine print)", "thể lệ chương trình", "促销", "—", 0, "部分商品参加", "myj_promo", "rules", "promo_rules", 5],
  ["coupon_qr", "优惠券", "yōuhuìquàn", "coupon (scan the QR code)", "phiếu giảm giá (quét mã QR)", "促销", "—", 0, "满20可用", "myj_promo", "coupon", "coupon_qr", 4],
  ["promo_expiry", "有效期", "yǒuxiàoqī", "valid until / expiry date", "hạn sử dụng (thời hạn)", "促销", "—", 0, "至本月底", "myj_promo", "expiry", "promo_expiry", 5],
  ["combo", "饮料面包套餐", "yǐnliào miànbāo tàocān", "drink + bread combo", "combo đồ uống + bánh mì", "套餐", "1套", 8, "套餐价", "myj_promo", "e1", "combo", 4],
  ["promo_tea", "买一送一冰红茶", "mǎi yī sòng yī bīnghóngchá", "buy-one-get-one iced tea", "hồng trà đá mua 1 tặng 1", "茶饮料", "500ml", 3.5, "买一送一", "myj_promo", "e2", "ice_tea", 2],
  ["promo_juice", "第二件半价果汁", "dì èr jiàn bàn jià guǒzhī", "juice, second one half price", "nước ép, chai thứ hai nửa giá", "饮料", "450ml", 5, "第二件半价", "myj_promo", "e3", "juice", 4],
  ["member_card", "会员", "huìyuán", "membership (points & member prices)", "thành viên (tích điểm & giá thành viên)", "会员", "—", 0, "会员价", "myj_promo", "e4", "member_card", 5],
  // Zone 7 · cashier counter
  ["sign_cashier", "收银台", "shōuyíntái", "checkout counter", "quầy thu ngân", "设施", "—", 0, null, "myj_cashier", "sign", "sign", 3],
  ["wechat_pay", "微信支付", "Wēixìn zhīfù", "WeChat Pay", "thanh toán WeChat", "支付", "—", 0, null, "myj_cashier", "wechat", "wechat_qr", 3],
  ["alipay", "支付宝", "Zhīfùbǎo", "Alipay", "Alipay", "支付", "—", 0, null, "myj_cashier", "alipay", "alipay_qr", 3],
  ["scanner", "扫码枪", "sǎomǎ qiāng", "barcode scanner", "súng quét mã vạch", "设备", "—", 0, null, "myj_cashier", "scanner", "scanner", 5],
  ["pos", "收银机", "shōuyínjī", "cash register / POS", "máy tính tiền", "设备", "—", 0, null, "myj_cashier", "pos", "pos", 4],
  ["receipt", "小票", "xiǎopiào", "receipt", "hoá đơn (biên lai)", "单据", "—", 0, null, "myj_cashier", "receipt", "receipt", 3],
  ["bag", "购物袋", "gòuwùdài", "shopping bag", "túi mua hàng", "日用品", "1个", 0.3, null, "myj_cashier", "bag", "bag", 3],
  ["goods", "商品", "shāngpǐn", "goods, merchandise", "hàng hoá", "—", "—", 0, null, "myj_cashier", "goods", "goods", 4],
  // Zone 8 · parcel & services
  ["parcel_shelf", "快递架", "kuàidì jià", "parcel shelf", "kệ bưu kiện", "快递", "—", 0, null, "myj_parcel", "shelf", "parcel_shelf", 5],
  ["pickup_code", "取件码", "qǔjiànmǎ", "pickup code", "mã nhận hàng", "快递", "—", 0, null, "myj_parcel", "code", "pickup_code", 6],
  ["topup", "话费充值", "huàfèi chōngzhí", "phone credit top-up", "nạp tiền điện thoại", "便民服务", "—", 0, null, "myj_parcel", "topup", "topup", 6],
  ["parcel", "包裹", "bāoguǒ", "parcel, package", "bưu kiện", "快递", "—", 0, null, "myj_parcel", "parcel", "parcel", 5],
  ["parcel_scanner", "扫描枪", "sǎomiáo qiāng", "handheld scanner", "máy quét cầm tay", "设备", "—", 0, null, "myj_parcel", "scanner", "scanner", 6],
  ["phone", "手机", "shǒujī", "mobile phone", "điện thoại di động", "—", "—", 0, null, "myj_parcel", "phone", "phone", 2],
  ["txn_record", "交易记录", "jiāoyì jìlù", "transaction record", "lịch sử giao dịch", "单据", "—", 0, null, "myj_parcel", "receipt", "receipt", 6],
  // Zone 1 · storefront
  ["sign_store", "美宜佳", "Měiyíjiā", "Meiyijia (Guangdong convenience-store chain)", "Meiyijia (chuỗi cửa hàng tiện lợi Quảng Đông)", "设施", "—", 0, null, "myj_storefront", "sign", "sign", 4],
  ["door", "玻璃门", "bōli mén", "glass door", "cửa kính", "设施", "—", 0, null, "myj_storefront", "door", "door", 3],
  ["hours", "营业时间", "yíngyè shíjiān", "opening hours", "giờ mở cửa", "设施", "—", 0, "24小时营业", "myj_storefront", "hours", "hours", 4],
  ["aframe", "优惠立牌", "yōuhuì lìpái", "promo A-frame sign", "biển khuyến mãi chữ A", "促销", "—", 0, "今日特价", "myj_storefront", "aframe", "aframe", 4],
  ["aircon", "空调", "kōngtiáo", "air conditioning", "điều hoà", "设施", "—", 0, null, "myj_storefront", "ac", "aircon", 3],
];

export const INVENTORY: InventoryItem[] = ROWS_SRC.map(([id, zh, pinyin, en, vi, category, size, price, promotion, zone, slot, icon, hsk, availability]) => ({
  id,
  storeName: "美宜佳",
  city: "Dongguan",
  branch: BRANCH,
  productName: zh,
  pinyin,
  en,
  vi,
  category,
  size,
  price,
  promotion,
  availability: availability ?? "unknown",
  source: "illustrative",
  verificationDate: null,
  zone,
  slot,
  icon,
  hsk,
}));

export const itemById = (id: string) => INVENTORY.find((i) => i.id === id);
export const itemsInZone = (zone: MeiyijiaZoneId) => INVENTORY.filter((i) => i.zone === zone);

/** True for things you can buy (fixtures, signs and services have no shelf price). */
export const isSellable = (i: InventoryItem) => i.price > 0;

/* ------------------------------------------------------------------ services */

/**
 * Default service status for the teaching branch. Parcel pickup is supported here (the HSK 6
 * parcel arc is set in a participating branch); everything that varies by branch in real life
 * is "unverified" unless a scene says otherwise.
 */
export const BRANCH_SERVICES: Record<StoreService, ServiceStatus> = {
  parcel_pickup: "available",
  mobile_topup: "unverified",
  utility_payment: "unverified",
  membership: "available",
  food_heating: "unverified",
  hot_water: "unverified",
};

export const SERVICE_LABEL: Record<StoreService, { zh: string; en: string; vi: string }> = {
  parcel_pickup: { zh: "取快递", en: "Parcel pickup", vi: "Nhận bưu kiện" },
  mobile_topup: { zh: "手机充值", en: "Mobile top-up", vi: "Nạp tiền điện thoại" },
  utility_payment: { zh: "生活缴费", en: "Utility payments", vi: "Thanh toán hoá đơn" },
  membership: { zh: "会员", en: "Membership", vi: "Thành viên" },
  food_heating: { zh: "加热服务", en: "Food heating", vi: "Hâm nóng đồ ăn" },
  hot_water: { zh: "热水", en: "Hot water", vi: "Nước nóng" },
};

export const STATUS_LABEL: Record<ServiceStatus, { zh: string; en: string; vi: string }> = {
  available: { zh: "支持服务", en: "Available", vi: "Có hỗ trợ" },
  not_available: { zh: "暂不支持", en: "Not available", vi: "Tạm không hỗ trợ" },
  unverified: { zh: "视门店情况而定", en: "Availability unverified", vi: "Tuỳ cửa hàng, chưa xác minh" },
};

/* ------------------------------------------------------------------ glossary */

/** Hotspot glossary for the dialogue scenes: every inventory row, by its Chinese name. */
export const MEIYIJIA_GLOSSARY: Glossary = Object.fromEntries(INVENTORY.map((i) => [i.productName, [i.en, i.vi, i.hsk, i.pinyin] as const]));

/** The drawing for a hotspot word (dialogue scenes). */
export const MEIYIJIA_WORD_ICON: Record<string, string> = Object.fromEntries(INVENTORY.map((i) => [i.productName, i.icon]));

/**
 * Hotspot specs for a dialogue scene from inventory ids: "water" puts 矿泉水 on its own shelf slot,
 * "goods@water" puts it on another slot of the scene (e.g. on the cashier counter).
 */
export function H(...ids: string[]): string[] {
  return ids.map((spec) => {
    const [slot, id] = spec.includes("@") ? (spec.split("@") as [string, string]) : [null, spec];
    const item = itemById(id);
    if (!item) throw new Error(`meiyijia inventory has no "${id}"`);
    return `${slot ?? item.slot}:${item.productName}`;
  });
}

/** The one speaking character in every Meiyijia scene (the player swaps in the male voice/look). */
export const CLERK = "myj_clerk_f" as const;
