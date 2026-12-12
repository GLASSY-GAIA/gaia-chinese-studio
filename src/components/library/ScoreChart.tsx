"use client";
import { EDITION } from "@/config/appEdition";
import { L } from "@/i18n/messages";
import { useMemo, useRef, useState } from "react";
import type { DayScore } from "@/lib/analytics/stats";

/**
 * Score progression: one series (daily average speaking score), fixed 0–100 axis, 2px line,
 * 8px markers with a surface ring, crosshair + tooltip on hover/focus, and a table view.
 */

const W = 640;
const H = 190;
const PAD = { l: 30, r: 34, t: 14, b: 26 };
const INK = "#37343A";
const LINE = EDITION.palette.deep; // rose-deep: passes the palette checks on cream
const GRID = "#E7DDE1";

const fmtDay = (d: string) => {
  const [, m, day] = d.split("-");
  return `${Number(day)}/${Number(m)}`;
};

export function ScoreChart({ data }: { data: DayScore[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pts = useMemo(() => {
    const n = data.length;
    const iw = W - PAD.l - PAD.r;
    return data.map((d, i) => ({
      ...d,
      x: PAD.l + (n === 1 ? iw / 2 : (i / (n - 1)) * iw),
      y: PAD.t + (1 - d.avg / 100) * (H - PAD.t - PAD.b),
    }));
  }, [data]);
  if (!pts.length) return null;
  const path = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const yOf = (v: number) => PAD.t + (1 - v / 100) * (H - PAD.t - PAD.b);
  const last = pts[pts.length - 1];
  const h = hover != null ? pts[hover] : null;
  const labelEvery = Math.max(1, Math.ceil(pts.length / 7));

  const onMove = (e: React.PointerEvent) => {
    const svg = svgRef.current;
    if (!svg) return;
    const r = svg.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    let best = 0;
    for (let i = 1; i < pts.length; i++) if (Math.abs(pts[i].x - x) < Math.abs(pts[best].x - x)) best = i;
    setHover(best);
  };

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full touch-none select-none outline-none focus-visible:ring-2 focus-visible:ring-rose"
        role="img"
        aria-label={L(`Điểm trung bình theo ngày, ${pts.length} ngày, gần nhất ${last.avg}`, `Average score by day, ${pts.length} days, latest ${last.avg}`)}
        tabIndex={0}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
        onFocus={() => setHover(pts.length - 1)}
        onBlur={() => setHover(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setHover((v) => Math.max(0, (v ?? pts.length) - 1));
          if (e.key === "ArrowRight") setHover((v) => Math.min(pts.length - 1, (v ?? -1) + 1));
        }}
      >
        {[0, 50, 70, 90, 100].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={yOf(v)} y2={yOf(v)} stroke={GRID} strokeWidth={1} strokeDasharray={v === 0 ? undefined : "2 3"} />
            <text x={PAD.l - 6} y={yOf(v) + 3.5} textAnchor="end" fontSize={10} fill="#6B6670" className="font-mono">
              {v}
            </text>
          </g>
        ))}
        {pts.map((p, i) =>
          i % labelEvery === 0 || i === pts.length - 1 ? (
            <text key={p.day} x={p.x} y={H - 8} textAnchor="middle" fontSize={10} fill="#6B6670" className="font-mono">
              {fmtDay(p.day)}
            </text>
          ) : null,
        )}
        {h && <line x1={h.x} x2={h.x} y1={PAD.t} y2={H - PAD.b} stroke={INK} strokeWidth={1} opacity={0.5} />}
        <path d={path} fill="none" stroke={LINE} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {pts.map((p, i) => (
          <circle key={p.day} cx={p.x} cy={p.y} r={hover === i ? 5 : 4} fill={LINE} stroke="#FFFDF8" strokeWidth={2} />
        ))}
        <text x={last.x + 8} y={last.y + 4} fontSize={11} fontWeight={700} fill={INK} className="font-mono">
          {last.avg}
        </text>
      </svg>
      {h && (
        <div
          className="pointer-events-none absolute top-1 z-10 -translate-x-1/2 border-[1.5px] border-charcoal bg-paper px-2 py-1 text-xs shadow-[1.5px_1.5px_0_var(--ink-shadow)]"
          style={{ left: `${(h.x / W) * 100}%` }}
        >
          <span className="block font-mono text-sm font-bold tabular-nums">{h.avg}</span>
          <span className="block text-[11px] text-charcoal/60">
            {fmtDay(h.day)} · {h.attempts} {L("lượt", "attempts")} · {L("cao nhất", "best")} {h.best}
          </span>
        </div>
      )}
      <details className="mt-2 text-xs">
        <summary className="cursor-pointer text-charcoal/60 hover:text-charcoal">{L("Xem dạng bảng", "View as table")}</summary>
        <table className="mt-2 w-full max-w-sm border-collapse font-mono tabular-nums">
          <thead>
            <tr className="text-left text-charcoal/60">
              <th className="py-1 font-semibold">{L("Ngày", "Day")}</th>
              <th className="py-1 text-right font-semibold">TB</th>
              <th className="py-1 text-right font-semibold">{L("Cao nhất", "Best")}</th>
              <th className="py-1 text-right font-semibold">{L("Lượt", "Attempts")}</th>
            </tr>
          </thead>
          <tbody>
            {[...data].reverse().map((d) => (
              <tr key={d.day} className="border-t border-hairline/40">
                <td className="py-1">{d.day}</td>
                <td className="py-1 text-right">{d.avg}</td>
                <td className="py-1 text-right">{d.best}</td>
                <td className="py-1 text-right">{d.attempts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
