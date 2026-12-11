"use client";
import { STORAGE_NS as NS } from "@/config/storageNs";
import { type DBSchema, type IDBPDatabase, openDB } from "idb";
import type { Chapter } from "./bgm-catalog";

/*
 * "Nhạc của bạn": the learner's own background music.
 *   - YouTube links: { id: "yt:<videoId>", videoId, title, chapters } in localStorage (gaia_studio_custom_yt_bgm);
 *   - audio files: metadata in localStorage (gaia_studio_custom_bgm_files), the file itself in
 *     IndexedDB (gaia_studio_bgm_files), so large MP3s don't hit the ~5 MB localStorage quota.
 */

export interface CustomYt {
  id: `yt:${string}`;
  videoId: string;
  title: string;
  chapters: Chapter[];
}
export interface CustomFile {
  id: `mp3:${string}`;
  title: string;
  mime: string;
  size: number;
}

const YT_KEY = `${NS}_custom_yt_bgm`;
const FILE_KEY = `${NS}_custom_bgm_files`;

function read<T>(key: string): T[] {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
function write(key: string, v: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* quota / private mode */
  }
}

export const loadCustomYt = (): CustomYt[] => read<CustomYt>(YT_KEY).filter((x) => x?.id?.startsWith("yt:") && x.videoId);
export const loadCustomFiles = (): CustomFile[] => read<CustomFile>(FILE_KEY).filter((x) => x?.id?.startsWith("mp3:"));
export const saveCustomYt = (list: CustomYt[]) => write(YT_KEY, list);
export const saveCustomFiles = (list: CustomFile[]) => write(FILE_KEY, list);

interface BgmDB extends DBSchema {
  files: { key: string; value: Blob };
}
let dbp: Promise<IDBPDatabase<BgmDB>> | null = null;
const db = () =>
  (dbp ??= openDB<BgmDB>(`${NS}_bgm_files`, 1, {
    upgrade(d) {
      d.createObjectStore("files");
    },
  }));

export async function putBgmFile(id: string, blob: Blob) {
  await (await db()).put("files", blob, id);
}
export async function getBgmFile(id: string): Promise<Blob | undefined> {
  return (await db()).get("files", id);
}
export async function deleteBgmFile(id: string) {
  await (await db()).delete("files", id);
}

export const AUDIO_ACCEPT = ".mp3,.m4a,.wav,.ogg,.opus,.aac,.flac,audio/*";
