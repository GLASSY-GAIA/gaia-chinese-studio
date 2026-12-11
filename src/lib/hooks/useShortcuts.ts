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
 * Global shortcuts: Space play/pause · S save · R repeat · M mic · A/← D/→ prev/next · [ ] sidebars · Esc close.
 * On the Luyện nói stage: A/← previous card · S skip · D/→ next card.
 * Ignored while typing in inputs/textareas/contenteditable.
 *
 * `M` is always scoped to exactly one target: the focused practice card (SAVE / Luyện nói), the
 * current subtitle line (VIDEO) or the active sentence (TEXT). On any other pane it does nothing,
 * so a sentence left open in the reader can never be recorded "behind" another screen.
 */
/** Single-key shortcuts never fire while the learner is typing. */
export function isTypingTarget(el: Element | null): boolean {
  if (!el || !(el instanceof HTMLElement)) return false;
  if (el.isContentEditable || el.closest("[contenteditable=''],[contenteditable='true']")) return true;
  return ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName);
}

export function useGlobalShortcuts() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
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
      // While a take is recording, Space ends it (same as M) — never starts playback over the voice.
      if (e.key === " " && useRecorder.getState().recording) {
        e.preventDefault();
        void useRecorder.getState().stop();
        return;
      }
      const path = window.location.pathname;
      // SAVE list / Luyện nói stage: keys act on the single focused card only.
      if (path.startsWith("/practice") || path.startsWith("/save")) {
        const f = usePracticeFocus.getState();
        switch (e.key) {
          case "m":
          case "M":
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
          case "D":
            if (!f.onNext) return;
            e.preventDefault();
            f.onNext();
            return;
          case "ArrowLeft":
          case "a":
          case "A":
            if (!f.onPrev) return;
            e.preventDefault();
            f.onPrev();
            return;
          case "s":
          case "S":
            if (!f.onSkip) return;
            e.preventDefault();
            f.onSkip();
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
        switch (e.key) {
          case " ":
            e.preventDefault();
            void v.toggle();
            return;
          case "s":
          case "S":
            if (line) void useSaved.getState().toggleSentence(line, v.content?.title ?? null);
            return;
          case "r":
          case "R":
            v.repeatSentence();
            return;
          case "m":
          case "M":
            void useRecorder.getState().toggle(line ? targetFor(line) : null);
            return;
          case "ArrowLeft":
          case "a":
          case "A":
            e.preventDefault();
            v.prev();
            return;
          case "ArrowRight":
          case "d":
          case "D":
            e.preventDefault();
            v.next();
            return;
          case "l":
          case "L":
            v.setLoop(!v.loopSentence);
            return;
        }
        return;
      }
      if (!path.startsWith("/text") && e.key !== "Escape") return;
      const player = usePlayer.getState();
      // The active sentence, or the whole merged TRÌNH PHÁT chunk.
      const sentence = playerUnit(player);
      switch (e.key) {
        case " ":
          if (!player.sentences.length) return;
          e.preventDefault();
          void player.toggle();
          break;
        case "s":
        case "S":
          if (sentence) void useSaved.getState().toggleSentence(sentence, player.content?.title ?? null);
          break;
        case "r":
        case "R":
          if (sentence) void player.repeatSentence();
          break;
        case "m":
        case "M":
          void useRecorder.getState().toggle(sentence ? targetFor(sentence) : null);
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          if (!player.sentences.length) return;
          e.preventDefault();
          player.prev();
          break;
        case "ArrowRight":
        case "d":
        case "D":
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
