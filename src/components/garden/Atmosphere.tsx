"use client";
import { motion, useReducedMotion } from "framer-motion";
import { memo, useMemo } from "react";
import type { GardenFx, GardenLight, GardenOverlay } from "@/lib/garden/backgrounds";

/*
 * Garden atmosphere layers (⚙ Tùy chỉnh vườn): lighting tint, ambient particles and the
 * pastel / pixel-grid overlay for uploaded photos. All are pointer-transparent and purely visual.
 */

const rng = (seed: number) => {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

const TINT: Record<GardenLight, string | null> = {
  day: null,
  dusk: "linear-gradient(rgba(255,176,132,0.38), rgba(214,120,150,0.30))",
  night: "linear-gradient(rgba(36,40,104,0.62), rgba(58,48,108,0.55))",
};

/** Lighting tint over the whole scene; at dusk and night the stone lantern (if shown) glows. */
export function LightTint({ light, lantern }: { light: GardenLight; lantern: boolean }) {
  const tint = TINT[light];
  if (!tint) return null;
  return (
    <>
      <div aria-hidden data-garden-light={light} className="pointer-events-none absolute inset-0 z-[170] mix-blend-multiply" style={{ background: tint }} />
      {lantern && (
        <div
          aria-hidden
          className="pointer-events-none absolute z-[171] mix-blend-screen"
          style={{ left: "41%", top: "73%", width: 120, height: 120, transform: "translate(-50%,-50%)", background: "radial-gradient(circle, rgba(246,226,166,0.75) 0%, rgba(246,226,166,0.25) 35%, transparent 65%)" }}
        />
      )}
    </>
  );
}

/** Pastel wash or pixel grid over an uploaded photo, so it sits with the pixel sprites. */
export function PhotoOverlay({ overlay }: { overlay: GardenOverlay }) {
  if (overlay === "none") return null;
  const style =
    overlay === "pastel"
      ? { background: "linear-gradient(rgba(251,234,238,0.34), rgba(253,241,236,0.28))" }
      : {
          backgroundImage: "linear-gradient(rgba(55,52,58,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(55,52,58,0.13) 1px, transparent 1px)",
          backgroundSize: "4px 4px",
        };
  return <div aria-hidden data-garden-overlay={overlay} className="pointer-events-none absolute inset-0" style={style} />;
}

/** Falling petals, fireflies or rising water bubbles (square pixels, off under reduced motion). */
export const AmbientFx = memo(function AmbientFx({ fx }: { fx: GardenFx }) {
  const reduce = useReducedMotion();
  const bits = useMemo(() => {
    const r = rng(fx.length * 7 + 3);
    return Array.from({ length: fx === "fireflies" ? 12 : 16 }, () => ({ x: r() * 100, y: r() * 100, d: r(), s: r() }));
  }, [fx]);
  if (fx === "off" || reduce) return null;
  return (
    <div aria-hidden data-garden-fx={fx} className="pointer-events-none absolute inset-0 z-[172] overflow-hidden">
      {bits.map((b, i) => {
        if (fx === "petals")
          return (
            <motion.span
              key={i}
              className="absolute block"
              style={{ left: `${b.x}%`, top: -8, width: 4 + Math.round(b.s * 2), height: 3, background: i % 3 ? "#F2C4D0" : "#E7A9BA", boxShadow: "1px 1px 0 rgba(215,121,146,0.45)" }}
              animate={{ y: [0, 420], x: [0, 26, -10, 34], rotate: [0, 120, 240, 360] }}
              transition={{ repeat: Infinity, duration: 8 + b.d * 7, delay: -b.s * 12, ease: "linear" }}
            />
          );
        if (fx === "fireflies")
          return (
            <motion.span
              key={i}
              className="absolute block"
              style={{ left: `${b.x}%`, top: `${38 + b.y * 55}%`, width: 3, height: 3, background: "#FFF3B0", boxShadow: "0 0 6px 2px rgba(246,226,166,0.85)" }}
              animate={{ x: [0, 12, -8, 0], y: [0, -10, 4, 0], opacity: [0.15, 1, 0.3, 0.15] }}
              transition={{ repeat: Infinity, duration: 4 + b.d * 4, delay: -b.s * 5, ease: "easeInOut" }}
            />
          );
        return (
          <motion.span
            key={i}
            className="absolute block border border-[#CFE8F5]"
            style={{ left: `${b.x}%`, bottom: -6, width: 4 + Math.round(b.s * 4), height: 4 + Math.round(b.s * 4), background: "rgba(207,232,245,0.25)" }}
            animate={{ y: [0, -260], x: [0, 6, -6, 4], opacity: [0, 0.9, 0.9, 0] }}
            transition={{ repeat: Infinity, duration: 6 + b.d * 5, delay: -b.s * 9, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
});
