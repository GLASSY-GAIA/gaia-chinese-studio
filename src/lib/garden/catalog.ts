import { L } from "@/i18n/messages";
/**
 * Gaia World catalog: 20 plants + 20 companions (mirrors public.garden_catalog in supabase/seed.sql).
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
  | "lantern_persimmon"
  | "moon_magnolia"
  | "matcha_terrace"
  | "starfruit_tree"
  | "hydrangea_bush"
  | "weeping_willow"
  | "pomegranate_tree"
  | "fern_hollow"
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
  | "leo_sealion"
  | "kitsune_fox"
  | "porcelain_crane"
  | "teacup_tortoise"
  | "starlight_tanuki";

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
  { tier: 1, name: L("Khởi đầu", "Starter"), from: 0 },
  { tier: 2, name: L("Tinh tế", "Refined"), from: 60 },
  { tier: 3, name: L("Quý hiếm", "Rare"), from: 180 },
  { tier: 4, name: L("Huyền thoại", "Legendary"), from: 420 },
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
  hydrangea_bush: 60,
  matcha_terrace: 100,
  moon_magnolia: 180,
  weeping_willow: 220,
  lantern_persimmon: 270,
  pomegranate_tree: 320,
  starfruit_tree: 380,
  fern_hollow: 420,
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
  starlight_tanuki: 100,
  teacup_tortoise: 180,
  porcelain_crane: 320,
  kitsune_fox: 560,
};

export const isUnlocked = (c: Pick<GardenCatalogEntry, "unlockXp">, lifetimeXp: number) => lifetimeXp >= c.unlockXp;

const CATALOG_BASE: Array<Omit<GardenCatalogEntry, "unlockXp">> = [
  { id: "sakura", type: "tree", nameVi: L("Hoa Anh Đào", "Sakura"), nameEn: "Sakura", blurbVi: L("Nở hồng rực rỡ khi bạn nói đều mỗi ngày.", "Bursts into pink bloom when you speak every day.") },
  { id: "oak", type: "tree", nameVi: L("Cây Sồi", "Oak"), nameEn: "Oak", blurbVi: L("Chậm mà chắc, tán rộng che cả khu vườn.", "Slow and steady; its wide canopy shades the whole garden.") },
  { id: "pine", type: "tree", nameVi: L("Cây Thông", "Pine"), nameEn: "Pine", blurbVi: L("Xanh quanh năm, như chuỗi ngày luyện tập.", "Evergreen, like your practice streak.") },
  { id: "tropical_palm", type: "tree", nameVi: L("Cây Dừa Nhiệt Đới", "Tropical Palm"), nameEn: "Tropical Palm", blurbVi: L("Gió biển, lá dài và vài trái dừa.", "Sea breeze, long fronds and a few coconuts.") },
  { id: "golden_flower", type: "tree", nameVi: L("Cây Hoa Vàng", "Golden Flower"), nameEn: "Golden Flower", blurbVi: L("Một khóm hoa vàng như nắng sớm.", "A clump of golden flowers like morning sun.") },
  { id: "autumn_maple", type: "tree", nameVi: L("Phong Lá Đỏ", "Autumn Maple"), nameEn: "Autumn Maple", blurbVi: L("Lá cam đỏ, rơi nhẹ quanh gốc.", "Orange-red leaves drifting around its roots.") },
  { id: "rose", type: "tree", nameVi: L("Hoa Hồng Nhung", "Rose"), nameEn: "Rose", blurbVi: L("Đỏ thắm, thơm dịu, nở theo từng câu bạn nói.", "Deep red and fragrant, blooming with every sentence you say.") },
  { id: "sunflower", type: "tree", nameVi: L("Hoa Hướng Dương", "Sunflower"), nameEn: "Sunflower", blurbVi: L("Luôn quay về phía mặt trời, như bạn hướng về mục tiêu.", "Always facing the sun, like you facing your goals.") },
  { id: "lily", type: "tree", nameVi: L("Hoa Ly Trắng", "Lily"), nameEn: "Lily", blurbVi: L("Trắng tinh, thanh khiết, thơm cả góc vườn.", "Pure white, perfuming a whole corner of the garden.") },
  { id: "cactus", type: "tree", nameVi: L("Xương Rồng Sa Mạc", "Cactus"), nameEn: "Cactus", blurbVi: L("Kiên nhẫn, ít nước mà vẫn nở hoa hồng.", "Patient: little water, yet still pink blossoms.") },
  { id: "lotus", type: "tree", nameVi: L("Hoa Sen Hồng", "Lotus"), nameEn: "Lotus", blurbVi: L("Nở trên mặt hồ nhỏ giữa vườn.", "Blooms on the little pond in the garden.") },
  { id: "bamboo", type: "tree", nameVi: L("Trúc Xanh Thanh Nhã", "Bamboo"), nameEn: "Bamboo", blurbVi: L("Thẳng và mềm, lớn nhanh khi bạn luyện đều.", "Straight and supple; grows fast when you practise regularly.") },
  { id: "lantern_persimmon", type: "tree", nameVi: L("Cây hồng lồng đèn", "Lantern Persimmon Tree"), nameEn: "Lantern Persimmon Tree", blurbVi: L("Tán lá thu treo đầy quả hồng cam và đèn lồng giấy ấm áp.", "An autumn canopy hung with coral persimmons and warm paper lanterns.") },
  { id: "moon_magnolia", type: "tree", nameVi: L("Mộc lan ánh trăng", "Moonlight Magnolia"), nameEn: "Moonlight Magnolia", blurbVi: L("Hoa chén ngà ửng hồng giữa tán lá ánh bạc.", "Ivory-and-blush chalice blooms among silver-tinted leaves.") },
  { id: "matcha_terrace", type: "tree", nameVi: L("Đồi trà xanh Matcha", "Matcha Tea Terraces"), nameEn: "Matcha Tea Terraces", blurbVi: L("Những tầng trà ngọc bích lấp lánh sương mai.", "Jade tea tiers sparkling with morning dew.") },
  { id: "starfruit_tree", type: "tree", nameVi: L("Cây khế ngọt sao vàng", "Starfruit Cloud Tree"), nameEn: "Starfruit Cloud Tree", blurbVi: L("Thân gỗ xoắn, trĩu quả khế vàng năm cánh.", "A twisted driftwood trunk heavy with golden five-point starfruit.") },
  { id: "hydrangea_bush", type: "tree", nameVi: L("Cẩm tú cầu sương mai", "Hydrangea Rain Bush"), nameEn: "Hydrangea Rain Bush", blurbVi: L("Chùm hoa tím, xanh, hồng phấn giữa lá to xanh mướt.", "Periwinkle, lilac and blush clusters framed by broad leaves.") },
  { id: "weeping_willow", type: "tree", nameVi: L("Liễu rủ bên suối", "Weeping Willow by the Stream"), nameEn: "Weeping Willow by the Stream", blurbVi: L("Cành liễu xanh bạc hà rủ mềm, lấp lánh đom đóm vàng.", "Mint-green fronds cascading softly, dotted with golden fireflies.") },
  { id: "pomegranate_tree", type: "tree", nameVi: L("Cây lựu đỏ may mắn", "Pomegranate Fortune Tree"), nameEn: "Pomegranate Fortune Tree", blurbVi: L("Quả lựu đỏ như hồng ngọc giữa lá xanh bóng.", "Ruby pomegranates nestled in glossy dark-green leaves.") },
  { id: "fern_hollow", type: "tree", nameVi: L("Hốc rêu dương xỉ & nấm phát sáng", "Crystal Dew Fern & Mushroom Hollow"), nameEn: "Crystal Dew Fern & Mushroom Hollow", blurbVi: L("Gốc cây phủ rêu, dương xỉ cuộn và nấm pastel phát sáng.", "A mossy stump ringed with curling ferns and glowing pastel toadstools.") },
  { id: "mochi_cat", type: "animal", nameVi: L("Mèo Mochi", "Mochi the Cat"), nameEn: "Mochi the Cat", blurbVi: L("Mèo trắng tròn, thích nằm cạnh bàn học.", "A round white cat who loves lounging by your desk.") },
  { id: "mimi_bunny", type: "animal", nameVi: L("Thỏ Mimi", "Mimi the Bunny"), nameEn: "Mimi the Bunny", blurbVi: L("Tai dài, nghe bạn nói từng thanh điệu.", "Long ears that catch every tone you say.") },
  { id: "bobo_bear", type: "animal", nameVi: L("Gấu Bobo", "Bobo the Bear"), nameEn: "Bobo the Bear", blurbVi: L("Gấu nâu hiền lành, mê mật ong.", "A gentle brown bear who adores honey.") },
  { id: "pipi_duck", type: "animal", nameVi: L("Vịt Pipi", "Pipi the Duck"), nameEn: "Pipi the Duck", blurbVi: L("Vịt vàng nhỏ, kêu mỗi khi bạn đạt điểm cao.", "A little yellow duck who quacks at every high score.") },
  { id: "luna_unicorn", type: "animal", nameVi: L("Kỳ lân Luna", "Luna the Unicorn"), nameEn: "Luna the Unicorn", blurbVi: L("Bờm tím lấp lánh, sừng vàng như ánh trăng.", "Sparkly purple mane and a horn golden as moonlight.") },
  { id: "milo_dog", type: "animal", nameVi: L("Cún con Milo", "Milo the Dog"), nameEn: "Milo the Dog", blurbVi: L("Tai cụp, đuôi vẫy mỗi khi bạn mở bài mới.", "Floppy ears and a wagging tail whenever you open a new lesson.") },
  { id: "hatde_hamster", type: "animal", nameVi: L("Chuột Hamster Hạt Dẻ", "Chestnut the Hamster"), nameEn: "Chestnut the Hamster", blurbVi: L("Hai má phồng, giấu hạt cho những ngày bận.", "Puffy cheeks, stashing seeds for busy days.") },
  { id: "bongbong_fish", type: "animal", nameVi: L("Cá vàng Bong Bóng", "Bubbles the Goldfish"), nameEn: "Bubbles the Goldfish", blurbVi: L("Thổi bong bóng theo nhịp câu bạn đọc.", "Blows bubbles in rhythm with your reading.") },
  { id: "chip_bird", type: "animal", nameVi: L("Chim sẻ Chíp", "Chip the Sparrow"), nameEn: "Chip the Sparrow", blurbVi: L("Hót ríu rít mỗi sáng bạn luyện nói.", "Chirps every morning you practise speaking.") },
  { id: "tihon_mouse", type: "animal", nameVi: L("Chuột nhắt Tí Hon", "Tiny the Mouse"), nameEn: "Tiny the Mouse", blurbVi: L("Bé xíu, tai tròn, nghe rất kỹ.", "Tiny, round-eared, and a very careful listener.") },
  { id: "gomuc_beaver", type: "animal", nameVi: L("Hải ly Gỗ Mục", "Driftwood the Beaver"), nameEn: "Driftwood the Beaver", blurbVi: L("Chăm chỉ xây đập, từng khúc gỗ một.", "Busy building a dam, one log at a time.") },
  { id: "songnho_otter", type: "animal", nameVi: L("Rái cá Sóng Nhỏ", "Ripple the Otter"), nameEn: "Ripple the Otter", blurbVi: L("Nổi ngửa trên mặt nước, ôm viên sỏi yêu thích.", "Floats on its back hugging a favourite pebble.") },
  { id: "xanh_dolphin", type: "animal", nameVi: L("Cá heo Xanh", "Blue the Dolphin"), nameEn: "Blue the Dolphin", blurbVi: L("Nhảy khỏi mặt nước khi bạn đạt điểm cao.", "Leaps out of the water when you score high.") },
  { id: "maytrang_whale", type: "animal", nameVi: L("Cá voi Mây Trắng", "Cloud the Whale"), nameEn: "Cloud the Whale", blurbVi: L("To lớn, hiền hoà, phun nước thành mây.", "Huge and gentle, spouting water into clouds.") },
  { id: "perry_platypus", type: "animal", nameVi: L("Thú mỏ vịt Perry", "Perry the Platypus"), nameEn: "Perry the Platypus", blurbVi: L("Mỏ vịt, đuôi hải ly, luôn làm bạn bất ngờ.", "Duck bill, beaver tail, always full of surprises.") },
  { id: "leo_sealion", type: "animal", nameVi: L("Sư tử biển Leo", "Leo the Sea Lion"), nameEn: "Leo the Sea Lion", blurbVi: L("Vỗ vây tán thưởng mỗi câu bạn nói tròn vành.", "Claps its flippers for every clearly spoken sentence.") },
  { id: "kitsune_fox", type: "animal", nameVi: L("Tiểu hồ ly chín đuôi", "Nine-Tailed Kitsune Fox"), nameEn: "Nine-Tailed Kitsune Fox", blurbVi: L("Cáo con kem đỏ, lớn lên xòe đuôi bông và ngọn lửa linh hồn.", "A cream-and-vermilion kit that grows fluffy tails and a spirit flame.") },
  { id: "porcelain_crane", type: "animal", nameVi: L("Sếu tiên cổ điển", "Porcelain Crane"), nameEn: "Porcelain Crane", blurbVi: L("Trắng như sứ, mào đỏ son, đầu cánh xanh đá.", "Porcelain white, with a crimson crown and slate-blue wingtips.") },
  { id: "teacup_tortoise", type: "animal", nameVi: L("Rùa con mai ngọc", "Tea-Cup Tortoise"), nameEn: "Tea-Cup Tortoise", blurbVi: L("Mai ngọc bích phủ rêu, có mầm trà nhỏ nở hoa trên lưng.", "A jade, mossy shell that grows a tiny blooming tea sprout.") },
  { id: "starlight_tanuki", type: "animal", nameVi: L("Chồn lá phép thuật", "Starlight Tanuki"), nameEn: "Starlight Tanuki", blurbVi: L("Chồn mũm mĩm đội mũ lá, quàng khăn sao khi trưởng thành.", "A chubby raccoon dog in a leaf hat who earns a starry festival scarf.") },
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
  tree: { 0: L("Hạt giống", "Seed"), 1: L("Mầm", "Sprout"), 2: L("Cây non", "Sapling"), 3: L("Cây non", "Sapling"), 4: L("Trưởng thành rực rỡ", "Radiant Bloom") },
  animal: { 0: L("Trứng", "Egg"), 1: L("Trứng", "Egg"), 2: L("Con non", "Hatchling"), 3: L("Trưởng thành", "Juvenile"), 4: L("Tiến hóa rực rỡ", "Mythic Evolution") },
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

/**
 * On-screen sprite box (px) by growth band: 0–39 XP 52px · 40–119 72px · 120–249 96px · 250+ 128px.
 * Taken from the sprite stage (itself derived from XP), so archived weekly snapshots size the same way.
 */
export const SPRITE_PX = [52, 72, 96, 128] as const;
export function spriteBand(stage: GardenStage, type: GardenEntityType): 0 | 1 | 2 | 3 {
  if (stage >= 4) return 3;
  if (type === "tree") return stage === 0 ? 0 : stage === 1 ? 1 : 2;
  return stage <= 1 ? 0 : stage === 2 ? 1 : 2;
}
export const spritePx = (stage: GardenStage, type: GardenEntityType) => SPRITE_PX[spriteBand(stage, type)];
