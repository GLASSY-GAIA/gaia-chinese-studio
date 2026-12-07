/**
 * Gaia World catalog (mirrors public.garden_catalog in supabase/seed.sql).
 * All sprites are original pixel art generated in ./sprites.ts.
 */

export type GardenEntityType = "tree" | "animal";

export type GardenCatalogId =
  // Trees & flowers
  | "sakura"
  | "oak"
  | "pine"
  | "tropical_palm"
  | "golden_flower"
  | "autumn_maple"
  | "rose"
  | "sunflower"
  | "lily"
  | "cactus"
  | "lotus"
  | "bamboo"
  // Companions
  | "mochi_cat"
  | "mimi_bunny"
  | "bobo_bear"
  | "pipi_duck"
  | "luna_unicorn"
  | "milo_dog"
  | "hatde_hamster"
  | "bongbong_fish"
  | "chip_bird"
  | "tihon_mouse"
  | "gomuc_beaver"
  | "songnho_otter"
  | "xanh_dolphin"
  | "maytrang_whale"
  | "perry_platypus"
  | "leo_sealion";

export interface GardenCatalogEntry {
  id: GardenCatalogId;
  type: GardenEntityType;
  nameVi: string;
  nameEn: string;
  /** One-line flavour text (Vietnamese). */
  blurbVi: string;
  /** Lifetime XP needed before it can be chosen in "Chọn dự án mới". */
  unlockXp: number;
}

/** The 4 unlock tiers (by lifetime speaking XP). */
export const UNLOCK_TIERS = [
  { tier: 1, name: "Khởi đầu", from: 0 },
  { tier: 2, name: "Tinh tế", from: 60 },
  { tier: 3, name: "Quý hiếm", from: 180 },
  { tier: 4, name: "Huyền thoại", from: 420 },
] as const;
export const tierFor = (unlockXp: number) => [...UNLOCK_TIERS].reverse().find((t) => unlockXp >= t.from)!;

const UNLOCK_XP: Record<GardenCatalogId, number> = {
  // Trees & flowers
  pine: 0,
  sakura: 0,
  lily: 0,
  oak: 60,
  golden_flower: 80,
  sunflower: 100,
  cactus: 120,
  bamboo: 180,
  rose: 220,
  autumn_maple: 270,
  tropical_palm: 320,
  lotus: 420,
  // Companions
  milo_dog: 0,
  mimi_bunny: 0,
  pipi_duck: 0,
  mochi_cat: 60,
  hatde_hamster: 80,
  chip_bird: 100,
  bongbong_fish: 100,
  tihon_mouse: 120,
  songnho_otter: 180,
  gomuc_beaver: 220,
  bobo_bear: 270,
  perry_platypus: 320,
  xanh_dolphin: 420,
  leo_sealion: 480,
  maytrang_whale: 560,
  luna_unicorn: 650,
};

export const isUnlocked = (c: Pick<GardenCatalogEntry, "unlockXp">, lifetimeXp: number) => lifetimeXp >= c.unlockXp;

const CATALOG_BASE: Array<Omit<GardenCatalogEntry, "unlockXp">> = [
  { id: "sakura", type: "tree", nameVi: "Hoa Anh Đào", nameEn: "Sakura", blurbVi: "Nở hồng rực rỡ khi bạn nói đều mỗi ngày." },
  { id: "oak", type: "tree", nameVi: "Cây Sồi", nameEn: "Oak", blurbVi: "Chậm mà chắc, tán rộng che cả khu vườn." },
  { id: "pine", type: "tree", nameVi: "Cây Thông", nameEn: "Pine", blurbVi: "Xanh quanh năm, như chuỗi ngày luyện tập." },
  { id: "tropical_palm", type: "tree", nameVi: "Cây Dừa Nhiệt Đới", nameEn: "Tropical Palm", blurbVi: "Gió biển, lá dài và vài trái dừa." },
  { id: "golden_flower", type: "tree", nameVi: "Cây Hoa Vàng", nameEn: "Golden Flower", blurbVi: "Một khóm hoa vàng như nắng sớm." },
  { id: "autumn_maple", type: "tree", nameVi: "Phong Lá Đỏ", nameEn: "Autumn Maple", blurbVi: "Lá cam đỏ, rơi nhẹ quanh gốc." },
  { id: "rose", type: "tree", nameVi: "Hoa Hồng Nhung", nameEn: "Rose", blurbVi: "Đỏ thắm, thơm dịu, nở theo từng câu bạn nói." },
  { id: "sunflower", type: "tree", nameVi: "Hoa Hướng Dương", nameEn: "Sunflower", blurbVi: "Luôn quay về phía mặt trời, như bạn hướng về mục tiêu." },
  { id: "lily", type: "tree", nameVi: "Hoa Ly Trắng", nameEn: "Lily", blurbVi: "Trắng tinh, thanh khiết, thơm cả góc vườn." },
  { id: "cactus", type: "tree", nameVi: "Xương Rồng Sa Mạc", nameEn: "Cactus", blurbVi: "Kiên nhẫn, ít nước mà vẫn nở hoa hồng." },
  { id: "lotus", type: "tree", nameVi: "Hoa Sen Hồng", nameEn: "Lotus", blurbVi: "Nở trên mặt hồ nhỏ giữa vườn." },
  { id: "bamboo", type: "tree", nameVi: "Trúc Xanh Thanh Nhã", nameEn: "Bamboo", blurbVi: "Thẳng và mềm, lớn nhanh khi bạn luyện đều." },
  { id: "mochi_cat", type: "animal", nameVi: "Mèo Mochi", nameEn: "Mochi the Cat", blurbVi: "Mèo trắng tròn, thích nằm cạnh bàn học." },
  { id: "mimi_bunny", type: "animal", nameVi: "Thỏ Mimi", nameEn: "Mimi the Bunny", blurbVi: "Tai dài, nghe bạn nói từng thanh điệu." },
  { id: "bobo_bear", type: "animal", nameVi: "Gấu Bobo", nameEn: "Bobo the Bear", blurbVi: "Gấu nâu hiền lành, mê mật ong." },
  { id: "pipi_duck", type: "animal", nameVi: "Vịt Pipi", nameEn: "Pipi the Duck", blurbVi: "Vịt vàng nhỏ, kêu mỗi khi bạn đạt điểm cao." },
  { id: "luna_unicorn", type: "animal", nameVi: "Kỳ lân Luna", nameEn: "Luna the Unicorn", blurbVi: "Bờm tím lấp lánh, sừng vàng như ánh trăng." },
  { id: "milo_dog", type: "animal", nameVi: "Cún con Milo", nameEn: "Milo the Dog", blurbVi: "Tai cụp, đuôi vẫy mỗi khi bạn mở bài mới." },
  { id: "hatde_hamster", type: "animal", nameVi: "Chuột Hamster Hạt Dẻ", nameEn: "Chestnut the Hamster", blurbVi: "Hai má phồng, giấu hạt cho những ngày bận." },
  { id: "bongbong_fish", type: "animal", nameVi: "Cá vàng Bong Bóng", nameEn: "Bubbles the Goldfish", blurbVi: "Thổi bong bóng theo nhịp câu bạn đọc." },
  { id: "chip_bird", type: "animal", nameVi: "Chim sẻ Chíp", nameEn: "Chip the Sparrow", blurbVi: "Hót ríu rít mỗi sáng bạn luyện nói." },
  { id: "tihon_mouse", type: "animal", nameVi: "Chuột nhắt Tí Hon", nameEn: "Tiny the Mouse", blurbVi: "Bé xíu, tai tròn, nghe rất kỹ." },
  { id: "gomuc_beaver", type: "animal", nameVi: "Hải ly Gỗ Mục", nameEn: "Driftwood the Beaver", blurbVi: "Chăm chỉ xây đập, từng khúc gỗ một." },
  { id: "songnho_otter", type: "animal", nameVi: "Rái cá Sóng Nhỏ", nameEn: "Ripple the Otter", blurbVi: "Nổi ngửa trên mặt nước, ôm viên sỏi yêu thích." },
  { id: "xanh_dolphin", type: "animal", nameVi: "Cá heo Xanh", nameEn: "Blue the Dolphin", blurbVi: "Nhảy khỏi mặt nước khi bạn đạt điểm cao." },
  { id: "maytrang_whale", type: "animal", nameVi: "Cá voi Mây Trắng", nameEn: "Cloud the Whale", blurbVi: "To lớn, hiền hoà, phun nước thành mây." },
  { id: "perry_platypus", type: "animal", nameVi: "Thú mỏ vịt Perry", nameEn: "Perry the Platypus", blurbVi: "Mỏ vịt, đuôi hải ly, luôn làm bạn bất ngờ." },
  { id: "leo_sealion", type: "animal", nameVi: "Sư tử biển Leo", nameEn: "Leo the Sea Lion", blurbVi: "Vỗ vây tán thưởng mỗi câu bạn nói tròn vành." },
];

export const GARDEN_CATALOG: GardenCatalogEntry[] = CATALOG_BASE.map((c) => ({ ...c, unlockXp: UNLOCK_XP[c.id] }));

export const catalogEntry = (id: string) => GARDEN_CATALOG.find((c) => c.id === id);

/**
 * Growth curve: 4 visible stages at 0 → 40 → 120 → 250 XP (full evolution at 250).
 * Sprite stages (0–4) per step: trees Hạt giống 0 · Mầm 1 · Cây non 2 · Trưởng thành rực rỡ 4;
 * animals Trứng 0 · Con non 2 · Trưởng thành 3 · Tiến hóa rực rỡ 4.
 */
export const MAX_PROJECT_XP = 250;
const STEPS: Record<GardenEntityType, Array<{ xp: number; stage: GardenStage }>> = {
  tree: [
    { xp: 40, stage: 1 },
    { xp: 120, stage: 2 },
    { xp: 250, stage: 4 },
  ],
  animal: [
    { xp: 40, stage: 2 },
    { xp: 120, stage: 3 },
    { xp: 250, stage: 4 },
  ],
};
/** XP milestones after the starting stage: 40, 120, 250. */
export const STAGE_THRESHOLDS: readonly number[] = STEPS.tree.map((s) => s.xp);

export type GardenStage = 0 | 1 | 2 | 3 | 4;

/** Sprite stage for an XP total (see the curve above). */
export function stageFor(xp: number, type: GardenEntityType = "tree"): GardenStage {
  let s: GardenStage = 0;
  for (const step of STEPS[type]) if (xp >= step.xp) s = step.stage;
  return s;
}

/** The XP milestones a project type goes through after its starting stage. */
export const stageSteps = (type: GardenEntityType): Array<{ xp: number; stage: GardenStage }> => STEPS[type];

export const STAGE_NAME_VI: Record<GardenEntityType, Record<GardenStage, string>> = {
  tree: { 0: "Hạt giống", 1: "Mầm", 2: "Cây non", 3: "Cây non", 4: "Trưởng thành rực rỡ" },
  animal: { 0: "Trứng", 1: "Trứng", 2: "Con non", 3: "Trưởng thành", 4: "Tiến hóa rực rỡ" },
};

/** XP band of the current stage: [from, to) and the stage that comes next. At full evolution the band is complete. */
export function stageBand(xp: number, type: GardenEntityType = "tree"): { stage: GardenStage; next: GardenStage; from: number; to: number; pct: number } {
  const steps = STEPS[type];
  const stage = stageFor(xp, type);
  const idx = steps.filter((st) => xp >= st.xp).length; // steps reached
  const done = idx >= steps.length;
  const from = idx === 0 ? 0 : steps[idx - 1].xp;
  const to = done ? MAX_PROJECT_XP : steps[idx].xp;
  const next = done ? 4 : steps[idx].stage;
  const pct = done ? 100 : Math.round(((xp - from) / (to - from)) * 100);
  return { stage, next, from, to, pct };
}
