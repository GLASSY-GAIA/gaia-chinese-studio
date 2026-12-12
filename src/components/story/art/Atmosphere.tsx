/*
 * Story-matched light over a scene (1600×900): a warm light cone over the table / counter / stall,
 * the world's own light (lantern bokeh, sun through the shop glass, slanting morning beams) and a
 * soft perimeter vignette. Everything here is still, decorative and click-through.
 */
import { useSvgId } from "./PropArt";
import { VH, VW } from "./SceneArt";

export type StoryWorld = "hotpot" | "store" | "market" | "cafe";

const VIGNETTE = "rgb(28,22,36)";

interface Mood {
  /** Light cone: top-centre x, width at the top, width at the bottom, colour, strength. */
  cone: { x: number; top: number; bottom: number; color: string; opacity: number };
  /** Pool of light where the cone lands (on the table / counter / stall top). */
  pool: { x: number; y: number; rx: number; ry: number };
}

const MOODS: Record<StoryWorld, Mood> = {
  hotpot: { cone: { x: 620, top: 120, bottom: 980, color: "#FFC77A", opacity: 0.2 }, pool: { x: 620, y: 640, rx: 520, ry: 150 } },
  store: { cone: { x: 560, top: 260, bottom: 1100, color: "#FFE7B8", opacity: 0.09 }, pool: { x: 560, y: 620, rx: 560, ry: 140 } },
  market: { cone: { x: 560, top: 200, bottom: 1080, color: "#FFD166", opacity: 0.1 }, pool: { x: 560, y: 600, rx: 560, ry: 150 } },
  // 瑞幸: cool morning daylight from the window over the oak counter.
  cafe: { cone: { x: 600, top: 240, bottom: 1080, color: "#EEF3FF", opacity: 0.15 }, pool: { x: 540, y: 560, rx: 560, ry: 130 } },
};

/** Warm evening bokeh: out-of-focus lantern light, kept off the upper-left (tooltips + HUD). */
const BOKEH: [number, number, number][] = [
  [1010, 120, 26],
  [1090, 210, 16],
  [1180, 96, 34],
  [1260, 250, 20],
  [1330, 150, 28],
  [1430, 90, 18],
  [1490, 230, 30],
  [1560, 140, 14],
  [930, 300, 12],
];

function Bokeh() {
  const g = useSvgId("bokeh");
  return (
    <g>
      <defs>
        <radialGradient id={g}>
          <stop offset="0%" stopColor="#FFE2A8" stopOpacity={0.3} />
          <stop offset="70%" stopColor="#FFC77A" stopOpacity={0.1} />
          <stop offset="100%" stopColor="#FFC77A" stopOpacity={0} />
        </radialGradient>
      </defs>
      {BOKEH.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={`url(#${g})`} />
      ))}
    </g>
  );
}

/** Afternoon sun through the shop glass: three soft shafts from the upper right. */
function SunShafts({ color, from = "right" }: { color: string; from?: "right" | "left" }) {
  const g = useSvgId("shaft");
  const shafts = from === "right" ? [1480, 1300, 1120] : [120, 330, 540];
  const dx = from === "right" ? -520 : 520;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.16} />
          <stop offset="70%" stopColor={color} stopOpacity={0.04} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      {shafts.map((x, i) => {
        const w = 90 + i * 30;
        return <path key={x} d={`M${x} 0 h${w} L${x + w + dx} ${VH} h${-w * 1.6}z`} fill={`url(#${g})`} opacity={0.9 - i * 0.18} />;
      })}
    </g>
  );
}

/** Light cone + landing pool + world light + vignette. Render once, above props, below UI. */
export function Atmosphere({ world }: { world: StoryWorld }) {
  const id = useSvgId("atm");
  const { cone, pool } = MOODS[world];
  const vig = `${id}v`;
  const pl = `${id}p`;
  return (
    <g data-layer="atmosphere" data-decor pointerEvents="none" aria-hidden>
      <defs>
        <radialGradient id={id} cx="50%" cy="20%" r="80%" fx="50%" fy="4%">
          <stop offset="0%" stopColor={cone.color} stopOpacity={cone.opacity * 1.5} />
          <stop offset="55%" stopColor={cone.color} stopOpacity={cone.opacity * 0.6} />
          <stop offset="100%" stopColor={cone.color} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={pl}>
          <stop offset="0%" stopColor={cone.color} stopOpacity={cone.opacity * 1.3} />
          <stop offset="100%" stopColor={cone.color} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={vig} cx="50%" cy="46%" r="72%">
          <stop offset="58%" stopColor={VIGNETTE} stopOpacity={0} />
          <stop offset="100%" stopColor={VIGNETTE} stopOpacity={0.22} />
        </radialGradient>
      </defs>
      {world === "hotpot" && <Bokeh />}
      {world === "store" && <SunShafts color="#FFF1CF" />}
      {world === "market" && <SunShafts color="#FFD98F" from="left" />}
      {world === "cafe" && <SunShafts color="#F4F7FF" />}
      {/* light cone: a tall soft ellipse, so it never draws a hard edge across a face */}
      <ellipse cx={cone.x} cy={VH * 0.32} rx={(cone.top + cone.bottom) / 3} ry={VH * 0.72} fill={`url(#${id})`} />
      <ellipse cx={pool.x} cy={pool.y} rx={pool.rx} ry={pool.ry} fill={`url(#${pl})`} />
      <rect width={VW} height={VH} fill={`url(#${vig})`} />
    </g>
  );
}
