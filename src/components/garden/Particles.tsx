"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

// The first two follow the edition accent (coral, orchid or rose).
const COLORS = ["var(--accent-mid)", "var(--accent-soft)", "#E9B949", "#C9DCC5", "var(--accent-alt)", "#8FB289"];

/** A one-shot burst of square pixel confetti (or hearts) from the centre of its parent. */
export function PixelBurst({ count = 18, spread = 120, kind = "confetti", seed = 1 }: { count?: number; spread?: number; kind?: "confetti" | "hearts"; seed?: number }) {
  const reduce = useReducedMotion();
  const bits = useMemo(() => {
    const state = { s: seed * 9301 + 49297 };
    const rnd = () => {
      state.s = (state.s * 9301 + 49297) % 233280;
      return state.s / 233280;
    };
    return Array.from({ length: count }, (_, i) => {
      const ang = (i / count) * Math.PI * 2 + rnd() * 0.5;
      const dist = spread * (0.45 + rnd() * 0.55);
      return { x: Math.cos(ang) * dist, y: Math.sin(ang) * dist - spread * 0.3, size: 4 + Math.round(rnd() * 4), color: COLORS[i % COLORS.length], delay: rnd() * 0.12 };
    });
  }, [count, spread, seed]);
  if (reduce) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 block">
      {bits.map((b, i) =>
        kind === "hearts" ? (
          <motion.span
            key={i}
            className="absolute text-rose"
            style={{ fontSize: 10 + b.size }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
            animate={{ x: b.x * 0.5, y: -Math.abs(b.y) * 0.6 - 30, opacity: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: b.delay, ease: "easeOut" }}
          >
            ♥
          </motion.span>
        ) : (
          <motion.span
            key={i}
            className="absolute block"
            style={{ width: b.size, height: b.size, background: b.color, boxShadow: "1px 1px 0 #37343A" }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{ x: b.x, y: [0, b.y, b.y + 60], opacity: [1, 1, 0], rotate: 180 }}
            transition={{ duration: 1.6, delay: b.delay, ease: "easeOut", times: [0, 0.55, 1] }}
          />
        ),
      )}
    </span>
  );
}
