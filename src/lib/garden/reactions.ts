import { L } from "@/i18n/messages";
import type { GardenCatalogId, GardenEntityType, GardenStage } from "./catalog";

/**
 * Click reactions in Khu vườn Gaia: every plant, companion and egg answers a click with a little
 * motion, a puff of particles, a sound and a warm one-line speech bubble.
 */
export type ReactionKind = "plant" | "animal" | "egg";

export const reactionKind = (e: { type: GardenEntityType; stage: GardenStage }): ReactionKind =>
  e.type === "tree" ? "plant" : e.stage <= 1 ? "egg" : "animal";

const WATER = new Set<string>(["bongbong_fish", "xanh_dolphin", "maytrang_whale", "songnho_otter", "perry_platypus", "leo_sealion"]);

/** Warm Vietnamese bubble lines; `n` (the click count) rotates through them. */
export function reactionLine(e: { type: GardenEntityType; stage: GardenStage; catalogId: string; name: string }, n: number): string {
  const kind = reactionKind(e);
  const lines =
    kind === "egg"
      ? [L("🥚 Trứng khẽ rung rinh!", "🥚 The egg wobbles a little!"), L("🥚 Có gì đó cựa quậy bên trong…", "🥚 Something is stirring inside…"), L("🥚 Ấm áp quá, sắp nở rồi chăng?", "🥚 So warm… hatching soon?")]
      : kind === "plant"
        ? e.stage === 0
          ? [L(`🌱 ${e.name} đang ngủ ngon trong đất…`, `🌱 ${e.name} is sleeping snugly in the soil…`), L(`🌱 ${e.name} khẽ cựa mình!`, `🌱 ${e.name} stirs a little!`)]
          : [L(`🌸 ${e.name} tỏa hương dịu nhẹ!`, `🌸 ${e.name} gives off a gentle scent!`), L(`🍃 ${e.name} khẽ đung đưa trong gió!`, `🍃 ${e.name} sways in the breeze!`), L(`🌱 ${e.name} cảm ơn bạn đã chăm sóc!`, `🌱 ${e.name} thanks you for the care!`)]
        : WATER.has(e.catalogId)
          ? [L(`♥ ${e.name} quẫy nước tung tăng!`, `♥ ${e.name} splashes happily!`), L(`♥ ${e.name} thích được xoa đầu!`, `♥ ${e.name} loves a head pat!`), L(`♥ ${e.name} thổi bong bóng chào bạn!`, `♥ ${e.name} blows you a bubble hello!`)]
          : [L(`♥ ${e.name} thích được xoa đầu!`, `♥ ${e.name} loves a head pat!`), L(`♥ ${e.name} dụi vào tay bạn!`, `♥ ${e.name} nuzzles your hand!`), L(`♥ ${e.name} vui quá, nhảy tưng tưng!`, `♥ ${e.name} is so happy it bounces around!`)];
  return lines[Math.abs(n) % lines.length];
}

/** Two-note chirp per companion: small ones sing high and bright, big ones low and mellow. */
export interface Chirp {
  notes: [number, number];
  wave: OscillatorType;
}
const SMALL = new Set<string>(["mimi_bunny", "pipi_duck", "chip_bird", "tihon_mouse", "hatde_hamster", "bongbong_fish"]);
const BIG = new Set<string>(["bobo_bear", "maytrang_whale", "panda", "leo_sealion", "gomuc_beaver"]);

export function chirpFor(catalogId: GardenCatalogId | string): Chirp {
  if (SMALL.has(catalogId)) return { notes: [1318.5, 1568], wave: "triangle" }; // E6 → G6
  if (BIG.has(catalogId)) return { notes: [392, 523.25], wave: "sine" }; // G4 → C5
  return { notes: [783.99, 1046.5], wave: "triangle" }; // G5 → C6
}
