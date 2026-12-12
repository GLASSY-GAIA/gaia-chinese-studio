/*
 * Test helper: render the stage a story event is played on (the same component StoryPlayer picks
 * for the story) to static SVG markup, so tests can read what the background actually shows.
 */
import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { StoryEvent } from "@/types/story";
import { ScenarioStage } from "@/components/story/ScenarioStage";
import { MetroDidiStage } from "@/components/story/MetroDidiStage";
import { PkuRentalStage } from "@/components/story/PkuRentalStage";
import { SichuanFoodStage } from "@/components/story/SichuanFoodStage";
import { LivestreamShoppingStage } from "@/components/story/LivestreamShoppingStage";
import { GuangdongFactoryStage } from "@/components/story/GuangdongFactoryStage";
import { RetailCareerStage } from "@/components/story/RetailCareerStage";
import { MixueStage } from "@/components/story/MixueStage";
import { MeiyijiaStage, zoneHotspots } from "@/components/story/MeiyijiaStage";
import { GuangzhouMarketStage, marketZoneHotspots } from "@/components/story/GuangzhouMarketStage";
import { isLuckinZoneId, orderCodesIn } from "@/data/stories/luckin/catalog";

export function stageElement(stage: string | undefined, event: StoryEvent): ReactElement {
  const common = { backgroundId: event.backgroundId, npcId: event.npcId, expression: "neutral" as never, hotspots: event.hotspots, onPick: () => undefined };
  const bg = event.backgroundId as never;
  // The stage components each take their own props; the shared ones are enough to draw the scene.
  const make = (c: unknown, props: Record<string, unknown>) => createElement(c as never, props as never);
  switch (stage) {
    case "metro":
      return make(MetroDidiStage, { ...common, event });
    case "pku":
      return make(PkuRentalStage, { ...common, event });
    case "sichuan":
      return make(SichuanFoodStage, { ...common, event });
    case "livestream":
      return make(LivestreamShoppingStage, { ...common, event });
    case "guangdong":
      return make(GuangdongFactoryStage, { ...common, event });
    case "retail":
      return make(RetailCareerStage, { ...common, event });
    case "mixue":
      return make(MixueStage, { ...common, backgroundId: bg });
    case "meiyijia":
      return make(MeiyijiaStage, { ...common, event, hotspots: [...event.hotspots, ...zoneHotspots(bg)] });
    case "market":
      return make(GuangzhouMarketStage, { ...common, event: { ...event, hotspots: [...event.hotspots, ...marketZoneHotspots(bg)] } });
    default:
      // the same props StoryPlayer passes for a dialogue scene
      return make(ScenarioStage, { ...common, rush: event.rush, orderCodes: isLuckinZoneId(event.backgroundId) ? orderCodesIn(event) : undefined });
  }
}

export const renderStage = (stage: string | undefined, event: StoryEvent) => renderToStaticMarkup(stageElement(stage, event));

/** Every piece of text the stage draws (SVG <text> and HTML labels), entity-decoded, one per entry. */
export function stageTexts(html: string): string[] {
  const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, " ");
  const out: string[] = [];
  for (const m of html.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)) out.push(decode(m[1].replace(/<[^>]+>/g, "")).trim());
  for (const m of html.matchAll(/>([^<>]+)</g)) {
    const t = decode(m[1]).trim();
    if (t && !out.includes(t)) out.push(t);
  }
  return out.filter(Boolean);
}
