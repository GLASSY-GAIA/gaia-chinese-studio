"use client";
import { create } from "zustand";
import type { PracticeTarget } from "./recorder";

/**
 * The ONE card that keyboard shortcuts act on outside the TEXT/VIDEO readers (SAVE list, Luyện nói
 * stage). `M` records only this target; Space / → call the owner's handlers. Owners clear it on unmount.
 */
interface PracticeFocusState {
  target: PracticeTarget | null;
  onPlay: (() => void) | null;
  onNext: (() => void) | null;
  focus(target: PracticeTarget | null, handlers?: { onPlay?: () => void; onNext?: () => void }): void;
  clear(key?: string): void;
}

export const usePracticeFocus = create<PracticeFocusState>((set, get) => ({
  target: null,
  onPlay: null,
  onNext: null,
  focus(target, handlers) {
    set({ target, onPlay: handlers?.onPlay ?? null, onNext: handlers?.onNext ?? null });
  },
  clear(key) {
    if (key && get().target?.key !== key) return;
    set({ target: null, onPlay: null, onNext: null });
  },
}));
