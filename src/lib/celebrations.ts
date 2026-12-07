import { LS } from "./storage/migrate";
/** One-time celebrations ("celebratedMilestones" in localStorage): each key fires at most once. */
export const CELEBRATED_KEY = LS.celebrated;

function read(): string[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const v = JSON.parse(localStorage.getItem(CELEBRATED_KEY) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function wasCelebrated(key: string): boolean {
  return read().includes(key);
}

/** Marks `key` as celebrated; returns true only the first time. */
export function celebrateOnce(key: string): boolean {
  const list = read();
  if (list.includes(key)) return false;
  try {
    localStorage.setItem(CELEBRATED_KEY, JSON.stringify([...list, key].slice(-400)));
  } catch {
    /* ignore */
  }
  return true;
}
