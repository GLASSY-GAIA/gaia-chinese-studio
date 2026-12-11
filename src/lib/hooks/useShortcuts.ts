"use client";
import { useEffect } from "react";
import { playerUnit, usePlayer } from "../state/player";
import { useLayout } from "../state/layout";
import { usePopover } from "../state/popover";
import { usePracticeFocus } from "../state/practice-focus";
import { targetFor, useRecorder } from "../state/recorder";
import { useSaved } from "../state/saved";
import { selectedUnit, useVideo, videoHasFocus } from "../state/video";

/**
 * Global shortcuts: Space play/pause · S save · R repeat current sentence (on/off) · G speak ·
 * A/← D/→ prev/next · [ ] sidebars · Esc close.
 * On the Luyện nói stage: A/← previous card · S skip · D/→ next card.
 * Ignored while typing in inputs/textareas/selects/contenteditable, and with Ctrl / ⌘ / Alt held.
 *
 * `G` is always scoped to exactly one target: the focused practice card (SAVE / Luyện nói), the
 * current subtitle line (VIDEO) or the active sentence (TEXT). On any other pane it does nothing,
 * so a sentence left open in the reader can never be recorded "behind" another screen.
 */

/** Shortcut letters, in one place: badges, hints and the handler below all use these. */
export const KEY_SPEAK = "G";
export const KEY_REPEAT = "R";
/** Single-key shortcuts never fire while the learner is typing. */
export function isTypingTarget(el: Element | null): boolean {
  if (!el || !(el instanceof HTMLElement)) return false;
  if (el.isContentEditable || el.closest("[contenteditable=''],[contenteditable='true']")) return true;
  return ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName);
}

export function useGlobalShortcuts() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
      const el = e.target as HTMLElement | null;
      if (isTypingTarget(el)) {
        if (e.key === "Escape") el?.blur();
        return;
      }
      // Layout: [ / ] collapse the left navigation / the docked dictionary, on every pane.
      if (e.key === "[") {
        e.preventDefault();
        useLayout.getState().toggleLeft();
        return;
      }
      if (e.key === "]") {
        e.preventDefault();
        useLayout.getState().toggleRight();
        return;
      }
      // While a take is recording, Space ends it (same as G) — never starts playback over the voice.
      if (e.key === " " && useRecorder.getState().recording) {
        e.preventDefault();
        void useRecorder.getState().stop();
        return;
      }
      const path = window.location.pathname;
      // Letters by their lower-case form (Caps Lock / Shift don't matter): g speak · r repeat · a d s.
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      // SAVE list / Luyện nói stage / STORY: keys act on the single focused card only.
      if (path.startsWith("/practice") || path.startsWith("/save") || path.startsWith("/story")) {
        const f = usePracticeFocus.getState();
        switch (key) {
          case "g":
            e.preventDefault();
            if (f.target) void useRecorder.getState().toggle(f.target);
            else if (useRecorder.getState().recording) void useRecorder.getState().stop();
            return;
          case " ":
            if (!f.onPlay) return;
            e.preventDefault();
            f.onPlay();
            return;
          case "ArrowRight":
          case "d":
            if (!f.onNext) return;
            e.preventDefault();
            f.onNext();
            return;
          case "ArrowLeft":
          case "a":
            if (!f.onPrev) return;
            e.preventDefault();
            f.onPrev();
            return;
          case "s":
            if (!f.onSkip) return;
            e.preventDefault();
            f.onSkip();
            return;
          case "r":
            if (!f.onRepeat) return;
            e.preventDefault();
            f.onRepeat();
            return;
          case "Escape":
            usePopover.getState().close(true);
            return;
        }
        return;
      }
      // On the VIDEO pane the same keys drive the video player and the current subtitle line.
      if (videoHasFocus() && e.key !== "Escape") {
        const v = useVideo.getState();
        // A merged range (Gộp câu) is one unit for 🎙 and ♥.
        const line = selectedUnit(v);
        switch (key) {
          case " ":
            e.preventDefault();
            void v.toggle();
            return;
          case "s":
            if (line) void useSaved.getState().toggleSentence(line, v.content?.title ?? null);
            return;
          case "r":
            // Lặp câu hiện tại: loop the current line (or merged lines) on / off.
            e.preventDefault();
            v.setLoop(!v.loopSentence);
            return;
          case "g":
            e.preventDefault();
            void useRecorder.getState().toggle(line ? targetFor(line) : null);
            return;
          case "ArrowLeft":
          case "a":
            e.preventDefault();
            v.prev();
            return;
          case "ArrowRight":
          case "d":
            e.preventDefault();
            v.next();
            return;
        }
        return;
      }
      if (!path.startsWith("/text") && e.key !== "Escape") return;
      const player = usePlayer.getState();
      // The active sentence, or the whole merged TRÌNH PHÁT chunk.
      const sentence = playerUnit(player);
      switch (key) {
        case " ":
          if (!player.sentences.length) return;
          e.preventDefault();
          void player.toggle();
          break;
        case "s":
          if (sentence) void useSaved.getState().toggleSentence(sentence, player.content?.title ?? null);
          break;
        case "r":
          // Lặp câu hiện tại: repeat the active sentence (or merged chunk) on / off.
          if (!player.sentences.length) return;
          e.preventDefault();
          player.setLoop(!player.loopSentence);
          break;
        case "g":
          e.preventDefault();
          void useRecorder.getState().toggle(sentence ? targetFor(sentence) : null);
          break;
        case "ArrowLeft":
        case "a":
          if (!player.sentences.length) return;
          e.preventDefault();
          player.prev();
          break;
        case "ArrowRight":
        case "d":
          if (!player.sentences.length) return;
          e.preventDefault();
          player.next();
          break;
        case "Escape":
          usePopover.getState().close(true);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
