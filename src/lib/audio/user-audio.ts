import { kv } from "../storage/localdb";

/**
 * The learner's own audio files, kept in IndexedDB (never uploaded anywhere):
 *   bgm         — one long background-music MP3 sliced by timestamps
 *   sfx:<slot>  — a replacement (or the "custom" slot) for an ambient sound layer
 */
export interface UserAudio {
  blob: Blob;
  name: string;
  size: number;
  savedAt: number;
}

const key = (slot: string) => `audio:${slot}`;
const listeners = new Set<() => void>();

export const onUserAudioChange = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};

export async function getUserAudio(slot: string): Promise<UserAudio | null> {
  return (await kv.get<UserAudio>(key(slot)).catch(() => undefined)) ?? null;
}

export async function putUserAudio(slot: string, file: File | Blob, name = (file as File).name ?? slot): Promise<UserAudio> {
  const rec: UserAudio = { blob: file, name, size: file.size, savedAt: Date.now() };
  await kv.set(key(slot), rec);
  listeners.forEach((f) => f());
  return rec;
}

export async function removeUserAudio(slot: string): Promise<void> {
  const db = await import("../storage/localdb").then((m) => m.userDb());
  await db.delete("kv", key(slot));
  listeners.forEach((f) => f());
}
