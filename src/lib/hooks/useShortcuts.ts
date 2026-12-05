"use client";
import { useEffect } from "react";
import { usePlayer } from "../state/player";
import { usePopover } from "../state/popover";
import { useRecorder } from "../state/recorder";
import { useSaved } from "../state/saved";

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
          void useRecorder.getState().toggle(sentence?.id ?? null);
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
