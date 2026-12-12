import type { StoryArc, StoryEvent, StoryLevel } from "@/types/story";
import { HAIDILAO_STORY } from "./haidilao";
import { GZM_STORY } from "./guangzhouMarketStory";
import { MEIYIJIA_STORY } from "./meiyijiaStory";
import { RJ_STORY } from "./retailJobInterviewStory";
import { LUCKIN_STORY } from "./luckinCoffeeStory";
import { MIXUE_STORY } from "./mixueStory";
import { MD_STORY } from "./metroDidiCampaign";
import { PKU_STORY } from "./pkuRentalStory";
import { SC_STORY } from "./sichuanFoodStory";
import { LS_STORY } from "./livestreamShoppingStory";
import { GD_STORY } from "./guangdongFactoryStory";
import type { StoryMeta } from "./types";

export type { StoryBadge, StoryMeta, StoryRewards } from "./types";

/** Every story in the hub, in display order. */
export const STORIES: StoryMeta[] = [HAIDILAO_STORY, MEIYIJIA_STORY, GZM_STORY, LUCKIN_STORY, MIXUE_STORY, RJ_STORY, PKU_STORY, MD_STORY, SC_STORY, LS_STORY, GD_STORY];

export const DEFAULT_STORY_ID = STORIES[0].id;

export function storyById(id: string | null | undefined): StoryMeta {
  return STORIES.find((s) => s.id === id) ?? STORIES[0];
}

export interface FoundEvent {
  story: StoryMeta;
  level: StoryLevel;
  arc: StoryArc;
  event: StoryEvent;
}

/** Find an event in any story. */
export function findStoryEvent(eventId: string): FoundEvent | null {
  for (const story of STORIES)
    for (const level of story.levels())
      for (const arc of level.arcs) {
        const event = arc.events.find((e) => e.id === eventId);
        if (event) return { story, level, arc, event };
      }
  return null;
}
