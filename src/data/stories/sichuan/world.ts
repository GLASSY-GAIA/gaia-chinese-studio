import type { Glossary } from "@/data/story/author";
import type { HskStage, NpcId, SichuanBackgroundId } from "@/types/story";

/*
 * 《四川街头美食探索记》 · the world in one file.
 *
 * The learner plays 小林, a young international resident of Chengdu. Eight people speak to them over
 * six HSK bands; ten scenes (Chengdu neighbourhoods, Leshan, Zigong & Yibin, the university archive,
 * the edit suite) each draw their clickable things inside their own rectangle on a 1200 × 675 stage.
 * Shops, stalls and every price here are illustrative teaching data, never a real business's.
 */

/* ------------------------------------------------------------------ cast */

export const WANG = "sc_wang" as const;
export const POPO = "sc_popo" as const;
export const ZHOU = "sc_zhou" as const;
export const JIE = "sc_jie" as const;
export const PROF = "sc_prof" as const;
export const ANNA = "sc_anna" as const;
export const LIU = "sc_vendor" as const;
export const UNCLE = "sc_uncle" as const;

export type SichuanRoleId = typeof WANG | typeof POPO | typeof ZHOU | typeof JIE | typeof PROF | typeof ANNA | typeof LIU | typeof UNCLE;

export interface SichuanRole {
  id: SichuanRoleId;
  name: string;
  title: { zh: string; en: string; vi: string };
  /** Who they are in the story. */
  bio: { en: string; vi: string };
}

export const SICHUAN_ROLES: SichuanRole[] = [
  { id: WANG, name: "小王", title: { zh: "成都朋友", en: "Chengdu friend", vi: "bạn người Thành Đô" }, bio: { en: "Chengdu native who knows every neighbourhood eatery and talks natural Chengdu Mandarin.", vi: "Người Thành Đô gốc, biết mọi quán ăn trong khu phố, nói tiếng phổ thông giọng Thành Đô." } },
  { id: POPO, name: "王婆婆", title: { zh: "小王的婆婆", en: "Xiao Wang's grandmother", vi: "bà của Tiểu Vương" }, bio: { en: "Home cook who teaches 斤 and 两 at the market, 豆瓣酱, 火候 and the family's oral recipes.", vi: "Bà nội trợ dạy cân 斤/两 ở chợ, chọn tương đậu, giữ lửa và công thức truyền miệng." } },
  { id: ZHOU, name: "老周", title: { zh: "面馆老板", en: "noodle shop owner", vi: "chủ quán mì" }, bio: { en: "Third-generation owner of a small noodle shop off Kuixinglou Street; proud of the family recipe, worried about rent.", vi: "Chủ đời thứ ba của quán mì nhỏ gần phố Khuê Tinh Lâu; tự hào công thức gia truyền, lo tiền thuê." } },
  { id: JIE, name: "阿杰", title: { zh: "美食创业者", en: "young food entrepreneur", vi: "doanh nhân ẩm thực trẻ" }, bio: { en: "老周's nephew; runs a skewer stall and a short-video account, and argues with his uncle about tradition.", vi: "Cháu của 老周; mở sạp xiên que và kênh video ngắn, hay tranh luận với chú về truyền thống." } },
  { id: PROF, name: "林教授", title: { zh: "饮食史教授", en: "culinary historian", vi: "giáo sư sử ẩm thực" }, bio: { en: "University adviser who guides 小林's archive work, oral history and research ethics (HSK 7–9).", vi: "Giáo sư hướng dẫn nghiên cứu lưu trữ, lịch sử truyền miệng và đạo đức nghiên cứu (HSK 7–9)." } },
  { id: ANNA, name: "安娜", title: { zh: "外国朋友", en: "international friend", vi: "bạn nước ngoài" }, bio: { en: "Fellow international resident who brings cross-cultural questions to every meal.", vi: "Bạn nước ngoài cùng sống ở Thành Đô, luôn mang góc nhìn liên văn hóa vào bữa ăn." } },
  { id: LIU, name: "刘姐", title: { zh: "小吃摊主", en: "snack stall owner", vi: "chủ sạp đồ ăn vặt" }, bio: { en: "Sells 豆花 near Sichuan University in the morning and 狼牙土豆 at the night market; came from Shaanxi twenty years ago.", vi: "Sáng bán tào phớ gần Đại học Tứ Xuyên, tối bán khoai tây răng sói ở chợ đêm; từ Thiểm Tây đến hai mươi năm trước." } },
  { id: UNCLE, name: "张大爷", title: { zh: "菜摊老板", en: "market stall owner", vi: "chủ sạp rau" }, bio: { en: "Chatty local who shares breakfast tables and runs a vegetable-and-spice stall at the wet market.", vi: "Ông chú địa phương hay chuyện, ngồi chung bàn ăn sáng và có sạp rau gia vị ở chợ." } },
];

export const roleById = (id: NpcId) => SICHUAN_ROLES.find((r) => r.id === id);

/* ------------------------------------------------------------------ scenes & props */

/** One clickable thing in a scene: its word and where it sits on the 1200 × 675 stage. */
export interface SichuanProp {
  slot: string;
  word: string;
  pinyin?: string;
  en: string;
  vi: string;
  hsk: HskStage;
  /** x, y, w, h in stage units (viewBox 0 0 1200 675). */
  r: readonly [number, number, number, number];
}

export type SichuanLocation =
  | "Chengdu · Kuanzhai Alley"
  | "Chengdu · Kuixinglou & Jianshe Rd"
  | "Chengdu · Yulin & Sichuan Univ"
  | "Chengdu · Fuqin Night Market"
  | "Chengdu · Wenshu Monastery"
  | "Leshan Old Street"
  | "Zigong & Yibin"
  | "Chengdu University & Archive";

export interface SichuanScene {
  id: SichuanBackgroundId;
  location: SichuanLocation | "Documentary edit suite";
  zh: string;
  en: string;
  vi: string;
  /** Time of day sets the light: warm dusk lanterns, cool morning, bright day, lamp-lit night. */
  light: "dusk" | "morning" | "day" | "night" | "indoor";
  props: SichuanProp[];
}

export const STAGE_W = 1200;
export const STAGE_H = 675;

const p = (slot: string, word: string, en: string, vi: string, hsk: HskStage, r: readonly [number, number, number, number], pinyin?: string): SichuanProp => ({ slot, word, en, vi, hsk, r, ...(pinyin ? { pinyin } : {}) });

/*
 * Props sit left of x 780 (the speaking NPC stands at x 800–1120) and above y 505 (the dialogue
 * covers the bottom quarter). Rects never overlap, so a click always finds one prop.
 */
export const SICHUAN_SCENES: SichuanScene[] = [
  {
    id: "sc_noodle_shop",
    location: "Chengdu · Kuixinglou & Jianshe Rd",
    zh: "奎星楼街面馆",
    en: "Noodle shop off Kuixinglou Street",
    vi: "Quán mì phố Khuê Tinh Lâu",
    light: "dusk",
    props: [
      // Plane 1 (wall), under the HUD band (y < 72 stays clear)
      p("lantern", "灯笼", "lantern", "đèn lồng", 5, [14, 114, 60, 104]),
      p("sign", "招牌", "shop sign", "biển hiệu", 5, [84, 122, 216, 50]),
      p("menu", "菜单", "menu board", "bảng thực đơn", 3, [333, 142, 192, 162]),
      // Plane 2: the pot sits in the burner ring on the counter top (y 318–354)
      p("pot", "煮面锅", "noodle-boiling pot", "nồi luộc mì", 6, [108, 248, 132, 96]),
      // Plane 3: on the dining table top (back edge y 424, front edge y 502)
      p("chopsticks", "筷子", "chopsticks", "đôi đũa", 3, [150, 422, 28, 54]),
      p("dandan", "担担面", "dan dan noodles", "mì đam đam", 6, [188, 440, 90, 50], "dàndàn miàn"),
      p("dumplings", "钟水饺", "Zhong-style dumplings in red oil", "sủi cảo họ Chung sốt dầu đỏ", 7, [294, 444, 86, 46], "Zhōng shuǐjiǎo"),
      p("pepper", "花椒", "Sichuan pepper", "hoa tiêu", 6, [394, 458, 52, 30]),
      p("chili_oil", "辣椒油", "chili oil", "dầu ớt", 5, [456, 420, 42, 60]),
      p("vinegar", "醋", "vinegar", "giấm", 4, [512, 404, 30, 70]),
      // Plane 3: on the floor, beside the table (taller than any bottle on it)
      p("stool", "小板凳", "little stool", "ghế đẩu nhỏ", 6, [604, 410, 78, 95]),
    ],
  },
  {
    id: "sc_breakfast",
    location: "Chengdu · Yulin & Sichuan Univ",
    zh: "川大附近的早餐摊",
    en: "Breakfast stall near Sichuan University",
    vi: "Sạp ăn sáng gần Đại học Tứ Xuyên",
    light: "morning",
    props: [
      p("awning", "早餐摊", "breakfast stall", "sạp ăn sáng", 4, [96, 130, 430, 84]),
      p("board", "价目表", "price list", "bảng giá", 5, [560, 150, 190, 150]),
      p("steamer", "蒸笼", "bamboo steamer", "xửng hấp", 6, [120, 268, 150, 144]),
      p("soymilk", "豆浆", "soy milk", "sữa đậu nành", 4, [290, 316, 80, 96]),
      p("douhua", "豆花", "savory tofu pudding", "tào phớ mặn", 5, [384, 350, 104, 62]),
      p("guokui", "锅盔", "crispy stuffed flatbread", "bánh nướng giòn", 7, [500, 352, 100, 60], "guōkuī"),
      p("condiments", "调料", "seasonings", "gia vị", 5, [610, 370, 140, 42]),
      p("table", "小方桌", "small square table", "bàn vuông nhỏ", 5, [100, 410, 670, 90]),
    ],
  },
  {
    id: "sc_teahouse",
    location: "Chengdu · Wenshu Monastery",
    zh: "文殊院旁的茶馆",
    en: "Teahouse by Wenshu Monastery",
    vi: "Quán trà cạnh chùa Văn Thù",
    light: "day",
    props: [
      p("ginkgo", "银杏树", "ginkgo tree", "cây bạch quả", 6, [30, 20, 250, 150]),
      p("birdcage", "鸟笼", "birdcage", "lồng chim", 6, [470, 150, 110, 150]),
      p("kettle", "长嘴壶", "long-spout copper kettle", "ấm đồng vòi dài", 7, [50, 240, 120, 156]),
      p("gaiwan", "盖碗茶", "lidded-bowl tea", "trà chén nắp", 7, [190, 346, 70, 50]),
      p("chair", "竹椅", "bamboo chair", "ghế tre", 6, [470, 310, 130, 180]),
      p("tangyuan", "汤圆", "sweet rice balls", "chè trôi nước", 5, [632, 356, 96, 66]),
      p("mahjong", "麻将", "mahjong tiles", "mạt chược", 5, [276, 326, 170, 70]),
      p("lantern", "灯笼", "lantern", "đèn lồng", 5, [620, 150, 80, 120]),
    ],
  },
  {
    id: "sc_night_market",
    location: "Chengdu · Fuqin Night Market",
    zh: "抚琴夜市",
    en: "Fuqin Night Market",
    vi: "Chợ đêm Phủ Cầm",
    light: "night",
    props: [
      p("lanterns", "灯笼", "lanterns", "đèn lồng", 5, [30, 150, 290, 46]),
      p("banner", "招牌", "stall sign", "biển sạp", 5, [350, 88, 260, 62]),
      p("potato", "狼牙土豆", "wolf-tooth spiral potatoes", "khoai tây răng sói", 7, [70, 196, 150, 112], "lángyá tǔdòu"),
      p("grill", "烤串", "grilled skewers", "xiên nướng", 5, [236, 196, 172, 112]),
      p("fridge", "冷柜", "chilled display case", "tủ mát", 6, [440, 158, 210, 150]),
      p("pot", "锅底", "hot-pot broth", "nước lẩu", 6, [100, 330, 190, 110]),
      p("sticks", "竹签", "bamboo skewers", "que tre", 7, [306, 316, 76, 124]),
      p("bingfen", "冰粉", "bingfen jelly dessert", "thạch băng phấn", 6, [664, 350, 96, 90]),
    ],
  },
  {
    id: "sc_wet_market",
    location: "Chengdu · Yulin & Sichuan Univ",
    zh: "社区菜市场",
    en: "Neighbourhood wet market",
    vi: "Chợ dân sinh trong khu phố",
    light: "morning",
    props: [
      p("chilies", "干辣椒", "dried chilies", "ớt khô", 5, [230, 140, 120, 170]),
      p("price", "价格牌", "price card", "bảng giá", 5, [390, 78, 190, 96]),
      p("pork", "猪肉", "pork", "thịt heo", 3, [604, 140, 156, 126]),
      p("scale", "老秤", "old steelyard scale", "cân đòn", 7, [50, 140, 150, 180]),
      p("pepper", "花椒", "Sichuan pepper", "hoa tiêu", 6, [216, 336, 136, 120]),
      p("doubanjiang", "郫县豆瓣酱", "Pixian chili bean paste", "tương đậu ớt Bì Huyện", 8, [366, 322, 156, 134], "Píxiàn dòubànjiàng"),
      p("greens", "青菜", "leafy greens", "rau xanh", 3, [538, 356, 136, 100]),
      p("garlic", "大蒜", "garlic", "tỏi", 4, [686, 366, 90, 90]),
    ],
  },
  {
    id: "sc_kitchen",
    location: "Chengdu · Yulin & Sichuan Univ",
    zh: "王婆婆的厨房",
    en: "Wang Popo's kitchen",
    vi: "Căn bếp của bà Vương",
    light: "indoor",
    props: [
      p("hood", "抽油烟机", "range hood", "máy hút mùi", 6, [180, 40, 230, 116]),
      p("shelf", "调料架", "spice rack", "kệ gia vị", 6, [420, 110, 250, 110]),
      p("cleaver", "菜刀", "kitchen cleaver", "dao phay", 5, [44, 346, 100, 36]),
      p("wok", "炒锅", "wok", "chảo xào", 5, [190, 292, 210, 92]),
      p("board", "砧板", "chopping board", "thớt", 6, [20, 366, 150, 54]),
      p("doubanjiang", "豆瓣酱", "chili bean paste", "tương đậu ớt", 6, [430, 320, 96, 100]),
      p("pickle", "泡菜坛子", "pickle jar", "hũ dưa muối", 7, [540, 264, 118, 156]),
      p("stove", "灶台", "stove top", "bếp lò", 6, [180, 380, 230, 42]),
    ],
  },
  {
    id: "sc_leshan",
    location: "Leshan Old Street",
    zh: "乐山老街",
    en: "Leshan old street",
    vi: "Phố cổ Lạc Sơn",
    light: "dusk",
    props: [
      p("duck", "甜皮鸭", "sweet-skin duck", "vịt da ngọt", 7, [40, 300, 200, 150], "tiánpí yā"),
      p("sign", "老招牌", "old shop sign", "biển hiệu cũ", 6, [300, 196, 300, 74]),
      p("plaque", "老街", "old street", "phố cổ", 5, [650, 110, 110, 160]),
      p("bobo", "钵钵鸡", "bobo chicken skewers", "gà bát bát", 7, [260, 300, 170, 102], "bōbo jī"),
      p("beef", "跷脚牛肉", "qiaojiao beef soup", "súp bò kiều cước", 8, [440, 284, 140, 118], "qiāojiǎo niúròu"),
      p("tofu", "豆腐脑", "Leshan tofu pudding", "đậu hũ non Lạc Sơn", 6, [590, 334, 86, 68]),
      p("ticket", "车票", "train ticket", "vé tàu", 4, [686, 376, 90, 30]),
    ],
  },
  {
    id: "sc_zigong",
    location: "Zigong & Yibin",
    zh: "自贡盐业博物馆与宜宾面摊",
    en: "Zigong salt museum & Yibin noodle cart",
    vi: "Bảo tàng muối Tự Cống & xe mì Nghi Tân",
    light: "day",
    props: [
      p("derrick", "盐井", "salt well derrick", "giếng muối", 7, [50, 130, 170, 340]),
      p("map", "贸易路线图", "salt trade route map", "bản đồ tuyến buôn muối", 8, [250, 78, 280, 148]),
      p("panel", "展板", "exhibition panel", "bảng trưng bày", 7, [560, 78, 200, 156]),
      p("salt", "井盐", "well salt", "muối giếng", 8, [244, 378, 124, 92]),
      p("rabbit", "冷吃兔", "spicy cold rabbit", "thỏ cay ăn nguội", 8, [384, 366, 116, 104], "lěngchī tù"),
      p("noodles", "燃面", "Yibin burning noodles", "mì Nghi Tân", 8, [520, 374, 126, 96], "ránmiàn"),
      p("yacai", "芽菜", "preserved mustard greens", "cải mầm muối", 8, [662, 370, 104, 100]),
    ],
  },
  {
    id: "sc_archive",
    location: "Chengdu University & Archive",
    zh: "大学档案馆与研讨厅",
    en: "University archive & symposium hall",
    vi: "Kho lưu trữ đại học & hội trường",
    light: "indoor",
    props: [
      p("shelves", "书架", "bookshelves", "kệ sách", 5, [20, 36, 180, 454]),
      p("photo", "老照片", "old photograph", "ảnh cũ", 6, [290, 110, 150, 116]),
      p("screen", "投影", "projection screen", "màn chiếu", 7, [464, 78, 300, 152]),
      p("lectern", "讲台", "lectern", "bục giảng", 6, [474, 280, 150, 210]),
      p("recipe", "手写食谱", "handwritten recipe", "công thức viết tay", 8, [364, 404, 104, 86]),
      p("laptop", "笔记本电脑", "laptop", "máy tính xách tay", 4, [212, 398, 140, 92]),
      p("recorder", "录音笔", "voice recorder", "bút ghi âm", 7, [646, 428, 96, 62]),
    ],
  },
  {
    id: "sc_edit_suite",
    location: "Documentary edit suite",
    zh: "纪录片剪辑室",
    en: "Documentary edit suite",
    vi: "Phòng dựng phim tài liệu",
    light: "night",
    props: [
      p("monitors", "监视器", "editing monitors", "màn hình dựng", 7, [70, 54, 350, 170]),
      p("poster", "海报", "documentary poster", "áp phích phim", 5, [454, 78, 220, 152]),
      p("timeline", "时间线", "edit timeline", "dòng thời gian dựng phim", 8, [70, 286, 460, 70]),
      p("camera", "摄像机", "video camera", "máy quay", 6, [560, 290, 190, 210]),
      p("consent", "知情同意书", "informed consent form", "giấy đồng ý có hiểu biết", 9, [100, 400, 160, 100]),
      p("headphones", "耳机", "headphones", "tai nghe", 4, [290, 416, 130, 84]),
      p("drive", "硬盘", "hard drive", "ổ cứng", 6, [450, 434, 96, 66]),
    ],
  },
];

export const sceneById = (id: SichuanBackgroundId) => SICHUAN_SCENES.find((s) => s.id === id)!;
export const isSichuanScene = (id: string): id is SichuanBackgroundId => id.startsWith("sc_");

/** Stage slots in percent (the shared HOTSPOT_SLOTS shape). */
export const SICHUAN_SLOTS: Record<SichuanBackgroundId, Record<string, { x: number; y: number; w: number; h: number }>> = Object.fromEntries(
  SICHUAN_SCENES.map((s) => [
    s.id,
    Object.fromEntries(s.props.map((pr) => [pr.slot, { x: +((pr.r[0] / STAGE_W) * 100).toFixed(2), y: +((pr.r[1] / STAGE_H) * 100).toFixed(2), w: +((pr.r[2] / STAGE_W) * 100).toFixed(2), h: +((pr.r[3] / STAGE_H) * 100).toFixed(2) }])),
  ]),
) as Record<SichuanBackgroundId, Record<string, { x: number; y: number; w: number; h: number }>>;

/** Bare spots of a scene still teach a word on click. */
export const SICHUAN_SURFACES = {
  sky: { word: "天空", en: "sky", vi: "bầu trời", hsk: 4 },
  street: { word: "街道", en: "street", vi: "đường phố", hsk: 4 },
  wall: { word: "墙", en: "wall", vi: "bức tường", hsk: 3 },
  floor: { word: "地面", en: "ground", vi: "mặt đất", hsk: 4 },
  table: { word: "桌子", en: "table", vi: "cái bàn", hsk: 1 },
} as const satisfies Record<string, { word: string; en: string; vi: string; hsk: HskStage }>;

/* ------------------------------------------------------------------ glossary */

export const SICHUAN_GLOSSARY: Glossary = Object.fromEntries(
  SICHUAN_SCENES.flatMap((s) => s.props.map((pr) => [pr.word, (pr.pinyin ? [pr.en, pr.vi, pr.hsk, pr.pinyin] : [pr.en, pr.vi, pr.hsk]) as Glossary[string]])),
);

/** Hotspot specs for a scene: H("sc_noodle_shop", "dandan", "pepper") → ["dandan:担担面", "pepper:花椒"]. */
export function H(bg: SichuanBackgroundId, ...slots: string[]): string[] {
  const scene = sceneById(bg);
  return slots.map((slot) => {
    const pr = scene.props.find((x) => x.slot === slot);
    if (!pr) throw new Error(`sichuan scene ${bg} has no prop "${slot}"`);
    return `${slot}:${pr.word}`;
  });
}

/* ------------------------------------------------------------------ the eight flavours */

/** 八味: the flavour dimensions the story teaches, shown in the flavour profiler. */
export const FLAVORS: Array<{ zh: string; en: string; vi: string }> = [
  { zh: "麻", en: "numbing (花椒)", vi: "tê (hoa tiêu)" },
  { zh: "辣", en: "chili heat (辣椒)", vi: "cay (ớt)" },
  { zh: "鲜", en: "savory, fresh", vi: "ngọt thanh, tươi" },
  { zh: "香", en: "fragrant", vi: "thơm" },
  { zh: "酸", en: "sour", vi: "chua" },
  { zh: "甜", en: "sweet", vi: "ngọt" },
  { zh: "咸", en: "salty", vi: "mặn" },
  { zh: "回味", en: "lingering aftertaste", vi: "dư vị" },
];

/* ------------------------------------------------------------------ wet market */

/** Simulated market prices per 斤 (500 g); 1 斤 = 10 两 (50 g each). Teaching data only. */
export interface MarketItem {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** Yuan per 斤. */
  perJin: number;
  /** Shown when inspected (e.g. how to tell good 豆瓣酱). */
  tip: { zh: string; en: string; vi: string };
}

export const MARKET_ITEMS: MarketItem[] = [
  { id: "hongjiao", zh: "红花椒", en: "red Sichuan pepper", vi: "hoa tiêu đỏ", perJin: 60, tip: { zh: "颗粒大、颜色红、开口多的比较香。", en: "Big, red, well-opened husks smell best.", vi: "Hạt to, đỏ, nứt nhiều thì thơm hơn." } },
  { id: "qingjiao", zh: "青花椒", en: "green Sichuan pepper", vi: "hoa tiêu xanh", perJin: 50, tip: { zh: "青花椒更清香，麻得更直接。", en: "Green pepper is brighter and numbs more directly.", vi: "Hoa tiêu xanh thơm mát hơn, tê trực tiếp hơn." } },
  { id: "douban", zh: "郫县豆瓣酱", en: "Pixian chili bean paste", vi: "tương đậu ớt Bì Huyện", perJin: 16, tip: { zh: "颜色红褐、油亮，闻起来有发酵的酱香。", en: "Red-brown and glossy, with a fermented aroma.", vi: "Màu nâu đỏ, bóng dầu, có mùi lên men." } },
  { id: "qingcai", zh: "青菜", en: "leafy greens", vi: "rau xanh", perJin: 4, tip: { zh: "叶子挺、根部新鲜就好。", en: "Crisp leaves and fresh roots.", vi: "Lá tươi, gốc còn tươi là được." } },
  { id: "zhurou", zh: "猪肉", en: "pork", vi: "thịt heo", perJin: 18, tip: { zh: "回锅肉要选肥瘦相间的二刀肉。", en: "For twice-cooked pork, pick the half-fat 二刀 cut.", vi: "Làm thịt luộc xào lại nên chọn miếng nạc mỡ xen kẽ." } },
  { id: "dasuan", zh: "大蒜", en: "garlic", vi: "tỏi", perJin: 8, tip: { zh: "蒜头紧实、没发芽的好。", en: "Firm heads with no sprouts.", vi: "Củ chắc, chưa mọc mầm là tốt." } },
];

/* ------------------------------------------------------------------ skewers */

export interface SkewerItem {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** 荤 (meat, ¥1 a stick) or 素 (veg, ¥0.5 a stick): simulated stall prices. */
  kind: "meat" | "veg";
  color: string;
}

export const SKEWERS: SkewerItem[] = [
  { id: "niurou", zh: "牛肉", en: "beef", vi: "thịt bò", kind: "meat", color: "#A8402C" },
  { id: "maodu", zh: "毛肚", en: "beef tripe", vi: "lá sách bò", kind: "meat", color: "#6E6A52" },
  { id: "jizhen", zh: "鸡胗", en: "chicken gizzard", vi: "mề gà", kind: "meat", color: "#8E4A3A" },
  { id: "ouPian", zh: "藕片", en: "lotus root", vi: "củ sen", kind: "veg", color: "#EADFC4" },
  { id: "tudou", zh: "土豆", en: "potato", vi: "khoai tây", kind: "veg", color: "#E9C46A" },
  { id: "xianggu", zh: "香菇", en: "shiitake", vi: "nấm hương", kind: "veg", color: "#7B5236" },
  { id: "kuanfen", zh: "宽粉", en: "wide sweet-potato noodles", vi: "miến dẹt", kind: "veg", color: "#C9B79A" },
];

export const SKEWER_PRICE = { meat: 1, veg: 0.5 } as const;

/* ------------------------------------------------------------------ 老周's noodle stall economics */

/** Monthly figures for 老周's shop (simulated teaching data). */
export const STALL = {
  /** Ingredient cost per bowl, yuan. */
  ingredients: 4.5,
  /** Rent per month, yuan. */
  rent: 9000,
  /** Two helpers' wages per month, yuan. */
  labor: 12000,
  /** Utilities & gas per month. */
  utilities: 2400,
  /** Bowls sold per day and days open per month. */
  bowlsPerDay: 220,
  days: 28,
} as const;

/** Per-bowl cost and margin at a given price. */
export function stallMath(price: number, s: { ingredients: number; rent: number; labor: number; utilities: number; bowlsPerDay: number; days: number } = STALL) {
  const bowls = s.bowlsPerDay * s.days;
  const fixedPerBowl = (s.rent + s.labor + s.utilities) / bowls;
  const cost = s.ingredients + fixedPerBowl;
  const profit = price - cost;
  return { bowls, fixedPerBowl, cost, profit, margin: price > 0 ? (profit / price) * 100 : 0, monthly: profit * bowls };
}

/* ------------------------------------------------------------------ review audit (original UI, fictional reviews) */

export type ReviewVerdict = "real" | "hype" | "unfair";

export interface ReviewCard {
  id: string;
  user: string;
  /** The platform the review is shown on (the UI is original, the reviews are fictional). */
  app: "大众点评" | "小红书" | "抖音";
  stars: number;
  zh: string;
  en: string;
  vi: string;
  verdict: ReviewVerdict;
  why: { en: string; vi: string };
}

export const REVIEWS: ReviewCard[] = [
  { id: "r1", user: "玉林老街坊", app: "大众点评", stars: 4, zh: "吃了十几年，汤底还是那个味道。周末排队久，工作日去刚好。", en: "Been eating here 10+ years; the broth tastes the same. Long weekend queues, weekdays are fine.", vi: "Ăn hơn mười năm, nước dùng vẫn vị cũ. Cuối tuần xếp hàng lâu, ngày thường vừa đẹp.", verdict: "real", why: { en: "Specific, long-term and balanced: real 口碑.", vi: "Cụ thể, lâu dài, cân bằng: tiếng thơm thật." } },
  { id: "r2", user: "打卡小达人", app: "小红书", stars: 5, zh: "全成都第一！！！不来后悔一辈子🔥🔥 灯光超出片！", en: "No. 1 in all Chengdu!!! You'll regret it forever 🔥🔥 Great lighting for photos!", vi: "Số 1 Thành Đô!!! Không đến tiếc cả đời 🔥🔥 Ánh sáng chụp hình siêu đẹp!", verdict: "hype", why: { en: "Superlatives about photos, nothing about the food: 网红流量.", vi: "Toàn từ ngữ cực đoan về chụp ảnh, không nói gì về món ăn: lưu lượng mạng." } },
  { id: "r3", user: "路过的游客", app: "大众点评", stars: 1, zh: "店太小，没有空调，还不能刷外卡，差评！", en: "Shop too small, no air-con, can't pay by foreign card. Bad!", vi: "Quán quá nhỏ, không có máy lạnh, không quẹt thẻ nước ngoài được. Chê!", verdict: "unfair", why: { en: "Judges a tiny noodle shop like a restaurant: unrealistic expectations.", vi: "Đòi hỏi quán mì nhỏ như nhà hàng: kỳ vọng không thực tế." } },
  { id: "r4", user: "川大研究生", app: "大众点评", stars: 3, zh: "面很好，但视频火了以后出餐慢了，有一次面有点坨。", en: "Great noodles, but since the video went viral service is slower; once the noodles were clumped.", vi: "Mì ngon, nhưng từ khi video nổi lên thì ra món chậm, có lần mì bị dính cục.", verdict: "real", why: { en: "A concrete, fair problem the shop can fix.", vi: "Vấn đề cụ thể, công bằng, quán có thể sửa." } },
  { id: "r5", user: "探店博主小美", app: "抖音", stars: 5, zh: "老板人超好，送了我们一份钟水饺！家人们冲！", en: "The boss is so nice, gave us free Zhong dumplings! Everyone go!", vi: "Ông chủ siêu tốt, tặng chúng tôi một phần sủi cảo! Mọi người lao tới!", verdict: "hype", why: { en: "A free dish for a blogger: the review is not independent.", vi: "Blogger được tặng món: đánh giá không độc lập." } },
  { id: "r6", user: "怕辣的北方人", app: "小红书", stars: 2, zh: "担担面太辣了，根本不能吃，四川菜都这样吗？", en: "The dan dan noodles were way too spicy, inedible. Is all Sichuan food like this?", vi: "Mì đam đam cay quá, không ăn nổi, món Tứ Xuyên đều vậy à?", verdict: "unfair", why: { en: "Didn't ask for 微辣, then generalises to all 川菜.", vi: "Không xin ít cay, rồi quy chụp cả ẩm thực Tứ Xuyên." } },
];

/* ------------------------------------------------------------------ documentary storyboard */

export interface DocClip {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** Interviewee consent: signed form, verbal only, refused, or withdrawn. */
  consent: "signed" | "verbal" | "refused" | "withdrawn";
  /** Sensational (情绪渲染) or observational. */
  tone: "observational" | "sensational";
  /** Where it was filmed. */
  place: string;
}

export const DOC_CLIPS: DocClip[] = [
  { id: "c1", zh: "凌晨四点半，老周揉面备料", en: "4:30 a.m.: 老周 kneading dough and prepping", vi: "4 giờ 30 sáng: 老周 nhồi bột, chuẩn bị nguyên liệu", consent: "signed", tone: "observational", place: "成都" },
  { id: "c2", zh: "王婆婆口述家里的豆瓣酱做法", en: "王婆婆 tells the family's 豆瓣酱 method", vi: "Bà Vương kể cách làm tương đậu của nhà", consent: "signed", tone: "observational", place: "成都" },
  { id: "c3", zh: "房东上门催租，老周情绪崩溃（偷拍）", en: "Landlord demands rent, 老周 breaks down (hidden camera)", vi: "Chủ nhà đến đòi tiền thuê, 老周 suy sụp (quay lén)", consent: "refused", tone: "sensational", place: "成都" },
  { id: "c4", zh: "乐山钵钵鸡摊主讲三十年的变化", en: "Leshan bobo-chicken vendor on thirty years of change", vi: "Chủ sạp gà bát bát Lạc Sơn kể ba mươi năm đổi thay", consent: "signed", tone: "observational", place: "乐山" },
  { id: "c5", zh: "自贡盐工后代谈盐帮菜", en: "A Zigong salt worker's descendant on salt-bang cuisine", vi: "Hậu duệ thợ muối Tự Cống nói về món muối bang", consent: "verbal", tone: "observational", place: "自贡" },
  { id: "c6", zh: "老周儿子说“我不想接班”（事后要求删除）", en: "老周's son: 'I don't want to take over' (later asked to delete)", vi: "Con trai 老周: 'Tôi không muốn nối nghiệp' (sau đó xin xóa)", consent: "withdrawn", tone: "observational", place: "成都" },
  { id: "c7", zh: "宜宾燃面摊的早高峰", en: "Morning rush at a Yibin burning-noodle cart", vi: "Giờ cao điểm sáng ở xe mì Nghi Tân", consent: "signed", tone: "observational", place: "宜宾" },
];

export const DOC_THESES: Array<{ id: string; zh: string; en: string; vi: string; ok: boolean; why: { en: string; vi: string } }> = [
  { id: "t1", zh: "街头小吃是在变化中延续的日常生活", en: "Street food is everyday life that continues by changing", vi: "Đồ ăn đường phố là đời sống thường ngày tiếp nối qua đổi thay", ok: true, why: { en: "A question the footage can answer, without romanticising.", vi: "Một luận điểm tư liệu trả lời được, không lãng mạn hóa." } },
  { id: "t2", zh: "传统小吃马上就要全部消失了", en: "Traditional snacks are about to vanish entirely", vi: "Món ăn truyền thống sắp biến mất hoàn toàn", ok: false, why: { en: "Alarmist and not supported by the field data.", vi: "Gây hoang mang, dữ liệu thực địa không chứng minh." } },
  { id: "t3", zh: "只有老字号才是真正的川味", en: "Only old brands are real Sichuan flavour", vi: "Chỉ hiệu lâu năm mới là vị Tứ Xuyên thật", ok: false, why: { en: "A static view of authenticity the story has questioned.", vi: "Cái nhìn tĩnh về tính chân thực mà câu chuyện đã chất vấn." } },
];
