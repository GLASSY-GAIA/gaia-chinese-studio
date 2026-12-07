"use client";
import { markDirty } from "../sync/hooks";
import { LS } from "../storage/migrate";
import { create } from "zustand";
import { kv, userDb } from "../storage/localdb";
import { isScene320, type Scene320Id } from "./scenes320";

/*
 * Gaia garden backgrounds: 5 built-in presets plus the learner's own uploads.
 *
 *   presets   /images/garden/<id>.{jpg,png,webp} when those files exist (listed at build time by
 *             /api/garden-images, so nothing probes for missing files), else an original
 *             procedural pixel scene (lib/garden/scenes.ts). "default-meadow" is the classic diorama.
 *   uploads   blobs in IndexedDB (kv "gardenbg:<slot>"), one slot per upload, never sent anywhere.
 *   choice    active background, Pixel/Mịn rendering, Trên/Giữa/Dưới framing and the dragged
 *             sprite positions per background, in localStorage.
 */

export type GardenPresetId =
  | "default-meadow"
  | "sakura-meadow"
  | "mushroom-forest"
  | "greenhouse"
  | "windmill-hills"
  | "lantern-town"
  | "cloud-valley"
  | "autumn-orchard"
  | "snowy-onsen"
  | "sunset-lakeside"
  | "starry-night"
  | "zen-courtyard"
  | "coral-cove"
  | "sakura-courtyard"
  | "lakeside-picnic"
  | "pixel-tea-shop"
  | "classical-pavilion";

/**
 * The 12 detailed 960×180 panoramic pixel scenes first (the "🎨 Đổi cảnh nền" pop-up, painted by lib/garden/scenes320.ts),
 * then the classic meadow diorama and the extra scenes from earlier rounds (⚙ Tùy chỉnh vườn → Cảnh khác).
 */
export const GARDEN_PRESETS: Array<{ id: GardenPresetId; name: string; desc: string; featured?: boolean }> = [
  { id: "sakura-meadow", name: "Đồng cỏ hoa anh đào", desc: "Đồi cỏ xuân, cây anh đào, lối đá, hàng rào trắng & ao nhỏ", featured: true },
  { id: "sunset-lakeside", name: "Hoàng hôn bên hồ", desc: "Trời cam hồng, mặt trời lặn, hồ lấp lánh, bến gỗ & đèn lồng", featured: true },
  { id: "starry-night", name: "Vườn đêm đom đóm", desc: "Trời tím than, trăng tròn, sao, đèn đá & đom đóm", featured: true },
  { id: "zen-courtyard", name: "Sân vườn trà đạo Kyoto", desc: "Cát cào gợn sóng, tre, đá rêu, cầu son & ao cá koi", featured: true },
  { id: "coral-cove", name: "Bờ biển san hô", desc: "Biển ngọc, cát vàng, san hô hồng, dừa & vỏ sò", featured: true },
  { id: "mushroom-forest", name: "Khu rừng nấm cổ tích", desc: "Rừng sâu, nấm đốm đỏ, suối nhỏ & tia nắng", featured: true },
  { id: "greenhouse", name: "Nhà kính thực vật", desc: "Vòm kính, kệ chậu cây, giỏ treo & dương xỉ", featured: true },
  { id: "windmill-hills", name: "Thảo nguyên cối xay gió", desc: "Đồi xanh, cối xay gió, nhà nhỏ, hàng rào & hoa tulip", featured: true },
  { id: "lantern-town", name: "Phố đèn lồng cổ trấn", desc: "Kênh đào & cầu đá vòm, hiên trà quán, ngõ đá treo đèn lồng đỏ", featured: true },
  { id: "cloud-valley", name: "Thung lũng mây & khinh khí cầu", desc: "Đảo bay, thác sương cầu vồng, khinh khí cầu pastel", featured: true },
  { id: "autumn-orchard", name: "Vườn thu hoạch mùa thu", desc: "Phong đỏ, cây hồng, xe thu hoạch, nhà gạch & ruộng bí ngô", featured: true },
  { id: "snowy-onsen", name: "Suối nước nóng tuyết rơi", desc: "Tre phủ tuyết, suối nóng bốc hơi, nhà tắm gỗ tuyết tùng, đèn đá & đồi thông", featured: true },
  { id: "default-meadow", name: "Đồng cỏ cổ điển", desc: "Đồi cỏ pastel, hoa anh đào xa, lối đá & hàng rào" },
  { id: "sakura-courtyard", name: "Vườn Anh Đào", desc: "Anh đào hồng, lối đá, hàng rào trắng, ghế gỗ & nhà nhỏ" },
  { id: "lakeside-picnic", name: "Bờ Sông Dã Ngoại", desc: "Đồng cỏ nắng, cẩm tú cầu, bàn picnic, bờ sông & cầu gỗ" },
  { id: "pixel-tea-shop", name: "Tiệm Trà Phố Cổ", desc: "Phố tiệm trà gỗ, sàn hiên, đèn đá & hoa anh đào" },
  { id: "classical-pavilion", name: "Hoa Viên Cổ Điển", desc: "Đình cổ, ao sen cá chép, đèn lồng đỏ, hòn non bộ & lối đá" },
];
export const GARDEN_PRESET_IDS = GARDEN_PRESETS.map((p) => p.id);

/** Garden customisation (⚙ Tùy chỉnh vườn). */
export type GardenOverlay = "none" | "pastel" | "grid";
export type GardenLight = "day" | "dusk" | "night";
export type GardenFx = "off" | "petals" | "fireflies" | "bubbles";
export type GardenProp = "fence" | "pond" | "lantern";
/** Where a plant or companion lives in the scene. */
export type GardenZone = "grass" | "pond" | "bed";
/** The panorama's three wings, left to right: pond · flower beds · grass. */
export const ZONE_NAME_VI: Record<GardenZone, string> = { pond: "Bờ hồ bên trái", bed: "Vườn hoa trung tâm", grass: "Đồi cỏ bên phải" };
export const ZONE_SHORT_VI: Record<GardenZone, string> = { pond: "Bờ hồ", bed: "Vườn hoa", grass: "Đồi cỏ" };
export const ZONE_ORDER: GardenZone[] = ["pond", "bed", "grass"];

export type GardenBgId = `preset:${GardenPresetId}` | `custom:${string}`;
export type GardenFocus = "top" | "center" | "bottom";
export type GardenRender = "pixel" | "smooth";

export interface CustomBg {
  slot: string;
  name: string;
  savedAt: number;
}

interface Prefs {
  active: GardenBgId;
  render: GardenRender;
  focus: GardenFocus;
  customs: CustomBg[];
  /** Background id → entity key → [left %, bottom %]. */
  positions: Record<string, Record<string, [number, number]>>;
  overlay: GardenOverlay;
  light: GardenLight;
  fx: GardenFx;
  /** Decorations per background (the meadow starts with fence + pond, themed scenes with none). */
  props: Record<string, Record<GardenProp, boolean>>;
  /** ISO week key → entity key → zone the learner moved it to. */
  zones: Record<string, Record<string, GardenZone>>;
}

const LS_KEY = LS.gardenBg;
const MEADOW_PROPS: Record<GardenProp, boolean> = { fence: true, pond: true, lantern: false };
const NO_PROPS: Record<GardenProp, boolean> = { fence: false, pond: false, lantern: false };

/** Decorations shown on a background: the learner's choice, else the meadow's fence + pond / nothing. */
export function propsFor(bg: string, props: Record<string, Record<GardenProp, boolean>>): Record<GardenProp, boolean> {
  return props[bg] ?? (bg === "preset:default-meadow" ? MEADOW_PROPS : NO_PROPS);
}
export const DEFAULT_PREFS: Prefs = {
  active: "preset:default-meadow",
  render: "pixel",
  focus: "center",
  customs: [],
  positions: {},
  overlay: "none",
  light: "day",
  fx: "off",
  props: {},
  zones: {},
};
const blobKey = (slot: string) => `gardenbg:${slot}`;

function readPrefs(): Prefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const p = JSON.parse(localStorage.getItem(LS_KEY) ?? "null") as Partial<Prefs> | null;
    const active = p?.active?.startsWith("preset:") && !GARDEN_PRESET_IDS.includes(p.active.slice(7) as GardenPresetId) ? DEFAULT_PREFS.active : p?.active;
    return {
      ...DEFAULT_PREFS,
      ...(p ?? {}),
      active: active ?? DEFAULT_PREFS.active,
      customs: Array.isArray(p?.customs) ? p.customs : [],
      positions: p?.positions ?? {},
      props: p?.props && typeof p.props === "object" && !("fence" in p.props) ? p.props : {},
      zones: p?.zones ?? {},
    };
  } catch {
    return DEFAULT_PREFS;
  }
}
function writePrefs(p: Prefs) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(p));
  } catch {
    /* private mode / quota */
  }
  markDirty({ kind: "prefs" });
}

interface GardenBgState extends Prefs {
  hydrated: boolean;
  /** Object URLs of uploaded backgrounds (slot → url). */
  urls: Record<string, string>;
  /** Files present in public/images/garden (preset id → url). */
  files: Partial<Record<GardenPresetId, string>>;
  hydrate(): Promise<void>;
  choose(id: GardenBgId): void;
  setRender(r: GardenRender): void;
  setFocus(f: GardenFocus): void;
  upload(file: File): Promise<void>;
  removeCustom(slot: string): Promise<void>;
  place(bg: string, key: string, pos: [number, number]): void;
  resetPositions(bg: string): void;
  setOverlay(o: GardenOverlay): void;
  setLight(l: GardenLight): void;
  setFx(f: GardenFx): void;
  toggleProp(p: GardenProp): void;
  /** Move an entity to another zone for one week; its dragged position is dropped so it lands in the zone. */
  setZone(week: string, key: string, zone: GardenZone): void;
  resetCustomisation(): void;
}

export const ACCEPTED_BG_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];
export const MAX_BG_BYTES = 25 * 1024 * 1024;

export const useGardenBg = create<GardenBgState>((set, get) => {
  const save = (patch: Partial<Prefs>) => {
    set(patch);
    const s = get();
    writePrefs({
      active: s.active,
      render: s.render,
      focus: s.focus,
      customs: s.customs,
      positions: s.positions,
      overlay: s.overlay,
      light: s.light,
      fx: s.fx,
      props: s.props,
      zones: s.zones,
    });
  };
  return {
    ...DEFAULT_PREFS,
    hydrated: false,
    urls: {},
    files: {},
    async hydrate() {
      if (get().hydrated) return;
      const prefs = readPrefs();
      set({ ...prefs, hydrated: true });
      const urls: Record<string, string> = {};
      const alive: CustomBg[] = [];
      for (const c of prefs.customs) {
        const rec = await kv.get<{ blob: Blob }>(blobKey(c.slot)).catch(() => undefined);
        if (rec?.blob) {
          urls[c.slot] = URL.createObjectURL(rec.blob);
          alive.push(c);
        }
      }
      set({ urls });
      if (alive.length !== prefs.customs.length) save({ customs: alive, active: alive.some((c) => `custom:${c.slot}` === prefs.active) || prefs.active.startsWith("preset:") ? prefs.active : DEFAULT_PREFS.active });
      try {
        const res = await fetch("/api/garden-images");
        if (res.ok) set({ files: (await res.json()) as GardenBgState["files"] });
      } catch {
        /* offline: procedural scenes */
      }
    },
    choose: (active) => save({ active }),
    setRender: (render) => save({ render }),
    setFocus: (focus) => save({ focus }),
    async upload(file) {
      if (!ACCEPTED_BG_TYPES.includes(file.type)) throw new Error("Chỉ nhận ảnh .png, .jpg, .webp hoặc .gif.");
      if (file.size > MAX_BG_BYTES) throw new Error("Ảnh lớn hơn 25 MB.");
      const slot = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
      await kv.set(blobKey(slot), { blob: file, name: file.name, size: file.size, savedAt: Date.now() });
      set({ urls: { ...get().urls, [slot]: URL.createObjectURL(file) } });
      save({ customs: [...get().customs, { slot, name: file.name, savedAt: Date.now() }], active: `custom:${slot}` });
    },
    async removeCustom(slot) {
      const db = await userDb();
      await db.delete("kv", blobKey(slot));
      const url = get().urls[slot];
      if (url) URL.revokeObjectURL(url);
      const urls = { ...get().urls };
      delete urls[slot];
      const positions = { ...get().positions };
      delete positions[`custom:${slot}`];
      set({ urls });
      save({ customs: get().customs.filter((c) => c.slot !== slot), positions, active: get().active === `custom:${slot}` ? DEFAULT_PREFS.active : get().active });
    },
    place(bg, key, pos) {
      const cur = get().positions;
      save({ positions: { ...cur, [bg]: { ...(cur[bg] ?? {}), [key]: pos } } });
    },
    resetPositions(bg) {
      const positions = { ...get().positions };
      delete positions[bg];
      save({ positions });
    },
    setOverlay: (overlay) => save({ overlay }),
    setLight: (light) => save({ light }),
    setFx: (fx) => save({ fx }),
    toggleProp(p) {
      const { active, props } = get();
      const cur = propsFor(active, props);
      save({ props: { ...props, [active]: { ...cur, [p]: !cur[p] } } });
    },
    setZone(week, key, zone) {
      const { zones, positions } = get();
      const nextPositions: Prefs["positions"] = {};
      for (const [bg, map] of Object.entries(positions)) {
        const { [key]: _drop, ...rest } = map;
        void _drop;
        nextPositions[bg] = rest;
      }
      save({ zones: { ...zones, [week]: { ...(zones[week] ?? {}), [key]: zone } }, positions: nextPositions });
    },
    resetCustomisation: () => save({ overlay: DEFAULT_PREFS.overlay, light: DEFAULT_PREFS.light, fx: DEFAULT_PREFS.fx, props: {}, render: "pixel", focus: "center" }),
  };
});

/** What to draw for a background: an image URL, a procedural scene id, or the classic diorama. */
export function resolveBackground(
  id: GardenBgId,
  s: Pick<GardenBgState, "urls" | "files">,
): { kind: "image"; url: string } | { kind: "art"; scene: Scene320Id } | { kind: "scene"; scene: GardenPresetId } | { kind: "meadow" } {
  if (id.startsWith("custom:")) {
    const url = s.urls[id.slice(7)];
    return url ? { kind: "image", url } : { kind: "meadow" };
  }
  const preset = id.slice(7) as GardenPresetId;
  const file = s.files[preset];
  if (file) return { kind: "image", url: file };
  if (isScene320(preset)) return { kind: "art", scene: preset };
  return preset === "default-meadow" ? { kind: "meadow" } : { kind: "scene", scene: preset };
}
