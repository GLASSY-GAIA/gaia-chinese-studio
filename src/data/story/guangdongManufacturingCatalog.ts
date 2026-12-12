/*
 * 《广东工厂参观记》 reference library: the five factory & manufacturing word tables, Guangdong's
 * industrial cities, the five business expression groups and the four lifecycles the campaign
 * walks through. Dialogue, widgets and scene hotspots draw on these; tests check they are taught.
 */

export interface RefWord {
  zh: string;
  en: string;
  vi: string;
}

const w = (zh: string, en: string, vi: string): RefWord => ({ zh, en, vi });

export type FactoryRefCategory = "areas" | "people" | "processes" | "components" | "quality";

export const MANUFACTURING_CATALOG: Record<FactoryRefCategory, { zh: string; en: string; vi: string; items: RefWord[] }> = {
  areas: {
    zh: "工厂区域",
    en: "Factory areas",
    vi: "Khu vực nhà máy",
    items: [w("工厂", "factory", "nhà máy"), w("厂房", "factory building", "nhà xưởng"), w("车间", "workshop", "phân xưởng"), w("生产线", "production line", "dây chuyền sản xuất"), w("仓库", "warehouse", "kho"), w("原材料区", "raw-material area", "khu nguyên liệu"), w("样品室", "sample room", "phòng hàng mẫu"), w("检测室", "testing lab", "phòng kiểm tra"), w("质检部门", "QC department", "bộ phận QC"), w("研发部门", "R&D department", "bộ phận R&D"), w("会议室", "meeting room", "phòng họp"), w("办公室", "office", "văn phòng"), w("装卸区", "loading bay", "khu bốc xếp")],
  },
  people: {
    zh: "人员与职位",
    en: "People & job titles",
    vi: "Con người & chức danh",
    items: [w("厂长", "factory director", "giám đốc xưởng"), w("老板", "boss", "ông chủ"), w("总经理", "general manager", "tổng giám đốc"), w("生产主管", "production supervisor", "quản đốc sản xuất"), w("采购经理", "purchasing manager", "trưởng phòng thu mua"), w("销售代表", "sales representative", "đại diện bán hàng"), w("工程师", "engineer", "kỹ sư"), w("技术员", "technician", "kỹ thuật viên"), w("质检员", "QC inspector", "nhân viên QC"), w("操作员", "operator", "công nhân vận hành"), w("仓库管理员", "warehouse keeper", "thủ kho"), w("供应商", "supplier", "nhà cung cấp"), w("客户", "customer", "khách hàng"), w("采购员", "buyer", "nhân viên thu mua"), w("项目负责人", "project lead", "người phụ trách dự án")],
  },
  processes: {
    zh: "生产流程",
    en: "Manufacturing processes",
    vi: "Quy trình sản xuất",
    items: [w("生产", "produce", "sản xuất"), w("加工", "process", "gia công"), w("组装", "assemble", "lắp ráp"), w("安装", "install", "lắp đặt"), w("焊接", "weld / solder", "hàn"), w("注塑", "injection-mould", "ép nhựa"), w("冲压", "stamp", "dập"), w("切割", "cut", "cắt"), w("打磨", "polish", "mài"), w("包装", "pack", "đóng gói"), w("检验", "inspect", "kiểm tra"), w("测试", "test", "thử nghiệm"), w("入库", "put into stock", "nhập kho"), w("出库", "take out of stock", "xuất kho"), w("装货", "load", "bốc hàng"), w("发货", "ship", "gửi hàng"), w("返工", "rework", "làm lại"), w("维修", "repair", "sửa chữa")],
  },
  components: {
    zh: "产品零部件",
    en: "Product components",
    vi: "Linh kiện sản phẩm",
    items: [w("电机", "motor", "động cơ"), w("电源线", "power cord", "dây nguồn"), w("控制面板", "control panel", "bảng điều khiển"), w("开关", "switch", "công tắc"), w("外壳", "housing", "vỏ"), w("底座", "base", "đế"), w("风扇叶片", "fan blade", "cánh quạt"), w("螺丝", "screw", "ốc vít"), w("电路板", "circuit board", "bảng mạch"), w("电池", "battery", "pin"), w("滤网", "filter", "lưới lọc"), w("包装材料", "packaging material", "vật liệu đóng gói"), w("零部件", "parts and components", "linh kiện"), w("配件", "accessory", "phụ kiện")],
  },
  quality: {
    zh: "生产与质量术语",
    en: "Manufacturing & quality terms",
    vi: "Thuật ngữ sản xuất & chất lượng",
    items: [w("产品规格", "product specification", "quy cách sản phẩm"), w("样品", "sample", "hàng mẫu"), w("样机", "prototype", "máy mẫu"), w("生产能力", "production capacity", "năng lực sản xuất"), w("生产周期", "production lead time", "chu kỳ sản xuất"), w("交货期", "delivery time", "thời hạn giao hàng"), w("起订量", "minimum order quantity", "số lượng đặt tối thiểu"), w("批量生产", "mass production", "sản xuất hàng loạt"), w("质量标准", "quality standard", "tiêu chuẩn chất lượng"), w("抽检", "sampling inspection", "kiểm tra xác suất"), w("全检", "100% inspection", "kiểm tra toàn bộ"), w("合格品", "conforming product", "hàng đạt"), w("不合格品", "non-conforming product", "hàng không đạt"), w("次品", "defective product", "hàng lỗi"), w("缺陷", "defect", "khuyết tật"), w("故障", "fault", "sự cố"), w("返工率", "rework rate", "tỷ lệ làm lại"), w("良品率", "yield", "tỷ lệ hàng tốt"), w("质量控制", "quality control", "kiểm soát chất lượng"), w("质量保证", "quality assurance", "đảm bảo chất lượng"), w("根本原因", "root cause", "nguyên nhân gốc"), w("整改措施", "corrective action", "biện pháp khắc phục"), w("预防措施", "preventive action", "biện pháp phòng ngừa")],
  },
};

/** Guangdong's industrial cities (and the Canton Fair) as the story uses them. */
export const GUANGDONG_CITIES = [
  { zh: "东莞", pinyin: "Dōngguǎn", en: "Dongguan: appliance assembly, component supply chains, industrial parks and 王总's factory", vi: "Đông Quản: lắp ráp đồ gia dụng, chuỗi linh kiện, khu công nghiệp và nhà máy của 王总" },
  { zh: "深圳", pinyin: "Shēnzhèn", en: "Shenzhen: electronics and PCB control-board R&D, product development", vi: "Thâm Quyến: R&D điện tử, bảng mạch điều khiển, phát triển sản phẩm" },
  { zh: "广州", pinyin: "Guǎngzhōu", en: "Guangzhou: Baiyun Airport, the high-speed rail hub, trading companies and the Canton Fair (广交会)", vi: "Quảng Châu: sân bay Bạch Vân, đầu mối tàu cao tốc, công ty thương mại và Hội chợ Quảng Châu" },
  { zh: "佛山", pinyin: "Fóshān", en: "Foshan: household appliances and home products (林总's factory)", vi: "Phật Sơn: đồ gia dụng và đồ dùng gia đình (nhà máy của 林总)" },
  { zh: "中山", pinyin: "Zhōngshān", en: "Zhongshan: lighting (台灯) and electrical accessories", vi: "Trung Sơn: đèn chiếu sáng và phụ kiện điện" },
] as const;

export const CANTON_FAIR = { zh: "中国进出口商品交易会", short: "广交会", en: "China Import and Export Fair (Canton Fair)", vi: "Hội chợ Xuất nhập khẩu Trung Quốc (Hội chợ Quảng Châu)" } as const;

/** The five business expression groups. */
export const BUSINESS_EXPRESSIONS: Record<"introduce" | "operations" | "prices" | "quality" | "problems", { en: string; vi: string; lines: string[] }> = {
  introduce: { en: "Introducing a company", vi: "Giới thiệu công ty", lines: ["我们公司主要从事……", "我们来自越南。", "我们主要采购家用电器。", "很高兴认识您。", "希望以后有机会合作。", "这是我们的产品需求。", "我们想了解一下贵公司的生产能力。"] },
  operations: { en: "Asking about factory operations", vi: "Hỏi về hoạt động nhà máy", lines: ["请问工厂主要生产什么产品？", "你们的生产能力怎么样？", "这个产品的生产周期是多久？", "每天大概可以生产多少件？", "这个零件是自己生产的吗？", "你们使用什么质量标准？", "可以带我们参观一下生产车间吗？"] },
  prices: { en: "Discussing prices & orders", vi: "Bàn về giá & đơn hàng", lines: ["可以给我们一份报价单吗？", "最低起订量是多少？", "如果订单量增加，价格可以优惠吗？", "这个价格包含包装费吗？", "样品需要另外收费吗？", "交货期大概是多久？", "我们希望先下一笔试订单。"] },
  quality: { en: "Discussing product quality", vi: "Bàn về chất lượng sản phẩm", lines: ["这个产品符合我们的要求吗？", "可以提供产品测试报告吗？", "这里发现了一些问题。", "这个零件需要重新检查。", "能不能先确认一下质量标准？", "出货前需要进行质量检验。", "我们希望减少不良品的数量。"] },
  problems: { en: "Handling business problems", vi: "Xử lý vấn đề kinh doanh", lines: ["这个问题可能会影响交货期。", "我们需要尽快找到解决方案。", "请问问题的根本原因是什么？", "能否提供一份整改报告？", "我们需要重新确认生产计划。", "希望双方能够尽快达成一致。"] },
};

/** The four lifecycles the story walks through. */
export const LIFECYCLES = {
  visit: ["预约参观", "入口登记", "接待介绍", "参观展厅", "安全说明", "参观车间", "参观仓库", "交流需求", "合影告别", "后续跟进"],
  order: ["产品需求", "询价", "报价单", "样品", "样品确认", "试订单", "合同与付款", "排产", "物料准备", "生产跟进", "中期检验", "出货检验", "报关", "国际运输", "到货验收"],
  trade: ["EXW 工厂交货", "FOB 船上交货", "CIF 成本、保险费加运费", "商业发票", "装箱单", "提单", "报关单", "原产地证书", "海关编码", "货运代理"],
  qc: ["HSK 3–4：外观与样品检查", "HSK 5：抽样检验与检查记录", "HSK 6：根本原因与批次追溯", "HSK 7：质量协议与质量指标"],
} as const;
