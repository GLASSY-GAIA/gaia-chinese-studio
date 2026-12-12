import type { Duo } from "@/data/story/author";
import { expandScenes, type ArcScenes } from "@/data/stories/guangdong/author";
import { GD_HSK3 } from "@/data/stories/guangdong/levels/hsk3";
import { GD_HSK4 } from "@/data/stories/guangdong/levels/hsk4";
import { GD_HSK5 } from "@/data/stories/guangdong/levels/hsk5";
import { GD_HSK6 } from "@/data/stories/guangdong/levels/hsk6";
import { GD_HSK7 } from "@/data/stories/guangdong/levels/hsk7";
import type { HskStage, StoryLevel } from "@/types/story";

/**
 * 《广东工厂参观记：从第一次拜访到国际采购合作》 Visiting a Chinese Factory in Guangdong: HSK 3–7,
 * 15 arcs, 84 scenes, two exchanges each, three paraphrase sets per exchange. Dialogue lives in
 * src/data/stories/guangdong/levels; world data (cast, scenes, sourcing ledger, widget data) in
 * ../stories/guangdong/world.ts, the reference tables in ./guangdongManufacturingCatalog.ts.
 */
export const GD_PREFIX = "gd-";

const SOURCES: Array<[HskStage, Duo, ArcScenes[]]> = [
  [3, ["第一次参观广东工厂 · My first factory visit (month 1)", "第一次参观广东工厂 · Lần đầu tham quan nhà máy Quảng Đông (tháng 1)"], GD_HSK3],
  [4, ["深入了解工厂运作与试订单 · How a factory works (months 2–3)", "深入了解工厂运作与试订单 · Hiểu cách nhà máy vận hành (tháng 2–3)"], GD_HSK4],
  [5, ["跟进正式生产订单与首次出货 · Managing a real production order (months 4–7)", "跟进正式生产订单与首次出货 · Quản lý đơn sản xuất thật (tháng 4–7)"], GD_HSK5],
  [6, ["供应商管理与复杂质量危机处理 · Managing suppliers and solving manufacturing problems (months 8–12)", "供应商管理与复杂质量危机处理 · Quản lý nhà cung cấp và xử lý sự cố sản xuất (tháng 8–12)"], GD_HSK6],
  [7, ["主导跨国新产品开发与战略合作项目 · Leading an international manufacturing project (months 13–18)", "主导跨国新产品开发与战略合作项目 · Dẫn dắt dự án sản xuất quốc tế (tháng 13–18)"], GD_HSK7],
];

let cache: StoryLevel[] | null = null;

/** The whole campaign (expanded once, then cached). */
export function guangdongFactoryCampaign(): StoryLevel[] {
  if (!cache) cache = SOURCES.filter(([, , arcs]) => arcs.length).map(([level, competency, arcs]) => expandScenes(level, competency, arcs, GD_PREFIX));
  return cache;
}
