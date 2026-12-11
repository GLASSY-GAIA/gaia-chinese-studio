import type { ReplaySrc } from "@/data/story/author";
import { GZM_R1 } from "./hsk1";
import { GZM_R2 } from "./hsk2";
import { GZM_R3 } from "./hsk3";
import { GZM_R4 } from "./hsk4";
import { GZM_R5 } from "./hsk5";
import { GZM_R6 } from "./hsk6";
import { GZM_R7 } from "./hsk7";
import { GZM_R8 } from "./hsk8";
import { GZM_R9 } from "./hsk9";

/** 广州菜市场 replay paraphrase sets, by HSK level. */
export const GZM_REPLAYS: Partial<Record<number, ReplaySrc>> = { 1: GZM_R1, 2: GZM_R2, 3: GZM_R3, 4: GZM_R4, 5: GZM_R5, 6: GZM_R6, 7: GZM_R7, 8: GZM_R8, 9: GZM_R9 };
