"use client";
import { LS } from "../storage/migrate";
import { create } from "zustand";

/**
 * Collapsible shell sidebars ([ and ] toggle them). Persisted in localStorage so the reading width
 * the learner picked survives reloads.
 */
const KEY = LS.layout;

interface LayoutState {
  leftCollapsed: boolean;
  rightCollapsed: boolean;
  hydrated: boolean;
  hydrate(): void;
  toggleLeft(): void;
  toggleRight(): void;
  setRight(collapsed: boolean): void;
}

function save(s: Pick<LayoutState, "leftCollapsed" | "rightCollapsed">) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ leftCollapsed: s.leftCollapsed, rightCollapsed: s.rightCollapsed }));
  } catch {
    /* private mode */
  }
}

export const useLayout = create<LayoutState>((set, get) => ({
  leftCollapsed: false,
  rightCollapsed: false,
  hydrated: false,
  hydrate() {
    if (get().hydrated) return;
    try {
      const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<LayoutState>;
      set({ leftCollapsed: Boolean(v.leftCollapsed), rightCollapsed: Boolean(v.rightCollapsed), hydrated: true });
    } catch {
      set({ hydrated: true });
    }
  },
  toggleLeft() {
    set({ leftCollapsed: !get().leftCollapsed });
    save(get());
  },
  toggleRight() {
    set({ rightCollapsed: !get().rightCollapsed });
    save(get());
  },
  setRight(collapsed) {
    if (get().rightCollapsed === collapsed) return;
    set({ rightCollapsed: collapsed });
    save(get());
  },
}));
