import type { Glossary } from "@/data/story/author";
import type { HskStage, NpcId, RetailBackgroundId } from "@/types/story";

/*
 * 中国零售行业求职冒险 · 星禾零售集团 (Xinghe Retail Group).
 *
 * Everything here is a REALISTIC FICTIONAL SIMULATION for language practice: 星禾零售集团 is not a
 * real company, and every salary band, KPI, policy and offer term below is illustrative teaching
 * data, never a claim about a real employer. The UI says so wherever it shows these numbers.
 *
 * The world in one file: the nine roles, the thirteen scenes (in five environments) with every
 * clickable prop, the simulated job board, the Chinese resume template, the store KPI datasets,
 * the offer sheets, the candidate-memory consequence rules, the ten progress meters and the badges.
 */

export const COMPANY = { zh: "星禾零售集团", en: "Xinghe Retail Group (fictional)", vi: "Tập đoàn bán lẻ Tinh Hòa (hư cấu)" } as const;

/* ------------------------------------------------------------------ roles */

export const LIN = "rjob_lin" as const;
export const WANG = "rjob_wang" as const;
export const CHEN = "rjob_chen" as const;
export const LI = "rjob_li" as const;
export const ZHANG = "rjob_zhang" as const;
export const ZHOU = "rjob_zhou" as const;
export const ZHAO = "rjob_zhao" as const;
export const LIU = "rjob_liu" as const;
export const FRIEND = "rjob_friend" as const;

export type RetailRoleId = typeof LIN | typeof WANG | typeof CHEN | typeof LI | typeof ZHANG | typeof ZHOU | typeof ZHAO | typeof LIU | typeof FRIEND;

export interface RetailRole {
  id: RetailRoleId;
  name: string;
  title: { zh: string; en: string; vi: string };
  /** How they talk (the register their lines are written in). */
  style: { en: string; vi: string };
}

export const RETAIL_ROLES: RetailRole[] = [
  { id: LIN, name: "林小姐", title: { zh: "招聘专员", en: "HR recruiter", vi: "chuyên viên tuyển dụng" }, style: { en: "Friendly, efficient, professional and straightforward.", vi: "Thân thiện, nhanh gọn, chuyên nghiệp, thẳng thắn." } },
  { id: WANG, name: "王经理", title: { zh: "人力资源经理", en: "HR manager", vi: "quản lý nhân sự" }, style: { en: "Structured and experienced; probes motivation and cultural fit.", vi: "Bài bản, nhiều kinh nghiệm; hỏi sâu về động lực và độ phù hợp văn hóa." } },
  { id: CHEN, name: "陈主管", title: { zh: "零售运营主管", en: "retail operations manager", vi: "trưởng nhóm vận hành bán lẻ" }, style: { en: "Practical and direct; store execution and measurable KPIs.", vi: "Thực tế, thẳng; quan tâm thực thi ở cửa hàng và KPI đo được." } },
  { id: LI, name: "李店长", title: { zh: "门店店长", en: "store manager", vi: "cửa hàng trưởng" }, style: { en: "Grounded and experienced; customer service and daily store running.", vi: "Điềm đạm, nhiều kinh nghiệm; dịch vụ khách hàng và vận hành hằng ngày." } },
  { id: ZHANG, name: "张总", title: { zh: "区域运营总监", en: "regional operations director", vi: "giám đốc vận hành khu vực" }, style: { en: "Strategic and analytical; open-ended, challenging questions.", vi: "Tư duy chiến lược, phân tích; câu hỏi mở và thử thách." } },
  { id: ZHOU, name: "周同事", title: { zh: "在职员工", en: "current employee", vi: "nhân viên đang làm" }, style: { en: "Casual and helpful; shares what the company is really like.", vi: "Thoải mái, nhiệt tình; kể công ty thực tế ra sao." } },
  { id: ZHAO, name: "赵先生", title: { zh: "招聘顾问", en: "recruitment consultant", vi: "chuyên viên tư vấn tuyển dụng" }, style: { en: "Professional adviser on roles and hiring steps (tips in the 💼 simulator).", vi: "Cố vấn chuyên nghiệp về vị trí và quy trình tuyển (gợi ý trong 💼 mô phỏng)." } },
  { id: LIU, name: "刘女士", title: { zh: "高级人力资源经理", en: "senior HR business partner", vi: "quản lý nhân sự cấp cao" }, style: { en: "Diplomatic; weighs cross-functional judgment and the whole package.", vi: "Khéo léo; đánh giá óc phán đoán liên phòng ban và tổng gói đãi ngộ." } },
  { id: FRIEND, name: "小雅", title: { zh: "朋友", en: "friend", vi: "bạn" }, style: { en: "Supportive peer: reads job ads with you, runs mock interviews, weighs offers.", vi: "Bạn đồng hành: cùng đọc tin tuyển dụng, phỏng vấn thử, cân nhắc offer." } },
];

export const roleById = (id: NpcId) => RETAIL_ROLES.find((r) => r.id === id);

/* ------------------------------------------------------------------ scenes & props */

/** The five environments of the story. */
export type RetailEnvironment = "online" | "hq" | "store" | "assessment" | "offer";

export const ENVIRONMENTS: Record<RetailEnvironment, { zh: string; en: string; vi: string; icon: string }> = {
  online: { zh: "线上求职界面", en: "Online job search", vi: "Tìm việc trực tuyến", icon: "💻" },
  hq: { zh: "星禾零售集团总部", en: "Company headquarters", vi: "Trụ sở công ty", icon: "🏢" },
  store: { zh: "星禾零售门店", en: "Retail store", vi: "Cửa hàng bán lẻ", icon: "🛒" },
  assessment: { zh: "综合评估与案例分析室", en: "Assessment & case room", vi: "Phòng đánh giá & tình huống", icon: "📊" },
  offer: { zh: "录用沟通与入职室", en: "Offer & onboarding", vi: "Trao đổi offer & nhập việc", icon: "📄" },
};

/** One clickable thing in a scene: its word and where it sits on the 1200 × 675 stage. */
export interface RetailProp {
  slot: string;
  word: string;
  pinyin?: string;
  en: string;
  vi: string;
  hsk: HskStage;
  /** x, y, w, h in stage units (viewBox 0 0 1200 675). */
  r: readonly [number, number, number, number];
}

export interface RetailScene {
  id: RetailBackgroundId;
  env: RetailEnvironment;
  zh: string;
  en: string;
  vi: string;
  /** Sound profile: the corporate rooms or the shop floor. */
  sound: "retail_hq" | "retail_store";
  /** The NPC is on a screen (chat / video call), not in the room. */
  remote?: boolean;
  props: RetailProp[];
}

export const STAGE_W = 1200;
export const STAGE_H = 675;

const p = (slot: string, word: string, en: string, vi: string, hsk: HskStage, r: readonly [number, number, number, number], pinyin?: string): RetailProp => ({ slot, word, en, vi, hsk, r, ...(pinyin ? { pinyin } : {}) });

/*
 * Props sit in the left two thirds (the speaking NPC stands at x 800–1120) and above y 500 (the
 * dialogue covers the bottom quarter). Rects never overlap, so a click always finds one prop.
 */
export const RETAIL_SCENES: RetailScene[] = [
  {
    id: "rj_portal",
    env: "online",
    zh: "招聘网站",
    en: "Job board",
    vi: "Trang tuyển dụng",
    sound: "retail_hq",
    props: [
      p("post", "招聘信息", "job posting", "tin tuyển dụng", 4, [118, 92, 300, 92]),
      p("salary", "薪资范围", "salary range", "khoảng lương", 5, [432, 92, 150, 92]),
      p("duty", "岗位职责", "job duties", "mô tả công việc", 5, [118, 196, 230, 112]),
      p("req", "任职要求", "requirements", "yêu cầu ứng viên", 6, [360, 196, 222, 112]),
      p("apply", "投递简历", "submit a résumé", "nộp hồ sơ", 5, [430, 320, 152, 46]),
      p("brochure", "招聘简章", "recruitment brochure", "tờ giới thiệu tuyển dụng", 6, [48, 420, 150, 84]),
      p("phone", "手机", "mobile phone", "điện thoại", 2, [222, 440, 70, 64]),
      p("cup", "咖啡", "coffee", "cà phê", 2, [640, 430, 62, 72]),
    ],
  },
  {
    id: "rj_chat",
    env: "online",
    zh: "招聘聊天",
    en: "Recruiter chat",
    vi: "Trò chuyện với nhà tuyển dụng",
    sound: "retail_hq",
    remote: true,
    props: [
      p("bubble", "消息", "message", "tin nhắn", 3, [96, 96, 300, 96]),
      p("invite", "面试邀请", "interview invitation", "lời mời phỏng vấn", 5, [96, 204, 300, 110]),
      p("resume", "个人简历", "résumé, CV", "sơ yếu lý lịch", 4, [410, 96, 170, 120]),
      p("calendar", "日程", "schedule, calendar", "lịch trình", 5, [410, 228, 170, 96]),
      p("input", "输入框", "message box", "ô nhập tin nhắn", 6, [96, 336, 484, 44]),
      p("phone", "手机", "mobile phone", "điện thoại", 2, [72, 430, 70, 70]),
      p("headphones", "耳机", "headphones", "tai nghe", 4, [600, 436, 100, 66]),
    ],
  },
  {
    id: "rj_home",
    env: "online",
    zh: "家里的书桌",
    en: "Study desk at home",
    vi: "Bàn học ở nhà",
    sound: "retail_hq",
    props: [
      p("laptop", "笔记本电脑", "laptop", "máy tính xách tay", 4, [250, 236, 230, 170]),
      p("resume", "个人简历", "résumé, CV", "sơ yếu lý lịch", 4, [86, 360, 130, 124]),
      p("notes", "便利贴", "sticky notes", "giấy nhớ", 7, [520, 160, 140, 104]),
      p("calendar", "日历", "calendar", "lịch", 3, [80, 96, 132, 120]),
      p("lamp", "台灯", "desk lamp", "đèn bàn", 5, [560, 300, 100, 150]),
      p("tea", "茶", "tea", "trà", 1, [498, 438, 60, 62]),
      p("bookshelf", "书架", "bookshelf", "kệ sách", 5, [276, 70, 200, 120]),
    ],
  },
  {
    id: "rj_reception",
    env: "hq",
    zh: "总部前台",
    en: "HQ reception",
    vi: "Lễ tân trụ sở",
    sound: "retail_hq",
    props: [
      p("logo", "公司标志", "company logo", "logo công ty", 6, [186, 54, 330, 86]),
      p("desk", "前台", "front desk", "quầy lễ tân", 3, [150, 300, 420, 120]),
      p("badge", "访客牌", "visitor badge", "thẻ khách", 6, [190, 250, 88, 48]),
      p("register", "访客登记", "visitor registration", "đăng ký khách", 6, [300, 246, 130, 52]),
      p("lift", "电梯", "lift, elevator", "thang máy", 3, [600, 120, 150, 290]),
      p("plant", "绿植", "potted plant", "cây xanh", 6, [40, 260, 90, 220]),
      p("clock", "时钟", "clock", "đồng hồ", 3, [40, 80, 90, 90]),
    ],
  },
  {
    id: "rj_interview",
    env: "hq",
    zh: "面试室",
    en: "Interview room",
    vi: "Phòng phỏng vấn",
    sound: "retail_hq",
    props: [
      p("glass", "玻璃墙", "glass wall", "vách kính", 6, [40, 60, 220, 250]),
      p("board", "白板", "whiteboard", "bảng trắng", 5, [290, 70, 290, 160]),
      p("resume", "个人简历", "résumé, CV", "sơ yếu lý lịch", 4, [250, 330, 120, 78]),
      p("notebook", "笔记本", "notebook", "sổ ghi chép", 3, [400, 334, 110, 72]),
      p("water", "水杯", "glass of water", "cốc nước", 2, [536, 320, 54, 80]),
      p("card", "名片", "business card", "danh thiếp", 5, [150, 352, 80, 50]),
      p("chair", "椅子", "chair", "ghế", 1, [610, 300, 140, 200]),
    ],
  },
  {
    id: "rj_boardroom",
    env: "hq",
    zh: "高管会议室",
    en: "Executive boardroom",
    vi: "Phòng họp ban điều hành",
    sound: "retail_hq",
    props: [
      p("dashboard", "门店业绩看板", "store performance board", "bảng hiệu suất cửa hàng", 7, [60, 64, 330, 180]),
      p("map", "门店分布图", "store network map", "bản đồ mạng lưới cửa hàng", 7, [406, 64, 180, 180]),
      p("skyline", "落地窗", "floor-to-ceiling window", "cửa kính sát đất", 7, [600, 40, 180, 230]),
      p("table", "会议桌", "conference table", "bàn họp", 5, [80, 330, 520, 90]),
      p("folder", "文件夹", "folder", "bìa hồ sơ", 4, [140, 290, 110, 44]),
      p("projector", "投影仪", "projector", "máy chiếu", 6, [300, 270, 100, 56]),
      p("mic", "话筒", "microphone", "micro", 5, [460, 280, 50, 50]),
    ],
  },
  {
    id: "rj_store_floor",
    env: "store",
    zh: "门店卖场",
    en: "Store floor",
    vi: "Khu bán hàng",
    sound: "retail_store",
    props: [
      p("sign", "门店招牌", "store sign", "biển hiệu cửa hàng", 6, [140, 30, 380, 60]),
      p("shelf", "商品陈列架", "merchandise display shelf", "kệ trưng bày hàng", 7, [40, 120, 240, 280]),
      p("endcap", "促销堆头", "promotional end display", "kệ khuyến mãi đầu dãy", 8, [300, 200, 190, 200]),
      p("price_tag", "电子价签", "electronic shelf label", "nhãn giá điện tử", 7, [120, 410, 120, 44]),
      p("poster", "促销海报", "promotion poster", "áp phích khuyến mãi", 6, [320, 104, 150, 86]),
      p("cart", "购物车", "shopping trolley", "xe đẩy mua hàng", 4, [520, 300, 160, 170]),
      p("stock", "库存区", "stockroom", "kho hàng", 6, [580, 110, 170, 170]),
    ],
  },
  {
    id: "rj_service_desk",
    env: "store",
    zh: "服务台",
    en: "Customer service desk",
    vi: "Quầy dịch vụ khách hàng",
    sound: "retail_store",
    props: [
      p("policy", "退换货政策牌", "returns & exchange policy sign", "bảng chính sách đổi trả", 7, [70, 60, 250, 150]),
      p("desk", "服务台", "service desk", "quầy dịch vụ", 6, [80, 320, 520, 100]),
      p("receipt", "购物小票", "till receipt", "hóa đơn mua hàng", 5, [150, 276, 90, 46]),
      p("product", "商品", "product, goods", "hàng hóa", 4, [270, 240, 130, 82]),
      p("member", "会员卡", "membership card", "thẻ thành viên", 5, [420, 280, 80, 40]),
      p("bell", "服务铃", "service bell", "chuông gọi phục vụ", 7, [520, 276, 60, 46]),
      p("screen", "排队叫号屏", "queue display", "màn hình gọi số", 6, [350, 70, 230, 120]),
    ],
  },
  {
    id: "rj_checkout",
    env: "store",
    zh: "收银台",
    en: "Checkout",
    vi: "Quầy thu ngân",
    sound: "retail_store",
    props: [
      p("counter", "收银台", "checkout counter", "quầy thu ngân", 5, [70, 330, 520, 90]),
      p("scanner", "扫码枪", "barcode scanner", "súng quét mã", 7, [200, 266, 70, 64]),
      p("price_tag", "电子价签", "electronic shelf label", "nhãn giá điện tử", 7, [70, 150, 120, 44]),
      p("pos", "收银机", "cash register", "máy tính tiền", 6, [290, 220, 150, 108]),
      p("qr", "收款码", "payment QR code", "mã QR thanh toán", 6, [460, 250, 80, 78]),
      p("bag", "购物袋", "shopping bag", "túi mua hàng", 4, [560, 250, 90, 80]),
      p("lane", "收银通道", "checkout lane", "lối thu ngân", 7, [610, 120, 150, 120]),
    ],
  },
  {
    id: "rj_manager_office",
    env: "store",
    zh: "店长办公室",
    en: "Store manager's office",
    vi: "Văn phòng cửa hàng trưởng",
    sound: "retail_store",
    props: [
      p("layout", "门店布局图", "store layout plan", "sơ đồ bố trí cửa hàng", 7, [50, 70, 240, 170]),
      p("rota", "排班表", "shift rota", "bảng phân ca", 6, [306, 70, 200, 170]),
      p("kpi", "门店业绩看板", "store performance board", "bảng hiệu suất cửa hàng", 7, [520, 70, 220, 120]),
      p("cctv", "监控屏", "CCTV monitor", "màn hình camera", 7, [560, 210, 170, 90]),
      p("radio", "对讲机", "walkie-talkie", "bộ đàm", 7, [150, 330, 60, 80]),
      p("cabinet", "文件柜", "filing cabinet", "tủ hồ sơ", 6, [40, 280, 100, 210]),
      p("desk", "办公桌", "desk", "bàn làm việc", 4, [230, 380, 370, 90]),
    ],
  },
  {
    id: "rj_case_room",
    env: "assessment",
    zh: "案例分析室",
    en: "Case-study room",
    vi: "Phòng phân tích tình huống",
    sound: "retail_hq",
    props: [
      p("laptop", "销售报表电脑", "laptop with the sales report", "máy tính có báo cáo doanh số", 7, [90, 200, 230, 150]),
      p("packet", "案例材料", "case packet", "tài liệu tình huống", 7, [340, 290, 130, 80]),
      p("planogram", "门店布局图", "store layout plan", "sơ đồ bố trí cửa hàng", 7, [440, 60, 200, 170]),
      p("board", "白板", "whiteboard", "bảng trắng", 5, [70, 50, 350, 130]),
      p("calc", "计算器", "calculator", "máy tính bỏ túi", 5, [490, 300, 70, 76]),
      p("notes", "便利贴", "sticky notes", "giấy nhớ", 7, [580, 290, 110, 80]),
      p("clock", "计时器", "timer", "đồng hồ bấm giờ", 7, [670, 60, 90, 90]),
    ],
  },
  {
    id: "rj_presentation",
    env: "assessment",
    zh: "汇报室",
    en: "Presentation room",
    vi: "Phòng thuyết trình",
    sound: "retail_hq",
    props: [
      p("screen", "投影屏幕", "projection screen", "màn chiếu", 6, [80, 50, 440, 250]),
      p("chart", "图表", "chart", "biểu đồ", 5, [540, 70, 200, 150]),
      p("pointer", "激光笔", "laser pointer", "bút laser", 8, [560, 260, 90, 46]),
      p("lectern", "讲台", "lectern", "bục giảng", 6, [600, 320, 150, 170]),
      p("score", "评分表", "scoring sheet", "phiếu chấm điểm", 6, [120, 350, 140, 90]),
      p("timer", "计时器", "timer", "đồng hồ bấm giờ", 7, [290, 360, 90, 80]),
      p("seats", "座位", "seats", "chỗ ngồi", 4, [400, 380, 170, 110]),
    ],
  },
  {
    id: "rj_hr_room",
    env: "offer",
    zh: "人事会议室",
    en: "HR meeting room",
    vi: "Phòng họp nhân sự",
    sound: "retail_hq",
    props: [
      p("offer", "录用通知书", "offer letter", "thư mời nhận việc", 6, [100, 260, 150, 110]),
      p("pay", "薪资结构表", "pay structure sheet", "bảng cơ cấu lương", 7, [270, 260, 150, 110]),
      p("contract", "劳动合同", "employment contract", "hợp đồng lao động", 7, [440, 260, 150, 110]),
      p("handbook", "员工手册", "employee handbook", "sổ tay nhân viên", 6, [80, 80, 160, 150]),
      p("rota", "排班表", "shift rota", "bảng phân ca", 6, [260, 80, 170, 150]),
      p("checklist", "入职清单", "onboarding checklist", "danh sách việc nhập việc", 7, [450, 80, 160, 150]),
      p("pen", "签字笔", "signing pen", "bút ký", 5, [610, 320, 110, 40]),
    ],
  },
];

export const sceneById = (id: RetailBackgroundId) => RETAIL_SCENES.find((s) => s.id === id)!;
export const isRetailScene = (id: string): id is RetailBackgroundId => id.startsWith("rj_");

/** Stage slots in percent (the shared HOTSPOT_SLOTS shape). */
export const RETAIL_SLOTS: Record<RetailBackgroundId, Record<string, { x: number; y: number; w: number; h: number }>> = Object.fromEntries(
  RETAIL_SCENES.map((s) => [
    s.id,
    Object.fromEntries(s.props.map((pr) => [pr.slot, { x: +((pr.r[0] / STAGE_W) * 100).toFixed(2), y: +((pr.r[1] / STAGE_H) * 100).toFixed(2), w: +((pr.r[2] / STAGE_W) * 100).toFixed(2), h: +((pr.r[3] / STAGE_H) * 100).toFixed(2) }])),
  ]),
) as Record<RetailBackgroundId, Record<string, { x: number; y: number; w: number; h: number }>>;

/** Walls, floors and windows: still a word on click, never a hover target. */
export interface RetailSurface {
  word: string;
  en: string;
  vi: string;
  hsk: HskStage;
}
export const RETAIL_SURFACES: Record<"wall" | "floor" | "window" | "ceiling" | "screen", RetailSurface> = {
  wall: { word: "墙", en: "wall", vi: "bức tường", hsk: 3 },
  floor: { word: "地板", en: "floor", vi: "sàn nhà", hsk: 4 },
  window: { word: "窗户", en: "window", vi: "cửa sổ", hsk: 3 },
  ceiling: { word: "天花板", en: "ceiling", vi: "trần nhà", hsk: 6 },
  screen: { word: "屏幕", en: "screen", vi: "màn hình", hsk: 5 },
};

/* ------------------------------------------------------------------ glossary */

/** Business words used as scene hotspots beyond the props themselves. */
const EXTRA: Glossary = {
  简历: ["résumé", "hồ sơ xin việc", 4],
  面试: ["interview", "phỏng vấn", 4],
  招聘: ["recruitment", "tuyển dụng", 5],
  职位: ["position, post", "vị trí công việc", 5],
  轮班: ["shift work", "làm theo ca", 7],
  五险一金: ["social insurance & housing fund", "năm loại bảo hiểm và quỹ nhà ở", 7, "wǔ xiǎn yī jīn"],
  试用期: ["probation period", "thời gian thử việc", 6],
  绩效奖金: ["performance bonus", "thưởng hiệu suất", 7],
  基本工资: ["base salary", "lương cơ bản", 6],
  销售额: ["sales revenue", "doanh số", 6],
  毛利率: ["gross margin", "biên lợi nhuận gộp", 8],
  转化率: ["conversion rate", "tỷ lệ chuyển đổi", 8],
  客单价: ["average transaction value", "giá trị đơn trung bình", 8],
  库存周转率: ["inventory turnover", "vòng quay hàng tồn kho", 9],
  客流量: ["foot traffic", "lưu lượng khách", 7],
  复购率: ["repeat-purchase rate", "tỷ lệ mua lại", 8],
  缺货: ["out of stock", "hết hàng", 7],
  补货: ["restock", "bổ sung hàng", 7],
  试点: ["pilot", "thí điểm", 8],
  复盘: ["post-mortem review", "rút kinh nghiệm", 9],
  录用意向: ["intention to hire", "ý định tuyển dụng", 8],
  入职日期: ["start date", "ngày nhập việc", 7],
};

export const RETAIL_GLOSSARY: Glossary = {
  ...EXTRA,
  ...Object.fromEntries(RETAIL_SCENES.flatMap((s) => s.props.map((pr) => [pr.word, (pr.pinyin ? [pr.en, pr.vi, pr.hsk, pr.pinyin] : [pr.en, pr.vi, pr.hsk]) as Glossary[string]]))),
};

/** Hotspot specs for a scene: H("rj_portal", "post", "salary") → ["post:招聘信息", "salary:薪资范围"]. */
export function H(bg: RetailBackgroundId, ...slots: string[]): string[] {
  const scene = sceneById(bg);
  return slots.map((slot) => {
    const pr = scene.props.find((x) => x.slot === slot);
    if (!pr) throw new Error(`retail scene ${bg} has no prop "${slot}"`);
    return `${slot}:${pr.word}`;
  });
}

/* ------------------------------------------------------------------ simulated job board */

export interface JobListing {
  id: string;
  zh: string;
  en: string;
  vi: string;
  city: string;
  /** Monthly, CNY, illustrative. */
  salary: string;
  tags: string[];
  duties: string[];
  reqs: string[];
  hsk: HskStage;
}

/** Simulated listings (fictional company, illustrative pay bands). */
export const JOB_LISTINGS: JobListing[] = [
  {
    id: "trainee",
    zh: "零售运营培训生",
    en: "Retail Operations Trainee",
    vi: "Thực tập sinh vận hành bán lẻ",
    city: "广州 · 天河",
    salary: "6–8K · 13薪",
    tags: ["应届生可投", "五险一金", "带薪培训", "门店轮岗"],
    duties: ["协助门店日常运营", "商品陈列与库存检查", "服务顾客、处理简单投诉", "整理销售数据"],
    reqs: ["本科及以上", "沟通能力好", "能接受轮班", "会基本办公软件"],
    hsk: 3,
  },
  {
    id: "associate",
    zh: "导购员 / 店员",
    en: "Sales Associate",
    vi: "Nhân viên bán hàng",
    city: "广州 · 越秀",
    salary: "4.5–6K + 提成",
    tags: ["包午餐", "五险一金", "做五休二"],
    duties: ["接待顾客、介绍商品", "整理货架", "协助收银"],
    reqs: ["高中及以上", "热情有耐心", "能接受轮班"],
    hsk: 3,
  },
  {
    id: "cashier",
    zh: "收银员",
    en: "Cashier",
    vi: "Thu ngân",
    city: "佛山 · 禅城",
    salary: "4–5.5K",
    tags: ["五险一金", "排班灵活"],
    duties: ["收银结账", "核对价格与小票", "处理会员积分"],
    reqs: ["细心", "责任心强"],
    hsk: 3,
  },
  {
    id: "assistant_manager",
    zh: "门店副经理",
    en: "Assistant Store Manager",
    vi: "Phó cửa hàng trưởng",
    city: "深圳 · 南山",
    salary: "9–12K + 绩效",
    tags: ["五险一金", "年度体检", "晋升通道"],
    duties: ["带领班组完成销售目标", "排班与员工培训", "库存与损耗管理"],
    reqs: ["2年以上零售经验", "有带团队经验"],
    hsk: 6,
  },
  {
    id: "merch_assistant",
    zh: "商品助理",
    en: "Merchandising Assistant",
    vi: "Trợ lý ngành hàng",
    city: "广州 · 总部",
    salary: "7–9K",
    tags: ["双休", "五险一金"],
    duties: ["跟进商品上新与价格", "分析品类销售", "对接供应商"],
    reqs: ["本科", "熟练使用Excel"],
    hsk: 5,
  },
  {
    id: "ops_specialist",
    zh: "零售运营专员",
    en: "Retail Operations Specialist",
    vi: "Chuyên viên vận hành bán lẻ",
    city: "广州 · 总部",
    salary: "10–14K + 年终奖",
    tags: ["五险一金", "出差补贴"],
    duties: ["多门店经营数据分析", "推动门店改善项目", "制定运营标准"],
    reqs: ["3年以上相关经验", "数据分析能力强"],
    hsk: 7,
  },
];

/* ------------------------------------------------------------------ resume template */

export interface ResumeSection {
  id: "basic" | "education" | "experience" | "strengths" | "intention";
  zh: string;
  en: string;
  vi: string;
  /** Candidate-memory key this section reads. */
  key?: string;
}

export const RESUME_SECTIONS: ResumeSection[] = [
  { id: "basic", zh: "基本信息", en: "Personal details", vi: "Thông tin cá nhân" },
  { id: "intention", zh: "求职意向", en: "Target role", vi: "Vị trí mong muốn", key: "target" },
  { id: "education", zh: "教育背景", en: "Education", vi: "Học vấn", key: "education" },
  { id: "experience", zh: "实习经历", en: "Experience", vi: "Kinh nghiệm", key: "experience" },
  { id: "strengths", zh: "个人优势", en: "Strengths", vi: "Điểm mạnh", key: "strength" },
];

/** What each remembered value reads as on the resume card. */
export const CANDIDATE_LABEL: Record<string, Record<string, { zh: string; en: string; vi: string }>> = {
  target: {
    trainee: { zh: "零售运营培训生", en: "Retail Operations Trainee", vi: "Thực tập sinh vận hành bán lẻ" },
    associate_first: { zh: "导购员（后改投培训生）", en: "Sales Associate (then the trainee role)", vi: "Nhân viên bán hàng (sau đó chuyển sang thực tập sinh)" },
  },
  education: {
    marketing: { zh: "市场营销 本科", en: "BA in Marketing", vi: "Cử nhân Marketing" },
    business: { zh: "工商管理 本科", en: "BA in Business Administration", vi: "Cử nhân Quản trị kinh doanh" },
    chinese: { zh: "汉语言 本科（留学生）", en: "BA in Chinese (international student)", vi: "Cử nhân Hán ngữ (du học sinh)" },
  },
  experience: {
    parttime: { zh: "超市兼职收银、理货一年", en: "One year part-time at a supermarket (till, shelves)", vi: "Một năm làm thêm ở siêu thị (thu ngân, xếp hàng)" },
    internship: { zh: "电商公司数据实习三个月", en: "Three-month data internship at an e-commerce firm", vi: "Ba tháng thực tập dữ liệu ở công ty TMĐT" },
    project: { zh: "校园零售调研项目", en: "University retail research project", vi: "Dự án khảo sát bán lẻ ở trường" },
    store2y: { zh: "星禾门店两年（培训生→副店长）", en: "Two years in Xinghe stores (trainee → assistant manager)", vi: "Hai năm ở cửa hàng Tinh Hòa (thực tập sinh → phó cửa hàng trưởng)" },
    manager3y: { zh: "星禾门店三年，其中一年任店长", en: "Three years in Xinghe stores, one as store manager", vi: "Ba năm ở cửa hàng Tinh Hòa, một năm làm cửa hàng trưởng" },
  },
  strength: {
    responsible: { zh: "责任心强、做事认真", en: "Responsible and thorough", vi: "Có trách nhiệm, làm việc cẩn thận" },
    analytical: { zh: "细心，擅长数据分析", en: "Careful, good with data", vi: "Cẩn thận, giỏi phân tích dữ liệu" },
    friendly: { zh: "热情，善于和顾客沟通", en: "Warm, good with customers", vi: "Nhiệt tình, giỏi giao tiếp với khách" },
  },
  weakness: {
    speaking: { zh: "公开演讲还在练习", en: "Still practising public speaking", vi: "Vẫn đang luyện nói trước đám đông" },
    detail: { zh: "有时太追求细节", en: "Sometimes too focused on detail", vi: "Đôi khi quá cầu toàn chi tiết" },
    pace: { zh: "中文语速快时会听漏", en: "Misses things in fast Chinese", vi: "Hay nghe sót khi tiếng Trung nói nhanh" },
  },
  goal: {
    store_manager: { zh: "三到五年成为店长", en: "Store manager in 3–5 years", vi: "Trở thành cửa hàng trưởng trong 3–5 năm" },
    analyst: { zh: "做运营数据分析", en: "Operations analytics", vi: "Phân tích dữ liệu vận hành" },
    regional: { zh: "将来负责区域运营", en: "Regional operations one day", vi: "Sau này phụ trách vận hành khu vực" },
  },
  pref: {
    flexible: { zh: "可以灵活排班", en: "Flexible with shifts", vi: "Linh hoạt ca làm" },
    balance: { zh: "重视工作与生活平衡", en: "Values work-life balance", vi: "Coi trọng cân bằng công việc – cuộc sống" },
    shifts_ok: { zh: "能接受早晚班", en: "Fine with early and late shifts", vi: "Chấp nhận ca sáng và ca tối" },
  },
  salary: {
    market: { zh: "按市场水平", en: "In line with the market", vi: "Theo mặt bằng thị trường" },
    high: { zh: "期望偏高（需说明依据）", en: "Above the band (needs evidence)", vi: "Cao hơn khung (cần nêu căn cứ)" },
    flexible: { zh: "可以商量，更看重成长", en: "Negotiable; growth matters more", vi: "Có thể thương lượng, coi trọng phát triển" },
  },
  frontline: {
    limited: { zh: "门店一线经验有限", en: "Limited shop-floor experience", vi: "Ít kinh nghiệm tuyến đầu" },
  },
  claim: {
    overpromise: { zh: "曾承诺“三个月翻倍”", en: "Once promised to “double sales in 3 months”", vi: "Từng hứa “gấp đôi doanh số trong 3 tháng”" },
  },
  decision: {
    accept: { zh: "接受", en: "Accepted", vi: "Đã nhận" },
    confirm: { zh: "书面确认后接受", en: "Accepted after written confirmation", vi: "Nhận sau khi xác nhận bằng văn bản" },
    negotiate: { zh: "协商后接受", en: "Accepted after negotiating", vi: "Nhận sau khi thương lượng" },
  },
  language: {
    hsk: { zh: "汉语：HSK 备考中", en: "Chinese: preparing for HSK", vi: "Tiếng Trung: đang ôn HSK" },
  },
  city: { 广州: { zh: "广州", en: "Guangzhou", vi: "Quảng Châu" } },
};

export const candidateLabel = (key: string, value: string | undefined) => (value ? CANDIDATE_LABEL[key]?.[value] ?? { zh: value, en: value, vi: value } : null);

/* ------------------------------------------------------------------ store KPI datasets */

export interface StoreKpi {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** Monthly sales, 万元. */
  sales: number;
  /** Change vs last month, %. */
  salesMoM: number;
  traffic: number;
  conversion: number;
  basket: number;
  margin: number;
  turnover: number;
  complaints: number;
  staff: number;
}

/** Three branches for the HSK 5–9 case turns (fictional, illustrative numbers). */
export const STORE_KPIS: StoreKpi[] = [
  { id: "tianhe", zh: "天河商场店", en: "Tianhe mall store", vi: "Cửa hàng TTTM Thiên Hà", sales: 186, salesMoM: 4, traffic: 52000, conversion: 31, basket: 115, margin: 24, turnover: 9.2, complaints: 6, staff: 28 },
  { id: "panyu", zh: "番禺社区店", en: "Panyu community store", vi: "Cửa hàng khu dân cư Phiên Ngung", sales: 98, salesMoM: -14, traffic: 30500, conversion: 22, basket: 146, margin: 19, turnover: 5.1, complaints: 17, staff: 16 },
  { id: "zhujiang", zh: "珠江新城CBD店", en: "Zhujiang New Town CBD store", vi: "Cửa hàng CBD Châu Giang Tân Thành", sales: 131, salesMoM: -3, traffic: 61000, conversion: 18, basket: 118, margin: 27, turnover: 11.4, complaints: 9, staff: 18 },
];

export interface KpiMetric {
  key: keyof Omit<StoreKpi, "id" | "zh" | "en" | "vi">;
  zh: string;
  en: string;
  vi: string;
  unit: string;
  /** Higher is better (complaints: lower is better). */
  better: "high" | "low";
}

export const KPI_METRICS: KpiMetric[] = [
  { key: "sales", zh: "销售额", en: "Sales", vi: "Doanh số", unit: "万元", better: "high" },
  { key: "traffic", zh: "客流量", en: "Foot traffic", vi: "Lưu lượng khách", unit: "人次", better: "high" },
  { key: "conversion", zh: "转化率", en: "Conversion", vi: "Tỷ lệ chuyển đổi", unit: "%", better: "high" },
  { key: "basket", zh: "客单价", en: "Avg. basket", vi: "Giá trị đơn TB", unit: "元", better: "high" },
  { key: "margin", zh: "毛利率", en: "Gross margin", vi: "Biên LN gộp", unit: "%", better: "high" },
  { key: "turnover", zh: "库存周转率", en: "Stock turnover", vi: "Vòng quay tồn kho", unit: "次/年", better: "high" },
  { key: "complaints", zh: "投诉", en: "Complaints", vi: "Khiếu nại", unit: "件", better: "low" },
];

/** Category sales for the HSK 5 "read the report" turn (万元, illustrative). */
export const CATEGORY_SALES: Array<{ zh: string; en: string; vi: string; value: number }> = [
  { zh: "生鲜", en: "Fresh food", vi: "Đồ tươi sống", value: 41 },
  { zh: "零食饮料", en: "Snacks & drinks", vi: "Đồ ăn vặt & đồ uống", value: 28 },
  { zh: "日用品", en: "Household", vi: "Đồ gia dụng", value: 17 },
  { zh: "个护美妆", en: "Personal care", vi: "Chăm sóc cá nhân", value: 12 },
];

/* ------------------------------------------------------------------ offer sheets */

export interface OfferSheet {
  id: "trainee" | "store_manager" | "regional";
  /** HSK level whose negotiation turns use it. */
  level: HskStage;
  title: { zh: string; en: string; vi: string };
  rows: Array<{ zh: string; en: string; vi: string; value: string }>;
  /** A verbal offer is not a contract: the sheet says what still has to be signed. */
  status: { zh: string; en: string; vi: string };
}

export const OFFER_SHEETS: OfferSheet[] = [
  {
    id: "trainee",
    level: 6,
    title: { zh: "零售运营培训生 · 薪酬福利确认单", en: "Retail Operations Trainee · pay & benefits", vi: "Thực tập sinh vận hành · lương & phúc lợi" },
    rows: [
      { zh: "基本工资", en: "Base salary", vi: "Lương cơ bản", value: "6,500 元/月" },
      { zh: "试用期", en: "Probation", vi: "Thử việc", value: "3个月 · 工资100%" },
      { zh: "绩效奖金", en: "Performance bonus", vi: "Thưởng hiệu suất", value: "0–1,000 元/月（门店达标）" },
      { zh: "五险一金", en: "Social insurance & housing fund", vi: "Bảo hiểm & quỹ nhà ở", value: "按广州标准缴纳 · 公积金 7%" },
      { zh: "带薪年假", en: "Paid annual leave", vi: "Nghỉ phép có lương", value: "5天起" },
      { zh: "排班", en: "Shifts", vi: "Ca làm", value: "早班 8:00–16:30 / 晚班 13:30–22:00 · 做五休二" },
      { zh: "补贴", en: "Allowances", vi: "Phụ cấp", value: "餐补 20 元/天 · 夜班补贴" },
    ],
    status: { zh: "口头录用意向 · 以书面录用通知和劳动合同为准", en: "Verbal intention only · the written offer and contract decide", vi: "Mới là ý định miệng · thư mời và hợp đồng bằng văn bản mới là căn cứ" },
  },
  {
    id: "store_manager",
    level: 8,
    title: { zh: "门店店长（管理岗）· 初步录用方案", en: "Store Manager (management track) · first offer", vi: "Cửa hàng trưởng (quản lý) · phương án ban đầu" },
    rows: [
      { zh: "基本工资", en: "Base salary", vi: "Lương cơ bản", value: "12,000 元/月" },
      { zh: "试用期", en: "Probation", vi: "Thử việc", value: "3个月 · 工资100%" },
      { zh: "绩效奖金", en: "Performance bonus", vi: "Thưởng hiệu suất", value: "年薪的15%–30% · 门店KPI + 个人目标" },
      { zh: "五险一金", en: "Social insurance & housing fund", vi: "Bảo hiểm & quỹ nhà ở", value: "全额缴纳" },
      { zh: "带薪年假", en: "Paid annual leave", vi: "Nghỉ phép có lương", value: "10天" },
      { zh: "排班", en: "Shifts", vi: "Ca làm", value: "店长班 9:30–18:30 · 每月轮值4个周末" },
      { zh: "工作地点", en: "Location", vi: "Địa điểm", value: "广州 · 可能外派佛山" },
    ],
    status: { zh: "初步方案 · 待双方确认后发正式录用通知", en: "First proposal · formal offer after both sides agree", vi: "Phương án ban đầu · thư mời chính thức sau khi hai bên thống nhất" },
  },
  {
    id: "regional",
    level: 9,
    title: { zh: "区域运营副经理 · 正式录用通知", en: "Deputy Regional Operations Manager · formal offer", vi: "Phó quản lý vận hành khu vực · thư mời chính thức" },
    rows: [
      { zh: "汇报对象", en: "Reports to", vi: "Báo cáo cho", value: "区域运营总监 张总" },
      { zh: "管理范围", en: "Scope", vi: "Phạm vi", value: "广州、佛山 8 家门店" },
      { zh: "基本工资", en: "Base salary", vi: "Lương cơ bản", value: "22,000 元/月 × 13" },
      { zh: "试用期", en: "Probation", vi: "Thử việc", value: "3个月 · 工资不打折" },
      { zh: "绩效奖金", en: "Performance bonus", vi: "Thưởng hiệu suất", value: "区域KPI · 年度 0–5 个月" },
      { zh: "五险一金", en: "Social insurance & housing fund", vi: "Bảo hiểm & quỹ nhà ở", value: "全额缴纳 · 补充医疗" },
      { zh: "带薪年假", en: "Paid annual leave", vi: "Nghỉ phép có lương", value: "15天" },
      { zh: "排班", en: "Working hours", vi: "Giờ làm", value: "标准工时 · 节假日轮值 · 约每周出差两天" },
      { zh: "审批权限", en: "Sign-off", vi: "Quyền phê duyệt", value: "单店预算 5 万元以内" },
    ],
    status: { zh: "正式录用通知 · 签订劳动合同后生效", en: "Formal offer · takes effect once the contract is signed", vi: "Thư mời chính thức · có hiệu lực khi ký hợp đồng" },
  },
];

/* ------------------------------------------------------------------ candidate memory consequences */

/** What a remembered answer makes later interviewers do (each rule is a recall line in the levels). */
export interface ConsequenceRule {
  when: string;
  who: string;
  effect: { en: string; vi: string };
}

export const CONSEQUENCE_RULES: ConsequenceRule[] = [
  { when: "cand:strength=analytical", who: "陈主管 · 张总", effect: { en: "You said you're good with data: they ask for a data-backed example.", vi: "Bạn nói giỏi dữ liệu: họ yêu cầu ví dụ có số liệu." } },
  { when: "cand:frontline=limited", who: "陈主管 · 李店长", effect: { en: "You admitted little shop-floor experience: they check you'll rotate through stores.", vi: "Bạn thừa nhận ít kinh nghiệm tuyến đầu: họ hỏi bạn có chịu luân chuyển cửa hàng không." } },
  { when: "cand:salary=high", who: "林小姐 · 刘女士", effect: { en: "You asked above the band: HR asks what supports the number.", vi: "Bạn đề nghị cao hơn khung: nhân sự hỏi căn cứ cho con số đó." } },
  { when: "cand:claim=overpromise", who: "陈主管 · 张总", effect: { en: "You promised to double sales: the follow-up rounds test that claim against the data, years later too.", vi: "Bạn hứa gấp đôi doanh số: các vòng sau đối chiếu lời hứa với số liệu, cả nhiều năm sau." } },
  { when: "cand:pref=balance", who: "林小姐 · 刘女士", effect: { en: "You care about work-life balance: shifts, overtime and travel come up in the offer talks.", vi: "Bạn coi trọng cân bằng: ca làm, tăng ca và công tác được nêu khi bàn offer." } },
  { when: "cand:target=associate_first", who: "林小姐 · 王经理", effect: { en: "You first looked at the sales associate job: they ask why you switched.", vi: "Bạn từng xem vị trí bán hàng: họ hỏi vì sao bạn đổi." } },
  { when: "cand:weakness=pace", who: "王经理", effect: { en: "You named a weakness two years earlier: the management round asks how it holds up for a store manager.", vi: "Bạn từng nêu điểm yếu: vòng quản lý hỏi điểm đó giờ ra sao với vai trò cửa hàng trưởng." } },
  { when: "cand:goal=regional", who: "张总", effect: { en: "Your first interview named regional management as the goal: the final round asks how you walked that road.", vi: "Buổi phỏng vấn đầu bạn nêu mục tiêu quản lý khu vực: vòng cuối hỏi bạn đã đi con đường đó thế nào." } },
  { when: "cand:decision=confirm", who: "刘女士", effect: { en: "You wanted terms in writing before signing: HR confirms the contract now includes them.", vi: "Bạn muốn điều khoản có văn bản trước khi ký: nhân sự xác nhận hợp đồng đã ghi đủ." } },
];

/* ------------------------------------------------------------------ assessment */

/** Two tracks, judged separately. */
export const LANGUAGE_TRACK = ["listening", "speaking", "vocabulary", "grammar", "fluency", "naturalness", "pragmatics"] as const;
export const BUSINESS_TRACK = ["motivation", "experience", "problem_solving", "commercial", "customer", "analytical", "teamwork", "leadership", "professionalism"] as const;

export const TRACK_LABEL: Record<(typeof LANGUAGE_TRACK)[number] | (typeof BUSINESS_TRACK)[number], { zh: string; en: string; vi: string }> = {
  listening: { zh: "听力", en: "Listening", vi: "Nghe" },
  speaking: { zh: "口语", en: "Speaking", vi: "Nói" },
  vocabulary: { zh: "词汇", en: "Vocabulary", vi: "Từ vựng" },
  grammar: { zh: "语法", en: "Grammar", vi: "Ngữ pháp" },
  fluency: { zh: "流利度", en: "Fluency", vi: "Lưu loát" },
  naturalness: { zh: "自然度", en: "Naturalness", vi: "Tự nhiên" },
  pragmatics: { zh: "语用", en: "Pragmatics", vi: "Ngữ dụng" },
  motivation: { zh: "求职动机", en: "Motivation", vi: "Động lực" },
  experience: { zh: "相关经验", en: "Relevant experience", vi: "Kinh nghiệm liên quan" },
  problem_solving: { zh: "解决问题", en: "Problem-solving", vi: "Giải quyết vấn đề" },
  commercial: { zh: "商业意识", en: "Commercial awareness", vi: "Nhạy bén kinh doanh" },
  customer: { zh: "顾客导向", en: "Customer orientation", vi: "Hướng đến khách hàng" },
  analytical: { zh: "分析思维", en: "Analytical thinking", vi: "Tư duy phân tích" },
  teamwork: { zh: "团队合作", en: "Teamwork", vi: "Làm việc nhóm" },
  leadership: { zh: "领导潜力", en: "Leadership potential", vi: "Tiềm năng lãnh đạo" },
  professionalism: { zh: "职业素养", en: "Professionalism", vi: "Tác phong chuyên nghiệp" },
};

/** The educational scoring model (labelled as such in the UI: not any company's hiring formula). */
export const RUBRIC: Array<{ zh: string; en: string; vi: string; weight: number }> = [
  { zh: "中文沟通", en: "Chinese communication", vi: "Giao tiếp tiếng Trung", weight: 25 },
  { zh: "岗位知识", en: "Job knowledge", vi: "Kiến thức công việc", weight: 20 },
  { zh: "解决问题", en: "Problem-solving", vi: "Giải quyết vấn đề", weight: 20 },
  { zh: "商业理解", en: "Business understanding", vi: "Hiểu biết kinh doanh", weight: 15 },
  { zh: "行为能力", en: "Behavioural competencies", vi: "Năng lực hành vi", weight: 10 },
  { zh: "职业素养", en: "Professionalism", vi: "Tác phong chuyên nghiệp", weight: 10 },
];

export type MeterId = "listening" | "speaking" | "reading" | "vocab" | "confidence" | "business" | "retail" | "analysis" | "negotiation" | "leadership";

/** The ten progress meters, each fed by the scenes that train it. */
export const METERS: Array<{ id: MeterId; zh: string; en: string; vi: string }> = [
  { id: "listening", zh: "听力", en: "Listening", vi: "Nghe" },
  { id: "speaking", zh: "口语", en: "Speaking", vi: "Nói" },
  { id: "reading", zh: "阅读", en: "Reading", vi: "Đọc" },
  { id: "vocab", zh: "职场词汇", en: "Professional vocabulary", vi: "Từ vựng công sở" },
  { id: "confidence", zh: "面试信心", en: "Interview confidence", vi: "Tự tin phỏng vấn" },
  { id: "business", zh: "商务沟通", en: "Business communication", vi: "Giao tiếp kinh doanh" },
  { id: "retail", zh: "零售运营知识", en: "Retail operations knowledge", vi: "Kiến thức vận hành bán lẻ" },
  { id: "analysis", zh: "分析思维", en: "Analytical thinking", vi: "Tư duy phân tích" },
  { id: "negotiation", zh: "谈判", en: "Negotiation", vi: "Đàm phán" },
  { id: "leadership", zh: "领导力沟通", en: "Leadership communication", vi: "Giao tiếp lãnh đạo" },
];

/** Which meters a scene trains, from where it happens and who is speaking. */
export function metersFor(bg: RetailBackgroundId, npc: NpcId, level: HskStage): MeterId[] {
  const out = new Set<MeterId>(["listening", "speaking", "vocab"]);
  const env = sceneById(bg).env;
  if (env === "online" || bg === "rj_case_room") out.add("reading");
  if (bg === "rj_interview" || bg === "rj_boardroom" || bg === "rj_reception") out.add("confidence");
  if (npc === LIN || npc === LIU || npc === WANG || env === "online") out.add("business");
  if (env === "store" || npc === CHEN || npc === LI) out.add("retail");
  if (env === "assessment" || npc === ZHANG) out.add("analysis");
  if (env === "offer" || bg === "rj_hr_room") out.add("negotiation");
  if (level >= 7 || npc === ZHANG) out.add("leadership");
  return [...out];
}
