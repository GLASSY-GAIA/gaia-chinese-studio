import type { ReplaySrc } from "@/data/story/author";
import { MYJ_R1 } from "./hsk1";
import { MYJ_R2 } from "./hsk2";
import { MYJ_R3 } from "./hsk3";
import { MYJ_R4 } from "./hsk4";
import { MYJ_R5 } from "./hsk5";
import { MYJ_R6 } from "./hsk6";

/** Meiyijia replay paraphrase sets, by HSK level. */
export const MYJ_REPLAYS: Partial<Record<number, ReplaySrc>> = { 1: MYJ_R1, 2: MYJ_R2, 3: MYJ_R3, 4: MYJ_R4, 5: MYJ_R5, 6: MYJ_R6 };
