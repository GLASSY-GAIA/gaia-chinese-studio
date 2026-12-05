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
  correct: colors.sage,
  needs_improvement: colors.amber,
  mispronounced: colors.rose,
  undetected: colors.coolgrey,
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
