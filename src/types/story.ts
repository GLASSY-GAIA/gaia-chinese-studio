import type { PropFoleyId } from "@/lib/story/propFoleyIds";
/**
 * 《火锅大冒险：海底捞的一天》 Hot Pot Adventure: A Day at Haidilao.
 *
 * The STORY pane's data model. Every level, arc, playable event, hotspot, in-scene prop and
 * paraphrased dialogue turn is typed here; the campaign itself lives in src/data/story and the
 * state machine in src/lib/story/storyEngine.ts.
 *
 * Translations are keyed by workspace id ("vi", "en", "ja", …). The campaign is authored in
 * Vietnamese and English; the other workspaces are filled at runtime (src/lib/story/translate.ts)
 * and cached on the device.
 */

export type HskStage = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type NpcExpression =
  | "welcoming" // Warm standard Haidilao smile
  | "happy_delighted" // Big grin / waving hand on score >= 65
  | "explaining" // Pointing toward menu / pot / sauce bar
  | "surprised" // Wide eyes on unexpected mishap
  | "confused" // Tilted head, furrowed brows, sweat-drop + '?' pixel bubble (score < 65)
  // 北京大学租房记: a landlord who is firm about upkeep, sorry about a mix-up, or doubtful of a claim.
  | "strict"
  | "apologetic"
  | "skeptical"
  // 广东工厂参观记: an engineer explaining a mechanism, a boss bargaining, a worried quality call, a manager reading data.
  | "technical"
  | "negotiating"
  | "concerned"
  | "analytical";

export type NpcId =
  | "greeter_xiaolin"
  | "server_xiaochen"
  | "noodle_master_wang"
  | "manager_zhou"
  | "local_friend_anu"
  | "cashier_xiaoyu"
  // 美宜佳 shop assistant (店员): one character, the learner picks the female or male voice/look.
  | "myj_clerk_f"
  | "myj_clerk_m"
  // 广州菜市场: seven stallholders, one speaking per scene.
  | "gzm_veg"
  | "gzm_fruit"
  | "gzm_meat"
  | "gzm_seafood"
  | "gzm_tofu"
  | "gzm_dry"
  | "gzm_deli"
  // 中国零售行业求职冒险 (星禾零售集团): nine roles, one speaking per scene.
  | "rjob_lin"
  | "rjob_wang"
  | "rjob_chen"
  | "rjob_li"
  | "rjob_zhang"
  | "rjob_zhou"
  | "rjob_zhao"
  | "rjob_liu"
  | "rjob_friend"
  // 瑞幸咖啡: seven roles, one speaking per scene.
  | "lk_clerk"
  | "lk_barista"
  | "lk_coworker"
  | "lk_friend"
  | "lk_manager"
  | "lk_supervisor"
  | "lk_rider"
  // 蜜雪冰城: nine roles, one speaking per scene.
  | "mx_staff"
  | "mx_maker"
  | "mx_friend"
  | "mx_classmate"
  | "mx_coworker"
  | "mx_manager"
  | "mx_rider"
  | "mx_club_lead"
  | "mx_club_member"
  // 四川街头美食探索记: eight roles (the learner plays 小林), one speaking per scene.
  | "sc_wang"
  | "sc_popo"
  | "sc_zhou"
  | "sc_jie"
  | "sc_prof"
  | "sc_anna"
  | "sc_vendor"
  | "sc_uncle"
  // 北京大学租房记: nine roles in Haidian, one speaking per scene.
  | "pku_wang"
  | "pku_li"
  | "pku_zhang"
  | "pku_chen"
  | "pku_anna"
  | "pku_wuye"
  | "pku_neighbor"
  | "pku_legal"
  | "pku_office"
  // 城市出行记 (地铁与滴滴): four recurring characters and four situational roles.
  | MobilityNpcId
  // 中国直播间购物记: six speaking roles (the learner plays 小林), one speaking per scene.
  | LivestreamNpcId
  // 广东工厂参观记: nine speaking roles (the learner plays 小林), one speaking per scene.
  | GuangdongNpcId;

/** 《广东工厂参观记》 cast: 陈经理, 阿明, 王总, 李工, 张主管, 刘小姐, 赵经理, 黄师傅 and 林总 (src/data/stories/guangdong/world.ts). */
export type GuangdongNpcId = "gd_chen" | "gd_aming" | "gd_wang" | "gd_li" | "gd_zhang" | "gd_liu" | "gd_zhao" | "gd_huang" | "gd_lin";

/**
 * 《广东工厂参观记》 settings: 小林's trading office in Ho Chi Minh City, the Guangzhou airport and
 * high-speed rail concourse, the Dongguan business hotel (HSK 3 check-in), 王总's Dongguan factory (showroom, assembly workshop, QC lab, warehouse
 * and loading bay, conference room), 林总's Foshan factory, a Shenzhen R&D hub and the Canton Fair.
 */
export type GuangdongSettingId =
  | "hcmc_trading_office"
  | "guangzhou_airport_hsr"
  | "dongguan_business_hotel"
  | "dongguan_factory_showroom"
  | "dongguan_assembly_workshop"
  | "dongguan_qc_testing_lab"
  | "dongguan_warehouse_loading"
  | "dongguan_conference_room"
  | "foshan_alternative_factory"
  | "shenzhen_rd_electronics_hub"
  | "guangzhou_canton_fair";
export type GuangdongBackgroundId = GuangdongSettingId;

/** 广东工厂参观记: the six manufacturing & trade widgets (src/components/story/GuangdongProps.tsx). */
export type ManufacturingPropType =
  | "fan_component_inspector" // exploded-view fan (电机, 风扇叶片, 外壳, 底座, 控制面板, 电源线) & 抽检 / 全检 defect check
  | "quotation_moq_negotiator" // 报价单 & 起订量: unit price, 试订单 vs 批量折扣, packaging & 定金 / 尾款
  | "production_gantt_tracker" // 生产排期: re-sequence lines during a component shortage, approve tested substitutes
  | "qc_root_cause_matrix" // 根本原因 & batch traceability: quarantine suspect motor lots, verify 整改措施
  | "supplier_scorecard_auditor" // weighted scorecard: 王总 (Dongguan) vs 林总 (Foshan) on cost, 良品率, 产能 & risk
  | "incoterm_export_doc_checker"; // EXW / FOB / CIF, 商业发票, 装箱单, 提单, 原产地证书 & 海关编码 for Vietnam

/** What a 广东工厂 widget asks for (all optional; each widget has defaults). */
export interface GuangdongPropGoal {
  /** fan_component_inspector: "parts" (name the parts), "cord" (check the cord), "buttons" (find the loose ones), "qc" (抽检 vs 全检). */
  mode?: "parts" | "noise" | "cord" | "buttons" | "qc" | "trial" | "quote" | "terms" | "volume" | "plan" | "shortage" | "substitute" | "trace" | "quarantine" | "compare" | "report" | "docs" | "split";
}

/** The Vietnamese company's sourcing project with 王总's factory (gaia_zh_studio_guangdong_sourcing_state). */
export interface SourcingProjectState {
  /** The product line being sourced. */
  productLine: string[];
  /** Milestone ids reached so far (see SOURCING_MILESTONES). */
  milestones: string[];
  /** Approved suppliers ("dongguan", then "foshan" as backup). */
  suppliers: string[];
  /** The event after which this state was saved. */
  lastEventId: string | null;
  updatedAt: number;
}

/** 《中国直播间购物记》 cast: 小王, 阿杰, 婷婷, 主播小美, 客服小陈 and 王阿姨 (src/data/stories/livestream/world.ts). */
export type LivestreamNpcId = "ls_wang" | "ls_jie" | "ls_tingting" | "ls_host" | "ls_cs" | "ls_ayi";

/**
 * 《中国直播间购物记》 settings: the shared Chengdu apartment (bare in HSK 3, furnished as 小林 buys
 * things), the livestream studio seen through the phone, the 快递驿站, an offline 家居生活馆, the
 * campus café and the neighbour's hallway.
 */
export type LivestreamSettingId =
  | "chengdu_apartment_bare"
  | "chengdu_apartment_furnished"
  | "douyin_livestream_studio"
  | "neighborhood_courier_station"
  | "offline_home_goods_store"
  | "university_campus_cafe"
  | "neighbor_hallway";
export type LivestreamBackgroundId = LivestreamSettingId;

/** 中国直播间购物记: the six in-scene e-commerce widgets (src/components/story/LivestreamProps.tsx). */
export type ECommercePropType =
  | "douyin_livestream_room" // live demo card, floating 公屏 comments, 购物车, colour / size SKU picker & 倒计时
  | "courier_station_pickup" // 快递驿站 shelf scanner, 取件码 entry & parcel unboxing inspection
  | "double11_manjian_calculator" // claim 优惠券, test 满减 thresholds, 套装 bundle vs only what you need
  | "platform_spec_comparator" // 淘宝 / 抖音 / 京东 final price (售价 + 运费), 历史价格, 店铺信誉, buyer photos
  | "presale_deposit_timeline" // 预售 rules: 定金 vs 尾款 window & refund conditions
  | "evidence_dispute_builder"; // assemble a 货不对板 evidence packet for the seller or the platform

/** What a 直播间 widget asks for (all optional; each widget has defaults). */
export interface LivestreamPropGoal {
  /** douyin_livestream_room: the product on the demo card (catalog id) and what the learner does with it. */
  product?: string;
  mode?: "ask" | "buy" | "compare" | "resist" | "threshold" | "bundle" | "rules" | "missed" | "seller" | "platform" | "pickup" | "damaged";
  /** douyin_livestream_room: the colour the learner must pick (any when omitted). */
  color?: string;
  /** douyin_livestream_room: how many to put in the cart. */
  qty?: number;
  /** courier_station_pickup: parcel ids to collect. */
  parcels?: string[];
  /** platform_spec_comparator: which comparison set to open. */
  set?: string;
}

/** Furniture and appliances in 小林's Chengdu apartment (gaia_zh_studio_livestream_apartment_state). */
export interface ApartmentFurnishingState {
  /** Item ids in the room now (see APARTMENT_ITEMS). */
  items: string[];
  /** The event after which this state was saved. */
  lastEventId: string | null;
  updatedAt: number;
}

/** 《城市出行记：地铁与滴滴出行》 cities, one per arc. */
export type MobilityCity = "Shanghai" | "Beijing" | "Shenzhen" | "Hangzhou" | "Chengdu" | "Guangzhou";
export type MobilityHskLevel = 3 | 4 | 5 | 6;

/** 城市出行记 cast: 小李, 王师傅, 陈阿姨, 小张 recur across levels; the other four are situational. */
export type MobilityNpcId =
  | "colleague_xiaoli"
  | "driver_wang"
  | "auntie_chen"
  | "friend_xiaozhang"
  | "metro_staff"
  | "airport_staff"
  | "didi_support"
  | "panel_speaker";

/** The twelve 城市出行记 scenes (src/data/stories/metro/world.ts). */
export type MobilityBackgroundId =
  | "shanghai_metro_entrance"
  | "metro_ticket_hall"
  | "metro_platform_train"
  | "shenzhen_office_exit"
  | "chengdu_didi_pickup"
  | "didi_car_interior"
  | "beijing_transfer_hub"
  | "rainy_hangzhou_street"
  | "guangzhou_airport_terminal"
  | "night_concert_station"
  | "metro_lost_and_found"
  | "tech_conference_stage";

/** The five in-scene phone / kiosk widgets of 城市出行记. */
export type MobilityPropType = "metro_ticket_machine" | "amap_route_planner" | "didi_ride_app" | "didi_fare_dispute" | "lost_found_form";

/** A 城市出行记 prop as the campaign brief writes it (expanded into InteractivePropConfig). */
export interface InteractiveMobilityProp {
  type: MobilityPropType;
  promptByLang: Record<string, string>;
  contextData?: Record<string, unknown>;
}

/** Haidilao scenes. */
export type HaidilaoBackgroundId = "entrance_facade" | "reception_desk" | "waiting_area" | "dining_booth" | "sauce_bar" | "noodle_stage" | "checkout_counter";

/** The nine explorable areas of the restaurant (🗺️ 探索海底捞). */
export type ZoneId = "entrance" | "reception" | "waiting" | "table" | "soup" | "menu" | "sauce" | "service" | "payment";

/** Branch perks that vary by restaurant; shown as an availability badge on events that use them. */
export type ServiceKey = "waiting_snacks" | "hair_ties" | "glasses_cloth" | "manicure" | "noodle_show" | "birthday" | "kids_area" | "sauce_bar" | "private_room";

/**
 * What the story remembers about the learner across events (scenario memory), kept in localStorage.
 * Later NPC lines adapt to it ("记得您不吃香菜").
 */
export interface ScenarioMemory {
  spiceTolerance: "none" | "mild" | "medium" | "hot" | null;
  selectedSoupBase: string | null;
  dislikedIngredients: string[];
  orderedDishes: string[];
  allergies: string[];
  budgetLimit: number | null;
  isBirthday: boolean;
  partySize: number | null;
  /** 广州菜市场: the soup the learner is shopping for (冬瓜玉米排骨汤…). */
  soupGoal?: string | null;
  /** 广州菜市场: catalog ids bought so far (latest last). */
  purchasedItems?: string[];
  /** 广州菜市场: fish with few bones, please. */
  bonePreference?: "few" | "any" | null;
  /**
   * 求职冒险: the candidate profile the learner builds (education, experience, strengths,
   * weaknesses, target role, salary expectation, work preference…), as short canonical values
   * ("strength" → "analytical"). Later interviewers react to it (recall "cand:strength=analytical").
   */
  candidate?: Record<string, string>;
  /** 瑞幸咖啡: the learner's coffee profile. */
  coffee?: CoffeeProfile;
  /** 蜜雪冰城: the learner's ice cream & drink profile. */
  mixue?: MixueProfile;
}

/** 蜜雪冰城 player profile (scenario memory). */
export interface MixueProfile {
  favoriteCategory: "icecream" | "fruittea" | "milktea" | "lemonade" | null;
  favoriteIceCreamFlavor: string | null;
  preferredDrinkCategory: "lemonade" | "fruittea" | "milktea" | null;
  sweetnessPreference: "少糖" | "正常糖" | "不加糖" | null;
  icePreference: "冰的" | "少冰" | "去冰" | "常温" | null;
  preferredToppings: string[];
  typicalBudget: number | null;
  favoriteBranch: string | null;
  /** Product ids ordered (latest last). */
  frequentlyOrdered: string[];
  /** The last order problem the learner ran into (e.g. "拿错饮料"). */
  pastOrderIssue: string | null;
  /** The learner said they don't like milk tea. */
  dislikesMilkTea: boolean;
  /** Orders paid in the 🍦 simulator. */
  orders: number;
}

/** 瑞幸咖啡 player coffee profile (scenario memory). */
export interface CoffeeProfile {
  favoriteCategory: "coffee" | "latte" | "tea" | "milk" | null;
  preferredTemp: "冰" | "热" | "少冰" | "去冰" | null;
  preferredSweetness: "正常糖" | "少糖" | "无糖" | null;
  preferredMilk: "牛奶" | "燕麦奶" | "厚乳" | null;
  coffeeStrength: "标准" | "浓一点" | null;
  budgetPerDrink: number | null;
  /** The coworker's usual drink (Chinese name). */
  coworkerUsualDrink: string | null;
  /** The last order mistake the learner ran into (e.g. "热的做成了冰的"). */
  pastOrderMistake: string | null;
  /** Drinks ordered or tasted (ids, latest last). */
  tried: string[];
  /** Orders placed in the 📱 app. */
  orders: number;
}

/** A change to the memory made by a chosen reply or a prop. */
export interface MemoryPatch {
  spice?: ScenarioMemory["spiceTolerance"];
  soup?: string;
  dislike?: string;
  order?: string[];
  allergy?: string;
  budget?: number;
  birthday?: boolean;
  party?: number;
  /** 广州菜市场 soup goal. */
  goal?: string;
  /** 广州菜市场 catalog ids bought. */
  buy?: string[];
  bones?: "few" | "any";
  /** 求职冒险 candidate profile facts, e.g. { strength: "analytical" }. */
  cand?: Record<string, string>;
  /** 瑞幸咖啡 coffee profile changes. */
  coffee?: Partial<Omit<CoffeeProfile, "tried" | "orders">> & { tried?: string[]; order?: boolean };
  /** 蜜雪冰城 profile changes. */
  mixue?: Partial<Omit<MixueProfile, "frequentlyOrdered" | "orders" | "preferredToppings">> & { ordered?: string[]; toppings?: string[]; order?: boolean };
}

/** An NPC line used instead of the usual one when the memory matches, e.g. "dislike:香菜", "spice:mild", "soup:番茄锅", "order:毛肚", "allergy", "budget", "birthday". */
export interface RecallLine {
  when: string;
  line: StoryLine;
}

/** A Cantonese listening note (粤语) with Jyutping and the Mandarin equivalent. */
export interface CantoneseNote {
  yue: string;
  jyutping: string;
  mandarin: string;
  meaningByLang: Record<string, string>;
}

/** The eight 美宜佳 store zones (src/data/stories/meiyijia/zones.ts). */
export type MeiyijiaZoneId = "myj_storefront" | "myj_drinks" | "myj_snacks" | "myj_instant" | "myj_daily" | "myj_promo" | "myj_cashier" | "myj_parcel";

/** The ten 广州菜市场 zones (src/data/stories/guangzhou/zones.ts). */
export type MarketZoneId = "gzm_entrance" | "gzm_veg" | "gzm_fruit" | "gzm_meat" | "gzm_seafood" | "gzm_tofu" | "gzm_dry" | "gzm_deli" | "gzm_scale" | "gzm_pay";

/**
 * The 星禾零售集团 job-hunt scenes (src/data/stories/retail/world.ts), grouped in five environments:
 * online job search, company HQ, retail store, assessment area, offer & onboarding.
 */
export type RetailBackgroundId =
  | "rj_portal"
  | "rj_chat"
  | "rj_home"
  | "rj_reception"
  | "rj_interview"
  | "rj_boardroom"
  | "rj_store_floor"
  | "rj_service_desk"
  | "rj_checkout"
  | "rj_manager_office"
  | "rj_case_room"
  | "rj_presentation"
  | "rj_hr_room";

/**
 * The 四川街头美食探索记 scenes (src/data/stories/sichuan/world.ts): Chengdu neighbourhoods, Leshan,
 * Zigong & Yibin, the university archive and the documentary edit suite.
 */
export type SichuanBackgroundId =
  | "sc_noodle_shop"
  | "sc_breakfast"
  | "sc_teahouse"
  | "sc_night_market"
  | "sc_wet_market"
  | "sc_kitchen"
  | "sc_leshan"
  | "sc_zigong"
  | "sc_archive"
  | "sc_edit_suite";

/** A zone the learner can walk in the in-scene explore mode (美宜佳 store or 广州菜市场). */
export type WalkZoneId = MeiyijiaZoneId | MarketZoneId;

/** The four 瑞幸咖啡 environments (src/data/stories/luckin/catalog.ts); the 📱 ordering app overlays them. */
export type LuckinZoneId = "lk_outside" | "lk_inside" | "lk_pickup" | "lk_office";

/** The four 蜜雪冰城 environments (src/data/stories/mixue/catalog.ts): A outside, B inside, C ordering counter, D pickup. */
export type MixueZoneId = "mx_outside" | "mx_inside" | "mx_counter" | "mx_pickup";

/** The 北京大学租房记 scenes (src/data/stories/pku/world.ts): campus, guesthouse, flats, agency, property office, legal aid, forum. */
export type PkuBackgroundId = "pku_campus" | "pku_guestroom" | "pku_weigongcun" | "pku_shared" | "pku_agency" | "pku_studio" | "pku_property" | "pku_legal" | "pku_forum";

/** The Haidian neighbourhoods the 北京大学租房记 story compares. */
export type PkuNeighborhood = "Peking University" | "Wudaokou" | "Zhongguancun" | "Weigongcun" | "Yuanmingyuan" | "Haidian Huangzhuang";

/** The five 北京大学租房记 housing mini-widgets (src/components/story/PkuRentalProps.tsx). */
export type RentalPropType =
  | "beike_listing_browser" // filter listing cards, compare rent / area / distance, spot fake low-price ads
  | "lease_contract_inspector" // tap and inspect clauses: 押一付三, 提前退租, 违约赔偿, 自然损耗, 住宿登记
  | "move_in_photo_checklist" // photograph desk scratches, floor marks and meters on move-in day (evidence later)
  | "utility_bill_calculator" // audit 水电费, 供暖费, 物业费 and roommate 费用分摊
  | "haidian_neighborhood_matrix"; // compare Wudaokou, Zhongguancun, Weigongcun… on rent, commute and hidden costs

export type BackgroundId = HaidilaoBackgroundId | MeiyijiaZoneId | MarketZoneId | LuckinZoneId | MixueZoneId | RetailBackgroundId | PkuBackgroundId | MobilityBackgroundId | SichuanBackgroundId | LivestreamBackgroundId | GuangdongBackgroundId;

/** store_explore: the 美宜佳 pre-dialogue discovery phase (walk the zones, find the mission item). */
export type PropType = "ordering_tablet" | "sauce_bar" | "queue_kiosk" | "bill_scanner" | "store_explore" | "jin_scale" | "luckin_order" | "mixue_order" | RentalPropType | MobilityPropType | CulinaryPropType | ECommercePropType | ManufacturingPropType;
/** 四川街头美食探索记: the six culinary & documentary widgets (src/components/story/SichuanProps.tsx). */
export type CulinaryPropType =
  | "flavor_spice_profiler" // Balance 麻 (花椒), 辣 (辣椒油), 蒜泥, 醋, 糖 & pick cooling remedies (冰粉/豆浆)
  | "wet_market_scale_cart" // Weigh ingredients by 斤 & 两, inspect 郫县豆瓣酱, calculate totals
  | "skewer_pot_counter" // Pick 串串香 / 钵钵鸡 skewers (竹签) & tally the bill by stick count
  | "stall_unit_economics" // Model a noodle bowl's price vs 原材料成本, 租金, 人工成本 & 利润率
  | "dianping_review_auditor" // Separate real 口碑 from 网红流量 hype & unrealistic reviews
  | "documentary_storyboard"; // Pick ethical clips, verify 知情同意 & frame the thesis

/** What a 四川 widget asks for (all optional; each widget has sensible defaults). */
export interface CulinaryPropGoal {
  /** flavor_spice_profiler: target 辣 (0 不辣 … 3 特辣) and 麻 (0 不麻 … 3 多麻) levels. */
  la?: number;
  ma?: number;
  /** flavor_spice_profiler: the dish in the bowl and whether a cooling remedy must be picked. */
  dish?: string;
  cool?: boolean;
  /** wet_market_scale_cart: the cart to fill, as [item id, 两]. */
  cart?: Array<[string, number]>;
  /** skewer_pot_counter: "chuanchuan" (hot pot, by stick) or "bobo" (cold bowl, by stick). */
  mode?: "chuanchuan" | "bobo";
  /** skewer_pot_counter: sticks to pick before counting. */
  sticks?: number;
  /** stall_unit_economics: the lowest margin (percent) that keeps the stall alive. */
  margin?: number;
  /** dianping_review_auditor / documentary_storyboard: which data set to show. */
  set?: string;
}

/** 蜜雪冰城 order simulator: how far the learner has to go before the dialogue continues. */
export type MixueOrderStep = "product" | "cart" | "paid";

/** 瑞幸 ordering simulator: how far the learner has to go before the dialogue continues. */
export type LuckinOrderStep = "drink" | "cart" | "paid";

/** Branch service status pill: 支持服务 / 暂不支持 / 视门店情况而定. */
export type ServiceStatus = "available" | "not_available" | "unverified";

export type StoreService = "parcel_pickup" | "mobile_topup" | "utility_payment" | "membership" | "food_heating" | "hot_water";

export type MenuCategory = "broths" | "meats" | "seafood" | "offal" | "veggies" | "staples" | "drinks";

export interface SceneHotspot {
  id: string;
  word: string; // e.g. "精品肥牛", "鸳鸯锅", "海底捞服务员"
  pinyin: string; // e.g. "jīngpǐn féiniú"
  glossByLang: Record<string, string>;
  hskLevel: HskStage;
  bounds: { x: number; y: number; w: number; h: number }; // Percentage coordinates on stage
  isNpc?: boolean;
  /** The tactile sound a click plays (src/lib/story/propFoleyIds.ts), for props that have one. */
  foleyId?: PropFoleyId;
}

export interface InteractivePropConfig {
  type: PropType;
  promptLabelByLang: Record<string, string>;
  requiredSelections?: number;
  presetCategory?: MenuCategory;
  /** store_explore: the zone the walk starts in. */
  startZone?: WalkZoneId;
  /** jin_scale: the catalog item on the pan. */
  scaleItem?: string;
  /** jin_scale: the weight the learner should ask for, in 两 (半斤 = 5). */
  targetLiang?: number;
  /** jin_scale: what the scale shows first (e.g. 6 两 when the vendor weighed too much). */
  startLiang?: number;
  /** store_explore: product ids (inventory) that complete the mission; any product works when empty. */
  targets?: string[];
  /** luckin_order: the step that completes the prop, the coupons on offer, the drink opened first, cups needed. */
  luckin?: { step: LuckinOrderStep; coupons?: string[]; drink?: string; cups?: number };
  /** mixue_order: the step that completes the prop, the promotions on offer, the product opened first, items needed. */
  mixue?: { step: MixueOrderStep; promos?: string[]; product?: string; items?: number };
  /** 四川街头美食探索记 widgets: what the task asks for. */
  culinary?: CulinaryPropGoal;
  /** 中国直播间购物记 widgets: what the task asks for. */
  livestream?: LivestreamPropGoal;
  /** 广东工厂参观记 widgets: what the task asks for. */
  guangdong?: GuangdongPropGoal;
  /** 城市出行记 widgets: the scenario they open on (stations, fares, route options…). */
  contextData?: Record<string, unknown>;
  /** 北京大学租房记 widgets: which task the widget sets (e.g. listing "first" / "studio" / "scam"). */
  pku?: { mode: string };
}

export interface PlayerChoiceOption {
  id: string;
  chineseTemplate: string; // Supports dynamic slots from interactive props, e.g. "我要一份{dish}，谢谢。"
  pinyinTemplate: string;
  translationsByLang: Record<string, string>;
  pragmaticNoteByLang?: Record<string, string>; // Cultural tip shown on HSK 1-4 or post-turn
  isOptimal: boolean;
  /** Authored distractor: a reply that does not fit this turn (false). Omitted = fits. */
  isCorrect?: boolean;
  /** How this wording sounds (Direct, Polite, Colloquial…), shown after the learner answers. */
  register?: RegisterKey;
  /** What the NPC says back when the learner finishes with this exact reply (else the variant's line). */
  npcReplyOverride?: StoryLine;
}

/** Register / nuance tag of a reply (see REGISTER_LABELS in src/lib/story/replayParaphraseEngine.ts). */
export type RegisterKey = "direct" | "polite" | "colloquial" | "detailed" | "formal" | "warm";

/** A reply as shown in the choice dock: every turn has at least one right and one wrong reply. */
export interface StoryChoice extends Omit<PlayerChoiceOption, "isCorrect"> {
  isCorrect: boolean;
  /** Borrowed from another scene by the choice validator (it does not fit this turn). */
  distractor?: boolean;
}

export interface StoryLine {
  chinese: string;
  pinyin: string;
  translationsByLang: Record<string, string>;
}

export interface DialogueVariant {
  variantId: string;
  npcLine: StoryLine;
  options: PlayerChoiceOption[];
  npcFollowUpSuccess: StoryLine;
  npcFollowUpConfused: StoryLine;
  /**
   * Multi-turn events: further exchanges after this one, played in order within the same scene
   * (the NPC speaks, the learner picks and speaks, the < 65 retry rule applies to each turn).
   */
  turns?: DialogueTurn[];
}

/** One further exchange of a multi-turn event (same shape as a variant's first exchange). */
export type DialogueTurn = Omit<DialogueVariant, "turns">;

export interface StoryEvent {
  id: string;
  arcId: string;
  order: number;
  titleByLang: Record<string, string>;
  backgroundId: BackgroundId;
  npcId: NpcId;
  hotspots: SceneHotspot[];
  interactiveProp?: InteractivePropConfig;
  /** How the NPC looks when the event opens (mishaps start "surprised"). */
  introExpression?: NpcExpression;
  /** Branch services this scene depends on, with the status shown on the stage pill. */
  services?: Partial<Record<StoreService, ServiceStatus>>;
  /** Rush hour: non-speaking customer silhouettes queue in the background. */
  rush?: boolean;
  /** Listening flavour note (e.g. a Cantonese word the clerk drops in); never something to say. */
  flavorNoteByLang?: Record<string, string>;
  /** Words the 4-dimension feedback checks for vocabulary (defaults to the hotspot words). */
  keyWords?: string[];
  /** Which of the nine restaurant areas this scene is in. */
  zone?: ZoneId;
  /** A branch perk the scene depends on (shows an availability badge). */
  service?: ServiceKey;
  /** Memory written when the learner finishes with the reply at this index (0-based, authored order). */
  memoryByOption?: Record<number, MemoryPatch>;
  /** NPC opening lines that react to what the story remembers. */
  recall?: RecallLine[];
  /** HSK 7–9: an optional Sichuan-flavoured version of the NPC line for a listening challenge. */
  sichuan?: StoryLine;
  /** HSK 7–9 广州菜市场: an optional Cantonese phrase to listen to (never required to pass). */
  cantonese?: CantoneseNote;
  /** Memory written when the scene is finished, whatever the reply. */
  memoryOnDone?: MemoryPatch;
  variants: DialogueVariant[]; // Minimum 3 paraphrased variants per event for replay novelty
  /**
   * Multi-turn scenes: the exchanges after the first, in order. Each turn has its own paraphrase
   * variants; a play uses the same variant index in every turn (wrapping when a turn has fewer).
   */
  followUps?: DialogueVariant[][];
}

export interface StoryArc {
  id: string;
  level: HskStage;
  order: number;
  titleByLang: Record<string, string>;
  summaryByLang: Record<string, string>;
  events: StoryEvent[]; // 2-3 playable events per arc
}

export interface StoryLevel {
  level: HskStage;
  competencyByLang: Record<string, string>;
  arcs: StoryArc[];
}

/** One Haidilao menu item on the ordering tablet (real dishes; prices in CNY). */
export interface MenuItem {
  id: string;
  category: MenuCategory;
  zh: string;
  pinyin: string;
  nameByLang: Record<string, string>;
  /** Full portion (整份) price in CNY. Half portion (半份) is offered when halfPrice is set. */
  price: number;
  halfPrice?: number;
  /**
   * The price printed on Haidilao Vietnam's menu, in VND, when this dish is on it. vndIsHalf marks
   * a price the menu lists for a half portion (nửa phần) or as a "from" price (từ …).
   */
  vnd?: number;
  vndIsHalf?: boolean;
  /** Prop drawing id in src/components/story/art/PropArt.tsx. */
  icon: string;
  hskLevel: HskStage;
  /** Spice level for soup bases, 0 (none) to 3 (very hot). */
  spice?: 0 | 1 | 2 | 3;
  /** How long it cooks in the pot, e.g. { zh: "七上八下·15秒", en: "15 s, dip 7 up 8 down" }. */
  cookTimeByLang?: Record<string, string>;
  /** Finer group shown in the menu explorer (Beef, Lamb, Pork, Seafood, Meatballs…). */
  groupByLang?: Record<string, string>;
}

/** One bowl on the DIY sauce bar (小料台). */
export interface SauceItem {
  id: string;
  zh: string;
  pinyin: string;
  nameByLang: Record<string, string>;
  icon: string;
  hskLevel: HskStage;
}

/** What a prop hands back to the dialogue: text for the {dish} / {sauce} slots. */
export interface PropSelection {
  /** Chinese slot text, e.g. "一份精品肥牛和半份猪梅花肉". */
  zh: string;
  /** Slot text per language, same order. */
  byLang: Record<string, string>;
  /** Picked ids (menu items or sauces), for the result summary. */
  ids: string[];
  /** CNY total for tablet orders. */
  total?: number;
  /** 广州菜市场 scale: the weight set, in 两 (10 两 = 1 斤 = 500 g). */
  liang?: number;
  /** 瑞幸 ordering app: the fictional pickup number (取餐号) of a paid order. */
  pickup?: string;
}

/** States of one playable event (see storyReducer). */
export type StoryPhase =
  | "INTRO_NPC_SPEAKS"
  | "PROP_INTERACTION"
  | "PLAYER_CHOOSES_RESPONSE"
  | "PLAYER_SPEAKS"
  | "EVALUATE_SPEECH"
  | "EVENT_SUCCESS"
  | "EVENT_RETRY"
  | "EVENT_AUTO_ADVANCED";

export interface StoryEventState {
  eventId: string;
  variantIndex: number;
  /** The event has an in-scene prop (tablet / sauce bar) to use before answering. */
  hasProp: boolean;
  phase: StoryPhase;
  expression: NpcExpression;
  /** What the NPC is saying now. */
  npcSays: "line" | "success" | "confused" | "auto_advance" | "wrong";
  selectedOptionId: string | null;
  /** Replies picked that do not fit this turn (multiple-choice distractors). */
  wrongPicks: string[];
  propSelection: PropSelection | null;
  consecutiveFails: number;
  lastScore: number | null;
  attempts: number;
  /** Set when the event ends after 3 fails: the line goes to SPEAKING review as Needs Practice. */
  needsPractice: boolean;
  /** The learner chose "continue without speaking" for this turn. */
  skippedSpeaking?: boolean;
  completed: boolean;
}

export type StoryAction =
  | { type: "START"; eventId: string; variantIndex: number; hasProp: boolean; expression?: NpcExpression }
  | { type: "NPC_DONE" }
  | { type: "PROP_CONFIRM"; selection: PropSelection }
  | { type: "CHOOSE"; optionId: string }
  /** A reply that does not fit the turn: the NPC looks thoughtful and the learner picks again. */
  | { type: "WRONG_CHOICE"; optionId: string }
  | { type: "BACK_TO_CHOICES" }
  | { type: "SPEAK_START" }
  | { type: "SCORED"; score: number }
  /** A take that could not be scored (noise, mic error): no fail is counted. */
  | { type: "UNSCORED" }
  /** The learner picked a reply but carries on without speaking it (no mic, or not now). */
  | { type: "SKIP_SPEAKING" };

/** Saved in localStorage under gaia_zh_studio_story_progress. */
export interface StoryProgress {
  version: 1;
  /** Scene-content version (see STORY_CONTENT_VERSION); older saves drop stale Haidilao ids. */
  content?: number;
  /** Completed event ids → number of completions (drives paraphrase rotation). */
  eventCompletionCount: Record<string, number>;
  /** Best score per event. */
  bestScore: Record<string, number>;
  /** Events finished only by the 3-fail auto-advance. */
  needsPractice: Record<string, true>;
  unlockAll: boolean;
  /** Last event opened, to resume. */
  lastEventId: string | null;
  /** Restaurant areas the learner has explored (🗺️). */
  exploredZones?: string[];
  /** Scenario memory (see ScenarioMemory). */
  memory?: ScenarioMemory;
  /** Coins earned (one award per finished arc). */
  coins?: number;
  /** Arcs whose coins and ingredient card were awarded. */
  rewardedArcs?: string[];
  /** Unlocked achievement ids. */
  achievements?: string[];
}
