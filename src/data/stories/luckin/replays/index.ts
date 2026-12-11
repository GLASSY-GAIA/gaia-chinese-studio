import type { ReplaySrc } from "@/data/story/author";
import { LK_R1 } from "./hsk1";
import { LK_R2 } from "./hsk2";
import { LK_R3 } from "./hsk3";
import { LK_R4 } from "./hsk4";
import { LK_R5 } from "./hsk5";
import { LK_R6 } from "./hsk6";

/** 瑞幸 replay paraphrase sets, by HSK level. */
export const LK_REPLAYS: Partial<Record<number, ReplaySrc>> = { 1: LK_R1, 2: LK_R2, 3: LK_R3, 4: LK_R4, 5: LK_R5, 6: LK_R6 };
