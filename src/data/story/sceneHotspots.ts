import type { VividArtId } from "@/components/story/art/VividPropPrimitives";
import { VIVID_ART } from "@/components/story/art/VividPropPrimitives";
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

export const VIVID_PROPS: Partial<Record<BackgroundId, VividProp[]>> = {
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
