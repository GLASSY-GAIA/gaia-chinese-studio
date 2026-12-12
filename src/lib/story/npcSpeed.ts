import { create } from "zustand";

/** Playback speeds offered in the story dialogue bubble (× the story's normal NPC pace). */
export const NPC_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;
export type NpcSpeed = (typeof NPC_SPEEDS)[number];

const KEY = "gaia.story.npcSpeed";

function load(): NpcSpeed {
  if (typeof window === "undefined") return 1;
  try {
    const v = Number(localStorage.getItem(KEY));
    return (NPC_SPEEDS as readonly number[]).includes(v) ? (v as NpcSpeed) : 1;
  } catch {
    return 1;
  }
}

/** The learner's chosen NPC voice speed, shared by every story and remembered between visits. */
export const useNpcSpeed = create<{ speed: NpcSpeed; hydrated: boolean; hydrate(): void; setSpeed(s: NpcSpeed): void }>((set, get) => ({
  speed: 1,
  hydrated: false,
  hydrate() {
    if (!get().hydrated && typeof window !== "undefined") set({ speed: load(), hydrated: true });
  },
  setSpeed(speed) {
    set({ speed });
    try {
      localStorage.setItem(KEY, String(speed));
    } catch {
      /* private mode */
    }
  },
}));

/** "0.75×" — drops trailing zeros. */
export const speedLabel = (s: number) => `${s}×`;
