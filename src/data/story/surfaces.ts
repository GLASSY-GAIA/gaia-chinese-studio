import type { BackgroundId, HskStage, SceneHotspot } from "@/types/story";
import { toPinyin } from "./author";

/*
 * Every spot of a scene teaches a word. Props and the NPC have their own hotspots; everything else
 * (wall, floor, ceiling, tables, windows…) is a "surface" found here by where the learner clicked.
 * Zones are in scene units (1600 × 900, the SceneArt viewBox) and are checked in order: first hit wins.
 * Anything not covered falls back to 墙 (wall) above the floor line and 地板 (floor) below it.
 */

type Word = readonly [word: string, en: string, vi: string, hsk: HskStage];
type Zone = { x: number; y: number; w: number; h: number; word: Word };

const W = {
  wall: ["墙", "wall", "bức tường", 3],
  floor: ["地板", "floor", "sàn nhà", 4],
  ceiling: ["天花板", "ceiling", "trần nhà", 6],
  table: ["桌子", "table", "cái bàn", 1],
  stool: ["凳子", "stool", "ghế đẩu", 4],
  seat: ["座位", "seat", "chỗ ngồi", 4],
  window: ["窗户", "window", "cửa sổ", 3],
  plant: ["植物", "plant", "cây cảnh", 4],
  pillar: ["柱子", "pillar", "cột", 6],
  shelf: ["架子", "shelf", "cái kệ", 5],
  glass: ["玻璃", "glass", "kính", 5],
  counter: ["台子", "counter", "quầy", 5],
  tile: ["瓷砖", "tile", "gạch men", 7],
  stage: ["舞台", "stage", "sân khấu", 5],
  screen: ["屏幕", "screen", "màn hình", 5],
  checkout: ["收银台", "checkout counter", "quầy thu ngân", 5],
  storefront: ["门头", "shop front", "mặt tiền cửa hàng", 7],
  door: ["门", "door", "cửa", 2],
  reception: ["前台", "front desk", "quầy lễ tân", 3],
  queueScreen: ["叫号屏", "queue-number screen", "màn hình gọi số", 4],
  bench: ["长椅", "bench", "ghế dài", 5],
  hours: ["营业时间", "opening hours", "giờ mở cửa", 4],
} as const satisfies Record<string, Word>;

const z = (x: number, y: number, w: number, h: number, word: Word): Zone => ({ x, y, w, h, word });

const ZONES: Partial<Record<BackgroundId, { floorY: number; zones: Zone[] }>> = {
  entrance_facade: {
    floorY: 640,
    zones: [
      z(0, 0, 1600, 180, W.storefront),
      z(460, 196, 392, 444, W.door),
      z(270, 590, 230, 130, W.table),
      z(836, 570, 190, 140, W.table),
      z(1470, 420, 130, 230, W.plant),
      z(0, 696, 1600, 112, W.stool),
    ],
  },
  reception_desk: {
    floorY: 600,
    zones: [
      z(110, 80, 480, 270, W.queueScreen),
      z(720, 190, 240, 150, W.hours),
      z(60, 464, 1000, 436, W.reception),
      z(1470, 470, 130, 230, W.plant),
    ],
  },
  waiting_area: {
    floorY: 560,
    zones: [
      z(60, 60, 400, 220, W.queueScreen),
      z(940, 80, 300, 170, W.window),
      z(90, 470, 420, 156, W.bench),
      z(760, 470, 420, 156, W.bench),
      z(560, 600, 300, 162, W.table),
      z(1470, 430, 130, 230, W.plant),
    ],
  },
  dining_booth: {
    floorY: 640,
    zones: [
      z(60, 60, 350, 190, W.window),
      z(700, 290, 260, 50, W.shelf),
      z(0, 250, 1080, 180, W.seat),
      z(0, 580, 1080, 320, W.table),
      z(1056, 0, 44, 900, W.pillar),
    ],
  },
  sauce_bar: {
    floorY: 646,
    zones: [
      z(0, 0, 1600, 140, W.ceiling),
      z(40, 294, 1000, 78, W.glass),
      z(10, 400, 1060, 246, W.counter),
      z(0, 140, 1080, 154, W.tile),
      z(0, 372, 1080, 28, W.tile),
    ],
  },
  noodle_stage: {
    floorY: 560,
    zones: [
      z(420, 60, 620, 420, W.stage),
      z(20, 686, 1060, 214, W.table),
    ],
  },
  checkout_counter: {
    floorY: 520,
    zones: [
      z(0, 0, 1600, 24, W.ceiling),
      z(820, 160, 220, 150, W.screen),
      z(50, 150, 300, 280, W.shelf),
      z(20, 484, 1060, 416, W.checkout),
      z(1470, 300, 130, 230, W.plant),
    ],
  },
};

const DEFAULT = { floorY: 600, zones: [] as Zone[] };

/** The word under a click on the scene, as a hotspot anchored on the click point (x, y in % of the stage). */
export function surfaceAt(bg: BackgroundId, xPct: number, yPct: number): SceneHotspot {
  const { floorY, zones } = ZONES[bg] ?? DEFAULT;
  const sx = (xPct / 100) * 1600;
  const sy = (yPct / 100) * 900;
  const hit = zones.find((r) => sx >= r.x && sx <= r.x + r.w && sy >= r.y && sy <= r.y + r.h);
  const [word, en, vi, hsk] = hit?.word ?? (sy >= floorY ? W.floor : W.wall);
  return {
    id: `surface:${bg}:${word}`,
    word,
    pinyin: toPinyin(word),
    glossByLang: { en, vi },
    hskLevel: hsk,
    bounds: { x: Math.max(0, xPct - 1.5), y: Math.max(0, yPct - 2), w: 3, h: 4 },
  };
}

/** Every surface word (for tests and translation coverage). */
export const SURFACE_WORDS = Object.values(W).map((w) => w[0]);
