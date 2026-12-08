"use client";
import { STORAGE_NS as NS } from "@/config/storageNs";
import { ingestText } from "../pipeline/ingest";
import { EDITION } from "@/config/appEdition";
import { SAMPLE_JA_CAFE_TEXT, SAMPLE_JA_LAMP_TEXT, SAMPLE_KO_CAFE_TEXT, SAMPLE_KO_LAMP_TEXT } from "../samples-jk";
import { SAMPLE_EN_CAFE_TEXT, SAMPLE_EN_LAMP_TEXT } from "../samples";
import { getRepository } from "../storage/repository";
import { DATA_SYNCED_EVENT } from "../sync/reload";
import { activeWorkspace, scoped, type WorkspaceId } from "./workspace";

/** Set once a workspace has been offered its starter content, so deleting it sticks (gaia_studio_${ws}_starter_seeded). */
export const seededKey = (ws: WorkspaceId) => scoped(`${NS}_starter_seeded`, ws);
/** The 🇬🇧 workspace's flag (kept from before ja/ko/fr existed). */
export const EN_SEEDED_KEY = seededKey("en");

type Starter = Exclude<WorkspaceId, "vi">;

/** Starter titles: the Chinese title, then the title in the workspace language. */
export const STARTER_TITLES: Record<Starter, { lamp: string; cafe: string }> = {
  en: { lamp: "一盏温暖的灯 — A Warm Lamp", cafe: "在咖啡馆点单 — Ordering at a Café" },
  ja: { lamp: "一盏温暖的灯 — 温かい灯り", cafe: "在咖啡馆点单 — カフェで注文" },
  ko: { lamp: "一盏温暖的灯 — 따뜻한 등불", cafe: "在咖啡馆点单 — 카페에서 주문하기" },
  fr: { lamp: "一盏温暖的灯 — Une lampe chaleureuse", cafe: "在咖啡馆点单 — Commander au café" },
  th: { lamp: "一盏温暖的灯 — โคมไฟอันอบอุ่น", cafe: "在咖啡馆点单 — สั่งกาแฟที่คาเฟ่" },
  id: { lamp: "一盏温暖的灯 — Lampu yang Hangat", cafe: "在咖啡馆点单 — Memesan di Kafe" },
  ms: { lamp: "一盏温暖的灯 — Lampu yang Hangat", cafe: "在咖啡馆点单 — Membuat Pesanan di Kafe" },
  de: { lamp: "一盏温暖的灯 — Eine warme Lampe", cafe: "在咖啡馆点单 — Bestellen im Café" },
  it: { lamp: "一盏温暖的灯 — Una lampada calda", cafe: "在咖啡馆点单 — Ordinare al bar" },
  ru: { lamp: "一盏温暖的灯 — Тёплая лампа", cafe: "在咖啡馆点单 — Заказ в кафе" },
  ar: { lamp: "一盏温暖的灯 — مصباح دافئ", cafe: "在咖啡馆点单 — الطلب في المقهى" },
  es: { lamp: "一盏温暖的灯 — Una lámpara cálida", cafe: "在咖啡馆点单 — Pedir en la cafetería" },
  pt: { lamp: "一盏温暖的灯 — Uma luminária aconchegante", cafe: "在咖啡馆点单 — Pedindo na cafeteria" },
  hi: { lamp: "一盏温暖的灯 — एक गर्म रोशनी वाला लैंप", cafe: "在咖啡馆点单 — कैफ़े में ऑर्डर देना" },
  zh: { lamp: "一盏温暖的灯 — 温暖的灯光", cafe: "在咖啡馆点单 — 咖啡馆里的对话" },
  da: { lamp: "一盏温暖的灯 — En varm lampe", cafe: "在咖啡馆点单 — Bestilling på en café" },
  tl: { lamp: "一盏温暖的灯 — Isang mainit na lampara", cafe: "在咖啡馆点单 — Pag-order sa kapihan" },
};

/** The starter pack of a workspace, oldest first (the lamp story, HSK 2–3, ends up on top of READ). */
export function starterFor(ws: Starter | "vi") {
  if (EDITION.target !== "zh") {
    const ja = EDITION.target === "ja";
    return [
      { title: ja ? "カフェで注文" : "카페에서 주문하기", text: ja ? SAMPLE_JA_CAFE_TEXT : SAMPLE_KO_CAFE_TEXT },
      { title: ja ? "温かい明かり" : "따뜻한 불빛", text: ja ? SAMPLE_JA_LAMP_TEXT : SAMPLE_KO_LAMP_TEXT },
    ] as const;
  }
  if (ws === "vi") return [] as const;
  return [
    { title: STARTER_TITLES[ws].cafe, text: SAMPLE_EN_CAFE_TEXT },
    { title: STARTER_TITLES[ws].lamp, text: SAMPLE_EN_LAMP_TEXT },
  ] as const;
}
export const EN_STARTER = starterFor("en");

let running: Promise<number> | null = null;

/**
 * First visit to an empty en/ja/ko/fr/th/id/ms/de/it/ru/ar/es/pt/hi workspace: add the lamp story (HSK 2–3) and the café dialogue
 * (HSK 1–2), with built-in translations in the workspace language. Runs once per browser and
 * workspace; never touches the 🇻🇳 workspace. Resolves to the number of items added.
 */
export function seedStarter(): Promise<number> {
  const ws = activeWorkspace();
  // The Chinese app's 🇻🇳 workspace predates the starter pack; the Japanese / Korean apps seed every workspace.
  if ((ws === "vi" && EDITION.target === "zh") || typeof window === "undefined") return Promise.resolve(0);
  const key = seededKey(ws);
  if (localStorage.getItem(key)) return Promise.resolve(0);
  running ??= (async () => {
    const existing = await getRepository().listContent({ includeArchived: true });
    localStorage.setItem(key, new Date().toISOString());
    if (existing.length) return 0;
    const pack = starterFor(ws);
    for (const s of pack) await ingestText(s.title, s.text);
    window.dispatchEvent(new Event(DATA_SYNCED_EVENT));
    return pack.length;
  })().catch(() => {
    localStorage.removeItem(key);
    return 0;
  });
  return running;
}
