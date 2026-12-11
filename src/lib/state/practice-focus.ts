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
  onPrev: (() => void) | null;
  onSkip: (() => void) | null;
  /** R: repeat (STORY: the NPC says the line again). */
  onRepeat: (() => void) | null;
  focus(target: PracticeTarget | null, handlers?: { onPlay?: () => void; onNext?: () => void; onPrev?: () => void; onSkip?: () => void; onRepeat?: () => void }): void;
  clear(key?: string): void;
}

export const usePracticeFocus = create<PracticeFocusState>((set, get) => ({
  target: null,
  onPlay: null,
  onNext: null,
  onPrev: null,
  onSkip: null,
  onRepeat: null,
  focus(target, handlers) {
    set({ target, onPlay: handlers?.onPlay ?? null, onNext: handlers?.onNext ?? null, onPrev: handlers?.onPrev ?? null, onSkip: handlers?.onSkip ?? null, onRepeat: handlers?.onRepeat ?? null });
  },
  clear(key) {
    if (key && get().target?.key !== key) return;
    set({ target: null, onPlay: null, onNext: null, onPrev: null, onSkip: null, onRepeat: null });
  },
}));
