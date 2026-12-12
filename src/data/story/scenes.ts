import { MARKET_SLOTS, MARKET_ZONES } from "@/data/stories/guangzhou/zones";
import { MEIYIJIA_SLOTS, ZONES } from "@/data/stories/meiyijia/zones";
import { RETAIL_SCENES, RETAIL_SLOTS } from "@/data/stories/retail/world";
import { SICHUAN_SCENES, SICHUAN_SLOTS } from "@/data/stories/sichuan/world";
import { LUCKIN_SLOTS, LUCKIN_ZONES } from "@/data/stories/luckin/catalog";
import { MIXUE_SLOTS, MIXUE_ZONES } from "@/data/stories/mixue/catalog";
import { MOBILITY_SCENES, MOBILITY_SLOTS } from "@/data/stories/metro/world";
import { PKU_SCENES, PKU_SLOTS } from "@/data/stories/pku/world";
import { LIVESTREAM_SCENES, LIVESTREAM_SLOTS } from "@/data/stories/livestream/world";
import { GUANGDONG_SCENES, GUANGDONG_SLOTS } from "@/data/stories/guangdong/world";
import type { VoicePersonality } from "@/lib/types/domain";
import type { BackgroundId, HskStage, NpcId } from "@/types/story";

/*
 * Stage layout shared by the campaign data and the pixel renderer. The stage is 16:9; bounds are
 * percentages of its width / height. Each background has named slots where an event can put a
 * hoverable object (the renderer draws the matching pixel art there). The NPC always stands on
 * the right; the NPC's subtitle box covers the bottom 24% of the stage, so slots stay above it.
 */

export type Bounds = { x: number; y: number; w: number; h: number };

export const NPC_BOUNDS: Bounds = { x: 67, y: 12, w: 26, h: 64 };

export const HOTSPOT_SLOTS: Record<BackgroundId, Record<string, Bounds>> & { npc: Bounds } = {
  npc: NPC_BOUNDS,
  entrance_facade: {
    sign: { x: 26, y: 11.1, w: 30, h: 11.1 },
    lantern: { x: 5.5, y: 10.8, w: 8.5, h: 15 },
    door: { x: 30, y: 24, w: 22, h: 46 },
    kiosk: { x: 6, y: 38, w: 11, h: 32 },
    drink: { x: 54, y: 50, w: 8, h: 14 },
    snack: { x: 19, y: 56, w: 10, h: 12 },
  },
  reception_desk: {
    screen: { x: 7, y: 9, w: 29, h: 29 },
    sign: { x: 42, y: 11.1, w: 20, h: 10.2 },
    hours: { x: 45, y: 20, w: 15, h: 18 },
    tablet: { x: 10, y: 40, w: 10, h: 14 },
    receipt: { x: 24.5, y: 44, w: 7, h: 10 },
    lantern: { x: 30.5, y: 11.5, w: 6, h: 14 },
  },
  waiting_area: {
    screen: { x: 4, y: 7, w: 24, h: 24 },
    sign: { x: 35, y: 11.1, w: 19, h: 9.6 },
    snack: { x: 36, y: 56, w: 9, h: 11 },
    drink: { x: 46.5, y: 57, w: 6, h: 11 },
    fruit: { x: 54, y: 57, w: 8, h: 10 },
    nail: { x: 58, y: 25, w: 6.5, h: 8.3 },
    lantern: { x: 28, y: 11.5, w: 7, h: 17 },
  },
  dining_booth: {
    lantern: { x: 29.5, y: 11.5, w: 8, h: 19 },
    tablet: { x: 5, y: 37, w: 10, h: 13 },
    pot: { x: 22, y: 40, w: 22, h: 22 },
    plate_l: { x: 5, y: 52, w: 15, h: 13 },
    plate_r: { x: 46, y: 52, w: 15, h: 13 },
    drink: { x: 52, y: 36, w: 7, h: 15 },
    item: { x: 46, y: 22, w: 11, h: 11 },
  },
  sauce_bar: {
    sign: { x: 12, y: 11.1, w: 32, h: 11 },
    lantern: { x: 50, y: 11.5, w: 8, h: 19 },
    sauce_l: { x: 5, y: 40, w: 13, h: 13 },
    sauce_m: { x: 21, y: 40, w: 13, h: 13 },
    sauce_r: { x: 37, y: 40, w: 13, h: 13 },
    fruit: { x: 52, y: 40, w: 12, h: 13 },
    bowl: { x: 23, y: 61, w: 10, h: 9 },
  },
  noodle_stage: {
    lantern: { x: 4, y: 11.5, w: 7, h: 17 },
    noodles: { x: 28, y: 12, w: 26, h: 30 },
    pot: { x: 6, y: 48, w: 20, h: 20 },
    plate_l: { x: 30, y: 54, w: 15, h: 12 },
    plate_r: { x: 48, y: 54, w: 15, h: 12 },
    sign: { x: 6, y: 22, w: 18, h: 12 },
  },
  checkout_counter: {
    sign: { x: 18, y: 11.1, w: 30, h: 11 },
    lantern: { x: 51, y: 11.5, w: 10, h: 17.5 },
    scanner: { x: 28, y: 42, w: 11, h: 15 },
    receipt: { x: 42, y: 44, w: 10, h: 13 },
    gift: { x: 6, y: 42, w: 13, h: 15 },
    card: { x: 54, y: 50, w: 9, h: 9 },
  },
  ...MEIYIJIA_SLOTS,
  ...MARKET_SLOTS,
  ...RETAIL_SLOTS,
  ...SICHUAN_SLOTS,
  ...LUCKIN_SLOTS,
  ...MIXUE_SLOTS,
  ...MOBILITY_SLOTS,
  ...PKU_SLOTS,
  ...LIVESTREAM_SLOTS,
  ...GUANGDONG_SLOTS,
};

export interface NpcInfo {
  /** Display name. */
  name: string;
  /** The word this NPC teaches when hovered / clicked. */
  word: string;
  en: string;
  vi: string;
  hsk: HskStage;
  /** Base voice persona for the NPC's lines. */
  voice: VoicePersonality;
  /** Vocal signature: gender routes the voice; offsets give each character its own colour. */
  gender: "female" | "male";
  /** Pitch offset in percent (neural voices) / ±0.01 steps (device voices). */
  pitchOffset: number;
  /** Speed multiplier offset, e.g. -0.04 = a touch slower. */
  rateOffset: number;
}

export const NPC_WORD: Record<NpcId, NpcInfo> = {
  greeter_xiaolin: { name: "小林", word: "前台接待员", en: "receptionist", vi: "nhân viên lễ tân", hsk: 5, voice: "xiaoxiao", gender: "female", pitchOffset: 4, rateOffset: 0.02 },
  server_xiaochen: { name: "小陈", word: "服务员", en: "server, waiter", vi: "nhân viên phục vụ", hsk: 2, voice: "yunxi", gender: "male", pitchOffset: 0, rateOffset: 0.03 },
  noodle_master_wang: { name: "王师傅", word: "蘸料台工作人员", en: "sauce station attendant", vi: "nhân viên quầy nước chấm", hsk: 6, voice: "yunjian", gender: "male", pitchOffset: -6, rateOffset: -0.04 },
  manager_zhou: { name: "周经理", word: "值班经理", en: "floor supervisor", vi: "quản lý ca", hsk: 6, voice: "xiaoyi", gender: "female", pitchOffset: -3, rateOffset: -0.03 },
  cashier_xiaoyu: { name: "小雨", word: "收银员", en: "cashier", vi: "thu ngân", hsk: 4, voice: "xiaomeng", gender: "female", pitchOffset: 6, rateOffset: 0.06 },
  local_friend_anu: { name: "阿努", word: "朋友", en: "friend", vi: "bạn", hsk: 1, voice: "xiaomeng", gender: "female", pitchOffset: 2, rateOffset: 0.04 },
  // 美宜佳 店员: the same shop assistant, in the voice (and look) the learner picks.
  myj_clerk_f: { name: "阿欣", word: "店员", en: "shop assistant", vi: "nhân viên cửa hàng", hsk: 3, voice: "xiaoyi", gender: "female", pitchOffset: 3, rateOffset: 0 },
  myj_clerk_m: { name: "阿杰", word: "店员", en: "shop assistant", vi: "nhân viên cửa hàng", hsk: 3, voice: "yunyang", gender: "male", pitchOffset: 1, rateOffset: 0 },
  // 广州菜市场: seven stallholders, each with their own voice colour.
  gzm_veg: { name: "陈姐", word: "菜贩", en: "vegetable vendor", vi: "người bán rau", hsk: 6, voice: "xiaoxiao", gender: "female", pitchOffset: 2, rateOffset: 0.06 },
  gzm_fruit: { name: "阿芳", word: "水果摊老板", en: "fruit stall owner", vi: "chủ sạp trái cây", hsk: 5, voice: "xiaomeng", gender: "female", pitchOffset: 6, rateOffset: 0.04 },
  gzm_meat: { name: "强哥", word: "肉摊老板", en: "butcher", vi: "chủ sạp thịt", hsk: 5, voice: "yunjian", gender: "male", pitchOffset: -5, rateOffset: 0 },
  gzm_seafood: { name: "海叔", word: "海鲜摊老板", en: "seafood stall owner", vi: "chủ sạp hải sản", hsk: 5, voice: "yunyang", gender: "male", pitchOffset: -2, rateOffset: 0.02 },
  gzm_tofu: { name: "李姨", word: "豆腐摊老板", en: "tofu stall owner", vi: "chủ sạp đậu phụ", hsk: 5, voice: "xiaorui", gender: "female", pitchOffset: -2, rateOffset: -0.04 },
  gzm_dry: { name: "黄伯", word: "干货摊老板", en: "dry goods seller", vi: "chủ sạp đồ khô", hsk: 6, voice: "yunxi", gender: "male", pitchOffset: -8, rateOffset: -0.07 },
  // 瑞幸咖啡: seven roles with their own voices (female 店员 / 同事 / 店长, male 咖啡师 / 朋友 / 主管 / 骑手).
  lk_clerk: { name: "小雨", word: "店员", en: "store employee", vi: "nhân viên cửa hàng", hsk: 3, voice: "xiaoyi", gender: "female", pitchOffset: 4, rateOffset: 0.02 },
  lk_barista: { name: "阿哲", word: "咖啡师", en: "barista", vi: "nhân viên pha chế", hsk: 5, voice: "yunxi", gender: "male", pitchOffset: 0, rateOffset: -0.02 },
  lk_coworker: { name: "思思", word: "同事", en: "coworker", vi: "đồng nghiệp", hsk: 4, voice: "xiaomeng", gender: "female", pitchOffset: 3, rateOffset: 0.06 },
  lk_friend: { name: "大伟", word: "朋友", en: "friend", vi: "bạn bè", hsk: 1, voice: "yunxia", gender: "male", pitchOffset: 2, rateOffset: 0.03 },
  lk_manager: { name: "林店长", word: "店长", en: "store manager", vi: "cửa hàng trưởng", hsk: 5, voice: "xiaorui", gender: "female", pitchOffset: -3, rateOffset: -0.05 },
  lk_supervisor: { name: "周经理", word: "主管", en: "team manager", vi: "quản lý nhóm", hsk: 5, voice: "yunjian", gender: "male", pitchOffset: -4, rateOffset: -0.02 },
  lk_rider: { name: "小马", word: "外卖骑手", en: "delivery rider", vi: "shipper giao đồ ăn", hsk: 6, voice: "yunyang", gender: "male", pitchOffset: 1, rateOffset: 0.09 },
  // 蜜雪冰城: nine roles with their own voices (female 店员 / 朋友 / 同事 / 社团负责人, male 制作员 / 同学 / 店长 / 骑手 / 社团成员).
  mx_staff: { name: "小桃", word: "店员", en: "store employee", vi: "nhân viên cửa hàng", hsk: 3, voice: "xiaoyi", gender: "female", pitchOffset: 5, rateOffset: 0.04 },
  mx_maker: { name: "阿凯", word: "制作饮料的员工", en: "drink maker", vi: "nhân viên pha chế", hsk: 5, voice: "yunxi", gender: "male", pitchOffset: 0, rateOffset: -0.03 },
  mx_friend: { name: "小雪", word: "朋友", en: "friend", vi: "bạn bè", hsk: 1, voice: "xiaomeng", gender: "female", pitchOffset: 6, rateOffset: 0.05 },
  mx_classmate: { name: "王浩", word: "同学", en: "classmate", vi: "bạn cùng lớp", hsk: 1, voice: "yunxia", gender: "male", pitchOffset: 3, rateOffset: 0.04 },
  mx_coworker: { name: "李姐", word: "同事", en: "coworker", vi: "đồng nghiệp", hsk: 4, voice: "xiaoxiao", gender: "female", pitchOffset: -1, rateOffset: 0.02 },
  mx_manager: { name: "陈店长", word: "店长", en: "store manager", vi: "cửa hàng trưởng", hsk: 5, voice: "yunjian", gender: "male", pitchOffset: -5, rateOffset: -0.05 },
  mx_rider: { name: "老张", word: "外卖骑手", en: "delivery rider", vi: "shipper giao đồ ăn", hsk: 6, voice: "yunyang", gender: "male", pitchOffset: -2, rateOffset: 0.1 },
  mx_club_lead: { name: "周敏", word: "社团负责人", en: "club leader", vi: "trưởng câu lạc bộ", hsk: 6, voice: "xiaorui", gender: "female", pitchOffset: -2, rateOffset: 0 },
  mx_club_member: { name: "小林", word: "社团成员", en: "club member", vi: "thành viên câu lạc bộ", hsk: 6, voice: "yunxi", gender: "male", pitchOffset: 5, rateOffset: 0.06 },
  gzm_deli: { name: "阿明", word: "熟食摊老板", en: "roast meat seller", vi: "chủ sạp đồ quay", hsk: 6, voice: "yunxia", gender: "male", pitchOffset: 3, rateOffset: 0.08 },
  // 星禾零售集团 求职冒险: nine roles, four women and five men, each with their own voice colour.
  rjob_lin: { name: "林小姐", word: "招聘专员", en: "HR recruiter", vi: "chuyên viên tuyển dụng", hsk: 6, voice: "xiaoxiao", gender: "female", pitchOffset: 3, rateOffset: 0.04 },
  rjob_wang: { name: "王经理", word: "人力资源经理", en: "HR manager", vi: "quản lý nhân sự", hsk: 6, voice: "yunyang", gender: "male", pitchOffset: -2, rateOffset: -0.02 },
  rjob_chen: { name: "陈主管", word: "零售运营主管", en: "retail operations manager", vi: "trưởng nhóm vận hành bán lẻ", hsk: 7, voice: "xiaoyi", gender: "female", pitchOffset: -2, rateOffset: 0.03 },
  rjob_li: { name: "李店长", word: "门店店长", en: "store manager", vi: "cửa hàng trưởng", hsk: 6, voice: "yunxi", gender: "male", pitchOffset: -4, rateOffset: 0 },
  rjob_zhang: { name: "张总", word: "区域运营总监", en: "regional operations director", vi: "giám đốc vận hành khu vực", hsk: 8, voice: "yunjian", gender: "male", pitchOffset: -7, rateOffset: -0.05 },
  rjob_zhou: { name: "周同事", word: "在职员工", en: "current employee", vi: "nhân viên đang làm", hsk: 6, voice: "yunxia", gender: "male", pitchOffset: 2, rateOffset: 0.05 },
  rjob_zhao: { name: "赵先生", word: "招聘顾问", en: "recruitment consultant", vi: "chuyên viên tư vấn tuyển dụng", hsk: 7, voice: "yunxi", gender: "male", pitchOffset: 3, rateOffset: 0.02 },
  rjob_liu: { name: "刘女士", word: "高级人力资源经理", en: "senior HR business partner", vi: "quản lý nhân sự cấp cao", hsk: 8, voice: "xiaorui", gender: "female", pitchOffset: -3, rateOffset: -0.03 },
  rjob_friend: { name: "小雅", word: "朋友", en: "friend", vi: "bạn", hsk: 1, voice: "xiaomeng", gender: "female", pitchOffset: 5, rateOffset: 0.05 },
  // 城市出行记: four recurring characters and four situational roles, each with their own voice colour.
  colleague_xiaoli: { name: "小李", word: "同事", en: "colleague", vi: "đồng nghiệp", hsk: 3, voice: "xiaoxiao", gender: "female", pitchOffset: 2, rateOffset: 0.03 },
  driver_wang: { name: "王师傅", word: "师傅", en: "driver (master)", vi: "bác tài", hsk: 3, voice: "yunjian", gender: "male", pitchOffset: -3, rateOffset: 0.04 },
  auntie_chen: { name: "陈阿姨", word: "阿姨", en: "auntie", vi: "cô, dì", hsk: 3, voice: "xiaorui", gender: "female", pitchOffset: -4, rateOffset: -0.06 },
  friend_xiaozhang: { name: "小张", word: "朋友", en: "friend", vi: "bạn", hsk: 1, voice: "yunxi", gender: "male", pitchOffset: 4, rateOffset: 0.06 },
  metro_staff: { name: "地铁工作人员", word: "工作人员", en: "staff member", vi: "nhân viên", hsk: 4, voice: "xiaoyi", gender: "female", pitchOffset: 0, rateOffset: 0.02 },
  airport_staff: { name: "机场地勤", word: "地勤", en: "ground staff", vi: "nhân viên mặt đất", hsk: 6, voice: "xiaomeng", gender: "female", pitchOffset: 1, rateOffset: 0 },
  didi_support: { name: "滴滴客服", word: "客服", en: "customer service agent", vi: "nhân viên chăm sóc khách hàng", hsk: 5, voice: "xiaoxiao", gender: "female", pitchOffset: -2, rateOffset: -0.02 },
  panel_speaker: { name: "交通专家", word: "专家", en: "expert", vi: "chuyên gia", hsk: 5, voice: "yunyang", gender: "male", pitchOffset: -5, rateOffset: -0.03 },
  // 北京大学租房记: nine roles, each with their own voice colour (five women, four men).
  pku_wang: { name: "小王", word: "学长", en: "senior student", vi: "đàn anh", hsk: 6, voice: "yunxi", gender: "male", pitchOffset: 2, rateOffset: 0.03 },
  pku_li: { name: "李阿姨", word: "房东", en: "landlord", vi: "chủ nhà", hsk: 5, voice: "xiaorui", gender: "female", pitchOffset: -4, rateOffset: 0.02 },
  pku_zhang: { name: "张先生", word: "房产中介", en: "real-estate agent", vi: "môi giới nhà đất", hsk: 6, voice: "yunyang", gender: "male", pitchOffset: 0, rateOffset: 0.06 },
  pku_chen: { name: "小陈", word: "室友", en: "roommate", vi: "bạn cùng phòng", hsk: 5, voice: "yunxia", gender: "male", pitchOffset: 4, rateOffset: 0.05 },
  pku_anna: { name: "安娜", word: "留学生", en: "international student", vi: "du học sinh", hsk: 4, voice: "xiaomeng", gender: "female", pitchOffset: 4, rateOffset: 0.02 },
  pku_wuye: { name: "物业经理", word: "物业经理", en: "property manager", vi: "quản lý tòa nhà", hsk: 6, voice: "yunjian", gender: "male", pitchOffset: -5, rateOffset: -0.02 },
  pku_neighbor: { name: "刘叔叔", word: "邻居", en: "neighbour", vi: "hàng xóm", hsk: 3, voice: "yunyang", gender: "male", pitchOffset: -7, rateOffset: -0.04 },
  pku_legal: { name: "周老师", word: "法律援助顾问", en: "legal-aid adviser", vi: "cố vấn trợ giúp pháp lý", hsk: 6, voice: "xiaoxiao", gender: "female", pitchOffset: -3, rateOffset: -0.03 },
  pku_office: { name: "孙老师", word: "留学生办公室老师", en: "international student office coordinator", vi: "cán bộ văn phòng du học sinh", hsk: 6, voice: "xiaoyi", gender: "female", pitchOffset: 1, rateOffset: 0 },
  // 四川街头美食探索记: eight Chengdu voices.
  sc_wang: { name: "小王", word: "朋友", en: "friend", vi: "bạn", hsk: 1, voice: "yunxi", gender: "male", pitchOffset: 2, rateOffset: 0.04 },
  sc_popo: { name: "王婆婆", word: "婆婆", en: "granny", vi: "bà", hsk: 6, voice: "xiaorui", gender: "female", pitchOffset: -6, rateOffset: -0.08 },
  sc_zhou: { name: "老周", word: "面馆老板", en: "noodle shop owner", vi: "chủ quán mì", hsk: 6, voice: "yunjian", gender: "male", pitchOffset: -6, rateOffset: -0.03 },
  sc_jie: { name: "阿杰", word: "美食创业者", en: "food entrepreneur", vi: "người khởi nghiệp ẩm thực", hsk: 7, voice: "yunxia", gender: "male", pitchOffset: 3, rateOffset: 0.06 },
  sc_prof: { name: "林教授", word: "教授", en: "professor", vi: "giáo sư", hsk: 5, voice: "xiaoyi", gender: "female", pitchOffset: -3, rateOffset: -0.04 },
  sc_anna: { name: "安娜", word: "留学生", en: "international student", vi: "du học sinh", hsk: 5, voice: "xiaomeng", gender: "female", pitchOffset: 4, rateOffset: 0.03 },
  sc_vendor: { name: "刘姐", word: "摊主", en: "stall owner", vi: "chủ sạp", hsk: 7, voice: "xiaoxiao", gender: "female", pitchOffset: 1, rateOffset: 0.07 },
  sc_uncle: { name: "张大爷", word: "大爷", en: "old uncle", vi: "ông chú", hsk: 6, voice: "yunyang", gender: "male", pitchOffset: -8, rateOffset: -0.05 },
  // 中国直播间购物记: six voices around 小林's Chengdu flat.
  ls_wang: { name: "小王", word: "室友", en: "roommate", vi: "bạn cùng phòng", hsk: 5, voice: "xiaoyi", gender: "female", pitchOffset: 2, rateOffset: 0.03 },
  ls_jie: { name: "阿杰", word: "同学", en: "classmate", vi: "bạn học", hsk: 1, voice: "yunxi", gender: "male", pitchOffset: 1, rateOffset: 0.04 },
  ls_tingting: { name: "婷婷", word: "朋友", en: "friend", vi: "bạn", hsk: 1, voice: "xiaomeng", gender: "female", pitchOffset: 5, rateOffset: 0.05 },
  ls_host: { name: "主播小美", word: "主播", en: "livestream host", vi: "người dẫn livestream", hsk: 6, voice: "xiaoxiao", gender: "female", pitchOffset: 6, rateOffset: 0.08 },
  ls_cs: { name: "客服小陈", word: "客服", en: "customer service agent", vi: "nhân viên chăm sóc khách hàng", hsk: 5, voice: "xiaoxiao", gender: "female", pitchOffset: -3, rateOffset: 0 },
  // 广东工厂参观记: nine voices from the Ho Chi Minh City office to the Dongguan and Foshan factories.
  gd_chen: { name: "陈经理", word: "经理", en: "manager", vi: "trưởng phòng", hsk: 3, voice: "yunyang", gender: "male", pitchOffset: -3, rateOffset: 0 },
  gd_aming: { name: "阿明", word: "同事", en: "colleague", vi: "đồng nghiệp", hsk: 5, voice: "yunxi", gender: "male", pitchOffset: 3, rateOffset: 0.05 },
  gd_wang: { name: "王总", word: "老板", en: "boss (factory owner)", vi: "ông chủ (chủ nhà máy)", hsk: 5, voice: "yunjian", gender: "male", pitchOffset: -6, rateOffset: -0.03 },
  gd_li: { name: "李工", word: "工程师", en: "engineer", vi: "kỹ sư", hsk: 5, voice: "yunxi", gender: "male", pitchOffset: -2, rateOffset: 0.02 },
  gd_zhang: { name: "张主管", word: "主管", en: "supervisor", vi: "quản đốc", hsk: 5, voice: "xiaorui", gender: "female", pitchOffset: 0, rateOffset: 0.06 },
  gd_liu: { name: "刘小姐", word: "销售代表", en: "sales representative", vi: "đại diện bán hàng", hsk: 6, voice: "xiaoxiao", gender: "female", pitchOffset: 3, rateOffset: 0.04 },
  gd_zhao: { name: "赵经理", word: "质量经理", en: "quality manager", vi: "trưởng phòng chất lượng", hsk: 6, voice: "xiaoyi", gender: "female", pitchOffset: -2, rateOffset: -0.02 },
  gd_huang: { name: "黄师傅", word: "师傅", en: "master technician", vi: "thầy (kỹ thuật viên)", hsk: 4, voice: "yunyang", gender: "male", pitchOffset: -9, rateOffset: -0.06 },
  gd_lin: { name: "林总", word: "总经理", en: "general manager", vi: "tổng giám đốc", hsk: 5, voice: "xiaomeng", gender: "female", pitchOffset: -5, rateOffset: 0.01 },
  ls_ayi: { name: "王阿姨", word: "阿姨", en: "auntie (neighbour)", vi: "cô (hàng xóm)", hsk: 3, voice: "xiaorui", gender: "female", pitchOffset: -4, rateOffset: -0.05 },
};

export const BACKGROUND_LABEL: Record<BackgroundId, { zh: string; en: string; vi: string }> = {
  entrance_facade: { zh: "店门口", en: "Entrance", vi: "Cửa vào" },
  reception_desk: { zh: "前台接待处", en: "Reception desk", vi: "Quầy lễ tân" },
  waiting_area: { zh: "等位区", en: "Waiting area", vi: "Khu chờ" },
  dining_booth: { zh: "卡座", en: "Booth", vi: "Bàn ghế dài" },
  sauce_bar: { zh: "小料台", en: "Sauce bar", vi: "Quầy nước chấm" },
  noodle_stage: { zh: "捞面表演", en: "Noodle show", vi: "Biểu diễn mì" },
  checkout_counter: { zh: "收银台", en: "Checkout", vi: "Quầy thu ngân" },
  ...(Object.fromEntries(ZONES.map((z) => [z.id, { zh: z.zh, en: z.en, vi: z.vi }])) as Record<(typeof ZONES)[number]["id"], { zh: string; en: string; vi: string }>),
  ...(Object.fromEntries(RETAIL_SCENES.map((z) => [z.id, { zh: z.zh, en: z.en, vi: z.vi }])) as Record<(typeof RETAIL_SCENES)[number]["id"], { zh: string; en: string; vi: string }>),
  ...(Object.fromEntries(MOBILITY_SCENES.map((z) => [z.id, { zh: z.zh, en: z.en, vi: z.vi }])) as Record<(typeof MOBILITY_SCENES)[number]["id"], { zh: string; en: string; vi: string }>),
  ...(Object.fromEntries(SICHUAN_SCENES.map((z) => [z.id, { zh: z.zh, en: z.en, vi: z.vi }])) as Record<(typeof SICHUAN_SCENES)[number]["id"], { zh: string; en: string; vi: string }>),
  ...(Object.fromEntries(MARKET_ZONES.map((z) => [z.id, { zh: z.zh, en: z.en, vi: z.vi }])) as Record<(typeof MARKET_ZONES)[number]["id"], { zh: string; en: string; vi: string }>),
  ...(Object.fromEntries(MIXUE_ZONES.map((z) => [z.id, { zh: z.zh, en: z.en, vi: z.vi }])) as Record<(typeof MIXUE_ZONES)[number]["id"], { zh: string; en: string; vi: string }>),
  ...(Object.fromEntries(LUCKIN_ZONES.map((z) => [z.id, { zh: z.zh, en: z.en, vi: z.vi }])) as Record<(typeof LUCKIN_ZONES)[number]["id"], { zh: string; en: string; vi: string }>),
  ...(Object.fromEntries(PKU_SCENES.map((z) => [z.id, { zh: z.zh, en: z.en, vi: z.vi }])) as Record<(typeof PKU_SCENES)[number]["id"], { zh: string; en: string; vi: string }>),
  ...(Object.fromEntries(LIVESTREAM_SCENES.map((z) => [z.id, { zh: z.zh, en: z.en, vi: z.vi }])) as Record<(typeof LIVESTREAM_SCENES)[number]["id"], { zh: string; en: string; vi: string }>),
  ...(Object.fromEntries(GUANGDONG_SCENES.map((z) => [z.id, { zh: z.zh, en: z.en, vi: z.vi }])) as Record<(typeof GUANGDONG_SCENES)[number]["id"], { zh: string; en: string; vi: string }>),
};
