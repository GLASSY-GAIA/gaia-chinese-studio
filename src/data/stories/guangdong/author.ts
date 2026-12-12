import { expandLevel, inferRegister, type ArcSrc, type Duo, type EventSrc, type ParaSrc, type Tri } from "@/data/story/author";
import type { GuangdongBackgroundId, GuangdongPropGoal, HskStage, ManufacturingPropType, NpcExpression, NpcId, StoryLevel } from "@/types/story";
import { GUANGDONG_GLOSSARY, H } from "./world";

/*
 * Compact authoring for 广东工厂参观记 (the same shape as 中国直播间购物记). Every scene is two
 * exchanges; each exchange has three paraphrase variants (first play + two replays) written as
 * [NPC line, NPC reply on success, learner replies]. The first reply of a variant is the optimal one.
 *
 *   turn 1  the NPC opens, the learner picks and speaks (after the scene's widget, if any)
 *   turn 2  the NPC follows up on what was just said, the learner picks and speaks again
 */

/** [NPC line, NPC reply on success, learner replies (first = optimal)]. */
export type V = readonly [Tri, Tri, readonly Tri[]];
/** Three paraphrase variants of one exchange. */
export type Turn = readonly [V, V, V];

export interface SceneSrc {
  id: string;
  title: Tri;
  bg: GuangdongBackgroundId;
  npc: NpcId;
  /** Prop slots of the scene to teach as hotspots. */
  hot: string[];
  /** Target vocabulary (drives the feedback's vocabulary check). */
  vocab: string[];
  mood?: NpcExpression;
  /** The NPC is on a phone or video call. */
  call?: boolean;
  /** A reply that does not fit the first turn. */
  wrong?: Tri;
  /** In-character "didn't catch that" for the first turn (else the setting's own). */
  huh?: Tri;
  /** Pragmatic note on the optimal first-turn reply. */
  note?: Duo;
  prop?: { type: ManufacturingPropType; prompt: Duo; goal?: GuangdongPropGoal };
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
    ...(s.call ? { call: true } : {}),
    ...(turn === 0 && s.mood ? { mood: s.mood } : {}),
    ...(turn === 0 && s.wrong ? { wrong: [s.wrong] } : {}),
    opts: [],
    v: s.t[turn].map(([npc, ok, say], vi) => ({ npc, ok, ...(turn === 0 && s.huh ? { huh: s.huh } : {}), say: say.map((r, i) => para(r, i, vi === 0 && turn === 0 ? s.note : undefined)) })),
  };
}

/** Expand one HSK band: first turns via expandLevel, second turns attached as `followUps`. */
export function expandScenes(level: HskStage, competency: Duo, arcs: ArcScenes[], prefix: string): StoryLevel {
  const main: ArcSrc[] = arcs.map((a) => ({ id: a.id, title: a.title, summary: a.summary, events: a.events.map((e) => toEventSrc(e, 0)) }));
  const shadow: ArcSrc[] = arcs.map((a) => ({ id: a.id, title: a.title, summary: a.summary, events: a.events.map((e) => toEventSrc(e, 1)) }));
  const out = expandLevel(level, competency, main, GUANGDONG_GLOSSARY, prefix);
  const second = expandLevel(level, competency, shadow, GUANGDONG_GLOSSARY, prefix);
  out.arcs.forEach((arc, ai) =>
    arc.events.forEach((ev, ei) => {
      const src = arcs[ai].events[ei];
      ev.followUps = [second.arcs[ai].events[ei].variants];
      ev.keyWords = src.vocab;
      if (src.prop) ev.interactiveProp = { type: src.prop.type, promptLabelByLang: { en: src.prop.prompt[0], vi: src.prop.prompt[1] }, ...(src.prop.goal ? { guangdong: src.prop.goal } : {}) };
    }),
  );
  return out;
}
