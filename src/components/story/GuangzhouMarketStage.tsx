"use client";
import { MARKET_SLOTS, MARKET_ZONES, productById, productByName, productsInZone, type MarketProduct } from "@/data/stories/guangzhou/zones";
import { storyLabel } from "@/lib/story/storyText";
import type { MarketZoneId, SceneHotspot, StoryEvent } from "@/types/story";
import { ScenarioStage, type ScenarioStageProps } from "./ScenarioStage";

/*
 * The 广州菜市场 stage: the shared full-screen ScenarioStage with the market art. In dialogue the stall
 * is fully stocked: the scene's own hotspots, plus every other good of the zone on its free slots, so
 * every spot of the stall teaches a word (walls, floor and canopy are covered by the surfaces).
 */

/** Every good of a zone as a hotspot on its own slot ("…slot:g1" tells the stage where to draw it). */
export function marketZoneHotspots(zone: MarketZoneId): SceneHotspot[] {
  const slots = MARKET_SLOTS[zone];
  return productsInZone(zone)
    .filter((p) => slots[p.slot])
    .map((p) => ({
      id: `${zone}:${p.id}:slot:${p.slot}`,
      word: p.productName,
      pinyin: p.pinyin,
      glossByLang: { en: p.en, vi: p.vi },
      hskLevel: p.hsk,
      bounds: slots[p.slot],
    }));
}

const slotOf = (h: SceneHotspot) => (h.id.includes("slot:") ? h.id.split("slot:").pop()! : h.id.split("-").pop()!);

/** The scene's hotspots, with the rest of the zone's goods filling the free slots. */
export function stockedHotspots(zone: MarketZoneId, own: SceneHotspot[]): SceneHotspot[] {
  const taken = new Set(own.filter((h) => !h.isNpc).map(slotOf));
  const words = new Set(own.map((h) => h.word));
  return [...own, ...marketZoneHotspots(zone).filter((h) => !taken.has(slotOf(h)) && !words.has(h.word))];
}

/** The catalogue row behind a hotspot (null for walls, floors and other surfaces). */
export function productForHotspot(h: SceneHotspot): MarketProduct | null {
  const id = h.id.split(":")[1];
  return (id && productById(id)) || productByName(h.word) || null;
}

/** The zone's name for labels. */
export function marketZoneName(zone: MarketZoneId) {
  const z = MARKET_ZONES.find((m) => m.id === zone)!;
  return { zh: z.zh, tr: storyLabel({ en: z.en, vi: z.vi }) };
}

export function GuangzhouMarketStage({ event, ...props }: ScenarioStageProps & { event: StoryEvent }) {
  const zone = props.backgroundId as MarketZoneId;
  return <ScenarioStage {...props} hotspots={stockedHotspots(zone, event.hotspots)} />;
}
