import { EDITION } from "@/config/appEdition";

/**
 * Design tokens mirrored in TS for canvas/SVG/Framer Motion usage.
 * Source of truth for Tailwind is the @theme block in src/app/globals.css.
 */
export const colors = {
  cream: "#FFF9F1",
  blush: EDITION.palette.soft,
  rose: EDITION.palette.mid,
  sage: "#C9DCC5",
  charcoal: "#37343A",
  lavender: EDITION.palette.alt,
  amber: "#E9B949",
  coolgrey: "#A7A9B3",
} as const;

/** Word-level speaking status colors (Phase 2 visualizers). */
export const statusColors = {
  correct: "#C9DCC5", // Chuẩn — sage
  needs_improvement: "#F6E2A6", // Cần luyện thêm — amber
  mispronounced: "#F5C2CC", // Phát âm sai — rose
  undetected: "#E3E4E8", // Chưa nghe thấy — cool grey
} as const;

/** Tailwind classes per word status: square tile, underline mark on the sentence, text accent, legend swatch. */
export const statusClasses = {
  correct: { chip: "bg-tile-good border-charcoal", mark: "shadow-[inset_0_-3px_0_var(--color-sage-deep)]", text: "text-[#4f7a48]", dot: "bg-tile-good" },
  needs_improvement: { chip: "bg-tile-warn border-charcoal", mark: "shadow-[inset_0_-3px_0_var(--color-amber)]", text: "text-[#8a6510]", dot: "bg-tile-warn" },
  mispronounced: { chip: "bg-tile-bad border-charcoal", mark: "shadow-[inset_0_-3px_0_var(--color-rose)]", text: "text-rose-deep", dot: "bg-tile-bad" },
  undetected: { chip: "bg-tile-none border-charcoal border-dashed", mark: "shadow-[inset_0_-3px_0_var(--color-coolgrey)] opacity-70", text: "text-charcoal/55", dot: "bg-tile-none" },
} as const;

export const hskPill: Record<number, string> = {
  1: "bg-sage/70",
  2: "bg-sage",
  3: "bg-lavender/70",
  4: "bg-lavender",
  5: "bg-blush",
  6: "bg-rose/30",
  7: "bg-rose/45",
};
