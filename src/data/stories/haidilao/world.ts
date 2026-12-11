import { MENU, MENU_TABS, SAUCES } from "@/data/story/menu";
import type { ServiceKey, ServiceStatus } from "@/types/story";
import type { BranchData, StoryAchievement, StoryCard, StoryZone, ZoneGroup, ZoneItem } from "../types";

/*
 * The world around the Haidilao story: the nine areas of the Chengdu branch (🗺️ 探索海底捞), the
 * branch facts with service availability, achievements and the ingredient cards.
 *
 * Prices, promotions and service availability here are SIMULATED for language practice. They are
 * not checked against a real branch (verificationDate is null) and the UI says so.
 */

/* ------------------------------------------------------------------ branch */

export const SERVICE_STATUS: Record<ServiceKey, ServiceStatus> = {
  waiting_snacks: "available",
  hair_ties: "available",
  glasses_cloth: "available",
  noodle_show: "available",
  birthday: "available",
  sauce_bar: "available",
  private_room: "available",
  manicure: "unverified",
  kids_area: "not_available",
};

export const SERVICE_NAMES: Record<ServiceKey, { zh: string; en: string; vi: string }> = {
  waiting_snacks: { zh: "等位小吃饮料", en: "Free snacks & drinks while waiting", vi: "Đồ ăn vặt, nước uống miễn phí khi chờ" },
  hair_ties: { zh: "发圈", en: "Hair ties", vi: "Dây buộc tóc" },
  glasses_cloth: { zh: "眼镜布", en: "Glasses cloth", vi: "Khăn lau kính" },
  manicure: { zh: "美甲", en: "Manicure while waiting", vi: "Làm móng khi chờ" },
  noodle_show: { zh: "捞面表演", en: "Dancing-noodle show", vi: "Biểu diễn múa mì" },
  birthday: { zh: "生日服务", en: "Birthday service", vi: "Dịch vụ sinh nhật" },
  kids_area: { zh: "儿童游乐区", en: "Kids' play area", vi: "Khu vui chơi trẻ em" },
  sauce_bar: { zh: "自助蘸料台", en: "Self-serve sauce bar", vi: "Quầy nước chấm tự chọn" },
  private_room: { zh: "包间", en: "Private rooms", vi: "Phòng riêng" },
};

/** Badge text per status, as the spec words it. */
export const STATUS_BADGE: Record<ServiceStatus, { zh: string; en: string; vi: string; tone: "ok" | "no" | "maybe" }> = {
  available: { zh: "支持服务", en: "Available", vi: "Có phục vụ", tone: "ok" },
  not_available: { zh: "暂不支持", en: "Not available", vi: "Chưa hỗ trợ", tone: "no" },
  unverified: { zh: "视门店情况而定", en: "Availability unverified", vi: "Tuỳ chi nhánh", tone: "maybe" },
};

export const HAIDILAO_BRANCH: BranchData = {
  brand: "Haidilao / 海底捞",
  city: "Chengdu",
  branch: "成都春熙路店 (story setting)",
  address: "Chunxi Road area, Jinjiang District, Chengdu (illustrative, not a verified address)",
  menu: "Simulated practice menu modelled on common Sichuan hotpot items",
  soupBases: MENU.filter((d) => d.category === "broths").map((d) => d.zh),
  ingredients: MENU.filter((d) => d.category !== "broths" && d.category !== "drinks").map((d) => d.zh),
  portionSize: ["整份 full portion", "半份 half portion"],
  price: "Simulated prices in CNY for practice only; not real branch prices",
  promotions: [
    { zh: "会员满300减50（模拟活动）", en: "Members: 50 off when you spend 300 (simulated offer)", vi: "Hội viên: đủ 300 giảm 50 (ưu đãi mô phỏng)" },
    { zh: "四人套餐（模拟活动）", en: "Set meal for four (simulated offer)", vi: "Set bốn người (ưu đãi mô phỏng)" },
  ],
  services: SERVICE_STATUS,
  source: "Simulated for language practice; not verified with Haidilao",
  verificationDate: null,
};

/* ------------------------------------------------------------------ zones */

const it = (zh: string, en: string, vi: string, tag?: string, service?: ServiceKey): ZoneItem => ({ zh, en, vi, ...(tag ? { tag } : {}), ...(service ? { service } : {}) });
const svc = (k: ServiceKey): ZoneItem => it(SERVICE_NAMES[k].zh, SERVICE_NAMES[k].en, SERVICE_NAMES[k].vi, undefined, k);
const group = (id: string, zh: string, en: string, vi: string, items: ZoneItem[]): ZoneGroup => ({ id, label: { zh, en, vi }, items });

const chili = (n: number | undefined) => (n ? "🌶️".repeat(n) : "不辣");

const soups = MENU.filter((d) => d.category === "broths").map((d) => it(d.zh, d.nameByLang.en, d.nameByLang.vi, chili(d.spice)));

const menuGroups: ZoneGroup[] = MENU_TABS.filter((t) => t.id !== "broths").map((t) =>
  group(
    t.id,
    t.zh,
    t.byLang.en,
    t.byLang.vi,
    MENU.filter((d) => d.category === t.id).map((d) => it(d.zh, d.nameByLang.en, d.nameByLang.vi, d.cookTimeByLang?.zh)),
  ),
);

export const HAIDILAO_ZONES: StoryZone[] = [
  {
    id: "entrance",
    icon: "🏮",
    name: { zh: "店门口", en: "Entrance", vi: "Cửa quán" },
    bg: "entrance_facade",
    blurb: { en: "The red sign, lanterns and a busy Friday-night crowd.", vi: "Biển đỏ, đèn lồng và dòng người tối thứ Sáu." },
    groups: [group("look", "看一看", "Look around", "Nhìn quanh", [it("招牌", "shop sign", "biển hiệu"), it("灯笼", "lantern", "đèn lồng"), it("大门", "main entrance", "cổng chính"), it("取号机", "queue-ticket kiosk", "máy lấy số"), it("营业时间", "opening hours", "giờ mở cửa", "10:00–07:00")])],
  },
  {
    id: "reception",
    icon: "🛎️",
    name: { zh: "前台接待处", en: "Reception", vi: "Quầy lễ tân" },
    bg: "reception_desk",
    blurb: { en: "Get a number, book a table or ask for a private room.", vi: "Lấy số, đặt bàn hoặc hỏi phòng riêng." },
    groups: [
      group("say", "常用说法", "Useful phrases", "Câu thường dùng", [it("几位？", "How many?", "Mấy người?"), it("小桌 / 中桌 / 大桌", "small / medium / large table", "bàn nhỏ / vừa / lớn", "A · B · C"), it("预订", "reservation", "đặt trước"), it("排队号", "queue number", "số xếp hàng")]),
      group("svc", "服务", "Services", "Dịch vụ", [svc("private_room"), svc("birthday")]),
    ],
  },
  {
    id: "waiting",
    icon: "⏳",
    name: { zh: "等位区", en: "Waiting area", vi: "Khu chờ" },
    bg: "waiting_area",
    blurb: { en: "Watch the screen: 请 A18 号顾客用餐. Snacks are on the house.", vi: "Xem màn hình: 请 A18 号顾客用餐. Đồ ăn vặt miễn phí." },
    groups: [
      group("svc", "等位服务", "While you wait", "Khi chờ", [svc("waiting_snacks"), svc("manicure"), svc("kids_area"), svc("hair_ties")]),
      group("say", "常用说法", "Useful phrases", "Câu thường dùng", [it("叫号", "call a number", "gọi số"), it("过号", "miss your number", "lỡ số"), it("还要等多久？", "How much longer?", "Còn đợi bao lâu?")]),
    ],
  },
  {
    id: "table",
    icon: "🪑",
    name: { zh: "餐桌与点餐平板", en: "Table & tablet", vi: "Bàn ăn & máy gọi món" },
    bg: "dining_booth",
    blurb: { en: "Your table, the ordering tablet and the little extras staff bring.", vi: "Bàn của bạn, máy tính bảng gọi món và vài thứ nhân viên mang tới." },
    groups: [group("look", "桌上", "On the table", "Trên bàn", [it("点菜平板", "ordering tablet", "máy tính bảng gọi món"), it("骨碟", "side plate", "đĩa đựng xương"), it("围裙", "apron", "tạp dề"), svc("glasses_cloth"), svc("hair_ties")])],
  },
  {
    id: "soup",
    icon: "🍲",
    name: { zh: "锅底选择区", en: "Soup bases", vi: "Chọn nước lẩu" },
    bg: "dining_booth",
    blurb: { en: "Eight broths. The peppers show how hot each one is.", vi: "Tám loại nước lẩu. Số ớt cho biết độ cay." },
    groups: [group("soups", "锅底", "Soup bases", "Nước lẩu", soups)],
  },
  {
    id: "menu",
    icon: "📋",
    name: { zh: "菜品菜单区", en: "Menu", vi: "Thực đơn" },
    bg: "dining_booth",
    blurb: { en: "Each dish shows how long it cooks. Tripe: 七上八下, about 15 seconds.", vi: "Mỗi món ghi thời gian nhúng. Sách bò: 七上八下, khoảng 15 giây." },
    groups: menuGroups,
  },
  {
    id: "sauce",
    icon: "🥣",
    name: { zh: "自助蘸料台", en: "Sauce bar", vi: "Quầy nước chấm" },
    bg: "sauce_bar",
    blurb: { en: "Eleven condiments. Mix your own bowl; skip what you don't eat.", vi: "Mười một loại gia vị. Tự pha; bỏ thứ bạn không ăn." },
    groups: [group("sauces", "蘸料", "Condiments", "Gia vị", SAUCES.map((s) => it(s.zh, s.nameByLang.en, s.nameByLang.vi))), group("svc", "服务", "Service", "Dịch vụ", [svc("sauce_bar")])],
  },
  {
    id: "service",
    icon: "🙋",
    name: { zh: "用餐与服务区", en: "Dining & service", vi: "Ăn uống & phục vụ" },
    bg: "noodle_stage",
    blurb: { en: "Ask for more broth, a fresh plate, or the dancing-noodle show.", vi: "Xin thêm nước lẩu, đĩa mới hoặc xem múa mì." },
    groups: [
      group("ask", "服务请求", "Requests", "Yêu cầu", [it("加汤", "add broth", "thêm nước lẩu"), it("换骨碟", "change side plate", "đổi đĩa"), it("加餐具", "more cutlery", "thêm bát đũa"), it("催菜", "chase a dish", "giục món"), it("退菜", "send a dish back", "trả món")]),
      group("svc", "特色服务", "Specials", "Đặc sắc", [svc("noodle_show"), svc("birthday")]),
    ],
  },
  {
    id: "payment",
    icon: "💳",
    name: { zh: "收银台", en: "Checkout", vi: "Quầy thu ngân" },
    bg: "checkout_counter",
    blurb: { en: "Pay by QR code, ask for an invoice, take leftovers home.", vi: "Quét mã trả tiền, xin hoá đơn, gói đồ mang về." },
    groups: [group("pay", "结账", "Paying", "Thanh toán", [it("买单", "pay the bill", "thanh toán"), it("开发票", "issue an invoice", "xuất hoá đơn"), it("打包", "pack to go", "gói mang về"), it("扫码", "scan the code", "quét mã"), it("AA", "split evenly", "chia đều")])],
  },
];

/* ------------------------------------------------------------------ rewards */

export const HAIDILAO_ACHIEVEMENTS: StoryAchievement[] = [
  { id: "first_hotpot", icon: "🍲", name: { zh: "第一次吃火锅", en: "First hotpot", vi: "Lần đầu ăn lẩu" }, rule: { en: "Finish your first chapter.", vi: "Hoàn thành chương đầu tiên." } },
  { id: "order_pro", icon: "🥢", name: { zh: "点菜小能手", en: "Ordering pro", vi: "Cao thủ gọi món" }, rule: { en: "Order on the tablet in 3 scenes.", vi: "Gọi món bằng máy tính bảng ở 3 cảnh." } },
  { id: "spice_lover", icon: "🌶️", name: { zh: "无辣不欢", en: "Spice lover", vi: "Không cay không vui" }, rule: { en: "Go for a properly spicy broth.", vi: "Chọn nồi lẩu cay thực thụ." } },
  { id: "sauce_master", icon: "🥣", name: { zh: "蘸料大师", en: "Sauce master", vi: "Bậc thầy nước chấm" }, rule: { en: "Finish 3 scenes at the sauce bar.", vi: "Hoàn thành 3 cảnh ở quầy nước chấm." } },
  { id: "party_host", icon: "👥", name: { zh: "聚餐组织者", en: "Party host", vi: "Người tổ chức tiệc" }, rule: { en: "Finish a group-dinner chapter (HSK 5 or 6).", vi: "Hoàn thành một chương tiệc nhóm (HSK 5 hoặc 6)." } },
  { id: "communicator", icon: "💬", name: { zh: "沟通高手", en: "Great communicator", vi: "Giao tiếp giỏi" }, rule: { en: "Score 85+ in 10 scenes.", vi: "Đạt 85+ ở 10 cảnh." } },
  { id: "hotpot_master", icon: "🏆", name: { zh: "火锅达人", en: "Hotpot master", vi: "Cao thủ lẩu" }, rule: { en: "Finish every scene from HSK 1 to 9.", vi: "Hoàn thành mọi cảnh từ HSK 1 đến 9." } },
];

/** One ingredient card per arc, keyed by arc id. */
export const HAIDILAO_CARDS: Record<string, StoryCard> = {
  "hsk1-arc1": { zh: "番茄锅", en: "Tomato broth", vi: "Lẩu cà chua", icon: "pot_tomato" },
  "hsk1-arc2": { zh: "肥牛", en: "Fatty beef", vi: "Bò béo", icon: "beef_slices" },
  "hsk2-arc1": { zh: "土豆片", en: "Potato slices", vi: "Khoai tây lát", icon: "potato" },
  "hsk2-arc2": { zh: "芝麻酱", en: "Sesame paste", vi: "Sốt mè", icon: "sauce_sesame" },
  "hsk3-arc1": { zh: "毛肚", en: "Beef tripe", vi: "Sách bò", icon: "tripe" },
  "hsk3-arc2": { zh: "虾滑", en: "Shrimp paste", vi: "Chả tôm viên", icon: "shrimp_paste" },
  "hsk4-arc1": { zh: "鸳鸯锅", en: "Twin pot", vi: "Nồi uyên ương", icon: "pot_twin" },
  "hsk4-arc2": { zh: "宽粉", en: "Wide noodles", vi: "Miến dẹt", icon: "noodles" },
  "hsk5-arc1": { zh: "鸭肠", en: "Duck intestines", vi: "Ruột vịt", icon: "duck_intestine" },
  "hsk5-arc2": { zh: "拉面", en: "Hand-pulled noodles", vi: "Mì kéo tay", icon: "noodle_long" },
  "hsk6-arc1": { zh: "四宫格锅", en: "Four-grid pot", vi: "Nồi bốn ngăn", icon: "pot_quad" },
  "hsk6-arc2": { zh: "鸭血", en: "Duck blood tofu", vi: "Tiết vịt", icon: "duck_blood" },
  "hsk7-arc1": { zh: "酸梅汤", en: "Sour plum drink", vi: "Nước ô mai", icon: "sour_plum" },
  "hsk7-arc2": { zh: "黄喉", en: "Beef aorta", vi: "Cuống tim bò", icon: "aorta" },
  "hsk8-arc1": { zh: "嫩牛肉", en: "Tender beef", vi: "Bò mềm", icon: "beef_bowl" },
  "hsk8-arc2": { zh: "藕片", en: "Lotus root", vi: "Ngó sen", icon: "lotus" },
  "hsk9-arc1": { zh: "牛油锅", en: "Beef-tallow broth", vi: "Lẩu mỡ bò", icon: "pot_butter" },
  "hsk9-arc2": { zh: "长寿面", en: "Longevity noodles", vi: "Mì trường thọ", icon: "noodle_long" },
  "hsk9-arc3": { zh: "火锅达人卡", en: "Hotpot master card", vi: "Thẻ cao thủ lẩu", icon: "pot_mala" },
};
