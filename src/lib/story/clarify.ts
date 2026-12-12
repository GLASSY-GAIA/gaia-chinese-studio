import type { BackgroundId, HskStage, NpcId } from "@/types/story";

/*
 * What an NPC says when the learner's take scores 55 or below (and the other in-character fallback
 * lines) must fit where the scene happens and who is talking: "店里有点吵" belongs in a restaurant
 * or a shop, not on a metro platform, in a car or on a phone call; a friend says 你, not 您.
 */

type Tri = readonly [string, string, string];

/** Where a scene happens, as far as "I didn't catch that" is concerned. */
export type ClarifySetting = "restaurant" | "shop" | "market" | "street" | "rain" | "station" | "airport" | "car" | "call" | "office" | "stage" | "livestream" | "home" | "factory";

const HAIDILAO: Record<string, ClarifySetting> = {
  entrance_facade: "street",
  reception_desk: "restaurant",
  waiting_area: "restaurant",
  dining_booth: "restaurant",
  sauce_bar: "restaurant",
  noodle_stage: "restaurant",
  checkout_counter: "restaurant",
};
const MOBILITY: Record<string, ClarifySetting> = {
  shanghai_metro_entrance: "street",
  metro_ticket_hall: "station",
  metro_platform_train: "station",
  shenzhen_office_exit: "street",
  chengdu_didi_pickup: "street",
  didi_car_interior: "car",
  beijing_transfer_hub: "station",
  rainy_hangzhou_street: "rain",
  guangzhou_airport_terminal: "airport",
  night_concert_station: "station",
  metro_lost_and_found: "office",
  tech_conference_stage: "stage",
};
const RETAIL: Record<string, ClarifySetting> = {
  rj_portal: "call",
  rj_chat: "call",
  rj_home: "call",
  rj_store_floor: "shop",
  rj_service_desk: "shop",
  rj_checkout: "shop",
  rj_presentation: "stage",
};
/** 四川街头美食探索记: noodle shop and teahouse are restaurants; stalls and streets are street; home kitchen, museum, archive and edit suite are quiet rooms. */
const SICHUAN: Record<string, ClarifySetting> = {
  sc_noodle_shop: "restaurant",
  sc_breakfast: "street",
  sc_teahouse: "restaurant",
  sc_night_market: "market",
  sc_wet_market: "market",
  sc_kitchen: "office",
  sc_leshan: "street",
  sc_zigong: "office",
  sc_archive: "office",
  sc_edit_suite: "office",
};

/** 中国直播间购物记: the flat is home (a phone stream playing), the host reads a scrolling 公屏, the parcel station is a shop. */
const LIVESTREAM: Record<string, ClarifySetting> = {
  chengdu_apartment_bare: "home",
  chengdu_apartment_furnished: "home",
  douyin_livestream_studio: "livestream",
  neighborhood_courier_station: "shop",
  offline_home_goods_store: "shop",
  university_campus_cafe: "restaurant",
  neighbor_hallway: "home",
};

/** 广东工厂参观记: machines in the workshop, a hall at the fair, a quiet office or meeting room. */
const GUANGDONG: Record<string, ClarifySetting> = {
  hcmc_trading_office: "office",
  guangzhou_airport_hsr: "airport",
  dongguan_business_hotel: "shop",
  dongguan_factory_showroom: "office",
  dongguan_assembly_workshop: "factory",
  dongguan_qc_testing_lab: "factory",
  dongguan_warehouse_loading: "factory",
  dongguan_conference_room: "office",
  foshan_alternative_factory: "factory",
  shenzhen_rd_electronics_hub: "office",
  guangzhou_canton_fair: "market",
};

/** The setting of a scene; `call` when the NPC is on the phone or a video call. */
export function clarifySetting(bg: BackgroundId, call = false): ClarifySetting {
  if (call) return "call";
  if (HAIDILAO[bg]) return HAIDILAO[bg];
  if (MOBILITY[bg]) return MOBILITY[bg];
  if (SICHUAN[bg]) return SICHUAN[bg];
  if (LIVESTREAM[bg]) return LIVESTREAM[bg];
  if (GUANGDONG[bg]) return GUANGDONG[bg];
  if (bg.startsWith("rj_")) return RETAIL[bg] ?? "office";
  if (bg.startsWith("gzm_")) return "market";
  if (bg === "lk_outside" || bg === "mx_outside" || bg === "myj_storefront") return "street";
  if (bg === "lk_office") return "office";
  return "shop";
}

/** The "it's noisy / the line is bad" clarification for a setting: [plain (HSK 1–5), natural (HSK 6+)]. */
const NOISE: Record<ClarifySetting, [Tri, Tri]> = {
  restaurant: [
    ["不好意思，店里有点吵，我没听清楚，您可以再说一遍吗？", "Sorry, it's a bit noisy in here and I didn't catch that. Could you say it again?", "Xin lỗi, trong quán hơi ồn, tôi nghe không rõ. Anh/chị nói lại được không?"],
    ["不好意思，这边客人多，刚才那句我没抓住，您再说一遍？", "Sorry, it's busy with guests over here and I missed that. Say it once more?", "Xin lỗi, bên này đông khách, câu vừa rồi tôi chưa nghe kịp, anh/chị nói lại nhé?"],
  ],
  shop: [
    ["不好意思，店里有点吵，我没听清楚，您可以再说一遍吗？", "Sorry, it's a bit noisy in the shop and I didn't catch that. Could you say it again?", "Xin lỗi, trong cửa hàng hơi ồn, tôi nghe không rõ. Anh/chị nói lại được không?"],
    ["不好意思，店里人多，刚才那句我没听清，您再说一下？", "Sorry, the shop's busy and I didn't catch that. Could you say it again?", "Xin lỗi, cửa hàng đông người, câu vừa rồi tôi nghe chưa rõ, anh/chị nói lại nhé?"],
  ],
  market: [
    ["不好意思，市场里太吵了，我没听清楚，您再说一遍好吗？", "Sorry, the market's so loud I didn't catch that. Could you say it again?", "Xin lỗi, trong chợ ồn quá, tôi nghe không rõ, anh/chị nói lại được không?"],
    ["哎，这边吆喝声太大，刚才那句没听清，您再讲一下？", "Ah, everyone's shouting their wares here; I missed that. Say it again?", "Ơ, bên này rao to quá, câu vừa rồi tôi nghe chưa rõ, anh/chị nói lại nhé?"],
  ],
  street: [
    ["不好意思，路上车太多，我没听清楚，您可以再说一遍吗？", "Sorry, there's a lot of traffic and I didn't catch that. Could you say it again?", "Xin lỗi, ngoài đường nhiều xe quá, tôi nghe không rõ. Anh/chị nói lại được không?"],
    ["这边车来车往的，刚才那句我没听清，您再说一遍？", "Cars are coming and going here; I missed that. Say it once more?", "Bên này xe qua lại liên tục, câu vừa rồi tôi nghe chưa rõ, anh/chị nói lại nhé?"],
  ],
  rain: [
    ["不好意思，雨声太大了，我没听清楚，您可以再说一遍吗？", "Sorry, the rain is so loud I didn't catch that. Could you say it again?", "Xin lỗi, tiếng mưa to quá, tôi nghe không rõ. Anh/chị nói lại được không?"],
    ["雨下得哗哗的，刚才那句我没听清，您再大声点说一遍？", "The rain's pouring down; I missed that. Say it again, a bit louder?", "Mưa rào rào, câu vừa rồi tôi nghe chưa rõ, anh/chị nói to lên một chút nhé?"],
  ],
  station: [
    ["不好意思，站里人多，广播也响，我没听清楚，您再说一遍好吗？", "Sorry, the station's crowded and the announcements are loud; I didn't catch that. Could you say it again?", "Xin lỗi, trong ga đông người, loa lại to, tôi nghe không rõ, anh/chị nói lại được không?"],
    ["站里太吵了，刚才那句我没听清，麻烦您再说一下？", "It's so loud in the station; I missed that. Would you mind saying it again?", "Trong ga ồn quá, câu vừa rồi tôi nghe chưa rõ, phiền anh/chị nói lại nhé?"],
  ],
  airport: [
    ["不好意思，广播声音有点大，我没听清楚，您可以再说一遍吗？", "Sorry, the announcements are loud and I didn't catch that. Could you say it again?", "Xin lỗi, loa thông báo hơi to, tôi nghe không rõ. Anh/chị nói lại được không?"],
    ["刚好在广播登机，那句我没听清，麻烦您再说一下？", "There was a boarding announcement just then; I missed that. Would you mind saying it again?", "Đúng lúc loa gọi lên máy bay, câu đó tôi nghe chưa rõ, phiền anh/chị nói lại nhé?"],
  ],
  car: [
    ["不好意思，外面车声有点大，我没听清楚，您再说一遍？", "Sorry, the traffic outside is loud and I didn't catch that. Say it again?", "Xin lỗi, tiếng xe bên ngoài hơi to, tôi nghe không rõ, anh/chị nói lại nhé?"],
    ["我刚在看导航，那句没听清，您再说一遍？", "I was looking at the navigation and missed that. Say it again?", "Tôi vừa nhìn bản đồ chỉ đường nên chưa nghe rõ, anh/chị nói lại nhé?"],
  ],
  call: [
    ["不好意思，信号不太好，我没听清楚，您可以再说一遍吗？", "Sorry, the connection isn't great and I didn't catch that. Could you say it again?", "Xin lỗi, tín hiệu không tốt lắm, tôi nghe không rõ. Anh/chị nói lại được không?"],
    ["喂？您那边声音断断续续的，刚才那句没听清，您再说一遍？", "Hello? You're breaking up; I missed that. Could you say it again?", "Alo? Tiếng bên anh/chị bị ngắt quãng, câu vừa rồi tôi chưa nghe rõ, anh/chị nói lại nhé?"],
  ],
  office: [
    ["不好意思，我刚才没听清楚，您可以再说一遍吗？", "Sorry, I didn't quite catch that. Could you say it again?", "Xin lỗi, tôi vừa rồi nghe chưa rõ. Anh/chị nói lại được không?"],
    ["抱歉，刚才那句我没太听清，您能再说一次吗？", "Sorry, I didn't quite get that last bit. Could you say it once more?", "Xin lỗi, câu vừa rồi tôi nghe chưa rõ lắm, anh/chị nói lại một lần nữa được không?"],
  ],
  livestream: [
    ["不好意思，直播间背景音乐有点响，公屏也刷得太快，你刚才说的是什么？再发一遍好吗？", "Sorry, the background music in the stream is loud and the comments scroll so fast. What did you just say? Could you post it again?", "Xin lỗi, nhạc nền phòng live hơi to, bình luận lại trôi nhanh quá, bạn vừa nói gì vậy? Gửi lại được không?"],
    ["公屏刷得太快了，我没看清这位宝子的问题，麻烦再打一遍？", "The comments are flying by and I missed this viewer's question. Mind typing it again?", "Bình luận trôi nhanh quá, chị chưa đọc kịp câu hỏi của bạn này, phiền gõ lại nhé?"],
  ],
  factory: [
    ["不好意思，车间这边机器声音有点大，没听清，您能再说一遍吗？", "Sorry, the machines are loud over here and I didn't catch that. Could you say it again?", "Xin lỗi, máy móc bên xưởng hơi ồn, tôi nghe không rõ, anh/chị nói lại được không?"],
    ["不好意思，车间这边机器声音有点大，没听清，您刚才说的是什么？麻烦再讲一遍。", "Sorry, the machines here are loud and I missed it. What did you just say? Once more, please.", "Xin lỗi, máy bên xưởng ồn quá, tôi nghe không rõ. Anh/chị vừa nói gì vậy? Phiền nói lại lần nữa."],
  ],
  home: [
    ["不好意思，手机里的直播声音太大了，我没听清，你再说一遍？", "Sorry, the livestream on the phone is so loud I didn't catch that. Say it again?", "Xin lỗi, tiếng livestream trong điện thoại to quá, mình nghe không rõ, cậu nói lại nhé?"],
    ["等一下，我把直播声音关小一点。你刚才说什么？", "Hang on, let me turn the stream down. What did you just say?", "Đợi chút, mình vặn nhỏ tiếng live lại. Cậu vừa nói gì?"],
  ],
  stage: [
    ["不好意思，会场里有点回音，我没听清楚，您能再说一遍吗？", "Sorry, there's an echo in the hall and I didn't catch that. Could you say it again?", "Xin lỗi, hội trường hơi vang, tôi nghe không rõ. Anh/chị nói lại được không?"],
    ["抱歉，麦克风有点回音，刚才那句没听清，您能再讲一次吗？", "Sorry, the mic's echoing and I missed that. Could you say it once more?", "Xin lỗi, micro hơi vang, câu vừa rồi tôi nghe chưa rõ, anh/chị nói lại được không?"],
  ],
};

/** Place-neutral clarifications by band; the first one of each band is replaced by the setting's noise line. */
const NEUTRAL: Record<"low" | "mid" | "high", Tri[]> = {
  low: [
    ["对不起，我没听懂，请再说一次，好吗？", "Sorry, I didn't understand. Could you say it once more?", "Xin lỗi, tôi chưa hiểu. Anh/chị nói lại một lần nữa nhé?"],
    ["嗯？您说什么？慢一点说就好。", "Hm? What did you say? Just say it a little slower.", "Hả? Anh/chị nói gì ạ? Cứ nói chậm một chút là được."],
  ],
  mid: [
    ["抱歉，您刚才说的是……？麻烦您再说一次。", "Sorry, you just said…? Would you mind saying it again?", "Xin lỗi, anh/chị vừa nói là…? Phiền anh/chị nói lại lần nữa."],
    ["嗯？我好像没听明白，您能慢一点再说一遍吗？", "Hm? I don't think I caught that. Could you say it again, a bit slower?", "Hả? Hình như tôi chưa nghe rõ, anh/chị nói chậm lại một lần nữa được không?"],
  ],
  high: [
    ["哎，您说的是……？我怕听岔了，您再讲一下？", "Sorry, did you say…? I'm afraid I misheard. Could you run that by me again?", "Ơ, anh/chị nói là…? Tôi sợ nghe nhầm, anh/chị nói lại giúp tôi nhé?"],
    ["您的意思我大概懂，但想确认一下，您能换个说法再说一次吗？", "I think I get the gist, but just to be sure, could you say that again another way?", "Ý anh/chị tôi hiểu đại khái, nhưng muốn xác nhận lại, anh/chị nói lại theo cách khác được không?"],
  ],
};

const band = (level: HskStage) => (level <= 2 ? "low" : level <= 5 ? "mid" : "high");

/** NPCs who talk to the learner as an equal (friends, classmates, colleagues) or as an elder to a younger person: 你, not 您. */
const PEERS = /friend|classmate|coworker|colleague|club_|xiaozhang|rjob_zhou|auntie_chen|sc_wang|sc_anna|sc_popo|sc_uncle|ls_wang|ls_jie|ls_tingting|ls_ayi|ls_host|gd_chen|gd_aming|gd_wang|gd_li|gd_huang|gd_zhang/;
export const isPeerNpc = (id: NpcId) => PEERS.test(id);

/** 您 → 你 for peers (the English and Vietnamese already read naturally either way). */
export function forNpc<T extends { chinese: string }>(line: T, npc: NpcId): T {
  return isPeerNpc(npc) ? { ...line, chinese: line.chinese.replace(/您/g, "你") } : line;
}
const triFor = (t: Tri, npc: NpcId): Tri => (isPeerNpc(npc) ? [t[0].replace(/您/g, "你"), t[1], t[2]] : t);

/** The clarification pool for one scene: the setting's noise line first, then place-neutral ones. */
export function clarifyPool(level: HskStage, bg: BackgroundId, npc: NpcId, call = false): Tri[] {
  const b = band(level);
  const noise = NOISE[clarifySetting(bg, call)][b === "high" ? 1 : 0];
  return [noise, ...NEUTRAL[b]].map((t) => triFor(t, npc));
}
