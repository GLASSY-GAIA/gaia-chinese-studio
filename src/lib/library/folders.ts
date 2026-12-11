"use client";
import { L } from "@/i18n/messages";
import { create } from "zustand";
import { LS } from "../storage/migrate";
import { getRepository } from "../storage/repository";
import { markDirty } from "../sync/hooks";
import type { ContentItem } from "../types/domain";

/**
 * THƯ VIỆN → Nội dung folders ("Thư mục"). The folder list lives in localStorage
 * (gaia_studio_folders) and syncs as one record; each content item points at a folder with
 * `folderId` (null = Chưa phân loại). Deleting a folder never deletes content.
 */

export type FolderColor = "blush" | "mint" | "lavender" | "cream" | "sky" | "peach";
export type FolderIcon = "general" | "film" | "book" | "podcast" | "exam" | "star";
export interface ContentFolder {
  id: string;
  name: string;
  color: FolderColor;
  /** Pixel icon on the folder card (older folders have none: 📁 Chung). */
  icon?: FolderIcon;
  createdAt: string;
}

export const FOLDER_ICONS: Array<{ id: FolderIcon; glyph: string; name: string }> = [
  { id: "general", glyph: "📁", name: L("Chung", "General") },
  { id: "film", glyph: "🎬", name: L("Phim & Video", "Film & Video") },
  { id: "book", glyph: "📖", name: L("Truyện & Sách", "Stories & Books") },
  { id: "podcast", glyph: "🎙", name: "Podcast" },
  { id: "exam", glyph: "🎓", name: L("Ôn thi HSK", "HSK Prep") },
  { id: "star", glyph: "⭐", name: L("Yêu thích", "Favourites") },
];
export const folderGlyph = (i: FolderIcon | undefined) => FOLDER_ICONS.find((x) => x.id === i)?.glyph ?? "📁";

export const FOLDER_COLORS: Array<{ id: FolderColor; name: string; hex: string }> = [
  { id: "blush", name: L("Hồng phấn", "Blush pink"), hex: "#F5D5DD" },
  { id: "mint", name: L("Xanh bạc hà", "Mint"), hex: "#C9E8D8" },
  { id: "lavender", name: L("Oải hương", "Lavender"), hex: "#DDD5F1" },
  { id: "cream", name: L("Vàng kem", "Cream"), hex: "#F6E7B4" },
  { id: "sky", name: L("Xanh trời", "Sky blue"), hex: "#CFE6F5" },
  { id: "peach", name: L("Đào nhạt", "Peach"), hex: "#F9D9C4" },
];
export const folderHex = (c: FolderColor | undefined) => FOLDER_COLORS.find((x) => x.id === c)?.hex ?? FOLDER_COLORS[0].hex;

export function readFolders(): ContentFolder[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const v = JSON.parse(localStorage.getItem(LS.folders) ?? "[]") as ContentFolder[];
    return Array.isArray(v) ? v.filter((f) => f?.id && f.name) : [];
  } catch {
    return [];
  }
}

function writeFolders(folders: ContentFolder[]) {
  try {
    localStorage.setItem(LS.folders, JSON.stringify(folders));
  } catch {
    /* private mode */
  }
  markDirty({ kind: "folders" });
}

const newFolderId = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `f-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`);

/** Clean a folder name: trimmed, single spaces, at most 40 characters. */
export const cleanFolderName = (name: string) => name.trim().replace(/\s+/g, " ").slice(0, 40);

interface FolderState {
  folders: ContentFolder[];
  hydrated: boolean;
  hydrate(): void;
  /** Re-read after a cloud merge. */
  reload(): void;
  create(name: string, color: FolderColor, icon?: FolderIcon): ContentFolder | null;
  rename(id: string, name: string): void;
  /** Rename, recolour and re-icon in one go (✎ on a folder card). */
  edit(id: string, patch: { name?: string; color?: FolderColor; icon?: FolderIcon }): void;
  recolor(id: string, color: FolderColor): void;
  /** Delete a folder; its items move to Chưa phân loại (nothing is deleted). */
  remove(id: string): Promise<void>;
}

export const useFolders = create<FolderState>((set, get) => ({
  folders: [],
  hydrated: false,
  hydrate() {
    if (get().hydrated) return;
    set({ folders: readFolders(), hydrated: true });
  },
  reload() {
    set({ folders: readFolders(), hydrated: true });
  },
  create(name, color, icon = "general") {
    const n = cleanFolderName(name);
    if (!n) return null;
    const existing = get().folders.find((f) => f.name.toLowerCase() === n.toLowerCase());
    if (existing) return existing;
    const f: ContentFolder = { id: newFolderId(), name: n, color, icon, createdAt: new Date().toISOString() };
    const folders = [...get().folders, f];
    set({ folders });
    writeFolders(folders);
    return f;
  },
  rename(id, name) {
    const n = cleanFolderName(name);
    if (!n) return;
    const folders = get().folders.map((f) => (f.id === id ? { ...f, name: n } : f));
    set({ folders });
    writeFolders(folders);
  },
  edit(id, patch) {
    const name = patch.name === undefined ? undefined : cleanFolderName(patch.name);
    const folders = get().folders.map((f) => (f.id === id ? { ...f, ...(name ? { name } : {}), ...(patch.color ? { color: patch.color } : {}), ...(patch.icon ? { icon: patch.icon } : {}) } : f));
    set({ folders });
    writeFolders(folders);
  },
  recolor(id, color) {
    const folders = get().folders.map((f) => (f.id === id ? { ...f, color } : f));
    set({ folders });
    writeFolders(folders);
  },
  async remove(id) {
    const folders = get().folders.filter((f) => f.id !== id);
    set({ folders });
    writeFolders(folders);
    const repo = getRepository();
    const items = await repo.listContent({ includeArchived: true });
    for (const it of items) if (it.folderId === id) await repo.putContent({ ...it, folderId: null });
  },
}));

/**
 * Items from before folders had ids carry a folder NAME (`folder`). Give each name a folder
 * (created once) and point the items at it. Returns the items that changed.
 */
export function migrateFolderNames(items: ContentItem[], folders: ContentFolder[]): { folders: ContentFolder[]; items: ContentItem[] } {
  const out = [...folders];
  const changed: ContentItem[] = [];
  items.forEach((it) => {
    if (it.folderId || !it.folder) return;
    const name = cleanFolderName(it.folder);
    let f = out.find((x) => x.name.toLowerCase() === name.toLowerCase());
    if (!f) {
      f = { id: newFolderId(), name, color: FOLDER_COLORS[out.length % FOLDER_COLORS.length].id, createdAt: new Date().toISOString() };
      out.push(f);
    }
    changed.push({ ...it, folderId: f.id, folder: null });
  });
  return { folders: out, items: changed };
}

/** Run the name → id migration against storage (once per load of the library). */
export async function migrateLegacyFolders(items: ContentItem[]): Promise<boolean> {
  const st = useFolders.getState();
  st.hydrate();
  const m = migrateFolderNames(items, useFolders.getState().folders);
  if (!m.items.length) return false;
  useFolders.setState({ folders: m.folders });
  writeFolders(m.folders);
  for (const it of m.items) await getRepository().putContent(it);
  return true;
}
