"use client";
import { ingestText } from "../pipeline/ingest";
import { SAMPLE_EN_CAFE_TEXT, SAMPLE_EN_CAFE_TITLE, SAMPLE_EN_LAMP_TEXT, SAMPLE_EN_LAMP_TITLE } from "../samples";
import { getRepository } from "../storage/repository";
import { DATA_SYNCED_EVENT } from "../sync/reload";
import { activeWorkspace } from "./workspace";

/** Set once the 🇬🇧 workspace has been offered its starter content, so deleting it sticks. */
export const EN_SEEDED_KEY = "gaia_studio_en_starter_seeded";

/** The 🇬🇧 Chinese – English starter pack, oldest first (the lamp story ends up on top of READ). */
export const EN_STARTER = [
  { title: SAMPLE_EN_CAFE_TITLE, text: SAMPLE_EN_CAFE_TEXT },
  { title: SAMPLE_EN_LAMP_TITLE, text: SAMPLE_EN_LAMP_TEXT },
] as const;

let running: Promise<number> | null = null;

/**
 * First visit to an empty Chinese – English workspace: add "一盏温暖的灯 — A Warm Lamp" and
 * "在咖啡馆点单 — Ordering at a Café" (with built-in English translations). Runs once per browser;
 * never touches the 🇻🇳 workspace. Resolves to the number of items added.
 */
export function seedEnglishStarter(): Promise<number> {
  if (activeWorkspace() !== "en" || typeof window === "undefined") return Promise.resolve(0);
  if (localStorage.getItem(EN_SEEDED_KEY)) return Promise.resolve(0);
  running ??= (async () => {
    const existing = await getRepository().listContent({ includeArchived: true });
    localStorage.setItem(EN_SEEDED_KEY, new Date().toISOString());
    if (existing.length) return 0;
    for (const s of EN_STARTER) await ingestText(s.title, s.text);
    window.dispatchEvent(new Event(DATA_SYNCED_EVENT));
    return EN_STARTER.length;
  })().catch(() => {
    localStorage.removeItem(EN_SEEDED_KEY);
    return 0;
  });
  return running;
}
