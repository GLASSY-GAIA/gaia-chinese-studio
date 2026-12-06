import type { PetId, PlantId } from "./sprites";

/** Pets & plants for the top-right companion widget. Unlocked by lifetime XP; picked anytime. */
export interface CompanionOption<T extends string> {
  id: T;
  nameVi: string;
  /** Lifetime XP needed to unlock (0 = from the start). */
  unlockXp: number;
}

export const PETS: CompanionOption<PetId>[] = [
  { id: "cat", nameVi: "Mèo Mochi", unlockXp: 0 },
  { id: "dog", nameVi: "Cún con Milo", unlockXp: 0 },
  { id: "hamster", nameVi: "Chuột Hamster Hạt Dẻ", unlockXp: 50 },
  { id: "fish", nameVi: "Cá vàng Bong Bóng", unlockXp: 100 },
  { id: "bird", nameVi: "Chim sẻ Chíp", unlockXp: 150 },
  { id: "mouse", nameVi: "Chuột nhắt Tí Hon", unlockXp: 250 },
  { id: "beaver", nameVi: "Hải ly Gỗ Mục", unlockXp: 400 },
  { id: "otter", nameVi: "Rái cá Sóng Nhỏ", unlockXp: 600 },
  { id: "dolphin", nameVi: "Cá heo Xanh", unlockXp: 800 },
  { id: "whale", nameVi: "Cá voi Mây Trắng", unlockXp: 1100 },
  { id: "platypus", nameVi: "Thú mỏ vịt Perry", unlockXp: 1500 },
  { id: "sea_lion", nameVi: "Sư tử biển Leo", unlockXp: 2000 },
  { id: "unicorn", nameVi: "Kỳ lân Luna", unlockXp: 3000 },
];

export const PLANTS: CompanionOption<PlantId>[] = [
  { id: "sprout", nameVi: "Mầm non", unlockXp: 0 },
  { id: "rose", nameVi: "Hoa Hồng Nhung", unlockXp: 0 },
  { id: "sunflower", nameVi: "Hoa Hướng Dương", unlockXp: 80 },
  { id: "lily", nameVi: "Hoa Ly Trắng", unlockXp: 200 },
  { id: "cactus", nameVi: "Xương Rồng Sa Mạc", unlockXp: 350 },
  { id: "sakura", nameVi: "Hoa Anh Đào", unlockXp: 550 },
  { id: "lotus", nameVi: "Hoa Sen Hồng", unlockXp: 800 },
  { id: "bamboo", nameVi: "Trúc Xanh Thanh Nhã", unlockXp: 1200 },
  { id: "pine", nameVi: "Cây thông bonsai", unlockXp: 1800 },
];

/** Today's growth of the garden plant from speaking minutes vs the daily goal. */
export function plantGrowth(minutes: number, goal: number): 0 | 1 | 2 {
  const g = Math.max(1, goal);
  if (minutes >= g) return 2;
  if (minutes >= g * 0.25) return 1;
  return 0;
}

export const GROWTH_VI = ["Đang nảy mầm", "Đang lớn", "Nở rộ"] as const;
