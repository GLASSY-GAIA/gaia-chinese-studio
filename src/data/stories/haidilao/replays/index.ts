import type { ReplaySrc } from "@/data/story/author";
import { HDL_R1 } from "./hsk1";
import { HDL_R2 } from "./hsk2";
import { HDL_R3 } from "./hsk3";
import { HDL_R4 } from "./hsk4";
import { HDL_R5 } from "./hsk5";
import { HDL_R6 } from "./hsk6";
import { HDL_R7 } from "./hsk7";
import { HDL_R8 } from "./hsk8";
import { HDL_R9 } from "./hsk9";

/** Replay paraphrase sets per HSK level (variant 2+ of every scene). */
export const HDL_REPLAYS: Partial<Record<number, ReplaySrc>> = { 1: HDL_R1, 2: HDL_R2, 3: HDL_R3, 4: HDL_R4, 5: HDL_R5, 6: HDL_R6, 7: HDL_R7, 8: HDL_R8, 9: HDL_R9 };
