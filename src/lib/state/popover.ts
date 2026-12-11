"use client";
import { create } from "zustand";
import type { ContentSentence, Token } from "../types/domain";

/**
 * The word shown in the docked dictionary (right sidebar). Any InteractiveChineseSentence sets it
 * on click; the sidebar shows it until another word is picked or Esc clears it.
 */
export interface PopoverTarget {
  sentence: ContentSentence;
  token: Token;
  tokenIndex: number;
  /** Kept for older callers; the docked dictionary ignores it. */
  rect?: { top: number; left: number; bottom: number; width: number };
  pinned?: boolean;
  sourceTitle: string | null;
}

interface PopoverState {
  target: PopoverTarget | null;
  /** Bumped on every pick, so the sidebar can re-open itself even for the same word. */
  nonce: number;
  open(t: PopoverTarget): void;
  pin(): void;
  close(force?: boolean): void;
}

export const usePopover = create<PopoverState>((set, get) => ({
  target: null,
  nonce: 0,
  open(t) {
    set({ target: { ...t, pinned: true }, nonce: get().nonce + 1 });
  },
  pin() {},
  close() {
    if (get().target) set({ target: null });
  },
}));
