import { expandLevel, inferRegister, type ArcSrc, type Duo, type EventSrc, type ParaSrc, type Tri } from "@/data/story/author";
import type { CulinaryPropGoal, CulinaryPropType, HskStage, NpcExpression, NpcId, SichuanBackgroundId, StoryLevel } from "@/types/story";
import { H, SICHUAN_GLOSSARY } from "./world";

/*
 * Compact authoring for 四川街头美食探索记. Every scene is two exchanges; each exchange has three
 * paraphrase variants (first play + two replays) written as [NPC line, NPC reply, learner replies].
 * The first reply of a variant is the optimal one; registers are inferred from the wording.
 *
 *   turn 1  the NPC opens, the learner picks and speaks (after the scene's widget, if any)
 *   turn 2  the NPC follows up on what was just said, the learner picks and speaks again
 *
 * The first turn expands through the shared expandLevel (pinyin, hotspots, clarification lines);
 * the second turn expands the same way from a shadow scene and is attached as `followUps`.
 */

/** [NPC line, NPC reply on success, learner replies (first = optimal)]. */
export type V = readonly [Tri, Tri, readonly Tri[]];
/** Three paraphrase variants of one exchange. */
export type Turn = readonly [V, V, V];

export interface SceneSrc {
  id: string;
  title: Tri;
  bg: SichuanBackgroundId;
  npc: NpcId;
  /** Prop slots of the scene to teach as hotspots. */
  hot: string[];
  /** Target vocabulary (drives the feedback's vocabulary check). */
  vocab: string[];
  mood?: NpcExpression;
  /** A reply that does not fit the first turn (the second turn borrows one from another chapter). */
  wrong?: Tri;
  /** Pragmatic note on the optimal first-turn reply. */
  note?: Duo;
  /** HSK 7–9: a Sichuan-flavoured version of the opening line (🎧 listening challenge). */
  sichuan?: Tri;
  prop?: { type: CulinaryPropType; prompt: Duo; goal?: CulinaryPropGoal };
  /** Rush hour: queue silhouettes. */
  rush?: boolean;
  t: readonly [Turn, Turn];
}

export interface ArcScenes {
  id: string;
  title: Tri;
  summary: Duo;
  events: SceneSrc[];
}

const para = (t: Tri, i: number, note?: Duo): ParaSrc => [t[0], t[1], t[2], inferRegister(t[0]), undefined, i === 0 ? note : undefined];

function toEventSrc(s: SceneSrc, turn: 0 | 1): EventSrc {
  return {
    id: turn === 0 ? s.id : `${s.id}-t2`,
    title: s.title,
    bg: s.bg,
    npc: s.npc,
    hot: turn === 0 ? H(s.bg, ...s.hot) : [],
    ...(turn === 0 && s.mood ? { mood: s.mood } : {}),
    ...(turn === 0 && s.wrong ? { wrong: [s.wrong] } : {}),
    ...(turn === 0 && s.sichuan ? { sichuan: s.sichuan } : {}),
    ...(turn === 0 && s.rush ? { rush: true } : {}),
    opts: [],
    v: s.t[turn].map(([npc, ok, say], vi) => ({ npc, ok, say: say.map((r, i) => para(r, i, vi === 0 && turn === 0 ? s.note : undefined)) })),
  };
}

/** Expand one HSK band: first turns via expandLevel, second turns attached as `followUps`. */
export function expandScenes(level: HskStage, competency: Duo, arcs: ArcScenes[], prefix: string): StoryLevel {
  const main: ArcSrc[] = arcs.map((a) => ({ id: a.id, title: a.title, summary: a.summary, events: a.events.map((e) => toEventSrc(e, 0)) }));
  const shadow: ArcSrc[] = arcs.map((a) => ({ id: a.id, title: a.title, summary: a.summary, events: a.events.map((e) => toEventSrc(e, 1)) }));
  const out = expandLevel(level, competency, main, SICHUAN_GLOSSARY, prefix);
  const second = expandLevel(level, competency, shadow, SICHUAN_GLOSSARY, prefix);
  out.arcs.forEach((arc, ai) =>
    arc.events.forEach((ev, ei) => {
      const src = arcs[ai].events[ei];
      ev.followUps = [second.arcs[ai].events[ei].variants];
      ev.keyWords = src.vocab;
      if (src.prop) ev.interactiveProp = { type: src.prop.type, promptLabelByLang: { en: src.prop.prompt[0], vi: src.prop.prompt[1] }, ...(src.prop.goal ? { culinary: src.prop.goal } : {}) };
    }),
  );
  return out;
}
