import { create } from "zustand";

/**
 * Per-sentence translation progress for the active workspace, so a row never sits blank:
 *   pending — a background translation is in flight (the row shows a "Translating…" shimmer)
 *   failed  — every translator gave up (the row offers "↻ Retry translation")
 * Sentences with neither are either translated or not requested yet.
 */
export type TxState = "pending" | "failed";

interface TxStatusStore {
  by: Record<string, TxState>;
  mark(ids: readonly string[], state: TxState | null): void;
}

export const useTxStatus = create<TxStatusStore>((set) => ({
  by: {},
  mark(ids, state) {
    if (!ids.length) return;
    set((s) => {
      const by = { ...s.by };
      for (const id of ids) {
        if (state) by[id] = state;
        else delete by[id];
      }
      return { by };
    });
  },
}));
