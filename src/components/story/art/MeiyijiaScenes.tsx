/*
 * 美宜佳 store zones, drawn in three depth layers (1600×900, same frame as the restaurant scenes):
 *
 *   back   walls, ceiling, street, far stock. Muted and low-contrast (a light haze sits on top), so the
 *          clerk and the products read first. Drawn 80px past each edge so it can drift for parallax.
 *   mid    the fixtures the products and the clerk stand in: fridge frames, shelf edges, counters,
 *          the store sign and door. Crisp, full value.
 *   fore   a few dark, simple shapes at the bottom corners (basket stack, shelf end, counter lip,
 *          e-bike) that move faster than the scene for depth. Kept out of the HUD and the middle.
 *
 * Motion is slow and small (clouds, steam, fridge mist, swinging price wobblers, a swaying banyan)
 * and switches off under prefers-reduced-motion. The top ~8% and the edges stay calm for the HUD.
 * Palette: bright, clean, casual (white, Meiyijia red, cool fluorescent light); rush hour adds a warm,
 * tense tint and the queue.
 */
import type { ReactNode } from "react";
import type { MeiyijiaZoneId } from "@/types/story";

const VW = 1600;
const VH = 900;
const RED = "#E1251B";
const RED_D = "#B81A12";
const WHITE = "#FFFFFF";
const ZH = "'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif";
const pct = (x: number) => (x / 100) * VW;
const pcty = (y: number) => (y / 100) * VH;
/** Back layers are drawn wider than the frame so parallax never shows an edge. */
const BLEED = 80;

/* ------------------------------------------------------------------ motion (CSS, reduced-motion aware) */

export function SceneMotionStyle() {
  return (
    <style>{`
      @keyframes myj-rise { 0% { transform: translateY(0); opacity: 0 } 25% { opacity: .35 } 100% { transform: translateY(-40px); opacity: 0 } }
      @keyframes myj-mist { 0%,100% { opacity: .10 } 50% { opacity: .22 } }
      @keyframes myj-blink { 0%,92%,100% { opacity: 1 } 95% { opacity: .35 } }
      /* Scenes stay still (no drifting, swaying or swinging objects); only steam rises, gently. */
      .myj-drift, .myj-sway, .myj-swing { animation: none }
      .myj-rise { animation: myj-rise 6s ease-out infinite }
      .myj-mist { animation: myj-mist 6s ease-in-out infinite }
      .myj-blink { animation: myj-blink 9s linear infinite }
      /* hand-drawn brown ink on the shop assistant (CSS, so her animations stay cheap) */
      /* (shading layers, gradients and anything translucent stay unlined, so only real shapes get ink) */
      [data-testid="npc-character"] path[fill]:not([fill="none"]):not([stroke]):not([opacity]):not([fill^="url"]),
      [data-testid="npc-character"] ellipse[fill]:not(.npc-glow):not([stroke]):not([opacity]):not([fill^="url"]),
      [data-testid="npc-character"] [data-ink] { stroke: #5B3B2A; stroke-width: 3px; paint-order: stroke; stroke-linejoin: round }
      /* 美宜佳 props and fixtures: crisp cel-shaded vector like the other stories (no watercolor filter).
         A thin ink line on every solid shape; shadows, highlights and translucent layers stay unlined. */
      .myj-prop :is(path, rect, ellipse, circle, polygon)[fill]:not([fill="none"]):not([opacity]):not([fill^="rgba"]):not([fill^="url"]):not([stroke]) { stroke: #3A3236; stroke-width: 1.7px; paint-order: stroke; stroke-linejoin: round }
      .myj-fix :is(path, rect, ellipse, circle, polygon)[fill]:not([fill="none"]):not([opacity]):not([fill^="rgba"]):not([fill^="url"]):not([data-noline]):not([stroke]) { stroke: rgba(58,50,54,0.55); stroke-width: 1.5px; paint-order: stroke; stroke-linejoin: round }
      /* 3-tone cel shading: the same shapes again, filled with a hard-stop light → mid → shade ramp */
      .myj-vol * { stroke: none !important }
      .myj-vol :is(path, rect, ellipse, circle, polygon) { fill: url(#myjVol) !important }
      .myj-vol :is(text, [fill="none"], [fill^="rgba"], [opacity]) { display: none }
      @media (prefers-reduced-motion: reduce) {
        .myj-drift, .myj-sway, .myj-swing, .myj-rise, .myj-mist, .myj-blink { animation: none }
      }
    `}</style>
  );
}

/* ------------------------------------------------------------------ watercolor ink (static art only) */

/**
 * The hand-drawn watercolor look of the reference sheets, as SVG filters: slightly wobbly edges, a warm
 * brown ink outline, a darker pigment rim inside each shape, softened colour and a little paper grain.
 * Applied only to art that never animates (products, fixtures), so the browser renders it once.
 */
function inkFilter(id: string, o: { warp: number; ink: number; rim: number; grain: number; sat: number }) {
  return (
    <filter id={id} x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={7} result="warp" />
      <feDisplacementMap in="SourceGraphic" in2="warp" scale={o.warp} xChannelSelector="R" yChannelSelector="G" result="g" />
      <feColorMatrix in="g" type="saturate" values={String(o.sat)} result="soft" />
      <feMorphology in="g" operator="erode" radius={o.rim} result="er" />
      <feComposite in="g" in2="er" operator="out" result="rim" />
      <feFlood floodColor="#7A4E2E" floodOpacity={0.2} />
      <feComposite in2="rim" operator="in" result="rimTint" />
      <feMorphology in="g" operator="dilate" radius={o.ink} result="di" />
      <feFlood floodColor="#2D2730" floodOpacity={0.88} />
      <feComposite in2="di" operator="in" result="ink" />
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={1} seed={3} result="noise" />
      <feColorMatrix in="noise" type="matrix" values={`0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.2  0 0 0 ${o.grain} 0`} />
      <feComposite in2="g" operator="in" result="grain" />
      <feMerge>
        <feMergeNode in="ink" />
        <feMergeNode in="soft" />
        <feMergeNode in="rimTint" />
        <feMergeNode in="grain" />
      </feMerge>
    </filter>
  );
}

export function WatercolorDefs() {
  return (
    <defs>
      {inkFilter("myjInk", { warp: 2.2, ink: 1.4, rim: 2.4, grain: 0.06, sat: 1.18 })}
      {inkFilter("myjInkSoft", { warp: 2, ink: 1.1, rim: 3, grain: 0.05, sat: 1.06 })}
      <linearGradient id="myjUnderShelf" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2D2730" stopOpacity={0.18} />
        <stop offset="1" stopColor="#2D2730" stopOpacity={0} />
      </linearGradient>
      <linearGradient id="myjBayDepth" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2D2730" stopOpacity={0.06} />
        <stop offset="0.5" stopColor="#2D2730" stopOpacity={0} />
        <stop offset="1" stopColor="#2D2730" stopOpacity={0.08} />
      </linearGradient>
      {/* cel ramp for the 美宜佳 props: a lit edge on the left, the body colour, a shade band on the right */}
      <linearGradient id="myjVol" x1="0" y1="0" x2="1" y2="0.18">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.3} />
        <stop offset="0.2" stopColor="#FFFFFF" stopOpacity={0.3} />
        <stop offset="0.2" stopColor="#FFFFFF" stopOpacity={0} />
        <stop offset="0.64" stopColor="#1C1620" stopOpacity={0} />
        <stop offset="0.64" stopColor="#1C1620" stopOpacity={0.16} />
        <stop offset="1" stopColor="#1C1620" stopOpacity={0.22} />
      </linearGradient>
    </defs>
  );
}

/** Paper grain over the whole scene (a CSS background, so it is rendered once). */
export const PAPER_GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='p'><feTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' seed='5'/><feColorMatrix values='0 0 0 0 0.55  0 0 0 0 0.42  0 0 0 0 0.28  0 0 0 0.55 0'/></filter><rect width='240' height='240' filter='url(%23p)'/></svg>",
).replace(/%2523/g, "%23")}")`;

/* ------------------------------------------------------------------ shared back pieces (muted) */

function Wall({ fill }: { fill: string }) {
  return <rect data-surface="wall" x={-BLEED} y={0} width={VW + 2 * BLEED} height={VH} fill={fill} />;
}

/** Calm ceiling: soft panels and a few fixtures, low contrast so the HUD reads over it. */
function Ceiling() {
  return (
    <g>
      <g data-surface="ceiling" data-plane>
        <rect x={-BLEED} width={VW + 2 * BLEED} height={64} fill="#EFE6D6" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 150 - 40} 0 v64`} stroke="#E2D6C3" strokeWidth={2} />)}
        <rect x={-BLEED} y={64} width={VW + 2 * BLEED} height={4} fill="#E2D6C3" />
      </g>
      <g data-surface="ceilingLight">
        {[200, 640, 1080, 1520].map((x) => (
          <rect key={x} x={x - 110} y={22} width={220} height={12} fill="#FAFBFC" />
        ))}
      </g>
      {/* CCTV dome, a vent and the green exit sign */}
      <g data-surface="camera">
        <circle cx={1330} cy={70} r={14} fill="#C7CED4" />
        <rect x={1316} y={56} width={28} height={8} fill="#D5DBE0" />
      </g>
      <rect data-surface="vent" x={460} y={6} width={90} height={16} fill="#E2D6C3" />
      <g data-surface="noticeBoard" className="myj-blink">
        <rect x={1461} y={98} width={78} height={26} fill="#4E9E6A" opacity={0.75} />
        <text x={1500} y={117} textAnchor="middle" fontSize={15} fontWeight={700} fill={WHITE} fontFamily={ZH}>
          安全出口
        </text>
      </g>
    </g>
  );
}

/** Perspective floor tiles with a soft light reflection. */
function Floor({ y }: { y: number }) {
  return (
    <g data-surface="floor" data-plane data-depth-floor>
      <rect x={-BLEED} y={y} width={VW + 2 * BLEED} height={VH - y} fill="#E8DCC8" />
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${i * 150 - 100} ${y} L${(i * 150 - 100 - 800) * 1.25 + 800} ${VH}`} stroke="#DCCDB4" strokeWidth={2.5} />)}
      {[0.32, 0.7].map((t) => <path key={t} d={`M${-BLEED} ${y + (VH - y) * t} H${VW + BLEED}`} stroke="#DCCDB4" strokeWidth={2.5} />)}
      <ellipse data-decor cx={VW * 0.4} cy={y + 18} rx={520} ry={14} fill={WHITE} opacity={0.45} />
      <rect data-decor x={-BLEED} y={y} width={VW + 2 * BLEED} height={14} fill="#2D2730" opacity={0.07} />
    </g>
  );
}

/** Far stocked shelves: soft blocks only (no detail), the depth behind the real products. */
function FarStock({ x0, x1, rows, palette, h = 46 }: { x0: number; x1: number; rows: number[]; palette: string[]; h?: number }) {
  return (
    <g data-surface="goodsShelf" opacity={0.45}>
      {rows.map((y, ri) => (
        <g key={y}>
          {Array.from({ length: Math.floor((x1 - x0) / 30) }, (_, i) => {
            const hh = h - ((i * 17 + ri * 7) % 18);
            return <rect key={i} x={x0 + i * 30} y={y - hh} width={24} height={hh} fill={palette[(i + ri) % palette.length]} />;
          })}
          <rect x={x0 - 6} y={y} width={x1 - x0 + 12} height={8} fill="#D3C6B1" />
        </g>
      ))}
    </g>
  );
}

/** The haze that sits on the back layer: lowers its contrast and saturation in one cheap rect. */
function Haze({ color = "#FAF3E6", opacity = 0.38 }: { color?: string; opacity?: number }) {
  return <rect data-decor x={-BLEED} y={0} width={VW + 2 * BLEED} height={VH} fill={color} opacity={opacity} />;
}

/* ------------------------------------------------------------------ shared mid pieces (crisp) */

/**
 * The zone's name on a hanging red sign, the same shape as the market's zone sign: it hangs from the
 * ceiling below the HUD band (nothing sits under the top bar) and is sized to its text, centred over the shelves.
 */
function ZoneHeader({ text, cx = pct(33) }: { text: string; cx?: number }) {
  const w = Math.max(pct(16), text.length * 34 + 72);
  const x = cx - w / 2;
  return (
    <g data-surface="shopSign">
      <path d={`M${x + 40} 40 v30 M${x + w - 40} 40 v30`} stroke="#5A5048" strokeWidth={3} />
      <rect x={x} y={70} width={w} height={44} rx={5} fill={RED} stroke={RED_D} strokeWidth={4} />
      <text x={cx} y={101} textAnchor="middle" fontSize={28} fontWeight={800} fill={WHITE} fontFamily={ZH} letterSpacing={3}>
        {text}
      </text>
    </g>
  );
}

/**
 * A shelf board seen a little from above (2.5D): the lit top face the products stand on, the front lip,
 * the yellow price rail with its tags, and the soft shadow it casts on the panel below.
 */
function ShelfBoard({ x0, x1, base, tags = true }: { x0: number; x1: number; base: number; tags?: boolean }) {
  return (
    <g>
      <path d={`M${x0 + 16} ${base - 18} H${x1 - 16} L${x1} ${base} H${x0}z`} fill="#EFE6D6" />
      <rect x={x0 + 16} y={base - 18} width={x1 - x0 - 32} height={3} fill="#FFFFFF" data-noline opacity={0.7} />
      <rect x={x0} y={base} width={x1 - x0} height={10} fill="#B9A991" />
      <rect x={x0} y={base + 10} width={x1 - x0} height={14} fill="#FFE04A" />
      {tags && Array.from({ length: 8 }, (_, i) => <rect key={i} x={x0 + 30 + i * ((x1 - x0 - 60) / 8)} y={base + 12} width={34} height={10} fill={i % 3 === 0 ? RED : WHITE} data-noline />)}
      <rect x={x0} y={base + 24} width={x1 - x0} height={22} fill="url(#myjUnderShelf)" />
    </g>
  );
}

/** Shelf bays for the 4×3 product grid: a recessed back panel, uprights with a visible side, and 2.5D boards. */
function ShelfBays({ rows, x0 = pct(1.8), x1 = pct(64), panel = "#FBF6EC" }: { rows: number[]; x0?: number; x1?: number; panel?: string }) {
  const top = pcty(rows[0]) - 18;
  const bottom = pcty(rows[rows.length - 1] + 19) + 24;
  return (
    <g data-surface="goodsShelf">
      {/* the unit's shadow on the floor and wall, so it stands on the ground */}
      <rect x={x0 + 10} y={top + 10} width={x1 - x0} height={bottom - top} fill="#2D2730" opacity={0.08} />
      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={panel} />
      {/* depth: the back panel darkens towards the top of each bay, under the board above */}
      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill="url(#myjBayDepth)" />
      {/* header cap */}
      <rect x={x0 - 6} y={top - 12} width={x1 - x0 + 12} height={14} fill="#D9CDB9" />
      {rows.map((r) => (
        <ShelfBoard key={r} x0={x0} x1={x1} base={pcty(r + 19)} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = x0 + ((x1 - x0) / 4) * i;
        const edge = i === 0 || i === 4;
        return (
          <g key={i}>
            <rect x={x - (edge ? 9 : 5)} y={top} width={edge ? 18 : 10} height={bottom - top} fill="#CDBFA9" />
            {/* the lit side of each upright */}
            <rect x={x - (edge ? 9 : 5)} y={top} width={edge ? 5 : 3} height={bottom - top} fill="#E2D6C3" data-noline />
          </g>
        );
      })}
    </g>
  );
}

/** Ground shadows under a row of product slots, so products sit on the shelf. */
function SlotShadows({ rows }: { rows: number[] }) {
  return (
    <g data-contact-shadow opacity={0.16}>
      {rows.flatMap((r) => [3, 18.5, 34, 49.5].map((c) => <ellipse key={`${r}-${c}`} cx={pct(c + 6.75)} cy={pcty(r + 19) - 2} rx={pct(5)} ry={6} fill="#1C2630" />))}
    </g>
  );
}

/* ------------------------------------------------------------------ zones */

interface ZoneLayers {
  back: ReactNode;
  /** Static fixtures; drawn through the ink filter, so nothing in here may animate. */
  mid: ReactNode;
  /** Animated bits over the fixtures (mist, steam, swinging tags), unfiltered. */
  fx?: ReactNode;
  fore?: ReactNode;
}

function Cloud({ x, y, s = 1, cls = "myj-drift" }: { x: number; y: number; s?: number; cls?: string }) {
  return (
    <g data-surface="cloud" className={cls}>
      <g transform={`translate(${x} ${y}) scale(${s})`} fill={WHITE} opacity={0.85}>
        <ellipse cx={0} cy={0} rx={70} ry={24} />
        <ellipse cx={-38} cy={6} rx={40} ry={18} />
        <ellipse cx={42} cy={8} rx={46} ry={18} />
      </g>
    </g>
  );
}

function EBike({ x, y, s = 1, color = "#5D6B78" }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g data-surface="ebike" transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={0} r={34} fill="none" stroke={color} strokeWidth={10} />
      <circle cx={150} cy={0} r={34} fill="none" stroke={color} strokeWidth={10} />
      <path d="M0 0 L50 -60 L110 -60 L150 0 M50 -60 L40 -100 M20 -104 h44 M110 -60 l10 -30 h40" stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" />
      <rect x={95} y={-110} width={70} height={22} rx={8} fill={color} />
    </g>
  );
}

const storefront: ZoneLayers = {
  back: (
    <g>
      {/* hazy Guangdong afternoon: pale sky, drifting clouds, distant blocks */}
      <rect data-surface="sky" x={-BLEED} width={VW + 2 * BLEED} height={VH} fill="#D7E8EE" />
      <circle data-surface="sun" cx={1470} cy={92} r={64} fill="#FFF6D6" opacity={0.75} />
      <Cloud x={200} y={70} s={0.9} />
      <Cloud x={900} y={120} s={0.7} cls="myj-drift slow" />
      <g data-surface="building" fill="#C3D3DB">
        <rect x={1060} y={40} width={150} height={200} />
        <rect x={1230} y={90} width={120} height={150} />
        <rect x={1380} y={20} width={180} height={220} />
        <rect x={1570} y={110} width={110} height={130} />
      </g>
      <g data-surface="building" fill="#D9E5EA">
        {Array.from({ length: 18 }, (_, i) => <rect key={i} x={1075 + (i % 6) * 80} y={60 + Math.floor(i / 6) * 50} width={28} height={18} />)}
      </g>
      {/* neighbouring shop: 凉茶 · 肠粉 */}
      <rect data-surface="storefront" x={1100} y={170} width={600} height={540} fill="#E7D9C8" />
      <g data-surface="shopSign">
        <rect x={1120} y={182} width={440} height={26} fill="#5C9A6C" />
        <text x={1340} y={201} textAnchor="middle" fontSize={20} fontWeight={700} fill={WHITE} fontFamily={ZH}>
          凉茶 · 肠粉
        </text>
      </g>
      <g data-surface="shopWindow">
        <rect x={1120} y={226} width={200} height={130} fill="#A9C6D3" />
        <rect x={1360} y={226} width={200} height={130} fill="#A9C6D3" />
        <path d="M1120 226 l200 130 M1360 226 l200 130" stroke={WHITE} strokeWidth={8} opacity={0.35} />
      </g>
      {/* banyan */}
      <g data-surface="tree" data-ground={710}>
      <rect x={1030} y={250} width={22} height={460} fill="#7A5A42" />
      <g className="myj-sway">
        <g fill="#5E8C66">
          <circle cx={1040} cy={160} r={96} />
          <circle cx={968} cy={222} r={72} />
          <circle cx={1112} cy={228} r={72} />
        </g>
        <g stroke="#7A5A42" strokeWidth={3} opacity={0.6}>
          {[990, 1010, 1070, 1095].map((x) => <path key={x} d={`M${x} 250 v${60 + (x % 40)}`} />)}
        </g>
      </g>
      </g>
      {/* street + kerb + parked e-bikes (muted) */}
      <g data-surface="road" data-depth-floor>
        <rect x={-BLEED} y={pcty(80)} width={VW + 2 * BLEED} height={pcty(20)} fill="#BAC2C8" />
        {[100, 420, 740, 1060, 1380].map((x) => <rect key={x} x={x} y={pcty(91)} width={140} height={10} fill="#ECE2D2" />)}
      </g>
      <rect data-surface="curb" x={-BLEED} y={pcty(78)} width={VW + 2 * BLEED} height={pcty(2.5)} fill="#DCCDB4" />
      <EBike x={1180} y={pcty(76)} s={0.7} color="#93A0AB" />
      <EBike x={1390} y={pcty(77)} s={0.66} color="#A2AEB8" />
      <Haze color="#F6F1E6" opacity={0.3} />
    </g>
  ),
  mid: (
    <g>
      {/* the store facade */}
      <g data-surface="storefront">
        <rect x={0} y={0} width={1000} height={pcty(78)} fill="#FBF7EF" />
        <rect x={0} y={0} width={1000} height={pcty(2.5)} fill="#EDE5D6" />
      </g>
      {/* the fascia sits below the HUD band (like the 海底捞 sign), so the top bar never covers the name */}
      <g data-surface="shopSign">
      <rect x={pct(4)} y={62} width={pct(56)} height={82} fill={RED} />
      <rect x={pct(4)} y={62} width={pct(56)} height={30} fill={WHITE} opacity={0.14} />
      <text x={pct(32)} y={126} textAnchor="middle" fontSize={60} fontWeight={900} fill={WHITE} fontFamily={ZH} letterSpacing={16}>
        美宜佳
      </text>
      </g>
      {/* striped awning */}
      <g data-surface="awning">
      <rect x={pct(1)} y={pcty(16)} width={pct(61)} height={pcty(4.5)} fill={WHITE} />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={pct(1) + i * 61} y={pcty(16)} width={30} height={pcty(4.5)} fill={RED} opacity={0.85} />)}
      <path d={`M${pct(1)} ${pcty(20.5)} ${"q15 14 30 0 q15 14 31 0 ".repeat(16)}`} fill={RED} opacity={0.85} />
      </g>
      {/* windows: shelves visible inside */}
      <g data-surface="shopWindow">
      <rect x={pct(2)} y={pcty(23)} width={pct(16)} height={pcty(45)} fill="#CFE9F6" />
      {[32, 44, 56].map((y) => (
        <g key={y}>
          <rect x={pct(2.5)} y={pcty(y)} width={pct(15)} height={6} fill="#B9A991" />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={pct(2.8) + i * 26} y={pcty(y) - 26 - (i % 3) * 6} width={18} height={26 + (i % 3) * 6} fill={["#E1251B", "#F7C531", "#2F6FB5"][i % 3]} opacity={0.5} />)}
        </g>
      ))}
      <path d={`M${pct(3)} ${pcty(24)} l90 ${pcty(43)}`} stroke={WHITE} strokeWidth={14} opacity={0.3} />
      <rect x={pct(48)} y={pcty(23)} width={pct(14)} height={pcty(25)} fill="#CFE9F6" />
      </g>
      {/* posters on the window */}
      <g data-surface="poster">
      <rect x={pct(3)} y={pcty(24.5)} width={pct(6)} height={pcty(6)} fill="#FFE04A" />
      <text x={pct(6)} y={pcty(28.6)} textAnchor="middle" fontSize={18} fontWeight={900} fill={RED} fontFamily={ZH}>
        24h
      </text>
      </g>
      {/* glass sliding door */}
      <g data-surface="door">
      <rect x={pct(20)} y={pcty(23)} width={pct(26)} height={pcty(53)} fill="#2E3A44" />
      <rect x={pct(20.6)} y={pcty(24)} width={pct(12.2)} height={pcty(52)} fill="#BFE3F5" opacity={0.7} />
      <rect x={pct(33.2)} y={pcty(24)} width={pct(12.2)} height={pcty(52)} fill="#BFE3F5" opacity={0.7} />
      <path d={`M${pct(22)} ${pcty(26)} l70 ${pcty(46)} M${pct(35)} ${pcty(26)} l70 ${pcty(46)}`} stroke={WHITE} strokeWidth={12} opacity={0.28} />
      <rect x={pct(32.6)} y={pcty(44)} width={8} height={pcty(10)} fill="#E3D8C6" />
      <rect x={pct(33.4)} y={pcty(44)} width={8} height={pcty(10)} fill="#E3D8C6" />
      <rect x={pct(26)} y={pcty(46)} width={pct(14)} height={pcty(5)} fill={RED} opacity={0.9} />
      <text x={pct(33)} y={pcty(49.6)} textAnchor="middle" fontSize={22} fontWeight={800} fill={WHITE} fontFamily={ZH}>
        欢迎光临
      </text>
      </g>
      {/* door mat + step */}
      <rect data-surface="pavement" x={0} y={pcty(76)} width={1000} height={pcty(2.5)} fill="#B9A991" />
      <rect data-surface="mat" x={pct(21)} y={pcty(76)} width={pct(24)} height={pcty(2)} fill="#B81A12" />
    </g>
  ),
  fore: (
    <g>
      <EBike x={pct(84)} y={pcty(102)} s={1.25} color="#4B3A2F" />
      <rect data-surface="curb" x={-BLEED} y={pcty(97)} width={VW + 2 * BLEED} height={pcty(5)} fill="#4B3A2F" opacity={0.85} />
    </g>
  ),
};

function Mist({ x0, x1, y }: { x0: number; x1: number; y: number }) {
  return <rect data-decor className="myj-mist" x={x0} y={y} width={x1 - x0} height={40} fill={WHITE} opacity={0.16} />;
}

const drinks: ZoneLayers = {
  back: (
    <g>
      <Wall fill="#F4EDE1" />
      <Ceiling />
      {/* the fridge interior beyond the product bays: rows of muted bottles */}
      <rect data-surface="freezer" x={pct(64)} y={pcty(10)} width={pct(40)} height={pcty(72)} fill="#9DB3C2" />
      <FarStock x0={pct(65)} x1={pct(102)} rows={[pcty(32), pcty(55), pcty(78)]} palette={["#C8102E", "#3E8E3A", "#FFB03A", "#CFEAFB", "#5B3A29"]} h={58} />
      <Floor y={pcty(84)} />
      <Haze />
    </g>
  ),
  mid: (
    <g data-surface="fridge">
      {/* glass-door fridge: dark frame (value contrast for the bright drinks), cool interior */}
      <rect x={pct(1.2)} y={pcty(9)} width={pct(97.6)} height={pcty(1.6)} fill="#4A3A30" />
      <rect x={pct(1.2)} y={pcty(81.5)} width={pct(97.6)} height={pcty(2.5)} fill="#4A3A30" />
      <rect x={pct(1.2)} y={pcty(9)} width={pct(0.9)} height={pcty(75)} fill="#4A3A30" />
      <rect x={pct(97.9)} y={pcty(9)} width={pct(0.9)} height={pcty(75)} fill="#4A3A30" />
      <rect x={pct(64)} y={pcty(10.5)} width={pct(34)} height={pcty(71)} fill="#4A3A30" opacity={0.28} />
      <rect x={pct(1.2)} y={pcty(6.6)} width={pct(97.6)} height={pcty(2.6)} fill="#1F63AE" />
      <rect x={pct(2)} y={pcty(10.5)} width={pct(62)} height={pcty(71)} fill="#DDEFF8" />
      {[13, 36, 59].map((r) => (
        <ShelfBoard key={r} x0={pct(2)} x1={pct(64)} base={pcty(r + 19)} />
      ))}
      <SlotShadows rows={[13, 36, 59]} />
      {/* door frames + handles + glass glare */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = pct(2) + i * pct(16);
        return (
          <g key={i}>
            <rect x={x - 4} y={pcty(10.5)} width={8} height={pcty(71)} fill="#5A483B" />
            <rect x={x + pct(16) - 26} y={pcty(36)} width={9} height={pcty(18)} fill="#E3D8C6" />
            <path d={`M${x + 24} ${pcty(12)} l70 ${pcty(66)}`} stroke={WHITE} strokeWidth={14} opacity={0.14} />
          </g>
        );
      })}
      <ZoneHeader text="饮料冷柜" />
    </g>
  ),
  fx: <Mist x0={pct(2)} x1={pct(98)} y={pcty(77)} />,
  fore: (
    <g>
      {/* stacked water cases at the bottom-left corner */}
      <g data-surface="boxes" transform={`translate(${pct(-1)} ${pcty(86)})`}>
        <rect width={200} height={70} fill="#2C5D8F" />
        <rect y={-60} x={20} width={170} height={62} fill="#336BA3" />
        <text x={105} y={-20} textAnchor="middle" fontSize={22} fontWeight={800} fill={WHITE} opacity={0.75} fontFamily={ZH}>
          矿泉水 ×24
        </text>
      </g>
    </g>
  ),
};

const snacks: ZoneLayers = {
  back: (
    <g>
      <Wall fill="#F6EBDD" />
      <Ceiling />
      {/* the aisle continues on the right: muted shelving in perspective */}
      <path data-surface="aisle" d={`M${pct(66)} ${pcty(12)} L${pct(104)} ${pcty(4)} L${pct(104)} ${pcty(90)} L${pct(66)} ${pcty(82)}z`} fill="#E8E2DA" />
      <FarStock x0={pct(67)} x1={pct(103)} rows={[pcty(30), pcty(52), pcty(74)]} palette={["#F7C531", "#D7282F", "#2F6FB5", "#E45AA0", "#A8743F"]} />
      {/* hanging category sign */}
      <g data-surface="shopSign">
        <path d={`M${pct(70)} 68 v26 M${pct(82)} 68 v26`} stroke="#C4B59E" strokeWidth={2} />
        <rect x={pct(68)} y={94} width={pct(16)} height={38} fill="#E9C46A" />
        <text x={pct(76)} y={121} textAnchor="middle" fontSize={22} fontWeight={800} fill="#7A5A00" fontFamily={ZH}>
          休闲零食
        </text>
      </g>
      <Floor y={pcty(84)} />
      <Haze />
    </g>
  ),
  mid: (
    <g>
      <ShelfBays rows={[13, 36, 59]} />
      <SlotShadows rows={[13, 36, 59]} />
      <ZoneHeader text="零食货架" />
    </g>
  ),
  fx: (
    <g>
      {/* shelf talkers */}
      <g data-surface="priceTag" className="myj-swing">
        <rect x={pct(30.5)} y={pcty(55.6)} width={64} height={34} fill={RED} />
        <text x={pct(30.5) + 32} y={pcty(55.6) + 24} textAnchor="middle" fontSize={18} fontWeight={900} fill={WHITE} fontFamily={ZH}>
          新品
        </text>
      </g>
    </g>
  ),
  fore: (
    <g>
      {/* a stack of red shopping baskets */}
      <g data-surface="basket" transform={`translate(${pct(-1)} ${pcty(84)})`}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${-i * 14})`}>
            <path d="M0 0 h210 l-18 80 h-174z" fill={i === 2 ? "#C8201A" : "#A51A15"} />
            {Array.from({ length: 6 }, (_, k) => <rect key={k} x={24 + k * 28} y={18} width={12} height={46} fill="#7E1410" opacity={0.6} />)}
          </g>
        ))}
        <path d="M30 -28 q75 -60 150 0" stroke="#7E1410" strokeWidth={10} fill="none" />
      </g>
    </g>
  ),
};

function Steam({ x, y }: { x: number; y: number }) {
  return (
    <g data-decor fill="none" stroke={WHITE} strokeWidth={6} strokeLinecap="round">
      {[0, 1.2, 2.4].map((d, i) => (
        <path key={i} className="myj-rise" style={{ animationDelay: `${d}s` }} d={`M${x + i * 14 - 14} ${y} q-10 -18 0 -36 q10 -18 0 -36`} />
      ))}
    </g>
  );
}

const instant: ZoneLayers = {
  back: (
    <g>
      <Wall fill="#F6EBDD" />
      <Ceiling />
      {/* eat-in window bar on the right: stools, the street through the glass */}
      <g data-surface="window">
        <rect x={pct(66)} y={pcty(14)} width={pct(40)} height={pcty(40)} fill="#CFE3EA" />
        <path d={`M${pct(66)} ${pcty(40)} H${pct(106)}`} stroke="#BFD3DB" strokeWidth={10} />
        <path d={`M${pct(70)} ${pcty(16)} l90 ${pcty(36)}`} stroke={WHITE} strokeWidth={14} opacity={0.35} />
      </g>
      <rect data-surface="bar" x={pct(66)} y={pcty(54)} width={pct(40)} height={pcty(4)} fill="#D8CBBB" />
      {[72, 84, 96].map((x) => (
        <g key={x} data-surface="stool" fill="#C9BBA9">
          <rect x={pct(x)} y={pcty(62)} width={60} height={12} />
          <rect x={pct(x) + 26} y={pcty(62) + 12} width={8} height={pcty(18)} />
        </g>
      ))}
      <Floor y={pcty(84)} />
      <Haze />
    </g>
  ),
  mid: (
    <g>
      <ShelfBays rows={[13, 36]} />
      <SlotShadows rows={[13, 36]} />
      {/* counter with microwave, hot water and the fresh-food chiller */}
      <g data-surface="counter">
        <rect x={pct(1.2)} y={pcty(78)} width={pct(63)} height={pcty(5)} fill="#E3D8C6" />
        <rect x={pct(1.2)} y={pcty(83)} width={pct(63)} height={pcty(17)} fill="#B9A991" />
        <rect x={pct(1.2)} y={pcty(83)} width={pct(63)} height={8} fill="#A8987F" />
      </g>
      <g data-surface="showcase">
        <rect x={pct(37)} y={pcty(56)} width={pct(27)} height={pcty(22)} fill="#4A3A30" />
        <rect x={pct(37.8)} y={pcty(58)} width={pct(25.4)} height={pcty(19)} fill="#DDEFF8" />
        <text x={pct(50.5)} y={pcty(60.5) + 12} textAnchor="middle" fontSize={20} fontWeight={800} fill={RED} fontFamily={ZH}>
          鲜食 · 便当
        </text>
      </g>
      <ZoneHeader text="方便食品与热水区" />
    </g>
  ),
  fx: <Steam x={pct(30)} y={pcty(55)} />,
  fore: (
    <g>
      {/* napkin and chopstick caddy on the counter edge, bottom-left */}
      <g data-surface="jar" transform={`translate(${pct(1)} ${pcty(88)})`}>
        <rect width={120} height={70} fill="#4B3A2F" />
        <rect x={12} y={-40} width={10} height={44} fill="#C9A26B" />
        <rect x={28} y={-46} width={10} height={50} fill="#C9A26B" />
        <rect x={60} y={-24} width={48} height={28} fill="#F0F2F4" />
      </g>
    </g>
  ),
};

const daily: ZoneLayers = {
  back: (
    <g>
      <Wall fill="#F4EDE1" />
      <Ceiling />
      {/* peg wall on the right: hooks with small goods (muted) */}
      <rect data-surface="board" x={pct(66)} y={pcty(12)} width={pct(40)} height={pcty(44)} fill="#EAE0D0" />
      {Array.from({ length: 30 }, (_, i) => (
        <g key={i} data-surface="hook">
          <circle cx={pct(68) + (i % 10) * 66} cy={pcty(16) + Math.floor(i / 10) * 120} r={3} fill="#C4B59E" />
          <rect x={pct(68) + (i % 10) * 66 - 18} y={pcty(18) + Math.floor(i / 10) * 120} width={36} height={60} fill={["#7B4FB5", "#2FB3A3", "#E0567A", "#F7C531"][i % 4]} opacity={0.45} />
        </g>
      ))}
      <Floor y={pcty(88)} />
      <Haze />
    </g>
  ),
  mid: (
    <g>
      <ShelfBays rows={[13, 36]} />
      <SlotShadows rows={[13, 36]} />
      {/* chest freezer for row 3: white body, blue band, frosted glass lids */}
      <g data-surface="freezer">
      <rect x={pct(1.5)} y={pcty(56)} width={pct(97)} height={pcty(32)} fill="#FFFFFF" stroke="#C4B59E" strokeWidth={5} />
      <rect x={pct(1.5)} y={pcty(56)} width={pct(97)} height={pcty(4.5)} fill="#2B7BD0" />
      <text x={pct(81)} y={pcty(59.6)} textAnchor="middle" fontSize={24} fontWeight={800} fill={WHITE} fontFamily={ZH}>
        冷冻区 −18°C
      </text>
      <rect x={pct(2.5)} y={pcty(61)} width={pct(62)} height={pcty(19)} fill="#E4F3FB" />
      {/* the rest of the freezer: frosted, softly stocked (not interactive) */}
      <rect x={pct(65.5)} y={pcty(61)} width={pct(32)} height={pcty(19)} fill="#D6EAF5" />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={pct(66.5) + i * 50} y={pcty(66) + (i % 2) * 14} width={40} height={pcty(10)} fill={["#F2B5C8", "#BFD9F2", "#F6E3A1", "#C9E7D3"][i % 4]} opacity={0.6} />
      ))}
      <rect x={pct(65.5)} y={pcty(61)} width={pct(32)} height={pcty(19)} fill={WHITE} opacity={0.35} />
      {[2.5, 18, 33.5, 49].map((x) => <path key={x} d={`M${pct(x + 2)} ${pcty(62)} l60 ${pcty(17)}`} stroke={WHITE} strokeWidth={10} opacity={0.5} />)}
      <rect x={pct(1.5)} y={pcty(80)} width={pct(97)} height={pcty(8)} fill="#E2D6C3" />
      </g>
      <ZoneHeader text="日用品与冷冻区" />
    </g>
  ),
  fx: <Mist x0={pct(2.5)} x1={pct(64.5)} y={pcty(61)} />,
  fore: (
    <g>
      <g data-surface="mat">
        <rect x={pct(-1)} y={pcty(90)} width={pct(14)} height={pcty(12)} fill="#4B3A2F" />
        <rect x={pct(1)} y={pcty(86)} width={pct(10)} height={pcty(4)} fill="#5A483B" />
      </g>
    </g>
  ),
};

const promo: ZoneLayers = {
  back: (
    <g>
      <Wall fill="#FBF1E6" />
      <Ceiling />
      {/* bunting across the store */}
      <g data-surface="banner">
      <path d={`M${-BLEED} 96 Q${VW / 2} 150 ${VW + BLEED} 96`} stroke="#D9C6B3" strokeWidth={2} fill="none" />
      {Array.from({ length: 16 }, (_, i) => {
        const x = -40 + i * 110;
        const y = 96 + 54 * (1 - Math.pow((x - VW / 2) / (VW / 2 + BLEED), 2));
        return <path key={i} d={`M${x} ${y} l20 34 l20 -34z`} fill={i % 2 ? "#F4B9B5" : "#F6E3A1"} />;
      })}
      </g>
      <FarStock x0={pct(67)} x1={pct(103)} rows={[pcty(48), pcty(72)]} palette={["#F7C531", "#E1251B", "#2F6FB5"]} />
      <Floor y={pcty(84)} />
      <Haze color="#FBF5EE" />
    </g>
  ),
  mid: (
    <g>
      {/* end-cap display: big red frame, offer board, low gondola */}
      <rect data-surface="display" x={pct(1.5)} y={pcty(7.5)} width={pct(63)} height={pcty(41)} fill="#FFFFFF" stroke={RED} strokeWidth={8} />
      <g data-surface="goodsShelf">
        <rect x={pct(1.5)} y={pcty(52)} width={pct(63)} height={pcty(28)} fill="#FBF6EC" stroke="#CDBFA9" strokeWidth={4} />
        <rect x={pct(1.5)} y={pcty(52)} width={pct(63)} height={pcty(28)} fill="url(#myjBayDepth)" />
        <ShelfBoard x0={pct(1.5)} x1={pct(64.5)} base={pcty(77)} tags={false} />
      </g>
      <SlotShadows rows={[58]} />
    </g>
  ),
  fx: (
    <g>
      {/* swinging price wobblers to the right (clear of the clerk's face) */}
      {[70, 95].map((x, i) => (
        <g key={x} data-surface="priceTag" className="myj-swing" style={{ animationDelay: `${i * 1.3}s` }}>
          <path d={`M${pct(x)} 68 v54`} stroke="#8C939A" strokeWidth={2} />
          <circle cx={pct(x)} cy={150} r={30} fill={i % 2 ? "#FFE04A" : RED} />
          <text x={pct(x)} y={158} textAnchor="middle" fontSize={20} fontWeight={900} fill={i % 2 ? RED : WHITE} fontFamily={ZH}>
            {["特价", "满减"][i]}
          </text>
        </g>
      ))}
    </g>
  ),
  fore: (
    <g>
      {/* a promo pallet of drink cases, bottom-left */}
      <g data-surface="boxes" transform={`translate(${pct(-1)} ${pcty(85)})`}>
        <rect y={60} width={230} height={14} fill="#6B4E36" />
        <rect width={110} height={60} fill="#B21E18" />
        <rect x={114} width={110} height={60} fill="#C8201A" />
        <rect x={50} y={-52} width={120} height={52} fill="#A51A15" />
        <text x={110} y={-18} textAnchor="middle" fontSize={20} fontWeight={900} fill="#FFE04A" fontFamily={ZH}>
          第二件半价
        </text>
      </g>
    </g>
  ),
};

const cashier: ZoneLayers = {
  back: (
    <g>
      <Wall fill="#F4EDE1" />
      <Ceiling />
      {/* back cabinet behind the counter (muted) */}
      <rect data-surface="cabinet" x={pct(54)} y={pcty(12)} width={pct(52)} height={pcty(46)} fill="#F7F0E4" />
      {[18, 30, 42].map((y) => (
        <g key={y} data-surface="cigarette">
          {Array.from({ length: 18 }, (_, i) => <rect key={i} x={pct(55) + i * 46} y={pcty(y)} width={38} height={pcty(9)} fill={["#E1251B", "#2F6FB5", "#F7C531", "#FFFFFF", "#3E8E3A"][(i + y) % 5]} opacity={0.4} />)}
          <rect x={pct(54)} y={pcty(y + 9)} width={pct(52)} height={6} fill="#D3C6B1" />
        </g>
      ))}
      {/* wall clock + a calm left wall with a notice */}
      <g data-surface="clock">
        <circle cx={pct(46)} cy={pcty(22)} r={30} fill={WHITE} stroke="#D3C6B1" strokeWidth={5} />
        <path d={`M${pct(46)} ${pcty(22)} v-20 M${pct(46)} ${pcty(22)} h14`} stroke="#8C939A" strokeWidth={4} />
      </g>
      <g data-surface="noticeBoard">
      <rect x={pct(3)} y={pcty(14)} width={pct(14)} height={pcty(16)} fill="#EFE6D8" />
      <rect x={pct(3)} y={pcty(14)} width={pct(14)} height={pcty(3.5)} fill="#D7A3A0" />
      <text x={pct(10)} y={pcty(16.6)} textAnchor="middle" fontSize={18} fontWeight={700} fill={WHITE} fontFamily={ZH}>
        请排队结账
      </text>
      {[21, 24.5].map((y) => <rect key={y} x={pct(4)} y={pcty(y)} width={pct(12)} height={7} fill="#D8CCB8" />)}
      </g>
      {/* queue line on the floor behind the counter edge */}
      <rect data-surface="queueScreen" x={pct(2)} y={pcty(55)} width={pct(30)} height={6} fill="#E8C76A" opacity={0.7} />
      <Haze />
    </g>
  ),
  mid: (
    <g>
      <ZoneHeader text="收银台" cx={pct(35)} />
      {/* counter top + front */}
      <g data-surface="checkout">
      <rect x={0} y={pcty(58)} width={VW} height={pcty(3)} fill="#FFFFFF" />
      <rect x={0} y={pcty(61)} width={VW} height={pcty(39)} fill={RED} />
      <rect x={0} y={pcty(61)} width={VW} height={12} fill={RED_D} />
      {/* the store mark on the counter front, at the left: the dialogue box covers the middle */}
      <text x={pct(12)} y={pcty(74)} textAnchor="middle" fontSize={44} fontWeight={900} fill={WHITE} opacity={0.9} fontFamily={ZH} letterSpacing={8}>
        美宜佳
      </text>
      </g>
      {/* impulse rack on the counter (gum, candy) at the far left */}
      <rect data-surface="shelf" x={pct(0.5)} y={pcty(48)} width={pct(1.8)} height={pcty(10)} fill="#CDBFA9" />
    </g>
  ),
  fore: (
    <g>
      {/* counter lip in the foreground, darker for depth */}
      <rect data-surface="checkout" x={-BLEED} y={pcty(96)} width={VW + 2 * BLEED} height={pcty(6)} fill="#8E1410" />
    </g>
  ),
};

const parcel: ZoneLayers = {
  back: (
    <g>
      <Wall fill="#F4EDE1" />
      <Ceiling />
      {/* storeroom racks of parcels behind the service counter (muted) */}
      <g data-surface="shelf">
      <rect x={pct(65)} y={pcty(22)} width={pct(41)} height={pcty(56)} fill="#EAE0D0" />
      {[34, 50, 66].map((y) => (
        <g key={y} data-surface="boxes">
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={pct(66) + i * 72} y={pcty(y) - 40 - (i % 3) * 10} width={58} height={40 + (i % 3) * 10} fill={i % 2 ? "#D6B98E" : "#C8A877"} opacity={0.55} />)}
          <rect x={pct(65)} y={pcty(y)} width={pct(41)} height={8} fill="#D3C6B1" />
        </g>
      ))}
      </g>
      <Haze />
    </g>
  ),
  mid: (
    <g>
      <rect data-surface="shelf" x={pct(1.5)} y={pcty(7.5)} width={pct(63)} height={pcty(45)} fill="#F1E9DC" />
      <rect data-surface="noticeBoard" x={pct(42.5)} y={pcty(8.5)} width={pct(21.5)} height={pcty(42)} fill="#FFFFFF" stroke="#CDBFA9" strokeWidth={4} />
      <g data-surface="shopSign">
        <rect x={pct(66)} y={pcty(10)} width={pct(32)} height={pcty(9)} fill="#F28A1A" />
        <text x={pct(82)} y={pcty(16.6)} textAnchor="middle" fontSize={34} fontWeight={800} fill={WHITE} fontFamily={ZH}>
          快递 · 便民服务
        </text>
      </g>
      {/* service counter */}
      <g data-surface="parcelCounter">
        <rect x={0} y={pcty(76)} width={VW} height={pcty(3)} fill="#FFFFFF" />
        <rect x={0} y={pcty(79)} width={VW} height={pcty(21)} fill="#F28A1A" />
        <rect x={0} y={pcty(79)} width={VW} height={10} fill="#C96E10" />
      </g>
      <SlotShadows rows={[58]} />
    </g>
  ),
  fore: (
    <g>
      {/* a parcel cart in the bottom-left corner */}
      <g data-surface="cart" transform={`translate(${pct(-1)} ${pcty(86)})`}>
        <rect width={220} height={16} fill="#4B3A2F" />
        <rect x={10} y={-70} width={90} height={70} fill="#9C7A4E" />
        <rect x={104} y={-48} width={100} height={48} fill="#B18B59" />
        <path d="M40 -70 v70 M150 -48 v48" stroke="#E8D9B8" strokeWidth={6} />
      </g>
    </g>
  ),
};

const ZONES: Record<MeiyijiaZoneId, ZoneLayers> = {
  myj_storefront: storefront,
  myj_drinks: drinks,
  myj_snacks: snacks,
  myj_instant: instant,
  myj_daily: daily,
  myj_promo: promo,
  myj_cashier: cashier,
  myj_parcel: parcel,
};

/* ------------------------------------------------------------------ public layers */

/** Non-speaking rush-hour customers, as soft silhouettes in the back layer. */
export function Queue() {
  return (
    <g data-surface="customer" opacity={0.3} data-testid="rush-queue">
      {[
        [pct(6), 1],
        [pct(15), 0.92],
        [pct(23), 0.86],
        [pct(31), 0.8],
      ].map(([x, s], i) => (
        <g key={i} transform={`translate(${x} ${pcty(22)}) scale(${s})`}>
          <circle cx={0} cy={0} r={36} fill="#5A6470" />
          <path d="M-60 200 q0 -150 60 -150 q60 0 60 150z" fill="#5A6470" />
          {i % 2 === 0 && <rect x={30} y={70} width={26} height={40} rx={4} fill="#5A6470" />}
        </g>
      ))}
    </g>
  );
}

export function MeiyijiaBack({ id, rush }: { id: MeiyijiaZoneId; rush?: boolean }) {
  return (
    <g data-layer="back">
      {ZONES[id].back}
      {rush && id === "myj_cashier" && <Queue />}
    </g>
  );
}

export function MeiyijiaMid({ id }: { id: MeiyijiaZoneId }) {
  return (
    <g data-layer="mid" className="myj-fix">
      {ZONES[id].mid}
    </g>
  );
}

export function MeiyijiaFx({ id }: { id: MeiyijiaZoneId }) {
  return <g data-layer="fx">{ZONES[id].fx}</g>;
}

export function MeiyijiaFore({ id }: { id: MeiyijiaZoneId }) {
  return <g data-layer="fore">{ZONES[id].fore}</g>;
}

/**
 * Light and mood: cool fluorescent wash + soft vignette (calm). Rush hour warms and tightens the
 * vignette (tension) without hiding anything.
 */
export function MeiyijiaLighting({ rush }: { rush?: boolean }) {
  return (
    <g data-warm-light pointerEvents="none">
      <defs>
        <radialGradient id="myjLight" cx="40%" cy="12%" r="80%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.24} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="myjVignette" cx="50%" cy="50%" r="75%">
          <stop offset="62%" stopColor="#1C2630" stopOpacity={0} />
          <stop offset="100%" stopColor="#1C2630" stopOpacity={0.26} />
        </radialGradient>
        <radialGradient id="myjRush" cx="50%" cy="45%" r="70%">
          <stop offset="55%" stopColor="#B4381F" stopOpacity={0} />
          <stop offset="100%" stopColor="#B4381F" stopOpacity={0.36} />
        </radialGradient>
      </defs>
      <rect width={VW} height={VH} fill="url(#myjLight)" />
      <rect width={VW} height={VH} fill="url(#myjVignette)" />
      {rush && <rect width={VW} height={VH} fill="url(#myjRush)" data-testid="rush-light" />}
    </g>
  );
}
