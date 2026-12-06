"use client";
import { create } from "zustand";
import { kv, userDb } from "../storage/localdb";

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

export type GardenPresetId = "default-meadow" | "sakura-courtyard" | "lakeside-picnic" | "pixel-tea-shop" | "classical-pavilion";

export const GARDEN_PRESETS: Array<{ id: GardenPresetId; name: string; desc: string }> = [
  { id: "default-meadow", name: "Đồng Cỏ Mặc Định", desc: "Đồi cỏ pastel, hàng rào, ao nhỏ" },
  { id: "sakura-courtyard", name: "Vườn Anh Đào", desc: "Anh đào hồng, lối đá, hàng rào trắng, ghế gỗ & nhà nhỏ" },
  { id: "lakeside-picnic", name: "Bờ Sông Dã Ngoại", desc: "Đồng cỏ nắng, cẩm tú cầu, bàn picnic, bờ sông & cầu gỗ" },
  { id: "pixel-tea-shop", name: "Tiệm Trà Phố Cổ", desc: "Phố tiệm trà gỗ, sàn hiên, đèn đá & hoa anh đào" },
  { id: "classical-pavilion", name: "Hoa Viên Cổ Điển", desc: "Đình cổ, ao sen cá chép, đèn lồng đỏ, hòn non bộ & lối đá" },
];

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
}

const LS_KEY = "gg.garden.bg";
const DEFAULT_PREFS: Prefs = { active: "preset:default-meadow", render: "pixel", focus: "center", customs: [], positions: {} };
const blobKey = (slot: string) => `gardenbg:${slot}`;

function readPrefs(): Prefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const p = JSON.parse(localStorage.getItem(LS_KEY) ?? "null") as Partial<Prefs> | null;
    return { ...DEFAULT_PREFS, ...(p ?? {}), customs: Array.isArray(p?.customs) ? p.customs : [], positions: p?.positions ?? {} };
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
}

export const ACCEPTED_BG_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];
export const MAX_BG_BYTES = 25 * 1024 * 1024;

export const useGardenBg = create<GardenBgState>((set, get) => {
  const save = (patch: Partial<Prefs>) => {
    set(patch);
    const s = get();
    writePrefs({ active: s.active, render: s.render, focus: s.focus, customs: s.customs, positions: s.positions });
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
  };
});

/** What to draw for a background: an image URL, a procedural scene id, or the classic diorama. */
export function resolveBackground(
  id: GardenBgId,
  s: Pick<GardenBgState, "urls" | "files">,
): { kind: "image"; url: string } | { kind: "scene"; scene: GardenPresetId } | { kind: "meadow" } {
  if (id.startsWith("custom:")) {
    const url = s.urls[id.slice(7)];
    return url ? { kind: "image", url } : { kind: "meadow" };
  }
  const preset = id.slice(7) as GardenPresetId;
  const file = s.files[preset];
  if (file) return { kind: "image", url: file };
  return preset === "default-meadow" ? { kind: "meadow" } : { kind: "scene", scene: preset };
}
