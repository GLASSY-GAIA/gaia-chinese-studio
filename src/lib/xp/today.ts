"use client";
import { getRepository } from "../storage/repository";
import { dayKey } from "./rules";

/** Distinct sentences practised today (local day), for the goal popover and the goal banner. */
export async function sentencesPractisedToday(): Promise<number> {
  const midnight = new Date();
  midnight.setHours(0, 0, 0, 0);
  const today = dayKey();
  const attempts = await getRepository()
    .listAttempts(midnight.toISOString())
    .catch(() => []);
  return new Set(attempts.filter((a) => a.dayKey === today).map((a) => a.sentenceKey)).size;
}
