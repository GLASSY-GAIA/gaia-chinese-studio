/**
 * Gaia World catalog (mirrors public.garden_catalog in supabase/seed.sql).
 * All sprites are original pixel art generated in ./sprites.ts.
 */

export type GardenEntityType = "tree" | "animal";

export type GardenCatalogId =
  | "sakura"
  | "oak"
  | "pine"
  | "tropical_palm"
  | "golden_flower"
  | "autumn_maple"
  | "mochi_cat"
  | "mimi_bunny"
  | "bobo_bear"
  | "pipi_duck";

export interface GardenCatalogEntry {
  id: GardenCatalogId;
  type: GardenEntityType;
  nameVi: string;
  nameEn: string;
  /** One-line flavour text (Vietnamese). */
  blurbVi: string;
}

export const GARDEN_CATALOG: GardenCatalogEntry[] = [
  { id: "sakura", type: "tree", nameVi: "Hoa anh đào", nameEn: "Sakura", blurbVi: "Nở hồng rực rỡ khi bạn nói đều mỗi ngày." },
  { id: "oak", type: "tree", nameVi: "Cây sồi", nameEn: "Oak", blurbVi: "Chậm mà chắc, tán rộng che cả khu vườn." },
  { id: "pine", type: "tree", nameVi: "Cây thông", nameEn: "Pine", blurbVi: "Xanh quanh năm, như chuỗi ngày luyện tập." },
  { id: "tropical_palm", type: "tree", nameVi: "Cây dừa", nameEn: "Tropical Palm", blurbVi: "Gió biển, lá dài và vài trái dừa." },
  { id: "golden_flower", type: "tree", nameVi: "Hoa vàng", nameEn: "Golden Flower", blurbVi: "Một khóm hoa vàng như nắng sớm." },
  { id: "autumn_maple", type: "tree", nameVi: "Phong mùa thu", nameEn: "Autumn Maple", blurbVi: "Lá cam đỏ, rơi nhẹ quanh gốc." },
  { id: "mochi_cat", type: "animal", nameVi: "Mèo Mochi", nameEn: "Mochi the Cat", blurbVi: "Mèo trắng tròn, thích nằm cạnh bàn học." },
  { id: "mimi_bunny", type: "animal", nameVi: "Thỏ Mimi", nameEn: "Mimi the Bunny", blurbVi: "Tai dài, nghe bạn nói từng thanh điệu." },
  { id: "bobo_bear", type: "animal", nameVi: "Gấu Bobo", nameEn: "Bobo the Bear", blurbVi: "Gấu nâu hiền lành, mê mật ong." },
  { id: "pipi_duck", type: "animal", nameVi: "Vịt Pipi", nameEn: "Pipi the Duck", blurbVi: "Vịt vàng nhỏ, kêu mỗi khi bạn đạt điểm cao." },
];

export const catalogEntry = (id: string) => GARDEN_CATALOG.find((c) => c.id === id);

/** Cumulative XP needed for stages 1–4 (Sprout/Egg, Sapling/Baby, Blossom/Young, Full/Special). */
export const STAGE_THRESHOLDS: readonly number[] = [100, 300, 600, 1000];
export const MAX_PROJECT_XP = 1000;

export type GardenStage = 0 | 1 | 2 | 3 | 4;

export function stageFor(xp: number): GardenStage {
  let s = 0;
  for (const t of STAGE_THRESHOLDS) if (xp >= t) s++;
  return s as GardenStage;
}

export const STAGE_NAME_VI: Record<GardenEntityType, Record<GardenStage, string>> = {
  tree: { 0: "Hạt giống", 1: "Mầm non", 2: "Cây con", 3: "Ra hoa", 4: "Cây trưởng thành" },
  animal: { 0: "Tổ ấm", 1: "Quả trứng", 2: "Em bé", 3: "Tuổi lớn", 4: "Tiến hoá đặc biệt" },
};

/** XP band of the current stage: [from, to). At stage 4 the band is complete. */
export function stageBand(xp: number): { stage: GardenStage; from: number; to: number; pct: number } {
  const stage = stageFor(xp);
  const from = stage === 0 ? 0 : STAGE_THRESHOLDS[stage - 1];
  const to = stage >= 4 ? MAX_PROJECT_XP : STAGE_THRESHOLDS[stage];
  const pct = stage >= 4 ? 100 : Math.round(((xp - from) / (to - from)) * 100);
  return { stage, from, to, pct };
}
