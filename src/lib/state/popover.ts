"use client";
import { create } from "zustand";
import type { ContentSentence, Token } from "../types/domain";

export interface PopoverTarget {
  sentence: ContentSentence;
  token: Token;
  tokenIndex: number;
  rect: { top: number; left: number; bottom: number; width: number };
  pinned: boolean;
  sourceTitle: string | null;
}

interface PopoverState {
  target: PopoverTarget | null;
  open(t: PopoverTarget): void;
  pin(): void;
  close(force?: boolean): void;
}

export const usePopover = create<PopoverState>((set, get) => ({
  target: null,
  open(t) {
    const cur = get().target;
    // A pinned popover only changes on explicit click.
    if (cur?.pinned && !t.pinned) return;
    set({ target: t });
  },
  pin() {
    const t = get().target;
    if (t) set({ target: { ...t, pinned: true } });
  },
  close(force = false) {
    const t = get().target;
    if (!t) return;
    if (t.pinned && !force) return;
    set({ target: null });
  },
}));
