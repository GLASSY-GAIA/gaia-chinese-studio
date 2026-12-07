import { L } from "@/i18n/messages";
import type { PetId, PlantId } from "./sprites";

/** Pets & plants for the top-right companion widget. Unlocked by lifetime XP; picked anytime. */
export interface CompanionOption<T extends string> {
  id: T;
  nameVi: string;
  /** Lifetime XP needed to unlock (0 = from the start). */
  unlockXp: number;
}

export const PETS: CompanionOption<PetId>[] = [
  { id: "cat", nameVi: L("Mèo Mochi", "Mochi the Cat"), unlockXp: 0 },
  { id: "dog", nameVi: L("Cún con Milo", "Milo the Dog"), unlockXp: 0 },
  { id: "hamster", nameVi: L("Chuột Hamster Hạt Dẻ", "Chestnut the Hamster"), unlockXp: 50 },
  { id: "fish", nameVi: L("Cá vàng Bong Bóng", "Bubbles the Goldfish"), unlockXp: 100 },
  { id: "bird", nameVi: L("Chim sẻ Chíp", "Chip the Sparrow"), unlockXp: 150 },
  { id: "mouse", nameVi: L("Chuột nhắt Tí Hon", "Tiny the Mouse"), unlockXp: 250 },
  { id: "beaver", nameVi: L("Hải ly Gỗ Mục", "Driftwood the Beaver"), unlockXp: 400 },
  { id: "otter", nameVi: L("Rái cá Sóng Nhỏ", "Ripple the Otter"), unlockXp: 600 },
  { id: "dolphin", nameVi: L("Cá heo Xanh", "Blue the Dolphin"), unlockXp: 800 },
  { id: "whale", nameVi: L("Cá voi Mây Trắng", "Cloud the Whale"), unlockXp: 1100 },
  { id: "platypus", nameVi: L("Thú mỏ vịt Perry", "Perry the Platypus"), unlockXp: 1500 },
  { id: "sea_lion", nameVi: L("Sư tử biển Leo", "Leo the Sea Lion"), unlockXp: 2000 },
  { id: "unicorn", nameVi: L("Kỳ lân Luna", "Luna the Unicorn"), unlockXp: 3000 },
];

export const PLANTS: CompanionOption<PlantId>[] = [
  { id: "sprout", nameVi: L("Mầm non", "Little Sprout"), unlockXp: 0 },
  { id: "rose", nameVi: L("Hoa Hồng Nhung", "Rose"), unlockXp: 0 },
  { id: "sunflower", nameVi: L("Hoa Hướng Dương", "Sunflower"), unlockXp: 80 },
  { id: "lily", nameVi: L("Hoa Ly Trắng", "Lily"), unlockXp: 200 },
  { id: "cactus", nameVi: L("Xương Rồng Sa Mạc", "Cactus"), unlockXp: 350 },
  { id: "sakura", nameVi: L("Hoa Anh Đào", "Sakura"), unlockXp: 550 },
  { id: "lotus", nameVi: L("Hoa Sen Hồng", "Lotus"), unlockXp: 800 },
  { id: "bamboo", nameVi: L("Trúc Xanh Thanh Nhã", "Bamboo"), unlockXp: 1200 },
  { id: "pine", nameVi: L("Cây thông bonsai", "Bonsai Pine"), unlockXp: 1800 },
];

/** Today's growth of the garden plant from speaking minutes vs the daily goal. */
export function plantGrowth(minutes: number, goal: number): 0 | 1 | 2 {
  const g = Math.max(1, goal);
  if (minutes >= g) return 2;
  if (minutes >= g * 0.25) return 1;
  return 0;
}

export const GROWTH_VI = [L("Đang nảy mầm", "Sprouting"), L("Đang lớn", "Growing"), L("Nở rộ", "In full bloom")] as const;
