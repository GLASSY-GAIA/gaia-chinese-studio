import type { Glossary } from "@/data/story/author";
import type { GuangdongBackgroundId, HskStage, NpcId, SourcingProjectState } from "@/types/story";

/*
 * 《广东工厂参观记：从第一次拜访到国际采购合作》 · the world in one file.
 *
 * The learner plays 小林, a Vietnamese graduate at a trading and sourcing company in Ho Chi Minh City,
 * over 12–18 months and five HSK bands (3 → 7): from a first visit to 王总's household-appliance
 * factory in Dongguan to leading a co-developed fan and humidifier collection. Nine people speak to
 * 小林; ten scenes draw their clickable things inside their own rectangle on a 1200 × 675 stage.
 * The sourcing project (catalog → approved sample → trial order → scaled order, 8D, Foshan backup →
 * co-developed collection and partnership) is saved under gaia_zh_studio_guangdong_sourcing_state and
 * shows on the project board in the Ho Chi Minh City office. Factory names, prices, lots and
 * documents are illustrative teaching data.
 */

/* ------------------------------------------------------------------ cast */

export const CHEN = "gd_chen" as const;
export const AMING = "gd_aming" as const;
export const WANG = "gd_wang" as const;
export const LI = "gd_li" as const;
export const ZHANG = "gd_zhang" as const;
export const LIU = "gd_liu" as const;
export const ZHAO = "gd_zhao" as const;
export const HUANG = "gd_huang" as const;
export const LIN = "gd_lin" as const;

export type GuangdongRoleId = typeof CHEN | typeof AMING | typeof WANG | typeof LI | typeof ZHANG | typeof LIU | typeof ZHAO | typeof HUANG | typeof LIN;

export interface GuangdongRole {
  id: GuangdongRoleId;
  name: string;
  pinyin: string;
  title: { zh: string; en: string; vi: string };
  bio: { en: string; vi: string };
}

export const GUANGDONG_ROLES: GuangdongRole[] = [
  { id: CHEN, name: "陈经理", pinyin: "Chén jīnglǐ", title: { zh: "采购经理", en: "purchasing manager", vi: "trưởng phòng thu mua" }, bio: { en: "Purchasing manager at the Ho Chi Minh City trading company and 小林's mentor; leads every meeting at first, then hands 小林 the project.", vi: "Trưởng phòng thu mua ở công ty thương mại tại TP.HCM, người hướng dẫn 小林; lúc đầu dẫn mọi cuộc họp, sau giao hẳn dự án cho 小林." } },
  { id: AMING, name: "阿明", pinyin: "Ā Míng", title: { zh: "物流同事", en: "logistics colleague", vi: "đồng nghiệp logistics" }, bio: { en: "Vietnamese colleague in charge of freight, 清关 and import documents (商业发票, 装箱单).", vi: "Đồng nghiệp người Việt phụ trách vận chuyển, thông quan và chứng từ nhập khẩu." } },
  { id: WANG, name: "王总", pinyin: "Wáng zǒng", title: { zh: "工厂老板", en: "factory owner", vi: "chủ nhà máy" }, bio: { en: "Owner of the medium-sized household-appliance factory in Dongguan; from first supplier contact to strategic partner.", vi: "Chủ nhà máy đồ gia dụng cỡ vừa ở Đông Quản; từ nhà cung cấp mới quen thành đối tác chiến lược." } },
  { id: LI, name: "李工", pinyin: "Lǐ gōng", title: { zh: "工程师", en: "production engineer", vi: "kỹ sư sản xuất" }, bio: { en: "Production engineer: machinery, components, modifications, root causes and R&D feasibility.", vi: "Kỹ sư sản xuất: máy móc, linh kiện, chỉnh sửa kỹ thuật, nguyên nhân gốc và tính khả thi R&D." } },
  { id: ZHANG, name: "张主管", pinyin: "Zhāng zhǔguǎn", title: { zh: "生产主管", en: "production supervisor", vi: "quản đốc sản xuất" }, bio: { en: "Production supervisor: workshop tours, daily output (产能) and the production schedule (排产).", vi: "Quản đốc sản xuất: dẫn tham quan xưởng, công suất hằng ngày và lịch sản xuất." } },
  { id: LIU, name: "刘小姐", pinyin: "Liú xiǎojiě", title: { zh: "销售代表", en: "sales representative", vi: "đại diện bán hàng" }, bio: { en: "Factory sales representative: quotations (报价单), samples, catalogs and daily order follow-up.", vi: "Đại diện bán hàng của nhà máy: báo giá, hàng mẫu, catalogue và theo dõi đơn hằng ngày." } },
  { id: ZHAO, name: "赵经理", pinyin: "Zhào jīnglǐ", title: { zh: "质量经理", en: "quality manager", vi: "trưởng phòng chất lượng" }, bio: { en: "Quality control manager: 抽检 / 全检, isolating defects, corrective actions and the formal quality agreement.", vi: "Trưởng phòng QC: kiểm tra mẫu / toàn bộ, cách ly hàng lỗi, biện pháp khắc phục và thỏa thuận chất lượng." } },
  { id: HUANG, name: "黄师傅", pinyin: "Huáng shīfu", title: { zh: "技术员", en: "senior technician", vi: "kỹ thuật viên lâu năm" }, bio: { en: "Experienced technician who demonstrates 注塑, 冲压, 焊接, assembly and machine upkeep.", vi: "Kỹ thuật viên lâu năm, hướng dẫn ép nhựa, dập, hàn, lắp ráp và bảo trì máy." } },
  { id: LIN, name: "林总", pinyin: "Lín zǒng", title: { zh: "佛山工厂总经理", en: "Foshan factory manager", vi: "giám đốc nhà máy Phật Sơn" }, bio: { en: "Runs a second appliance factory in Foshan, evaluated at HSK 6 as a backup supplier.", vi: "Điều hành nhà máy đồ gia dụng thứ hai ở Phật Sơn, được đánh giá ở HSK 6 làm nhà cung cấp dự phòng." } },
];

export const roleById = (id: NpcId) => GUANGDONG_ROLES.find((r) => r.id === id);

/* ------------------------------------------------------------------ scenes & props */

export interface GuangdongProp {
  slot: string;
  word: string;
  pinyin?: string;
  en: string;
  vi: string;
  hsk: HskStage;
  /** x, y, w, h in stage units (viewBox 0 0 1200 675). */
  r: readonly [number, number, number, number];
}

export interface GuangdongScene {
  id: GuangdongBackgroundId;
  zh: string;
  en: string;
  vi: string;
  city: "胡志明市" | "广州" | "东莞" | "佛山" | "深圳";
  light: "day" | "indoor" | "industrial" | "lab" | "hall";
  props: GuangdongProp[];
}

export const STAGE_W = 1200;
export const STAGE_H = 675;

const p = (slot: string, word: string, en: string, vi: string, hsk: HskStage, r: readonly [number, number, number, number], pinyin?: string): GuangdongProp => ({ slot, word, en, vi, hsk, r, ...(pinyin ? { pinyin } : {}) });

/*
 * Every scene keeps its props left of x 780 (the NPC stands at x 800–1120), between the HUD band
 * (y ≥ 92) and the dialogue (y ≤ 530). Things on a table or a line sit with their foot on its top.
 */
export const GUANGDONG_SCENES: GuangdongScene[] = [
  {
    id: "hcmc_trading_office",
    zh: "胡志明市贸易公司办公室",
    en: "Trading office in Ho Chi Minh City",
    vi: "Văn phòng công ty thương mại ở TP.HCM",
    city: "胡志明市",
    light: "day",
    props: [
      p("window", "窗户", "window over Ho Chi Minh City", "cửa sổ nhìn ra TP.HCM", 3, [40, 104, 200, 160]),
      p("board", "项目看板", "sourcing project board", "bảng tiến độ dự án", 6, [262, 104, 230, 150], "xiàngmù kànbǎn"),
      p("map", "地图", "route map Vietnam–Guangdong", "bản đồ Việt Nam – Quảng Đông", 3, [512, 104, 150, 110]),
      p("plant", "植物", "potted plant", "chậu cây", 4, [40, 312, 70, 168]),
      p("laptop", "笔记本电脑", "laptop", "máy tính xách tay", 4, [300, 262, 110, 62]),
      p("catalog", "产品目录", "product catalog", "catalogue sản phẩm", 5, [428, 300, 84, 24], "chǎnpǐn mùlù"),
      p("passport", "护照", "passport", "hộ chiếu", 3, [528, 304, 40, 20]),
      p("sample", "样品", "fan sample", "quạt mẫu", 5, [588, 234, 74, 90]),
      p("desk", "办公桌", "office desk", "bàn làm việc", 5, [280, 324, 400, 166], "bàngōngzhuō"),
      p("chair", "椅子", "office chair", "ghế văn phòng", 1, [136, 330, 120, 160]),
      p("suitcase", "行李箱", "suitcase", "vali", 4, [700, 376, 70, 114], "xínglixiāng"),
    ],
  },
  {
    id: "guangzhou_airport_hsr",
    zh: "广州白云机场·高铁站",
    en: "Guangzhou Baiyun Airport & high-speed rail",
    vi: "Sân bay Bạch Vân Quảng Châu & ga tàu cao tốc",
    city: "广州",
    light: "hall",
    props: [
      p("board", "航班信息", "flight information board", "bảng thông tin chuyến bay", 4, [40, 100, 230, 110], "hángbān xìnxī"),
      p("hsr", "高铁", "high-speed rail sign", "biển tàu cao tốc", 4, [290, 100, 170, 54], "gāotiě"),
      p("taxi", "出租车", "taxi rank sign", "biển bến taxi", 1, [480, 100, 170, 54]),
      p("window", "窗户", "glass wall with a plane outside", "vách kính nhìn ra máy bay", 3, [290, 168, 360, 130]),
      p("machine", "自动售票机", "ticket machine", "máy bán vé tự động", 5, [40, 250, 110, 214], "zìdòng shòupiàojī"),
      p("gate", "检票口", "ticket gate", "cửa soát vé", 5, [170, 330, 300, 134], "jiǎnpiàokǒu"),
      p("suitcase", "行李箱", "suitcase", "vali", 4, [500, 368, 72, 112], "xínglixiāng"),
      p("bench", "椅子", "waiting seats", "ghế chờ", 1, [592, 374, 180, 96]),
    ],
  },
  {
    id: "dongguan_business_hotel",
    zh: "东莞商务酒店大堂",
    en: "Business hotel lobby, Dongguan",
    vi: "Sảnh khách sạn công vụ, Đông Quản",
    city: "东莞",
    light: "indoor",
    props: [
      p("sign", "酒店", "hotel", "khách sạn", 2, [40, 96, 220, 54]),
      p("wifi", "无线网络", "Wi-Fi notice", "thông báo wifi", 5, [280, 104, 150, 76], "wúxiàn wǎngluò"),
      p("breakfast", "早餐", "breakfast board", "bảng bữa sáng", 2, [460, 104, 180, 110]),
      p("monitor", "电脑", "front-desk computer", "máy tính lễ tân", 1, [170, 270, 90, 70]),
      p("card", "房卡", "key card", "thẻ phòng", 6, [80, 322, 50, 18], "fángkǎ"),
      p("counter", "前台", "front desk", "quầy lễ tân", 5, [40, 340, 400, 130], "qiántái"),
      p("sofa", "沙发", "lobby sofa", "ghế sofa sảnh", 4, [470, 350, 240, 120]),
      p("suitcase", "行李箱", "suitcase", "vali", 4, [716, 376, 58, 100], "xínglixiāng"),
    ],
  },
  {
    id: "dongguan_factory_showroom",
    zh: "东莞家电工厂展厅",
    en: "Showroom of the Dongguan appliance factory",
    vi: "Phòng trưng bày nhà máy đồ gia dụng Đông Quản",
    city: "东莞",
    light: "indoor",
    props: [
      p("sign", "展厅", "showroom", "phòng trưng bày", 5, [40, 96, 240, 54], "zhǎntīng"),
      p("certs", "证书", "certificates on the wall", "giấy chứng nhận trên tường", 5, [300, 104, 180, 100]),
      p("shelf", "展示架", "display shelf", "kệ trưng bày", 6, [30, 170, 240, 290], "zhǎnshìjià"),
      p("fan", "电风扇", "electric fan", "quạt điện", 4, [306, 264, 70, 96]),
      p("lamp", "台灯", "desk lamp", "đèn bàn", 4, [394, 280, 58, 80]),
      p("kettle", "电水壶", "electric kettle", "ấm đun nước điện", 5, [470, 296, 58, 64], "diànshuǐhú"),
      p("humidifier", "加湿器", "humidifier", "máy tạo ẩm", 6, [546, 292, 50, 68], "jiāshīqì"),
      p("catalog", "产品目录", "product catalog", "catalogue sản phẩm", 5, [612, 336, 80, 24], "chǎnpǐn mùlù"),
      p("table", "展示台", "display table", "bàn trưng bày", 6, [290, 360, 470, 110]),
    ],
  },
  {
    id: "dongguan_assembly_workshop",
    zh: "东莞工厂组装车间",
    en: "Assembly workshop, Dongguan factory",
    vi: "Xưởng lắp ráp, nhà máy Đông Quản",
    city: "东莞",
    light: "industrial",
    props: [
      p("banner", "安全第一", "'Safety first' banner", "băng rôn 'An toàn là trên hết'", 4, [40, 96, 250, 50], "ānquán dì yī"),
      p("kanban", "生产看板", "production board", "bảng sản xuất", 6, [310, 100, 210, 110], "shēngchǎn kànbǎn"),
      p("motor", "电机", "motor", "động cơ", 5, [70, 312, 56, 48], "diànjī"),
      p("blades", "风扇叶片", "fan blades", "cánh quạt", 6, [146, 296, 80, 64], "fēngshàn yèpiàn"),
      p("housing", "外壳", "fan housing", "vỏ quạt", 5, [246, 294, 76, 66], "wàiké"),
      p("base", "底座", "fan base", "đế quạt", 6, [342, 326, 84, 34], "dǐzuò"),
      p("panel", "控制面板", "control panel", "bảng điều khiển", 6, [446, 322, 70, 38], "kòngzhì miànbǎn"),
      p("line", "生产线", "assembly line", "dây chuyền sản xuất", 5, [30, 360, 540, 110], "shēngchǎnxiàn"),
      p("machine", "注塑机", "injection-moulding machine", "máy ép nhựa", 7, [590, 220, 186, 250], "zhùsùjī"),
      p("aisle", "安全通道", "marked safety walkway", "lối đi an toàn", 6, [80, 486, 460, 36], "ānquán tōngdào"),
    ],
  },
  {
    id: "dongguan_qc_testing_lab",
    zh: "东莞工厂质检室",
    en: "QC & testing lab, Dongguan factory",
    vi: "Phòng kiểm tra chất lượng, nhà máy Đông Quản",
    city: "东莞",
    light: "lab",
    props: [
      p("sign", "检测室", "testing lab", "phòng kiểm tra", 6, [40, 96, 220, 54], "jiǎncèshì"),
      p("chart", "检验标准", "inspection standards chart", "bảng tiêu chuẩn kiểm tra", 6, [280, 104, 180, 110], "jiǎnyàn biāozhǔn"),
      p("sample", "样品", "fan sample under test", "quạt mẫu đang thử", 5, [56, 248, 80, 92]),
      p("tester", "测试仪", "electrical safety tester", "máy kiểm tra an toàn điện", 6, [156, 284, 90, 56], "cèshìyí"),
      p("report", "质检报告", "QC report", "báo cáo kiểm tra chất lượng", 6, [262, 318, 84, 22], "zhìjiǎn bàogào"),
      p("meter", "分贝仪", "sound-level meter", "máy đo độ ồn", 7, [362, 288, 40, 52], "fēnbèiyí"),
      p("bench", "工作台", "test bench", "bàn thử nghiệm", 5, [30, 340, 430, 120], "gōngzuòtái"),
      p("bin", "不合格品", "red bin for rejects", "thùng đỏ đựng hàng không đạt", 6, [480, 392, 80, 76], "bù hégé pǐn"),
      p("rack", "样品架", "sample rack", "giá để hàng mẫu", 6, [580, 168, 190, 290], "yàngpǐnjià"),
    ],
  },
  {
    id: "dongguan_warehouse_loading",
    zh: "东莞工厂仓库与装卸区",
    en: "Warehouse & loading bay, Dongguan factory",
    vi: "Kho hàng & khu bốc xếp, nhà máy Đông Quản",
    city: "东莞",
    light: "industrial",
    props: [
      p("sign", "仓库", "warehouse", "kho hàng", 4, [40, 96, 200, 54]),
      p("list", "装箱单", "packing list on the board", "phiếu đóng gói trên bảng", 6, [260, 104, 120, 120], "zhuāngxiāngdān"),
      p("racks", "货架", "pallet racks", "giá kệ hàng", 5, [30, 170, 230, 290]),
      p("cartons", "纸箱", "stack of cartons", "chồng thùng carton", 5, [280, 336, 130, 128], "zhǐxiāng"),
      p("forklift", "叉车", "forklift", "xe nâng", 6, [424, 326, 124, 138], "chāchē"),
      p("container", "集装箱", "shipping container", "container", 6, [560, 154, 216, 310], "jízhuāngxiāng"),
    ],
  },
  {
    id: "dongguan_conference_room",
    zh: "东莞工厂会议室",
    en: "Conference room, Dongguan factory",
    vi: "Phòng họp, nhà máy Đông Quản",
    city: "东莞",
    light: "indoor",
    props: [
      p("window", "窗户", "window over the industrial park", "cửa sổ nhìn ra khu công nghiệp", 3, [40, 100, 240, 170]),
      p("screen", "屏幕", "presentation screen", "màn hình trình chiếu", 5, [300, 100, 260, 150]),
      p("clock", "钟", "wall clock", "đồng hồ treo tường", 3, [590, 110, 70, 70]),
      p("quote", "报价单", "quotation sheet", "bảng báo giá", 5, [96, 332, 92, 18], "bàojiàdān"),
      p("contract", "合同", "contract", "hợp đồng", 5, [206, 332, 92, 18]),
      p("tea", "茶杯", "tea cup", "tách trà", 3, [318, 318, 36, 32]),
      p("sample", "样品", "fan sample", "quạt mẫu", 5, [374, 262, 72, 88]),
      p("laptop", "笔记本电脑", "laptop", "máy tính xách tay", 4, [466, 290, 110, 60]),
      p("table", "会议桌", "conference table", "bàn họp", 6, [60, 350, 600, 130], "huìyìzhuō"),
      p("plant", "植物", "potted plant", "chậu cây", 4, [690, 312, 80, 168]),
    ],
  },
  {
    id: "foshan_alternative_factory",
    zh: "佛山林总的工厂",
    en: "Lin Zong's factory in Foshan",
    vi: "Nhà máy của tổng giám đốc Lâm ở Phật Sơn",
    city: "佛山",
    light: "industrial",
    props: [
      p("sign", "佛山工厂", "Foshan factory sign", "biển nhà máy Phật Sơn", 4, [40, 96, 240, 54], "Fóshān gōngchǎng"),
      p("certs", "质量体系", "quality-system certificates", "chứng nhận hệ thống chất lượng", 7, [300, 104, 170, 100], "zhìliàng tǐxì"),
      p("robot", "机械臂", "robotic arm", "cánh tay robot", 7, [40, 220, 150, 240], "jīxièbì"),
      p("fan", "电风扇", "electric fan", "quạt điện", 4, [236, 270, 64, 90]),
      p("purifier", "空气净化器", "air purifier", "máy lọc không khí", 6, [320, 282, 62, 78], "kōngqì jìnghuàqì"),
      p("cartons", "纸箱", "carton", "thùng carton", 5, [404, 306, 84, 54], "zhǐxiāng"),
      p("line", "自动化生产线", "automated production line", "dây chuyền tự động", 7, [210, 360, 380, 110], "zìdònghuà shēngchǎnxiàn"),
      p("press", "冲压机", "stamping press", "máy dập", 7, [610, 200, 166, 270], "chōngyājī"),
    ],
  },
  {
    id: "shenzhen_rd_electronics_hub",
    zh: "深圳电子研发中心",
    en: "Electronics R&D hub, Shenzhen",
    vi: "Trung tâm R&D điện tử, Thâm Quyến",
    city: "深圳",
    light: "lab",
    props: [
      p("window", "窗户", "window over Shenzhen", "cửa sổ nhìn ra Thâm Quyến", 3, [40, 100, 250, 170]),
      p("drawing", "技术图纸", "technical drawing on screen", "bản vẽ kỹ thuật trên màn hình", 7, [310, 100, 220, 130], "jìshù túzhǐ"),
      p("pcb", "电路板", "circuit board", "bảng mạch", 6, [64, 316, 92, 24], "diànlùbǎn"),
      p("parts", "元器件", "tray of electronic components", "khay linh kiện điện tử", 7, [172, 304, 84, 36], "yuánqìjiàn"),
      p("prototype", "样机", "humidifier prototype", "máy mẫu máy tạo ẩm", 7, [276, 246, 76, 94], "yàngjī"),
      p("microscope", "显微镜", "microscope", "kính hiển vi", 6, [372, 262, 60, 78], "xiǎnwēijìng"),
      p("printer", "3D打印机", "3D printer", "máy in 3D", 6, [450, 250, 110, 90], "3D dǎyìnjī"),
      p("bench", "工作台", "lab bench", "bàn thí nghiệm", 5, [40, 340, 560, 120], "gōngzuòtái"),
      p("cabinet", "零件柜", "parts cabinet", "tủ linh kiện", 6, [620, 180, 150, 280], "língjiànguì"),
    ],
  },
  {
    id: "guangzhou_canton_fair",
    zh: "广交会展馆",
    en: "Canton Fair pavilion, Guangzhou",
    vi: "Nhà triển lãm Hội chợ Quảng Châu",
    city: "广州",
    light: "hall",
    props: [
      p("banner", "广交会", "Canton Fair banner", "băng rôn Hội chợ Quảng Châu", 7, [40, 96, 300, 56], "Guǎngjiāohuì"),
      p("booth", "展位", "booth number", "số gian hàng", 7, [360, 104, 160, 56], "zhǎnwèi"),
      p("poster", "海报", "product poster", "áp phích sản phẩm", 5, [560, 110, 200, 150]),
      p("shelf", "展示架", "booth display wall", "kệ trưng bày gian hàng", 6, [30, 170, 230, 290], "zhǎnshìjià"),
      p("brochure", "宣传册", "brochures", "tờ giới thiệu", 6, [300, 320, 72, 30], "xuānchuáncè"),
      p("humidifier", "加湿器", "humidifier", "máy tạo ẩm", 6, [392, 280, 56, 70], "jiāshīqì"),
      p("counter", "接待台", "reception counter", "quầy tiếp đón", 6, [280, 350, 260, 110], "jiēdàitái"),
      p("purifier", "空气净化器", "air purifier", "máy lọc không khí", 6, [566, 336, 80, 136], "kōngqì jìnghuàqì"),
    ],
  },
];

export const sceneById = (id: GuangdongBackgroundId) => GUANGDONG_SCENES.find((s) => s.id === id)!;
export const isGuangdongScene = (id: string): id is GuangdongBackgroundId => GUANGDONG_SCENES.some((s) => s.id === id);

/** Stage slots in percent (the shared HOTSPOT_SLOTS shape). */
export const GUANGDONG_SLOTS: Record<GuangdongBackgroundId, Record<string, { x: number; y: number; w: number; h: number }>> = Object.fromEntries(
  GUANGDONG_SCENES.map((s) => [
    s.id,
    Object.fromEntries(s.props.map((pr) => [pr.slot, { x: +((pr.r[0] / STAGE_W) * 100).toFixed(2), y: +((pr.r[1] / STAGE_H) * 100).toFixed(2), w: +((pr.r[2] / STAGE_W) * 100).toFixed(2), h: +((pr.r[3] / STAGE_H) * 100).toFixed(2) }])),
  ]),
) as Record<GuangdongBackgroundId, Record<string, { x: number; y: number; w: number; h: number }>>;

export const GUANGDONG_GLOSSARY: Glossary = Object.fromEntries(
  GUANGDONG_SCENES.flatMap((s) => s.props.map((pr) => [pr.word, (pr.pinyin ? [pr.en, pr.vi, pr.hsk, pr.pinyin] : [pr.en, pr.vi, pr.hsk]) as Glossary[string]])),
);

/** Hotspot specs for a scene: H("dongguan_assembly_workshop", "motor") → ["motor:电机"]. */
export function H(bg: GuangdongBackgroundId, ...slots: string[]): string[] {
  const scene = sceneById(bg);
  return slots.map((slot) => {
    const pr = scene.props.find((x) => x.slot === slot);
    if (!pr) throw new Error(`guangdong scene ${bg} has no prop "${slot}"`);
    return `${slot}:${pr.word}`;
  });
}

/* ------------------------------------------------------------------ the sourcing project over 18 months */

const ev = (level: number, arc: number, e: number) => `gd-hsk${level}-arc${arc}-e${e}`;

export interface SourcingMilestone {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** Reached once this event is finished. */
  after: string;
  level: HskStage;
}

/** The project's milestones, in story order (the brief's order & relationship milestones). */
export const SOURCING_MILESTONES: SourcingMilestone[] = [
  { id: "catalog", zh: "工厂资料和产品笔记", en: "Factory brochure & first catalog notes", vi: "Tài liệu nhà máy & ghi chú catalogue đầu tiên", after: ev(3, 3, 5), level: 3 },
  { id: "sample_approved", zh: "改版样品通过", en: "Revised fan sample approved (longer cord, firm buttons)", vi: "Mẫu quạt chỉnh sửa được duyệt (dây dài hơn, nút chắc)", after: ev(4, 3, 4), level: 4 },
  { id: "trial_order", zh: "试订单下单", en: "Trial order placed", vi: "Đặt đơn hàng thử", after: ev(5, 1, 1), level: 5 },
  { id: "trial_delivered", zh: "试订单到货越南", en: "Trial order inspected, cleared and delivered to Vietnam", vi: "Đơn thử được kiểm, thông quan và giao tới Việt Nam", after: ev(5, 3, 6), level: 5 },
  { id: "second_order", zh: "第二批扩大订单", en: "Scaled second order signed", vi: "Ký đơn thứ hai quy mô lớn hơn", after: ev(6, 1, 6), level: 6 },
  { id: "noise_8d", zh: "电机噪音8D整改完成", en: "Motor-noise 8D containment closed", vi: "Hoàn tất khắc phục 8D lỗi ồn động cơ", after: ev(6, 2, 6), level: 6 },
  { id: "foshan_backup", zh: "佛山备选供应商合格", en: "Foshan factory qualified as backup supplier", vi: "Nhà máy Phật Sơn đạt chuẩn nhà cung cấp dự phòng", after: ev(6, 3, 5), level: 6 },
  { id: "codeveloped", zh: "风扇和加湿器新品定型", en: "New compact fan & humidifier collection signed off", vi: "Bộ sưu tập quạt & máy tạo ẩm mới được chốt thiết kế", after: ev(7, 1, 6), level: 7 },
  { id: "partnership", zh: "战略合作协议签订", en: "Strategic partnership & quality agreement signed", vi: "Ký thỏa thuận đối tác chiến lược & chất lượng", after: ev(7, 2, 6), level: 7 },
  { id: "phased", zh: "分批发货解决缺料", en: "Component shortage solved with phased shipments", vi: "Giải quyết thiếu linh kiện bằng giao hàng nhiều đợt", after: ev(7, 3, 4), level: 7 },
  { id: "delivered", zh: "新品最终交付", en: "Final delivery & project review", vi: "Giao hàng cuối & tổng kết dự án", after: ev(7, 3, 7), level: 7 },
];

/** The compact appliances sourced for Vietnamese city apartments. */
export const PRODUCT_LINE = ["电风扇", "台灯", "电热水壶", "加湿器", "空气净化器", "吸尘器", "收纳用品", "厨房小家电"] as const;

const key = (id: string) => {
  const m = /hsk(\d)-arc(\d+)-e(\d+)/.exec(id);
  return m ? Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3]) : -1;
};
/** Play order of two story event ids (follow-up turn ids "-t2" sort with their scene). */
export const eventOrder = (a: string, b: string) => key(a) - key(b);

/** Milestones reached before an event is played (deterministic: the story so far). */
export function milestonesBefore(eventId: string | null | undefined): SourcingMilestone[] {
  const k = eventId ? key(eventId) : -1;
  return SOURCING_MILESTONES.filter((m) => key(m.after) < k);
}

/** What the office desk holds while an event is played: the approved fan sample, later the humidifier prototype. */
export function officeSampleAt(eventId: string | null | undefined): "none" | "fan" | "humidifier" {
  const k = eventId ? key(eventId) : -1;
  if (k > key(ev(7, 1, 4))) return "humidifier";
  if (k >= key(ev(4, 3, 5))) return "fan";
  return "none";
}

export const SOURCING_STORAGE_KEY = "gaia_zh_studio_guangdong_sourcing_state";

/** The state saved when an event is finished. */
export function sourcingStateAfter(eventId: string): SourcingProjectState {
  const k = key(eventId);
  const milestones = SOURCING_MILESTONES.filter((m) => key(m.after) <= k).map((m) => m.id);
  return {
    productLine: [...PRODUCT_LINE],
    milestones,
    suppliers: milestones.includes("foshan_backup") ? ["dongguan", "foshan"] : k >= key(ev(3, 2, 2)) ? ["dongguan"] : [],
    lastEventId: eventId,
    updatedAt: Date.now(),
  };
}

export function saveSourcingState(eventId: string): void {
  if (typeof window === "undefined" || !/^gd-/.test(eventId)) return;
  try {
    const prev = loadSourcingState();
    // Replaying an earlier scene never undoes a milestone the project has already reached.
    if (prev?.lastEventId && eventOrder(prev.lastEventId, eventId) > 0) return;
    window.localStorage.setItem(SOURCING_STORAGE_KEY, JSON.stringify(sourcingStateAfter(eventId)));
  } catch {
    /* storage full or blocked: the board is still drawn from the story position */
  }
}

export function loadSourcingState(): SourcingProjectState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SOURCING_STORAGE_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as SourcingProjectState;
    return Array.isArray(v.milestones) ? v : null;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ numbers read aloud */

const DIG = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];

/** An integer in Chinese words, the way prices and quantities are said: 300 → 三百, 162000 → 十六万二千, 2 → 两 (as a count). */
export function zhNum(n: number, count = false): string {
  if (!Number.isFinite(n)) return String(n);
  if (n < 0) return `负${zhNum(-n)}`;
  if (!Number.isInteger(n)) {
    const [i, d] = String(n).split(".");
    return `${zhNum(Number(i))}点${d.split("").map((c) => DIG[Number(c)]).join("")}`;
  }
  if (n === 2 && count) return "两";
  if (n < 10) return DIG[n];
  const small = (v: number): string => {
    // 1–9999
    const units = ["千", "百", "十", ""];
    const ds = String(v).padStart(4, "0").split("").map(Number);
    let out = "";
    let zero = false;
    ds.forEach((d, i) => {
      if (d === 0) {
        if (out) zero = true;
        return;
      }
      if (zero) out += "零";
      zero = false;
      out += DIG[d] + units[i];
    });
    return out;
  };
  if (n < 10000) {
    const s = small(n);
    return s.startsWith("一十") ? s.slice(1) : s;
  }
  const wan = Math.floor(n / 10000);
  const rest = n % 10000;
  const head = wan < 20 && wan >= 10 ? small(wan).replace(/^一十/, "十") : small(wan);
  return `${head}万${rest ? (rest < 1000 ? "零" : "") + small(rest) : ""}`;
}

/* ------------------------------------------------------------------ widget data */

/** The compact desk fan sourced for Vietnamese apartments (fictional model). */
export const FAN_MODEL = { code: "GD-F12", zh: "十二寸小型台式电风扇", en: "12-inch compact desk fan", vi: "Quạt bàn mini 12 inch" } as const;

export interface FanPart {
  id: string;
  zh: string;
  pinyin: string;
  en: string;
  vi: string;
  /** What the part decides, said by 李工. */
  role: { zh: string; en: string; vi: string };
}

export const FAN_PARTS: FanPart[] = [
  { id: "motor", zh: "电机", pinyin: "diànjī", en: "motor", vi: "động cơ", role: { zh: "决定风力、噪音和耐用", en: "decides airflow, noise and durability", vi: "quyết định sức gió, độ ồn và độ bền" } },
  { id: "blades", zh: "风扇叶片", pinyin: "fēngshàn yèpiàn", en: "fan blades", vi: "cánh quạt", role: { zh: "影响风量", en: "affect air volume", vi: "ảnh hưởng lưu lượng gió" } },
  { id: "housing", zh: "外壳", pinyin: "wàiké", en: "housing", vi: "vỏ", role: { zh: "保护电机，决定外观", en: "protects the motor and sets the look", vi: "bảo vệ động cơ, quyết định ngoại hình" } },
  { id: "base", zh: "底座", pinyin: "dǐzuò", en: "base", vi: "đế", role: { zh: "让风扇站稳", en: "keeps the fan stable", vi: "giữ quạt đứng vững" } },
  { id: "panel", zh: "控制面板", pinyin: "kòngzhì miànbǎn", en: "control panel", vi: "bảng điều khiển", role: { zh: "按钮和档位", en: "buttons and speed settings", vi: "nút bấm và các số" } },
  { id: "cord", zh: "电源线", pinyin: "diànyuánxiàn", en: "power cord", vi: "dây nguồn", role: { zh: "长度要符合越南客户的要求", en: "length must suit Vietnamese customers", vi: "độ dài phải hợp yêu cầu khách Việt" } },
];

/** The four parts 黄师傅 assembles on the line, in order. */
export const ASSEMBLY_ORDER = ["base", "motor", "blades", "housing"] as const;

/** The cord and the buttons, sample by sample: the cord is checked against 1.8 m; buttons by press test. */
export const SAMPLES = {
  first: { cordM: 1.2, buttonsFirm: true },
  revised: { cordM: 1.8, buttonsFirm: false, loose: ["二档", "定时"] },
  second: { cordM: 1.8, buttonsFirm: true },
  requiredCordM: 1.8,
} as const;

export interface PriceTier {
  qty: number;
  price: number;
  zh: string;
  en: string;
  vi: string;
}

/** 刘小姐's 报价单 for GD-F12, colour box included, FOB Shenzhen (simulated). Standard 起订量 is 1000. */
export const PRICE_TIERS: PriceTier[] = [
  { qty: 300, price: 65, zh: "试订单", en: "trial order", vi: "đơn thử" },
  { qty: 1000, price: 58, zh: "标准起订量", en: "standard MOQ", vi: "số lượng tối thiểu chuẩn" },
  { qty: 3000, price: 54, zh: "批量价", en: "volume price", vi: "giá số lượng lớn" },
  { qty: 5000, price: 52, zh: "大批量价", en: "large-volume price", vi: "giá số lượng rất lớn" },
];
export const STANDARD_MOQ = 1000;

/** 定金 / 尾款 options for the trial order contract. */
export const DEPOSIT_OPTIONS = [30, 50, 100] as const;

export interface GanttTask {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** Planned start and length in days. */
  start: number;
  days: number;
  /** Needs the motors to have arrived. */
  needsMotor?: boolean;
}

/** 张主管's schedule for the 300-unit trial order (days from the purchase order). */
export const GANTT_TASKS: GanttTask[] = [
  { id: "material", zh: "物料准备", en: "Materials", vi: "Chuẩn bị vật tư", start: 0, days: 10 },
  { id: "assembly", zh: "组装", en: "Assembly", vi: "Lắp ráp", start: 10, days: 7, needsMotor: true },
  { id: "testing", zh: "测试", en: "Testing", vi: "Kiểm thử", start: 17, days: 3, needsMotor: true },
  { id: "packing", zh: "包装", en: "Packaging", vi: "Đóng gói", start: 20, days: 3 },
  { id: "inspection", zh: "出货检验", en: "Pre-shipment inspection", vi: "Kiểm hàng trước khi xuất", start: 23, days: 2 },
];

export interface ScheduleFix {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** Days the delivery slips. */
  delay: number;
  /** Skips a quality step: never acceptable. */
  risky?: boolean;
}

/** HSK 5: the motor batch is seven days late. */
export const SHORTAGE_FIXES: ScheduleFix[] = [
  { id: "wait", zh: "等电机到了再全部开始", en: "Wait for the motors, then start everything", vi: "Đợi động cơ về rồi mới bắt đầu tất cả", delay: 7 },
  { id: "resequence", zh: "先装外壳和底座、印包装，电机一到马上总装", en: "Pre-assemble housings and bases and print packaging now; final assembly the day the motors land", vi: "Lắp vỏ và đế, in bao bì trước; động cơ về là lắp tổng ngay", delay: 2 },
  { id: "skip", zh: "跳过测试，直接包装", en: "Skip testing and pack straight away", vi: "Bỏ qua kiểm thử, đóng gói luôn", delay: 0, risky: true },
];

/** HSK 7: two substitute control chips while the original is short. */
export const SUBSTITUTES = [
  { id: "a", zh: "A款芯片", en: "Chip A", vi: "Chip A", note: { zh: "便宜，马上有货，但是没做过验证", en: "cheap and in stock, never validated", vi: "rẻ, có hàng ngay, nhưng chưa kiểm chứng" }, validated: false, days: 0 },
  { id: "b", zh: "B款芯片", en: "Chip B", vi: "Chip B", note: { zh: "贵一点，实验室验证要五天，参数完全兼容", en: "a bit dearer, 5-day lab validation, fully compatible", vi: "đắt hơn chút, kiểm định 5 ngày, tương thích hoàn toàn" }, validated: true, days: 5 },
] as const;

export interface MotorLot {
  id: string;
  /** Noise at 1 m on top speed, dB (limit 48). */
  db: number;
  /** Finished fans in the warehouse built with this lot. */
  stock: number;
  /** Customer complaints traced to this lot. */
  complaints: number;
}

export const NOISE_LIMIT_DB = 48;
export const MOTOR_LOTS: MotorLot[] = [
  { id: "M-0812", db: 44, stock: 0, complaints: 0 },
  { id: "M-0815", db: 52, stock: 700, complaints: 9 },
  { id: "M-0819", db: 51, stock: 500, complaints: 6 },
  { id: "M-0822", db: 43, stock: 900, complaints: 0 },
];

export const ROOT_CAUSES = [
  { id: "operator", zh: "工人装配不规范", en: "Operators assembling carelessly", vi: "Công nhân lắp ráp không đúng chuẩn" },
  { id: "incoming", zh: "电机来料批次不稳定，来料检验没测噪音", en: "Unstable incoming motor lots; incoming inspection never tested noise", vi: "Lô động cơ đầu vào không ổn định; kiểm tra đầu vào không đo độ ồn" },
  { id: "shipping", zh: "海运途中受潮", en: "Damp during sea freight", vi: "Bị ẩm khi vận chuyển đường biển" },
  { id: "design", zh: "风扇设计有问题", en: "A design fault", vi: "Lỗi thiết kế quạt" },
] as const;

export interface SupplierScore {
  id: "dongguan" | "foshan";
  zh: string;
  boss: string;
  price: number;
  /** Packaging billed on top, yuan per unit. */
  packaging: number;
  yieldPct: number;
  /** Scores out of 10. */
  scores: { price: number; quality: number; capacity: number; delivery: number };
  service: { zh: string; en: string; vi: string };
}

export const SUPPLIERS: SupplierScore[] = [
  { id: "dongguan", zh: "东莞工厂", boss: "王总", price: 54, packaging: 0, yieldPct: 98.5, scores: { price: 7, quality: 9, capacity: 8, delivery: 9 }, service: { zh: "包装含在单价里，售后一年，工程师随时到场", en: "packaging included, 1-year after-sales, engineer on call", vi: "giá đã gồm bao bì, hậu mãi 1 năm, kỹ sư hỗ trợ tại chỗ" } },
  { id: "foshan", zh: "佛山工厂", boss: "林总", price: 50, packaging: 2.5, yieldPct: 96.8, scores: { price: 9, quality: 7, capacity: 9, delivery: 7 }, service: { zh: "包装另算，售后只能远程", en: "packaging billed extra, remote after-sales only", vi: "bao bì tính riêng, hậu mãi chỉ từ xa" } },
];

/** The weights 小林 reports to 陈经理 (sum 100). */
export const SCORE_WEIGHTS = { price: 30, quality: 30, capacity: 20, delivery: 20 } as const;
export const CRITERIA = [
  { id: "price", zh: "价格", en: "price", vi: "giá" },
  { id: "quality", zh: "质量", en: "quality", vi: "chất lượng" },
  { id: "capacity", zh: "产能", en: "capacity", vi: "công suất" },
  { id: "delivery", zh: "交付", en: "delivery", vi: "giao hàng" },
] as const;

export function weightedScore(s: SupplierScore, w: Record<"price" | "quality" | "capacity" | "delivery", number> = SCORE_WEIGHTS): number {
  const total = w.price + w.quality + w.capacity + w.delivery;
  return Math.round(((s.scores.price * w.price + s.scores.quality * w.quality + s.scores.capacity * w.capacity + s.scores.delivery * w.delivery) / total) * 10) / 10;
}

export interface TradeDoc {
  id: string;
  zh: string;
  en: string;
  vi: string;
  /** What the document says for the trial shipment. */
  says: string;
  /** Whether it matches the order (the learner finds the one that does not). */
  ok: boolean;
}

/** The trial shipment: 300 fans, 6 per carton = 50 cartons, FOB Shenzhen, HS 8414.51, Form E (China–ASEAN). */
export const TRIAL_SHIPMENT = { qty: 300, perCarton: 6, cartons: 50, term: "FOB", port: "深圳", hs: "8414.51" } as const;

export const TRADE_DOCS: TradeDoc[] = [
  { id: "invoice", zh: "商业发票", en: "commercial invoice", vi: "hóa đơn thương mại", says: "GD-F12 × 300台，FOB深圳，单价65元", ok: true },
  { id: "packing", zh: "装箱单", en: "packing list", vi: "phiếu đóng gói", says: "49箱 × 6台 = 294台", ok: false },
  { id: "bl", zh: "提单", en: "bill of lading", vi: "vận đơn", says: "深圳 → 胡志明市，50箱", ok: true },
  { id: "origin", zh: "原产地证书", en: "certificate of origin (Form E)", vi: "giấy chứng nhận xuất xứ (Form E)", says: "中国—东盟 Form E", ok: true },
  { id: "hs", zh: "海关编码", en: "HS code", vi: "mã HS", says: "8414.51 台扇", ok: true },
];

export const INCOTERMS = [
  { id: "EXW", zh: "工厂交货", en: "Ex Works: we collect at the factory", vi: "Giao tại xưởng: mình tự lấy hàng ở nhà máy" },
  { id: "FOB", zh: "船上交货", en: "Free On Board: the factory loads it at Shenzhen port", vi: "Giao lên tàu: nhà máy giao hàng lên tàu ở cảng Thâm Quyến" },
  { id: "CIF", zh: "成本、保险费加运费", en: "Cost, Insurance & Freight to Ho Chi Minh City", vi: "Giá, bảo hiểm và cước tới TP.HCM" },
] as const;

/** HSK 7: shipping the new collection while chips are short. */
export const SPLIT_PLANS = [
  { id: "one", zh: "等齐了一次发", en: "Wait and ship everything at once", vi: "Đợi đủ rồi giao một lần", batches: 1, weeksLate: 4, freight: 0 },
  { id: "two", zh: "分两批：先发百分之六十，三周后发百分之四十", en: "Two batches: 60% now, 40% in three weeks", vi: "Hai đợt: 60% bây giờ, 40% sau ba tuần", batches: 2, weeksLate: 0, freight: 6000 },
  { id: "three", zh: "分三批，每周发一批", en: "Three batches, one a week", vi: "Ba đợt, mỗi tuần một đợt", batches: 3, weeksLate: 0, freight: 14000 },
] as const;
