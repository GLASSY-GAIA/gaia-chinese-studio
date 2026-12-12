import type { VividArtId } from "@/components/story/art/VividPropCatalog";
import { VIVID_ART } from "@/components/story/art/VividPropCatalog";
import type { PropFoleyId } from "@/lib/story/propFoleyIds";
import type { BackgroundId, HskStage, SceneHotspot } from "@/types/story";

/*
 * The vivid background props each story scene is filled with (src/components/story/VividPropLayer.tsx),
 * on the 3-plane 2.5D stage (1200 × 675 stage units, the HUD band y 0–72 left clear):
 *
 *   plane 1  wall, shelves, windows, eaves               y  92–340
 *   plane 2  counters, desks, stoves, workbenches         y 330–465
 *   plane 3  foreground tabletops and the floor           y 445–630 (clickable down to 530)
 *
 * Every prop is placed by its base: `x` its centre and `y` the line it stands on (or, for wall pieces,
 * its bottom edge), at scale `s`. Its clickable box, tooltip anchor and dictionary entry come from that.
 * `foleyId` names the tactile sound the story soundscape plays on click.
 */

export interface VividProp {
  id: string;
  hanzi: string;
  pinyin: string;
  translations: { en: string; vi: string };
  hsk: HskStage;
  plane: 1 | 2 | 3;
  art: VividArtId;
  /** base centre x and base line y in stage units */
  x: number;
  y: number;
  s?: number;
  /** hangs on a wall / from the ceiling: no contact shadow */
  hang?: boolean;
  foleyId: PropFoleyId;
  /** sauce tubs: their colour, label and topping */
  tub?: { fill: string; label: string; topping: "seeds" | "garlic" | "leaves" | "beef" | "oil" };
}

/** A prop's hotspot as the brief writes it: anchor = top centre of the drawing, in stage units. */
export interface VividHotspotSpec {
  id: string;
  hanzi: string;
  pinyin: string;
  translations: { en: string; vi: string };
  anchorX: number;
  anchorY: number;
  foleyId: PropFoleyId;
}

const v = (id: string, hanzi: string, pinyin: string, en: string, vi: string, hsk: HskStage, plane: 1 | 2 | 3, art: VividArtId, x: number, y: number, foleyId: PropFoleyId, more: Partial<VividProp> = {}): VividProp => ({ id, hanzi, pinyin, translations: { en, vi }, hsk, plane, art, x, y, foleyId, ...more });

const TUB = (label: string, fill: string, topping: NonNullable<VividProp["tub"]>["topping"]) => ({ tub: { label, fill, topping } });

const FIRST: Partial<Record<BackgroundId, VividProp[]>> = {
  /* ---------------------------------------------------------------- 四川街头美食探索记 */
  sc_noodle_shop: [
    v("plaque", "招牌小吃", "zhāopái xiǎochī", "house specialities plaque", "biển món đặc sản", 6, 1, "plaque_snacks", 690, 148, "paper_contract_rustle", { hang: true, s: 0.9 }),
    v("steamer", "蒸笼", "zhēnglóng", "bamboo steamer (for 包子)", "xửng hấp (hấp bánh bao)", 6, 2, "steamer_stack", 290, 342, "ceramic_bowl_clink"),
    v("bowls", "碗", "wǎn", "stack of bowls", "chồng bát", 1, 2, "bowl_stack", 368, 342, "ceramic_bowl_clink"),
    v("colander", "漏勺", "lòusháo", "noodle strainer", "vá vớt mì", 7, 2, "colander", 440, 342, "chopsticks_tap", { s: 0.95 }),
    v("spices", "调料罐", "tiáoliào guàn", "spice jars: Sichuan pepper, star anise, dried chili", "hũ gia vị: hoa tiêu, hoa hồi, ớt khô", 6, 2, "spice_jars", 590, 342, "glass_bottle_clink"),
    v("tissues", "纸巾盒", "zhǐjīn hé", "tissue box", "hộp khăn giấy", 4, 3, "tissue_box", 95, 446, "paper_contract_rustle"),
    v("bingfen", "冰粉", "bīngfěn", "bingfen jelly with brown sugar and peanuts", "thạch băng phấn với đường nâu và đậu phộng", 6, 3, "bingfen", 643, 428, "ceramic_bowl_clink"),
  ],
  sc_night_market: [
    v("bowls", "碗", "wǎn", "stack of bowls", "chồng bát", 1, 2, "bowl_stack", 420, 434, "ceramic_bowl_clink"),
    v("red_oil", "红油", "hóngyóu", "chili oil", "dầu ớt đỏ", 5, 2, "chili_oil_jar", 476, 434, "glass_bottle_clink"),
    v("vinegar", "陈醋", "chéncù", "aged vinegar", "giấm lâu năm", 6, 2, "vinegar_bottle", 518, 434, "glass_bottle_clink"),
    v("chopstick_pot", "筷子筒", "kuàizi tǒng", "chopstick holder", "ống đũa", 5, 2, "chopstick_holder", 556, 434, "chopsticks_tap"),
    v("tissues", "纸巾盒", "zhǐjīn hé", "tissue box", "hộp khăn giấy", 4, 2, "tissue_box", 612, 434, "paper_contract_rustle"),
    v("stool_l", "凳子", "dèngzi", "stool", "ghế đẩu", 3, 3, "stool", 190, 528, "chopsticks_tap"),
    v("stool_r", "凳子", "dèngzi", "stool", "ghế đẩu", 3, 3, "stool", 560, 528, "chopsticks_tap"),
  ],
  sc_wet_market: [
    v("spices", "调料罐", "tiáoliào guàn", "spice jars: Sichuan pepper, star anise, dried chili", "hũ gia vị: hoa tiêu, hoa hồi, ớt khô", 6, 2, "spice_jars", 110, 452, "glass_bottle_clink"),
    v("stool", "凳子", "dèngzi", "the stall keeper's stool", "ghế đẩu của chủ sạp", 3, 3, "stool", 420, 530, "chopsticks_tap"),
  ],

  /* ---------------------------------------------------------------- 火锅大冒险：海底捞的一天 */
  dining_booth: [
    v("tripe", "毛肚", "máodǔ", "beef tripe", "lá sách bò", 6, 3, "tripe_platter", 150, 460, "ceramic_bowl_clink", { s: 1.15 }),
    v("shrimp_paste", "虾滑", "xiāhuá", "shrimp paste", "chả tôm viên", 6, 3, "shrimp_paste", 600, 460, "ceramic_bowl_clink", { s: 1.3 }),
    v("plum_juice", "酸梅汤", "suānméi tāng", "iced sour plum drink", "nước ô mai", 6, 3, "plum_pitcher", 762, 416, "glass_bottle_clink", { s: 1.2 }),
  ],
  sauce_bar: [
    v("majiang", "麻酱", "májiàng", "sesame paste", "tương mè", 6, 2, "sauce_tub", 190, 470, "ceramic_bowl_clink", { ...TUB("麻酱", "#B9803E", "seeds"), s: 1.4 }),
    v("xiangyou", "香油", "xiāngyóu", "sesame oil", "dầu mè", 5, 2, "sauce_tub", 247, 470, "glass_bottle_clink", { ...TUB("香油", "#E3B341", "oil"), s: 1.4 }),
    v("suanni", "蒜泥", "suànní", "minced garlic", "tỏi băm", 6, 2, "sauce_tub", 426, 470, "ceramic_bowl_clink", { ...TUB("蒜泥", "#F3EBD2", "garlic"), s: 1.4 }),
    v("xiangcai", "香菜", "xiāngcài", "coriander", "rau mùi", 5, 2, "sauce_tub", 552, 470, "ceramic_bowl_clink", { ...TUB("香菜", "#6DB45A", "leaves"), s: 1.4 }),
    v("beef_bits", "牛肉粒", "niúròu lì", "diced beef topping", "thịt bò băm", 6, 2, "sauce_tub", 645, 472, "ceramic_bowl_clink", { ...TUB("牛肉粒", "#C0451E", "beef"), s: 1.4 }),
    v("aprons", "围裙", "wéiqún", "basket of aprons and hair ties", "giỏ tạp dề và dây buộc tóc", 6, 3, "apron_basket", 300, 528, "cardboard_box_tap", { s: 1.4 }),
  ],

  /* ---------------------------------------------------------------- 北京大学租房记 */
  pku_weigongcun: [
    v("subway_map", "北京地铁图", "Běijīng dìtiě tú", "Beijing subway map", "bản đồ tàu điện ngầm Bắc Kinh", 5, 1, "subway_map", 165, 302, "paper_contract_rustle", { hang: true }),
    v("clock", "挂钟", "guàzhōng", "wall clock", "đồng hồ treo tường", 5, 1, "wall_clock", 650, 200, "factory_switch_click", { hang: true }),
    v("plant", "绿植", "lǜzhí", "potted succulent", "chậu cây mọng nước", 6, 2, "succulent", 540, 336, "ceramic_bowl_clink"),
    v("coffee_table", "茶几", "chájī", "coffee table", "bàn trà", 6, 3, "coffee_table", 400, 536, "chopsticks_tap"),
    v("contract", "房屋租赁合同", "fángwū zūlìn hétong", "housing lease (with red seal)", "hợp đồng thuê nhà (có dấu đỏ)", 7, 3, "lease_contract", 314, 494, "stamp_seal_thud"),
    v("deposit", "押金收据", "yājīn shōujù", "deposit receipt", "biên lai tiền cọc", 6, 3, "deposit_receipt", 384, 494, "paper_contract_rustle"),
    v("bill", "水电费账单", "shuǐdiànfèi zhàngdān", "water and power bill", "hóa đơn điện nước", 6, 3, "utility_bill", 440, 494, "paper_contract_rustle"),
    v("phone", "手机", "shǒujī", "phone showing 贝壳找房 listings", "điện thoại mở app 贝壳找房", 2, 3, "phone_beike", 486, 494, "livestream_pop_chime"),
  ],
  pku_studio: [
    v("clock", "挂钟", "guàzhōng", "wall clock", "đồng hồ treo tường", 5, 1, "wall_clock", 200, 256, "factory_switch_click", { hang: true }),
    v("rice_cooker", "电饭煲", "diànfànbāo", "rice cooker", "nồi cơm điện", 5, 2, "rice_cooker", 88, 326, "factory_switch_click"),
    v("kettle", "电水壶", "diàn shuǐhú", "electric kettle", "ấm đun nước điện", 5, 2, "kettle", 148, 326, "glass_bottle_clink"),
    v("dish_rack", "碗架", "wǎnjià", "dish rack", "giá úp bát", 6, 2, "dish_rack", 220, 326, "ceramic_bowl_clink"),
  ],
  pku_shared: [
    v("coffee_table", "茶几", "chájī", "coffee table", "bàn trà", 6, 3, "coffee_table", 390, 536, "chopsticks_tap"),
    v("keys", "钥匙串", "yàoshi chuàn", "bunch of house keys", "chùm chìa khóa", 5, 3, "key_ring", 330, 494, "chopsticks_tap"),
    v("bill", "水电费账单", "shuǐdiànfèi zhàngdān", "water and power bill", "hóa đơn điện nước", 6, 3, "utility_bill", 392, 494, "paper_contract_rustle"),
    v("plant", "绿植", "lǜzhí", "potted succulent", "chậu cây mọng nước", 6, 3, "succulent", 455, 494, "ceramic_bowl_clink"),
  ],

  /* ---------------------------------------------------------------- 中国直播间购物记 */
  chengdu_apartment_furnished: [
    v("fairy_lights", "串灯", "chuàndēng", "fairy lights", "dây đèn trang trí", 6, 1, "fairy_lights", 640, 152, "livestream_pop_chime", { hang: true }),
    v("parcels", "快递包裹", "kuàidì bāoguǒ", "courier parcels", "bưu kiện chuyển phát", 5, 3, "parcel_stack", 700, 530, "cardboard_box_tap"),
  ],
  douyin_livestream_studio: [
    v("sample_rack", "样品架", "yàngpǐn jià", "product display rack", "kệ trưng bày hàng mẫu", 6, 2, "sample_rack", 190, 486, "cardboard_box_tap"),
    v("parcels", "快递包裹", "kuàidì bāoguǒ", "courier parcels", "bưu kiện chuyển phát", 5, 3, "parcel_stack", 310, 532, "cardboard_box_tap", { s: 1.2 }),
  ],

  /* ---------------------------------------------------------------- 城市出行记：地铁与滴滴出行 */
  metro_ticket_hall: [
    v("exit_sign", "换乘站", "huànchéng zhàn", "transfer station sign (exits A / B)", "biển ga chuyển tuyến (lối ra A / B)", 6, 1, "exit_sign", 520, 262, "transit_card_beep", { hang: true, s: 0.85 }),
    v("bench", "长椅", "chángyǐ", "bench", "ghế dài", 5, 3, "bench_console", 330, 534, "chopsticks_tap"),
    v("card", "交通卡", "jiāotōng kǎ", "transit card", "thẻ giao thông", 4, 3, "transit_card", 296, 488, "transit_card_beep"),
    v("coffee", "咖啡", "kāfēi", "takeaway coffee", "cà phê mang đi", 2, 3, "coffee_cup", 372, 488, "glass_bottle_clink"),
  ],
  metro_platform_train: [
    v("exit_sign", "出口", "chūkǒu", "exit sign (exits A / B)", "biển lối ra (A / B)", 3, 1, "exit_sign", 425, 162, "transit_card_beep", { hang: true, s: 0.8 }),
    v("phone", "行程路线", "xíngchéng lùxiàn", "phone showing the route", "điện thoại hiện lộ trình", 6, 2, "phone_route", 596, 358, "livestream_pop_chime"),
    v("card", "交通卡", "jiāotōng kǎ", "transit card", "thẻ giao thông", 4, 2, "transit_card", 650, 356, "transit_card_beep"),
    v("coffee", "咖啡", "kāfēi", "takeaway coffee", "cà phê mang đi", 2, 2, "coffee_cup", 712, 358, "glass_bottle_clink"),
    v("suitcase", "行李箱", "xínglixiāng", "rolling suitcase", "vali kéo", 5, 3, "suitcase", 770, 448, "cardboard_box_tap", { s: 0.9 }),
  ],
  beijing_transfer_hub: [
    v("scanner", "安检仪", "ānjiǎn yí", "security X-ray scanner", "máy soi an ninh", 7, 2, "security_scanner", 230, 532, "factory_switch_click"),
  ],
  chengdu_didi_pickup: [
    v("suitcase", "行李箱", "xínglixiāng", "rolling suitcase", "vali kéo", 5, 3, "suitcase", 568, 420, "cardboard_box_tap"),
    v("coffee", "咖啡", "kāfēi", "takeaway coffee", "cà phê mang đi", 2, 2, "coffee_cup", 470, 352, "glass_bottle_clink", { s: 0.9 }),
  ],

  /* ---------------------------------------------------------------- 广东工厂参观记 */
  dongguan_assembly_workshop: [
    v("safety_banner", "安全生产", "ānquán shēngchǎn", "banner: safe production, quality first", "băng rôn: sản xuất an toàn, chất lượng là trên hết", 7, 1, "safety_banner", 290, 272, "paper_contract_rustle", { hang: true, s: 0.9 }),
    v("iso", "认证证书", "rènzhèng zhèngshū", "ISO 9001 certificate", "chứng nhận ISO 9001", 7, 1, "iso_plaque", 560, 204, "paper_contract_rustle", { hang: true }),
    v("export_cartons", "出口纸箱", "chūkǒu zhǐxiāng", "export cartons on a pallet", "thùng hàng xuất khẩu trên pallet", 7, 3, "pallet_cartons", 660, 532, "cardboard_box_tap", { s: 1.3 }),
  ],
  dongguan_qc_testing_lab: [
    v("inspection_table", "检测台", "jiǎncè tái", "inspection table", "bàn kiểm tra", 7, 3, "inspection_table", 290, 532, "factory_switch_click"),
    v("motor", "电机", "diànjī", "fan motor", "mô-tơ quạt", 6, 3, "fan_motor", 166, 478, "factory_switch_click"),
    v("blades", "风扇叶片", "fēngshàn yèpiàn", "fan blades", "cánh quạt", 7, 3, "fan_blades", 220, 478, "factory_switch_click"),
    v("panel", "控制面板", "kòngzhì miànbǎn", "control panel", "bảng điều khiển", 6, 3, "control_panel", 276, 478, "factory_switch_click"),
    v("tester", "检测仪", "jiǎncè yí", "noise tester", "máy đo kiểm tra", 7, 3, "tester", 322, 478, "factory_switch_click"),
    v("quote", "报价单", "bàojià dān", "price quotation", "bảng báo giá", 6, 3, "quote_sheet", 372, 478, "paper_contract_rustle", { s: 0.9 }),
    v("packing_list", "装箱单", "zhuāngxiāng dān", "packing list", "phiếu đóng gói", 7, 3, "packing_list", 422, 478, "paper_contract_rustle", { s: 0.8 }),
    v("helmet", "安全帽", "ānquánmào", "safety helmet", "mũ bảo hộ", 5, 2, "safety_helmet", 520, 396, "cardboard_box_tap"),
    v("badge", "访客证", "fǎngkè zhèng", "visitor badge", "thẻ khách", 6, 1, "visitor_badge", 500, 300, "paper_contract_rustle", { hang: true }),
  ],
  dongguan_warehouse_loading: [
    v("target_board", "生产进度看板", "shēngchǎn jìndù kànbǎn", "production progress board", "bảng tiến độ sản xuất", 7, 1, "target_board", 470, 214, "paper_contract_rustle", { hang: true }),
    v("helmet", "安全帽", "ānquánmào", "safety helmet", "mũ bảo hộ", 5, 2, "safety_helmet", 345, 340, "cardboard_box_tap"),
    v("export_cartons", "出口纸箱", "chūkǒu zhǐxiāng", "export cartons on a pallet", "thùng hàng xuất khẩu trên pallet", 7, 3, "pallet_cartons", 666, 532, "cardboard_box_tap", { s: 1.3 }),
  ],
};

/*
 * The everyday things that fill the rest of the scenes (signs, bins, cones, posters, gadgets…), in the
 * same cel-shaded, grounded style: wall pieces hang (no shadow), the rest stand on a counter or the floor.
 */
const HANG = { hang: true };
const MORE: Partial<Record<BackgroundId, VividProp[]>> = {
  /* ---------------------------------------------------------------- 海底捞 */
  entrance_facade: [
    v("open_sign", "营业中", "yíngyè zhōng", "open (for business) sign", "biển đang mở cửa", 5, 1, "open_sign", 240, 185, "paper_contract_rustle", HANG),
    v("umbrella_stand", "雨伞桶", "yǔsǎn tǒng", "umbrella stand", "thùng để ô", 6, 3, "umbrella_stand", 775, 520, "cardboard_box_tap"),
  ],
  reception_desk: [
    v("candy", "糖果", "tángguǒ", "sweets, candy", "kẹo", 4, 2, "candy_jar", 470, 356, "glass_bottle_clink"),
    v("sanitizer", "洗手液", "xǐshǒu yè", "hand sanitizer", "nước rửa tay", 6, 2, "sanitizer", 560, 356, "glass_bottle_clink"),
    v("slips", "排号单", "páihào dān", "queue-number slips", "phiếu xếp hàng", 6, 2, "queue_slips", 660, 356, "paper_contract_rustle"),
  ],
  dining_booth: [v("chopsticks", "筷子筒", "kuàizi tǒng", "chopstick holder", "ống đũa", 6, 2, "chopstick_holder", 538, 462, "chopsticks_tap")],
  noodle_stage: [
    v("rolling_pin", "擀面杖", "gǎnmiànzhàng", "rolling pin", "cây cán bột", 7, 3, "rolling_pin", 200, 478, "chopsticks_tap"),
    v("dough", "面团", "miàntuán", "dough", "khối bột", 6, 3, "dough_board", 700, 478, "chopsticks_tap"),
  ],
  checkout_counter: [
    v("mints", "薄荷糖", "bòhe táng", "mints", "kẹo bạc hà", 6, 2, "mint_jar", 486, 381, "glass_bottle_clink"),
    v("calculator", "计算器", "jìsuànqì", "calculator", "máy tính bỏ túi", 5, 2, "calculator", 780, 381, "factory_switch_click"),
  ],
  waiting_area: [
    v("cards", "扑克牌", "pūkèpái", "playing cards", "bộ bài tây", 6, 2, "playing_cards", 225, 356, "paper_contract_rustle"),
    v("checkers", "跳棋", "tiàoqí", "Chinese checkers", "cờ nhảy", 7, 2, "board_game", 610, 356, "cardboard_box_tap"),
  ],
  /* ---------------------------------------------------------------- 北大租房 */
  pku_campus: [
    v("bin", "垃圾桶", "lājī tǒng", "rubbish bin (recyclables)", "thùng rác (tái chế)", 4, 3, "trash_bin", 770, 492, "cardboard_box_tap"),
    v("flyers", "传单", "chuándān", "flyers (club recruiting)", "tờ rơi (tuyển thành viên câu lạc bộ)", 6, 2, "flyers", 455, 373, "paper_contract_rustle"),
    v("water", "矿泉水", "kuàngquánshuǐ", "bottled water", "nước khoáng", 4, 2, "water_bottle", 535, 373, "glass_bottle_clink"),
  ],
  pku_guestroom: [
    v("calendar", "日历", "rìlì", "calendar", "lịch", 3, 1, "calendar", 160, 190, "paper_contract_rustle", HANG),
    v("slippers", "拖鞋", "tuōxié", "slippers", "dép đi trong nhà", 5, 3, "slippers", 420, 515, "cardboard_box_tap"),
    v("backpack", "背包", "bēibāo", "backpack", "ba lô", 4, 3, "backpack", 560, 505, "cardboard_box_tap"),
  ],
  pku_agency: [
    v("license", "营业执照", "yíngyè zhízhào", "business licence", "giấy phép kinh doanh", 7, 1, "license", 680, 360, "paper_contract_rustle", HANG),
    v("stamp", "印章", "yìnzhāng", "seal, stamp", "con dấu", 7, 2, "stamp_pad", 340, 470, "stamp_seal_thud"),
  ],
  pku_property: [
    v("walkie", "对讲机", "duìjiǎngjī", "walkie-talkie", "bộ đàm", 7, 2, "walkie", 720, 458, "factory_switch_click"),
    v("extinguisher", "灭火器", "mièhuǒqì", "fire extinguisher", "bình chữa cháy", 7, 3, "extinguisher", 272, 512, "factory_switch_click"),
  ],
  pku_legal: [
    v("scroll", "公正", "gōngzhèng", "fairness, justice (a calligraphy scroll)", "công bằng (bức thư pháp)", 6, 1, "scroll_justice", 540, 320, "paper_contract_rustle", HANG),
    v("file_box", "文件箱", "wénjiàn xiāng", "file box", "thùng hồ sơ", 6, 3, "file_box", 690, 515, "cardboard_box_tap"),
  ],
  pku_forum: [
    v("clock", "钟", "zhōng", "clock", "đồng hồ", 3, 1, "wall_clock_big", 545, 175, "factory_switch_click", HANG),
    v("water", "矿泉水", "kuàngquánshuǐ", "bottled water", "nước khoáng", 4, 2, "water_bottle", 600, 256, "glass_bottle_clink"),
  ],
  /* ---------------------------------------------------------------- 地铁与滴滴 */
  shanghai_metro_entrance: [
    v("hydrant", "消防栓", "xiāofángshuān", "fire hydrant", "trụ cứu hỏa", 7, 3, "hydrant", 535, 445, "factory_switch_click"),
    v("bin", "垃圾桶", "lājī tǒng", "rubbish bin (recyclables)", "thùng rác (tái chế)", 4, 3, "trash_bin", 760, 445, "cardboard_box_tap"),
  ],
  shenzhen_office_exit: [
    v("cone", "路障", "lùzhàng", "traffic cone, roadblock", "cọc giao thông", 7, 3, "traffic_cone", 560, 470, "cardboard_box_tap"),
    v("bin", "垃圾桶", "lājī tǒng", "rubbish bin (recyclables)", "thùng rác (tái chế)", 4, 3, "trash_bin", 776, 420, "cardboard_box_tap"),
  ],
  didi_car_interior: [v("water", "矿泉水", "kuàngquánshuǐ", "bottled water", "nước khoáng", 4, 2, "water_bottle", 530, 325, "glass_bottle_clink")],
  beijing_transfer_hub: [
    v("wet_floor", "小心地滑", "xiǎoxīn dì huá", "caution: wet floor", "cẩn thận sàn trơn", 5, 3, "wet_floor_sign", 700, 505, "cardboard_box_tap"),
    v("clock", "钟", "zhōng", "clock", "đồng hồ", 3, 1, "wall_clock_big", 480, 280, "factory_switch_click", HANG),
    v("bin", "垃圾桶", "lājī tǒng", "rubbish bin (recyclables)", "thùng rác (tái chế)", 4, 3, "trash_bin", 775, 490, "cardboard_box_tap"),
  ],
  rainy_hangzhou_street: [
    v("boots", "雨靴", "yǔxuē", "rain boots", "ủng đi mưa", 7, 3, "rain_boots", 60, 356, "cardboard_box_tap"),
    v("cone", "路障", "lùzhàng", "traffic cone, roadblock", "cọc giao thông", 7, 3, "traffic_cone", 760, 510, "cardboard_box_tap"),
  ],
  guangzhou_airport_terminal: [
    v("cart", "行李车", "xínglichē", "luggage trolley", "xe đẩy hành lý", 6, 3, "luggage_cart", 600, 490, "transit_card_beep", { s: 1.25 }),
    v("clock", "钟", "zhōng", "clock", "đồng hồ", 3, 1, "wall_clock_big", 520, 255, "factory_switch_click", HANG),
    v("bin", "垃圾桶", "lājī tǒng", "rubbish bin (recyclables)", "thùng rác (tái chế)", 4, 3, "trash_bin", 395, 500, "cardboard_box_tap"),
  ],
  night_concert_station: [
    v("cone", "路障", "lùzhàng", "traffic cone, roadblock", "cọc giao thông", 7, 3, "traffic_cone", 470, 505, "cardboard_box_tap"),
    v("bin", "垃圾桶", "lājī tǒng", "rubbish bin (recyclables)", "thùng rác (tái chế)", 4, 3, "trash_bin", 775, 500, "cardboard_box_tap"),
  ],
  metro_lost_and_found: [
    v("lost_box", "失物箱", "shīwù xiāng", "lost-property box", "thùng đồ thất lạc", 7, 3, "lost_box", 610, 495, "cardboard_box_tap"),
    v("keys", "钥匙", "yàoshi", "keys (waiting to be claimed)", "chìa khóa (chờ nhận lại)", 4, 1, "key_hooks", 720, 395, "transit_card_beep", HANG),
    v("glasses", "眼镜", "yǎnjìng", "glasses", "kính mắt", 4, 2, "glasses", 480, 332, "glass_bottle_clink"),
  ],
  tech_conference_stage: [
    v("flowers", "盆花", "pénhuā", "potted flowers", "chậu hoa", 6, 3, "flower_pot", 300, 398, "ceramic_bowl_clink"),
    v("laptop", "笔记本电脑", "bǐjìběn diànnǎo", "laptop", "máy tính xách tay", 4, 3, "laptop", 470, 398, "factory_switch_click"),
  ],
  /* ---------------------------------------------------------------- 四川街头美食 */
  sc_wet_market: [
    v("basket", "竹篮", "zhúlán", "bamboo basket", "giỏ tre", 7, 1, "bamboo_basket", 490, 300, "cardboard_box_tap", HANG),
    v("crate", "菜筐", "càikuāng", "vegetable crate", "sọt rau", 7, 3, "veg_crate", 640, 520, "cardboard_box_tap"),
  ],
  sc_kitchen: [
    v("rice_cooker", "电饭煲", "diànfànbāo", "rice cooker", "nồi cơm điện", 6, 2, "rice_cooker", 720, 405, "factory_switch_click"),
    v("utensils", "锅铲", "guōchǎn", "spatula, wok turner (and ladles)", "xẻng xào (và muôi)", 7, 1, "utensil_rack", 100, 300, "chopsticks_tap", HANG),
  ],
  sc_leshan: [
    v("poster", "乐山大佛", "Lèshān Dàfó", "Leshan Giant Buddha (poster)", "Đại Phật Lạc Sơn (áp phích)", 6, 1, "buddha_poster", 150, 280, "paper_contract_rustle", HANG),
    v("stool", "凳子", "dèngzi", "stool", "ghế đẩu", 4, 3, "stool", 600, 520, "cardboard_box_tap"),
  ],
  sc_zigong: [
    v("lantern", "彩灯", "cǎidēng", "festive lantern (Zigong lantern festival)", "đèn lồng màu (lễ hội đèn Tự Cống)", 7, 1, "lantern_cai", 420, 350, "paper_contract_rustle", HANG),
    v("dino", "恐龙", "kǒnglóng", "dinosaur (Zigong museum poster)", "khủng long (áp phích bảo tàng Tự Cống)", 6, 1, "dino_poster", 640, 350, "paper_contract_rustle", HANG),
  ],
  sc_archive: [
    v("map", "地图", "dìtú", "map (old Chengdu)", "bản đồ (Thành Đô xưa)", 3, 1, "old_map", 340, 385, "paper_contract_rustle", HANG),
    v("magnifier", "放大镜", "fàngdàjìng", "magnifying glass", "kính lúp", 7, 2, "magnifier", 765, 491, "glass_bottle_clink"),
  ],
  sc_edit_suite: [v("storyboard", "分镜", "fēnjìng", "storyboard", "kịch bản phân cảnh", 7, 1, "storyboard", 735, 280, "paper_contract_rustle", HANG)],
  sc_breakfast: [
    v("eggs", "鸡蛋", "jīdàn", "eggs", "trứng gà", 2, 3, "egg_basket", 550, 516, "ceramic_bowl_clink"),
    v("stool", "凳子", "dèngzi", "stool", "ghế đẩu", 4, 3, "stool", 760, 515, "cardboard_box_tap", { s: 0.8 }),
  ],
  sc_teahouse: [
    v("scroll", "品茶", "pǐn chá", "savour tea (a calligraphy scroll)", "thưởng trà (bức thư pháp)", 6, 1, "scroll_tea", 380, 310, "paper_contract_rustle", HANG),
    v("thermos", "暖水瓶", "nuǎnshuǐpíng", "thermos flask", "phích nước", 7, 3, "thermos", 760, 505, "glass_bottle_clink"),
  ],
  /* ---------------------------------------------------------------- 直播购物 */
  chengdu_apartment_bare: [
    v("boxes", "纸箱", "zhǐxiāng", "cardboard boxes (moving in)", "thùng các-tông (chuyển nhà)", 6, 3, "moving_box", 440, 515, "cardboard_box_tap"),
    v("broom", "扫帚", "sàozhou", "broom", "cái chổi", 7, 3, "broom", 300, 515, "cardboard_box_tap"),
    v("air_con", "空调", "kōngtiáo", "air conditioner", "máy điều hòa", 3, 1, "air_con", 140, 230, "factory_switch_click", HANG),
  ],
  neighborhood_courier_station: [
    v("parcels", "包裹", "bāoguǒ", "parcels", "bưu kiện", 6, 3, "parcel_stack", 380, 515, "cardboard_box_tap"),
    v("clock", "钟", "zhōng", "clock", "đồng hồ", 3, 1, "wall_clock_big", 640, 240, "factory_switch_click", HANG),
  ],
  offline_home_goods_store: [
    v("sale", "促销", "cùxiāo", "sales promotion (poster)", "khuyến mãi (áp phích)", 6, 1, "sale_poster", 560, 270, "paper_contract_rustle", HANG),
    v("vase", "花瓶", "huāpíng", "vase", "bình hoa", 5, 3, "vase", 655, 505, "ceramic_bowl_clink"),
  ],
  university_campus_cafe: [
    v("clock", "钟", "zhōng", "clock", "đồng hồ", 3, 1, "wall_clock_big", 720, 300, "factory_switch_click", HANG),
    v("backpack", "背包", "bēibāo", "backpack", "ba lô", 4, 3, "backpack", 760, 505, "cardboard_box_tap"),
    v("cork_board", "布告栏", "bùgàolán", "notice board (club activities)", "bảng tin (hoạt động câu lạc bộ)", 7, 1, "cork_board", 420, 315, "paper_contract_rustle", HANG),
  ],
  neighbor_hallway: [
    v("extinguisher", "灭火器", "mièhuǒqì", "fire extinguisher", "bình chữa cháy", 7, 3, "extinguisher", 266, 500, "factory_switch_click"),
    v("floor_sign", "楼层", "lóucéng", "floor (storey) sign", "biển số tầng", 6, 1, "floor_sign", 590, 300, "paper_contract_rustle", HANG),
  ],
  /* ---------------------------------------------------------------- 广东工厂 */
  hcmc_trading_office: [
    v("clock", "钟", "zhōng", "clock", "đồng hồ", 3, 1, "wall_clock_big", 730, 260, "factory_switch_click", HANG),
    v("globe", "地球仪", "dìqiúyí", "globe", "quả địa cầu", 7, 2, "globe", 640, 335, "glass_bottle_clink"),
    v("teacup", "茶杯", "chábēi", "teacup", "tách trà", 4, 2, "teacup", 565, 335, "ceramic_bowl_clink"),
  ],
  guangzhou_airport_hsr: [
    v("cart", "行李车", "xínglichē", "luggage trolley", "xe đẩy hành lý", 6, 3, "luggage_cart", 470, 510, "transit_card_beep"),
    v("dispenser", "饮水机", "yǐnshuǐjī", "water dispenser", "máy nước uống", 7, 3, "water_dispenser", 776, 470, "glass_bottle_clink"),
  ],
  dongguan_business_hotel: [
    v("bell", "服务铃", "fúwù líng", "service bell", "chuông gọi phục vụ", 7, 2, "service_bell", 330, 345, "factory_switch_click"),
    v("clock", "钟", "zhōng", "clock", "đồng hồ", 3, 1, "wall_clock_big", 590, 330, "factory_switch_click", HANG),
    v("lamp", "落地灯", "luòdìdēng", "floor lamp", "đèn cây", 7, 3, "floor_lamp", 455, 470, "factory_switch_click"),
  ],
  dongguan_factory_showroom: [
    v("video", "宣传片", "xuānchuánpiàn", "promotional video (on a screen)", "phim quảng bá (trên màn hình)", 7, 1, "tv_screen", 640, 255, "livestream_pop_chime", HANG),
    v("fan", "落地扇", "luòdìshàn", "standing fan", "quạt cây", 7, 3, "standing_fan", 770, 480, "factory_switch_click", { s: 0.8 }),
  ],
  dongguan_conference_room: [
    v("water", "矿泉水", "kuàngquánshuǐ", "bottled water", "nước khoáng", 4, 2, "water_bottle", 600, 352, "glass_bottle_clink"),
    v("teacup", "茶杯", "chábēi", "teacup", "tách trà", 4, 2, "teacup", 640, 352, "ceramic_bowl_clink"),
  ],
  shenzhen_rd_electronics_hub: [
    v("multimeter", "万用表", "wànyòngbiǎo", "multimeter", "đồng hồ vạn năng", 7, 2, "multimeter", 585, 342, "factory_switch_click"),
    v("toolbox", "工具箱", "gōngjù xiāng", "toolbox", "hộp dụng cụ", 6, 3, "toolbox", 300, 510, "cardboard_box_tap"),
  ],
  foshan_alternative_factory: [
    v("extinguisher", "灭火器", "mièhuǒqì", "fire extinguisher", "bình chữa cháy", 7, 3, "extinguisher", 595, 505, "factory_switch_click"),
    v("pallet", "托盘", "tuōpán", "pallet (of cartons)", "pallet (chất thùng hàng)", 7, 3, "pallet_cartons", 400, 515, "cardboard_box_tap"),
  ],
  guangzhou_canton_fair: [
    v("banner", "易拉宝", "yìlābǎo", "roll-up banner", "standee cuộn", 7, 3, "rollup_banner", 720, 470, "paper_contract_rustle"),
    v("cards", "名片", "míngpiàn", "business cards", "danh thiếp", 5, 2, "card_holder", 500, 352, "paper_contract_rustle"),
  ],
};

export const VIVID_PROPS: Partial<Record<BackgroundId, VividProp[]>> = Object.fromEntries(
  [...new Set([...Object.keys(FIRST), ...Object.keys(MORE)])].map((bg) => [bg, [...(FIRST[bg as BackgroundId] ?? []), ...(MORE[bg as BackgroundId] ?? [])]]),
);

/** A prop's drawing box [x, y, w, h] in stage units. */
export function vividBox(p: VividProp): [number, number, number, number] {
  const a = VIVID_ART[p.art];
  const s = p.s ?? 1;
  const w = a.w * s;
  const h = a.h * s;
  return [p.x - w / 2, p.y - h, w, h];
}

export const vividPropsFor = (bg: string): VividProp[] => VIVID_PROPS[bg as BackgroundId] ?? [];

/** The brief's hotspot record for each new prop: id, word, pinyin, translations, anchor, foley. */
export function sceneHotspots(bg: string): VividHotspotSpec[] {
  return vividPropsFor(bg).map((p) => {
    const [x, y, w] = vividBox(p);
    return { id: `${bg}:vivid:${p.id}`, hanzi: p.hanzi, pinyin: p.pinyin, translations: p.translations, anchorX: Math.round(x + w / 2), anchorY: Math.round(y), foleyId: p.foleyId };
  });
}

/** The same props as the stages' SceneHotspot (bounds in stage percent), so tooltips and the dictionary work as for any prop. */
export function vividHotspots(bg: string, W = 1200, H = 675): SceneHotspot[] {
  return vividPropsFor(bg).map((p) => {
    const [x, y, w, h] = vividBox(p);
    return {
      id: `${bg}:vivid:${p.id}`,
      word: p.hanzi,
      pinyin: p.pinyin,
      glossByLang: { ...p.translations },
      hskLevel: p.hsk,
      bounds: { x: +((x / W) * 100).toFixed(2), y: +((y / H) * 100).toFixed(2), w: +((w / W) * 100).toFixed(2), h: +((h / H) * 100).toFixed(2) },
      foleyId: p.foleyId,
    };
  });
}
