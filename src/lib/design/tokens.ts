/**
 * Design tokens mirrored in TS for canvas/SVG/Framer Motion usage.
 * Source of truth for Tailwind is the @theme block in src/app/globals.css.
 */
export const colors = {
  cream: "#FFF9F1",
  blush: "#F5D5DD",
  rose: "#D77992",
  sage: "#C9DCC5",
  charcoal: "#37343A",
  lavender: "#DDD5F1",
  amber: "#E9B949",
  coolgrey: "#A7A9B3",
} as const;

/** Word-level speaking status colors (Phase 2 visualizers). */
export const statusColors = {
  correct: "#8FB289", // sage green (deep tint so it reads on cream)
  needs_improvement: colors.amber,
  mispronounced: colors.rose,
  undetected: colors.coolgrey,
} as const;

/** Tailwind classes per word status: chip background, underline mark on the sentence, text accent. */
export const statusClasses = {
  correct: { chip: "bg-sage/70 border-sage-deep/50", mark: "shadow-[inset_0_-3px_0_var(--color-sage-deep)]", text: "text-sage-deep", dot: "bg-sage-deep" },
  needs_improvement: { chip: "bg-amber/25 border-amber/70", mark: "shadow-[inset_0_-3px_0_var(--color-amber)]", text: "text-[#a77f15]", dot: "bg-amber" },
  mispronounced: { chip: "bg-rose/20 border-rose/60", mark: "shadow-[inset_0_-3px_0_var(--color-rose)]", text: "text-rose-deep", dot: "bg-rose" },
  undetected: { chip: "bg-coolgrey/20 border-coolgrey/60 border-dashed", mark: "shadow-[inset_0_-3px_0_var(--color-coolgrey)] opacity-70", text: "text-charcoal/50", dot: "bg-coolgrey" },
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
