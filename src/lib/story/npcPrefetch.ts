"use client";
import type { DialogueVariant, HskStage, ScenarioMemory, StoryEvent, StoryProgress } from "@/types/story";
import { playCountFor, replayVariant } from "./replayParaphraseEngine";
import { emptyMemory, fillLine, recallLineFor } from "./scenarioMemory";
import { AUTO_ADVANCE_LINE, npcRateFor, WRONG_CHOICE_LINES } from "./storyEngine";
import { clerkNpc, prefetchNpcLines } from "./ttsEngine";

/*
 * Which NPC lines to fetch ahead, likeliest first, so every line the NPC can say in a scene is
 * already in memory when it appears (no network wait when a line shows or 🔊 is pressed).
 */

type Turn = Pick<DialogueVariant, "npcLine" | "options" | "npcFollowUpSuccess" | "npcFollowUpConfused">;

/** The exchanges of one play of a scene: the variant's own, then its follow-up turns in order. */
export function turnsForPlay(event: Pick<StoryEvent, "followUps">, variant: DialogueVariant, index: number): Turn[] {
  return [variant, ...(variant.turns ?? (event.followUps ?? []).map((set) => set[index % set.length]))];
}

/**
 * Every line the NPC may say from `fromTurn` on: that turn's line, the replies to it (tailored
 * replies, success, confused), the "that doesn't fit" lines, then the next turns the same way.
 */
export function npcLinesAhead(turns: Turn[], fromTurn: number, memory: ScenarioMemory, opening?: string | null): string[] {
  const out: string[] = [];
  const add = (s: string | undefined | null) => s && !out.includes(s) && out.push(s);
  for (let t = Math.max(0, fromTurn); t < turns.length; t++) {
    const turn = turns[t];
    add(t === 0 && opening ? opening : fillLine(turn.npcLine, memory).chinese);
    for (const o of turn.options) if (o.npcReplyOverride) add(fillLine(o.npcReplyOverride, memory).chinese);
    add(fillLine(turn.npcFollowUpSuccess, memory).chinese);
    add(fillLine(turn.npcFollowUpConfused, memory).chinese);
    if (t === fromTurn) {
      add(WRONG_CHOICE_LINES[0].chinese);
      add(AUTO_ADVANCE_LINE.chinese);
    }
  }
  for (const w of WRONG_CHOICE_LINES) add(w.chinese);
  return out;
}

/** The first thing the NPC says when a scene opens on its `playCount`-th play. */
export function openingLine(event: StoryEvent, playCount: number, memory: ScenarioMemory): string {
  return (recallLineFor(event, memory) ?? fillLine(replayVariant(event, playCount).variant.npcLine, memory)).chinese;
}

/** Fetch a scene's opening line before the learner opens it (hub: the Start/Continue scene, hovered scenes). */
export function warmSceneOpening(story: { id: string; npcRate?(level: HskStage): number }, event: StoryEvent, level: HskStage, progress: StoryProgress) {
  const memory = progress.memory ?? emptyMemory();
  const rate = story.npcRate?.(level) ?? npcRateFor(level);
  prefetchNpcLines([openingLine(event, playCountFor(story.id, event.id, progress), memory)], clerkNpc(event.npcId), rate);
}
