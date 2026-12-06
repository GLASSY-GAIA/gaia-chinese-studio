"use client";
import { useEffect } from "react";
import { usePlayer } from "../state/player";
import { usePopover } from "../state/popover";
import { useRecorder } from "../state/recorder";
import { useSaved } from "../state/saved";
import { useVideo, videoHasFocus } from "../state/video";

/**
 * Global shortcuts: Space play/pause · S save · R repeat · M mic · ←/→ prev/next · Esc close.
 * Ignored while typing in inputs/textareas/contenteditable.
 */
export function useGlobalShortcuts() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName))) {
        if (e.key === "Escape") el.blur();
        return;
      }
      // On the VIDEO pane the same keys drive the video player and the current subtitle line.
      if (videoHasFocus() && e.key !== "Escape") {
        const v = useVideo.getState();
        const line = v.sentences[v.active];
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
            void useRecorder.getState().toggle(line ?? null);
            return;
          case "ArrowLeft":
            e.preventDefault();
            v.prev();
            return;
          case "ArrowRight":
            e.preventDefault();
            v.next();
            return;
          case "a":
          case "A":
            v.markAb();
            return;
          case "l":
          case "L":
            v.setLoop(!v.loopSentence);
            return;
        }
        return;
      }
      const player = usePlayer.getState();
      const sentence = player.sentences[player.active];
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
          void useRecorder.getState().toggle(sentence ?? null);
          break;
        case "ArrowLeft":
          if (!player.sentences.length) return;
          e.preventDefault();
          player.prev();
          break;
        case "ArrowRight":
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
