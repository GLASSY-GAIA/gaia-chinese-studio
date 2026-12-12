import type { ReactNode } from "react";
import { CAR_PLATES, METRO_DECOR, type MobilityProp } from "@/data/stories/metro/world";
import type { MobilityBackgroundId } from "@/types/story";

/*
 * 城市出行记 scene art: twelve original flat-vector rooms in the 1200 × 675 stage units, and one
 * drawing per prop that fills exactly its box. Crisp 1.75px ink outlines, flat fills, the
 * stationery palette (canvas #FFFDF9, tint #FFF0EB, soft #FFC193, mid #FF8383, strong #FF3737,
 * ink #37343A) plus a few city colours. No real logos: signs carry plain Chinese words.
 */

export const INK = "#37343A";
const CANVAS = "#FFFDF9";
const TINT = "#FFF0EB";
const SOFT = "#FFC193";
const MID = "#FF8383";
const STRONG = "#FF3737";
const GLASS = "#BFE0EF";
const STEEL = "#C9CDD2";
const ink = { stroke: INK, strokeWidth: 1.75, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const zh = "'Noto Sans SC','PingFang SC',sans-serif";

function Label({ x, y, size = 18, fill = INK, anchor = "middle", children, weight = 700 }: { x: number; y: number; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; children: ReactNode; weight?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} fontFamily={zh} dominantBaseline="central">
      {children}
    </text>
  );
}

/* ------------------------------------------------------------------ shared backdrops */

function Sky({ top, bottom, id }: { top: string; bottom: string; id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`md-sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1200} height={675} fill={`url(#md-sky-${id})`} data-surface="sky" />
    </>
  );
}

function Skyline({ y, color, seed = 0 }: { y: number; color: string; seed?: number }) {
  const blocks = [70, 120, 90, 160, 110, 140, 80, 180, 100, 130, 95, 150];
  let x = -20;
  return (
    <g fill={color} data-surface="skyline">
      {blocks.map((h, i) => {
        const w = 70 + ((i * 37 + seed * 13) % 50);
        const r = <rect key={i} x={x} y={y - h - ((i + seed) % 3) * 30} width={w} height={h + ((i + seed) % 3) * 30 + 400} />;
        x += w + 8;
        return r;
      })}
    </g>
  );
}

function Windows({ x, y, w, h, cols, rows, lit = "#FFF3C4", off = "#9FB5C8" }: { x: number; y: number; w: number; h: number; cols: number; rows: number; lit?: string; off?: string }) {
  const cw = w / cols;
  const rh = h / rows;
  const out: ReactNode[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push(<rect key={`${r}-${c}`} x={x + c * cw + cw * 0.18} y={y + r * rh + rh * 0.2} width={cw * 0.64} height={rh * 0.55} fill={(r * 7 + c * 3) % 5 === 0 ? lit : off} />);
  return <g data-surface="building">{out}</g>;
}

function Rain({ dense = 1 }: { dense?: number }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < 70 * dense; i++) {
    const x = (i * 97) % 1220;
    const y = (i * 53) % 640;
    out.push(<path key={i} d={`M${x} ${y} l-10 30`} />);
  }
  return <g stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={1.5} pointerEvents="none" className="md-rain" data-decor>{out}</g>;
}

function TileFloor({ y, color = "#E9E2D8", line = "#D6CCBF" }: { y: number; color?: string; line?: string }) {
  return (
    <g data-depth-floor data-surface="floor" data-plane>
      <rect x={0} y={y} width={1200} height={675 - y} fill={color} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${600 + (i - 7) * 40} ${y} L${600 + (i - 7) * 190} 675`} stroke={line} strokeWidth={1.5} />)}
      {[0.18, 0.42, 0.72].map((t) => <path key={t} d={`M0 ${y + (675 - y) * t} H1200`} stroke={line} strokeWidth={1.5} />)}
      {/* ambient occlusion where the floor meets the wall */}
      <defs>
        <linearGradient id={`md-ao-${y}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2D2730" stopOpacity={0.2} />
          <stop offset="1" stopColor="#2D2730" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={0} y={y} width={1200} height={32} fill={`url(#md-ao-${y})`} />
      <path d={`M0 ${y} H1200`} stroke="#2D2730" strokeOpacity={0.25} strokeWidth={2} />
    </g>
  );
}

/** Background passers-by, flat and quiet, for rush-hour and crowded scenes. */
export function Crowd({ y = 470, n = 14, tone = "#8E8A96", from = 0, to = 780 }: { y?: number; n?: number; tone?: string; from?: number; to?: number }) {
  return (
    <g fill={tone} opacity={0.55} pointerEvents="none" data-testid="metro-crowd" data-surface="crowd">
      {Array.from({ length: n }, (_, i) => {
        const x = from + ((i * 131) % Math.max(1, to - from));
        const s = 0.8 + ((i * 7) % 5) * 0.08;
        return (
          <g key={i} transform={`translate(${x} ${y - ((i * 17) % 40)}) scale(${s})`}>
            <circle cx={0} cy={-120} r={18} />
            <path d="M-26 -96 Q0 -108 26 -96 L32 0 H-32z" />
          </g>
        );
      })}
    </g>
  );
}

/* ------------------------------------------------------------------ shared polish */

/** Flat ceiling light strips in perspective, with a pale glow band (no blur). */
function CeilingLights({ y0, y1, vx, n = 5, from = 0, to = 1200 }: { y0: number; y1: number; vx: number; n?: number; from?: number; to?: number }) {
  return (
    <g data-surface="ceilingLight">      {Array.from({ length: n }, (_, i) => {
        const t = i / (n - 1);
        const y = y0 + (y1 - y0) * t * t;
        const half = (to - from) * 0.42 * (1 - t * 0.8);
        const h = 10 - t * 6;
        return (
          <g key={i}>
            <rect x={vx - half - 8} y={y - 4} width={half * 2 + 16} height={h + 8} rx={4} fill="#FFFBEA" opacity={0.35} />
            <rect x={vx - half} y={y} width={half * 2} height={h} rx={3} fill="#FFFDF4" stroke={INK} strokeWidth={1.25} />
          </g>
        );
      })}
    </g>
  );
}

/** A soft flat contact shadow under something standing on the floor. */
function Contact({ cx, y, rx, op = 0.18 }: { cx: number; y: number; rx: number; op?: number }) {
  return <ellipse cx={cx} cy={y} rx={rx} ry={rx * 0.12} fill={INK} opacity={op} data-contact-shadow />;
}

/** Original delivery rider on a scooter (coral jacket, insulated box), facing right; local box 0–220 × 0–200. */
export function Rider({ x, y, s = 1, rain = false }: { x: number; y: number; s?: number; rain?: boolean }) {
  const jacket = rain ? "#FFC193" : "#FF6F61";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} pointerEvents="none" data-testid="metro-rider" data-surface="rider">
      <ellipse cx={110} cy={196} rx={92} ry={8} fill={INK} opacity={0.18} />
      {/* scooter */}
      <path d="M40 150 Q60 120 110 124 L150 124 Q176 126 182 150 L178 162 H44z" fill="#FFFDF9" {...ink} />
      <path d="M150 124 L166 74 h16" {...ink} strokeWidth={5} fill="none" />
      <path d="M58 150 h112" stroke="#8FD0E8" strokeWidth={6} />
      <circle cx={52} cy={168} r={24} fill="#2E3038" {...ink} />
      <circle cx={52} cy={168} r={9} fill={STEEL} />
      <circle cx={170} cy={168} r={24} fill="#2E3038" {...ink} />
      <circle cx={170} cy={168} r={9} fill={STEEL} />
      <circle cx={184} cy={92} r={6} fill="#FFF3C4" {...ink} />
      {/* delivery box */}
      <rect x={10} y={66} width={64} height={60} rx={6} fill={MID} {...ink} />
      <path d="M10 84 h64" stroke="#E06A6A" strokeWidth={4} />
      <circle cx={42} cy={104} r={10} fill="#FFFDF9" {...ink} />
      <path d="M37 104 l4 4 l7 -8" stroke={STRONG} strokeWidth={3} fill="none" />
      {/* rider */}
      <path d="M92 126 L100 92 Q104 76 122 78 L138 82 Q150 88 146 104 L134 128z" fill={jacket} {...ink} />
      <path d="M140 92 L168 80" stroke={jacket} strokeWidth={12} strokeLinecap="round" />
      <path d="M140 92 L168 80" {...ink} fill="none" />
      <circle cx={170} cy={80} r={6} fill="#F0C7A6" {...ink} />
      <path d="M100 124 L132 124 L146 150 L136 152 L122 134 L104 134z" fill="#3E4A6A" {...ink} />
      <circle cx={124} cy={60} r={20} fill="#F0C7A6" {...ink} />
      <path d="M102 58 Q104 34 126 34 Q148 36 146 58 L140 54 Q124 46 108 56z" fill={jacket} {...ink} />
      <path d="M134 52 h16 v8 h-16z" fill="#8FD0E8" {...ink} />
      {rain && <path d="M84 70 Q118 20 156 66" stroke="#8FD0E8" strokeWidth={4} fill="none" opacity={0.8} />}
    </g>
  );
}

/** The rider drawn into its decor box (METRO_DECOR) so the art and the scale check agree. */
function RiderAt({ r, rain }: { r: readonly [number, number, number, number]; rain?: boolean }) {
  return <Rider x={r[0]} y={r[1]} s={r[2] / 220} rain={rain} />;
}

/** A small outdoor café table (top at y, legs to y + h). */
function CafeTable({ r }: { r: readonly [number, number, number, number] }) {
  const [x, y, w, h] = r;
  return (
    <g data-surface="table">      <Contact cx={x + w / 2} y={y + h} rx={w * 0.45} />
      <path d={`M${x + w / 2} ${y + 8} V${y + h - 6} M${x + w / 2 - 26} ${y + h} H${x + w / 2 + 26}`} stroke="#6E7480" strokeWidth={6} />
      <rect x={x} y={y} width={w} height={10} rx={4} fill="#E8D7BE" {...ink} />
    </g>
  );
}

/** A street bench: seat top at y. */
function Bench({ r }: { r: readonly [number, number, number, number] }) {
  const [x, y, w, h] = r;
  return (
    <g data-surface="bench">      <Contact cx={x + w / 2} y={y + h} rx={w * 0.5} />
      {[x + 12, x + w - 18].map((lx) => <rect key={lx} x={lx} y={y + 8} width={6} height={h - 8} fill="#6E7480" {...ink} />)}
      <rect x={x} y={y - 26} width={w} height={10} rx={3} fill="#B98A5E" {...ink} />
      <rect x={x} y={y} width={w} height={10} rx={3} fill="#C99A6A" {...ink} />
    </g>
  );
}

/** Platform: curved tunnel, a train alongside, tactile strip, a far tiled wall where the NPC stands. */
function PlatformRoom() {
  return (
    <g pointerEvents="none">
      <rect x={0} y={0} width={1200} height={675} fill="#3E4A52" data-surface="tunnel" />
      {/* tunnel ribs and ceiling */}
      <g data-surface="ceiling" data-plane>
        <path d="M0 0 H1200 V130 Q900 70 600 92 Q300 112 0 150z" fill="#D9DEE2" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${i * 190 - 40} 0 Q${i * 190 + 30} 70 ${i * 190 + 10} ${150 - i * 8}`} stroke="#C2C9CF" strokeWidth={6} fill="none" />)}
      </g>
      <CeilingLights y0={18} y1={110} vx={980} n={5} from={760} to={1200} />
      {/* station wall beside the train: tiles, coral band, a pillar between wall and train */}
      <g data-surface="wallTiles">
        <rect x={500} y={110} width={700} height={360} fill="#F3EBDD" />
        {Array.from({ length: 15 }, (_, i) => <path key={`v${i}`} d={`M${508 + i * 48} 110 V470`} stroke="#E4D9C6" strokeWidth={2} />)}
        {Array.from({ length: 8 }, (_, i) => <path key={`h${i}`} d={`M500 ${140 + i * 42} H1200`} stroke="#E4D9C6" strokeWidth={2} />)}
        <rect x={500} y={316} width={700} height={14} fill={MID} />
      </g>
      <path d="M500 112 Q850 94 1200 104" stroke="#F2C14E" strokeWidth={14} fill="none" data-surface="beam" />
      {/* the train: rounded cab end, roof, body, coral stripe, skirt */}
      <g data-surface="train">
        <path d="M-10 172 Q260 140 470 146 Q512 150 516 200 L516 450 H-10z" fill="#E6EBEF" {...ink} />
        <path d="M-10 172 Q260 140 470 146 Q506 150 512 176 Q260 158 -10 192z" fill="#C9D1D8" />
        <rect x={-10} y={392} width={526} height={22} fill={STRONG} />
        <rect x={-10} y={414} width={526} height={36} fill="#6E7480" {...ink} />
      </g>
      <g data-surface="pillar">
        <rect x={504} y={110} width={30} height={360} fill="#E2D8C8" {...ink} />
        <rect x={504} y={110} width={8} height={360} fill="#FFFFFF" opacity={0.6} />
      </g>
      {/* platform */}
      <g data-surface="platform" data-depth-floor>
        <path d="M0 450 H1200 V675 H0z" fill="#D8D2C8" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 110 - 40} 675 L${980 + (i - 6) * 18} 470`} stroke="#C9C2B6" strokeWidth={1.5} />)}
        {[520, 580, 650].map((y) => <path key={y} d={`M0 ${y} H1200`} stroke="#C9C2B6" strokeWidth={1.5} />)}
        <path d="M0 450 H1200" {...ink} strokeWidth={2.5} />
      </g>
      <Contact cx={640} y={444} rx={140} />
    </g>
  );
}

/** Ticket hall: tiled walls with a coral line band, recessed lights in perspective, a gate line and a polished floor. */
function TicketHallRoom() {
  return (
    <g pointerEvents="none">
      <rect x={0} y={0} width={1200} height={480} fill="#F6F1E8" data-surface="wall" />
      <path d="M0 0 H1200 V40 Q600 64 0 40z" fill="#E4DDD3" {...ink} data-surface="ceiling" />
      <CeilingLights y0={6} y1={36} vx={600} n={3} />
      <g data-surface="wallTiles">
        {Array.from({ length: 25 }, (_, i) => <path key={`v${i}`} d={`M${i * 50} 40 V480`} stroke="#ECE4D8" strokeWidth={2} />)}
        {Array.from({ length: 10 }, (_, i) => <path key={`h${i}`} d={`M0 ${70 + i * 42} H1200`} stroke="#ECE4D8" strokeWidth={2} />)}
        <rect x={0} y={172} width={1200} height={16} fill={STRONG} />
        <rect x={0} y={188} width={1200} height={4} fill={MID} />
      </g>
      {[780, 1150].map((x) => (
        <g key={x} data-surface="pillar">
          <rect x={x} y={40} width={44} height={440} fill="#EDE5D9" {...ink} />
          <rect x={x} y={40} width={10} height={440} fill="#FFFFFF" opacity={0.6} />
        </g>
      ))}
      <TileFloor y={480} color="#E9E2D8" />
      <path d="M0 480 H1200" {...ink} strokeWidth={2} data-surface="floor" />
      {/* floor reflections of the lights */}
      <g data-decor>{[300, 600, 900].map((x) => <rect key={x} x={x - 60} y={520} width={120} height={8} rx={4} fill="#FFFFFF" opacity={0.5} />)}</g>
    </g>
  );
}

/** Street with plane trees, a low shopfront row and a crossing (Shanghai, day). */
function EntranceRoom() {
  return (
    <g pointerEvents="none">
      <Sky id="shanghai_metro_entrance" top="#BFE3F2" bottom="#FFF0EB" />
      <circle cx={1080} cy={70} r={34} fill="#FFF3C4" data-surface="sun" />
      <Skyline y={300} color="#D8DEE6" seed={1} />
      <g data-surface="building">
        <rect x={0} y={150} width={1200} height={260} fill="#EDE4D8" {...ink} />
        <rect x={0} y={150} width={1200} height={18} fill="#D9CDBB" />
      </g>
      <Windows x={20} y={176} w={1160} h={200} cols={18} rows={3} />
      <g data-surface="awning">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 200 + 20} 250 h160 l-12 20 h-136z`} fill={i % 2 ? SOFT : MID} {...ink} opacity={0.9} />)}</g>
      <rect x={0} y={410} width={1200} height={265} fill="#B9B2A8" data-surface="road" data-depth-floor />
      <rect x={0} y={410} width={1200} height={30} fill="#D9D2C6" {...ink} data-surface="pavement" />
      <g data-surface="road">{[80, 360, 640, 920].map((x) => <path key={x} d={`M${x} 540 h120`} stroke={CANVAS} strokeWidth={10} />)}</g>
      <RiderAt r={METRO_DECOR.shanghai_metro_entrance!.rider} />
    </g>
  );
}

/** Ticket machine, drawn like a little 3D cabinet: front, side, top, glossy screen, slots and stickers. */
function MachineArt({ r }: { r: readonly [number, number, number, number] }) {
  const [x, y, w, h] = r;
  const d = 22;
  return (
    <g>
      <Contact cx={x + w / 2} y={y + h} rx={w * 0.62} op={0.22} />
      <path d={`M${x + w - d} ${y + 6} l${d} -${d * 0.4} V${y + h - d * 0.4} l-${d} ${d * 0.4}z`} fill="#C8463C" {...ink} />
      <path d={`M${x} ${y + 6} l${d} -${d * 0.4} H${x + w} l-${d} ${d * 0.4}z`} fill="#FF8C7E" {...ink} />
      <rect x={x} y={y + 6} width={w - d} height={h - 6} rx={6} fill="#FF5A4E" {...ink} />
      <rect x={x + 6} y={y + 12} width={10} height={h - 20} rx={4} fill="#FFFFFF" opacity={0.25} />
      <rect x={x + 14} y={y + 16} width={w - d - 28} height={28} rx={4} fill={CANVAS} {...ink} />
      <Label x={x + (w - d) / 2} y={y + 30} size={16} fill={STRONG}>自动售票 · 地铁</Label>
      {/* screen */}
      <rect x={x + 14} y={y + 54} width={w - d - 28} height={104} rx={8} fill="#24395E" {...ink} />
      <rect x={x + 20} y={y + 60} width={w - d - 40} height={92} rx={4} fill="#2F5D8C" />
      {[0, 1, 2].map((rr) => [0, 1].map((c) => <rect key={`${rr}${c}`} x={x + 26 + c * ((w - d - 52) / 2 + 2)} y={y + 66 + rr * 28} width={(w - d - 56) / 2} height={22} rx={3} fill={rr === 0 && c === 1 ? SOFT : GLASS} />))}
      <path d={`M${x + 24} ${y + 150} l60 -86`} stroke="#FFFFFF" strokeWidth={10} opacity={0.14} />
      {/* coin / note / card / QR */}
      <rect x={x + 14} y={y + 170} width={54} height={44} rx={6} fill={CANVAS} {...ink} />
      <path d={`M${x + 22} ${y + 180} h12 v12 h-12z M${x + 40} ${y + 188} h12 v12 h-12z M${x + 22} ${y + 198} h8 v8 h-8z`} fill={INK} />
      <rect x={x + 80} y={y + 172} width={w - d - 96} height={14} rx={7} fill="#2E3038" {...ink} />
      <rect x={x + 80} y={y + 196} width={w - d - 96} height={14} rx={7} fill="#2E3038" {...ink} />
      <circle cx={x + w - d - 30} cy={y + 228} r={8} fill="#F2C14E" {...ink} />
      {/* ticket tray */}
      <rect x={x + 24} y={y + h - 54} width={w - d - 48} height={30} rx={6} fill="#3A3238" {...ink} />
      <rect x={x + 44} y={y + h - 50} width={36} height={14} fill={SOFT} {...ink} transform={`rotate(-8 ${x + 62} ${y + h - 43})`} />
      {/* stickers */}
      <circle cx={x + w - d - 18} cy={y + h - 74} r={12} fill="#FFFFFF" {...ink} />
      <path d={`M${x + w - d - 24} ${y + h - 74} l4 4 l8 -9`} stroke="#4E9A45" strokeWidth={3} fill="none" />
    </g>
  );
}

/** Open train doors with the carriage inside: grab handles, a pale bench, caution edges. */
function DoorsArt({ r }: { r: readonly [number, number, number, number] }) {
  const [x, y, w, h] = r;
  const dw = (w - 30) / 2;
  return (
    <g>
      {[0, 1].map((i) => {
        const dx = x + i * (dw + 30);
        return (
          <g key={i}>
            <rect x={dx} y={y} width={dw} height={h} rx={8} fill="#F4F6F8" {...ink} />
            <rect x={dx + 10} y={y + 26} width={dw - 20} height={10} rx={3} fill="#B7C6D3" />
            {[0.2, 0.5, 0.8].map((t) => (
              <g key={t}>
                <path d={`M${dx + dw * t} ${y + 36} v22`} stroke="#7F93A6" strokeWidth={4} />
                <rect x={dx + dw * t - 12} y={y + 56} width={24} height={20} rx={8} fill="none" stroke={STRONG} strokeWidth={6} />
              </g>
            ))}
            <rect x={dx + 14} y={y + h * 0.56} width={dw - 28} height={h * 0.18} rx={10} fill="#CFE6F1" {...ink} />
            <rect x={dx + 14} y={y + h * 0.56 + h * 0.18 - 10} width={dw - 28} height={10} rx={4} fill="#9CC3D6" />
            <rect x={dx + 8} y={y + h * 0.56 + 4} width={10} height={h * 0.16} rx={4} fill={STRONG} />
            <rect x={dx + dw - 18} y={y + h * 0.56 + 4} width={10} height={h * 0.16} rx={4} fill={STRONG} />
            <path d={`M${dx} ${y + h - 18} H${dx + dw}`} stroke="#6E8193" strokeWidth={10} />
            {/* caution edges */}
            {[dx + 2, dx + dw - 8].map((ex) => <rect key={ex} x={ex} y={y + 8} width={6} height={h - 16} fill="#F2C14E" />)}
            {[dx + 2, dx + dw - 8].map((ex) => Array.from({ length: 10 }, (_, k) => <path key={`${ex}${k}`} d={`M${ex} ${y + 16 + k * 24} l6 8`} stroke={INK} strokeWidth={3} />))}
          </g>
        );
      })}
      <rect x={x + dw} y={y - 6} width={30} height={h + 12} fill="#C9D1D8" {...ink} />
    </g>
  );
}

/* ------------------------------------------------------------------ rooms */

export function MetroRoom({ id }: { id: MobilityBackgroundId }) {
  switch (id) {
    case "shanghai_metro_entrance":
      return <EntranceRoom />;
    case "metro_ticket_hall":
      return <TicketHallRoom />;
    case "metro_platform_train":
      return <PlatformRoom />;
    case "shenzhen_office_exit":
      return (
        <g pointerEvents="none">
          <Sky id={id} top="#A9D7F0" bottom="#E8F4F8" />
          <Skyline y={330} color="#C3D3E0" seed={3} />
          <g data-surface="pavement" data-depth-floor>
            <rect x={0} y={390} width={1200} height={285} fill="#D6D0C6" />
            {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 130} 390 L${i * 160 - 120} 675`} stroke="#C7C0B4" strokeWidth={2} />)}
            <path d="M0 390 H1200" {...ink} />
          </g>
          <RiderAt r={METRO_DECOR.shenzhen_office_exit!.rider} />
          <CafeTable r={METRO_DECOR.shenzhen_office_exit!.table} />
          <g fill="#6FA86B" {...ink} data-surface="plant">
            <circle cx={1150} cy={360} r={34} />
            <circle cx={1110} cy={372} r={24} />
          </g>
        </g>
      );
    case "chengdu_didi_pickup":
      return (
        <g pointerEvents="none">
          <Sky id={id} top="#FFC193" bottom="#FFF0EB" />
          <Skyline y={320} color="#E7C9B8" seed={5} />
          <rect x={0} y={300} width={1200} height={120} fill="#E9DED2" data-surface="pavement" />
          <rect x={0} y={420} width={1200} height={255} fill="#8D8A92" data-surface="road" data-depth-floor />
          <rect x={0} y={410} width={1200} height={16} fill="#D9D2C6" {...ink} data-surface="curb" />
          <g data-surface="road">{[120, 420, 720, 1020].map((x) => <path key={x} d={`M${x} 560 h140`} stroke="#F2E6A6" strokeWidth={8} />)}</g>
          {(() => {
            const [fx, fy, fw, fh] = METRO_DECOR.chengdu_didi_pickup!.facade;
            return (
              <g data-surface="building">
                <rect x={fx} y={fy} width={fw} height={fh} fill="#EADBC8" {...ink} />
                <rect x={fx} y={fy} width={fw} height={14} fill={MID} {...ink} />
              </g>
            );
          })()}
          <Bench r={METRO_DECOR.chengdu_didi_pickup!.bench} />
          <RiderAt r={METRO_DECOR.chengdu_didi_pickup!.rider} />
        </g>
      );
    case "didi_car_interior":
      return (
        <g pointerEvents="none">
          <Sky id={id} top="#9FB9CC" bottom="#DCE6EC" />
          <Skyline y={250} color="#B5C5D2" seed={2} />
          <g data-surface="road">
            <rect x={0} y={250} width={1200} height={120} fill="#7E8590" />
            <path d="M0 330 H1200" stroke="#F2E6A6" strokeWidth={6} strokeDasharray="40 30" />
          </g>
          {/* windscreen frame, dashboard, seats */}
          <path d="M0 0 H1200 V60 Q600 20 0 60z" fill="#4A4652" data-surface="windshield" />
          <g data-surface="dashboard" data-depth-floor>
            <path d="M0 330 Q600 300 1200 330 V675 H0z" fill="#4A4652" {...ink} />
            <path d="M0 360 Q600 335 1200 360" stroke="#5E5968" strokeWidth={14} fill="none" />
          </g>
          <rect x={20} y={470} width={330} height={205} rx={30} fill="#5E5968" {...ink} data-surface="carSeat" />
          <rect x={800} y={470} width={380} height={205} rx={30} fill="#5E5968" {...ink} data-surface="carSeat" />
        </g>
      );
    case "beijing_transfer_hub":
      return (
        <g pointerEvents="none">
          <rect x={0} y={0} width={1200} height={675} fill="#EFEAE2" data-surface="wall" />
          <path d="M0 0 H1200 V40 H0z" fill="#DAD2C6" {...ink} data-surface="ceiling" />
          {[120, 400, 680, 960].map((x) => <rect key={x} x={x} y={40} width={36} height={420} fill="#E2DACE" {...ink} data-surface="pillar" />)}
          <CeilingLights y0={8} y1={36} vx={600} n={3} />
          <rect x={0} y={150} width={1200} height={10} fill="#3B7BBF" data-surface="wallTiles" />
          <TileFloor y={460} color="#E4DDD2" />
          <Crowd y={500} n={18} from={20} to={1180} tone="#9A95A2" />
          {(() => {
            const [kx, ky, kw, kh] = METRO_DECOR.beijing_transfer_hub!.kiosk;
            return (
              <g data-surface="kiosk">
                <Contact cx={kx + kw / 2} y={ky + kh} rx={kw * 0.6} />
                <rect x={kx + 10} y={ky + 8} width={kw - 20} height={kh - 8} fill="#DCE3EA" {...ink} />
                <rect x={kx} y={ky} width={kw} height={12} rx={3} fill="#3B7BBF" {...ink} />
                <Label x={kx + kw / 2} y={ky + 44} size={14} fill="#3B7BBF">充电</Label>
                <rect x={kx + 24} y={ky + 62} width={kw - 48} height={8} rx={3} fill="#8A8F99" />
              </g>
            );
          })()}
        </g>
      );
    case "rainy_hangzhou_street":
      return (
        <g pointerEvents="none">
          <Sky id={id} top="#6F7C8A" bottom="#A9B4BF" />
          <Skyline y={320} color="#7F8C99" seed={4} />
          <rect x={0} y={300} width={1200} height={375} fill="#5E6670" data-surface="road" data-depth-floor />
          <rect x={0} y={300} width={1200} height={20} fill="#8B949E" {...ink} data-surface="curb" />
          <g data-decor>{[100, 350, 600, 850, 1100].map((x) => <path key={x} d={`M${x} 360 v300`} stroke="#FFF3C4" strokeOpacity={0.18} strokeWidth={18} />)}</g>
          <RiderAt r={METRO_DECOR.rainy_hangzhou_street!.rider} rain />
          <Rain dense={1.4} />
        </g>
      );
    case "guangzhou_airport_terminal":
      return (
        <g pointerEvents="none">
          <rect x={0} y={0} width={1200} height={675} fill="#EEF1F3" data-surface="wall" />
          <path d="M0 0 H1200 V90 Q600 30 0 90z" fill="#D9DFE4" {...ink} data-surface="ceiling" />
          <g data-surface="window">
            {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${i * 100} 60 V440`} stroke="#C5CDD4" strokeWidth={6} />)}
            <rect x={0} y={90} width={1200} height={350} fill={GLASS} opacity={0.55} />
          </g>
          <path d="M820 300 l120 -20 l40 -30 l10 6 l-24 30 l90 -6 l14 -16 h10 l-6 24 l-130 20 l-80 14z" fill={CANVAS} {...ink} data-surface="plane" />
          <TileFloor y={440} color="#E6E9EC" line="#D3D8DD" />
          <g data-surface="checkinSign">
            <path d="M90 170 V186 M350 170 V186" {...ink} strokeWidth={3} />
            <rect x={60} y={186} width={320} height={40} fill="#2F5D8C" {...ink} />
            <Label x={220} y={206} size={22} fill={CANVAS}>值机 A01–A08</Label>
          </g>
        </g>
      );
    case "night_concert_station":
      return (
        <g pointerEvents="none">
          <Sky id={id} top="#22203A" bottom="#4A3F6B" />
          <g data-surface="stars">{[60, 240, 420, 900, 1100].map((x, i) => <circle key={x} cx={x} cy={30 + (i % 3) * 20} r={2} fill="#FFFDF9" />)}</g>
          <path d="M0 310 Q300 230 600 300 V420 H0z" fill="#3A3458" data-surface="hill" />
          <Skyline y={360} color="#2F2B47" seed={6} />
          <rect x={0} y={420} width={1200} height={255} fill="#4B4560" data-surface="square" data-depth-floor />
          {(() => {
            const [sx, sy, sw, sh] = METRO_DECOR.night_concert_station!.station;
            return (
              <g data-surface="station">
                <rect x={sx} y={sy} width={sw} height={sh} fill="#5B5478" {...ink} />
                <rect x={sx} y={sy} width={sw} height={26} fill="#3B7BBF" {...ink} />
                <Label x={sx + sw / 2} y={sy + 13} size={16} fill={CANVAS}>地铁站 · 体育中心站</Label>
                {[0.12, 0.88].map((t) => <rect key={t} x={sx + sw * t - 16} y={sy + 26} width={32} height={sh - 26} fill="#4E4868" {...ink} />)}
              </g>
            );
          })()}
          <Crowd y={520} n={22} from={0} to={1200} tone="#2A2640" />
        </g>
      );
    case "metro_lost_and_found":
      return (
        <g pointerEvents="none">
          <rect x={0} y={0} width={1200} height={675} fill="#F4EFE7" data-surface="wall" />
          <rect x={0} y={135} width={1200} height={8} fill={MID} data-surface="wallTiles" />
          {/* shelves of found things behind the counter */}
          <g {...ink} fill="#E3D7C6" data-surface="shelf">
            <rect x={440} y={150} width={340} height={14} />
            <rect x={440} y={300} width={340} height={14} />
          </g>
          <g {...ink} data-surface="boxes">
            <rect x={455} y={120} width={40} height={30} fill="#8FB8DE" />
            <rect x={505} y={110} width={30} height={40} fill={SOFT} />
          </g>
          <TileFloor y={480} color="#E7DFD3" />
        </g>
      );
    case "tech_conference_stage":
      return (
        <g pointerEvents="none">
          <rect x={0} y={0} width={1200} height={675} fill="#2E2A3A" data-surface="wall" />
          <path d="M200 0 L60 675 H340z M1000 0 L860 675 H1140z" fill="#FFFDF9" opacity={0.05} data-decor />
          <g data-surface="stage" data-depth-floor>
            <rect x={0} y={460} width={1200} height={215} fill="#3D3850" />
            <path d="M0 460 H1200" stroke={STRONG} strokeWidth={4} />
          </g>
          <g data-surface="banner"><Label x={300} y={20} size={18} fill="#FFFDF9" weight={500}>智慧交通大会 · 深圳</Label></g>
        </g>
      );
  }
}

/* ------------------------------------------------------------------ props */

/** One prop, drawn to fill exactly its box `r` (x, y, w, h in stage units). */
export function MetroPropArt({ scene, prop }: { scene: MobilityBackgroundId; prop: MobilityProp }) {
  const [x, y, w, h] = prop.r;
  const cx = x + w / 2;
  const cy = y + h / 2;
  switch (prop.slot) {
    case "machine":
      return <MachineArt r={prop.r} />;
    case "doors":
      return <DoorsArt r={prop.r} />;
    case "sign":
      if (scene === "night_concert_station")
        return (
          <g>
            <rect x={x} y={y} width={w} height={h} fill={STRONG} {...ink} />
            <Label x={cx} y={cy} size={26} fill={CANVAS}>限流 · 请排队</Label>
          </g>
        );
      if (scene === "metro_lost_and_found")
        return (
          <g>
            <rect x={x} y={y} width={w} height={h} fill={CANVAS} {...ink} />
            <rect x={x} y={y} width={18} height={h} fill={MID} {...ink} />
            <Label x={cx + 9} y={cy} size={32}>失物招领处</Label>
          </g>
        );
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill={STRONG} {...ink} />
          <circle cx={x + 52} cy={cy} r={32} fill={CANVAS} {...ink} />
          <Label x={x + 52} y={cy} size={34} fill={STRONG}>M</Label>
          <Label x={x + 150} y={cy} size={34} fill={CANVAS}>地铁站</Label>
        </g>
      );
    case "entrance":
      return (
        <g>
          <path d={`M${x} ${y + h} V${y + 40} Q${cx} ${y - 20} ${x + w} ${y + 40} V${y + h}z`} fill="#6E7480" {...ink} />
          <path d={`M${x + 30} ${y + h} V${y + 70} H${x + w - 30} V${y + h}`} fill="#2E3038" {...ink} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x + 40 + i * 8} ${y + 110 + i * 22} H${x + w - 40 - i * 8}`} stroke="#8A8F99" strokeWidth={4} />)}
          <rect x={cx - 50} y={y + 22} width={100} height={30} fill={STRONG} {...ink} />
          <Label x={cx} y={y + 37} size={18} fill={CANVAS}>入口</Label>
        </g>
      );
    case "arrow":
      return (
        <g>
          <Contact cx={x + 24} y={y + h} rx={18} />
          <path d={`M${x + 24} ${y + h} V${y + 40}`} stroke="#6E7480" strokeWidth={8} />
          <rect x={x} y={y} width={w} height={72} fill="#2F5D8C" {...ink} />
          <path d={`M${x + 14} ${y + 24} h44 l-12 -12 M${x + 58} ${y + 24} l-12 12`} stroke={CANVAS} strokeWidth={5} fill="none" />
          <Label x={cx} y={y + 52} size={20} fill={CANVAS}>2号线</Label>
        </g>
      );
    case "crossing":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#7E7A80" {...ink} />
          {Array.from({ length: 7 }, (_, i) => <rect key={i} x={x + 12 + i * 36} y={y + 8} width={20} height={h - 16} fill={CANVAS} />)}
        </g>
      );
    case "bike":
      return (
        <g>
          <circle cx={x + 50} cy={y + h - 40} r={36} fill="none" {...ink} strokeWidth={5} />
          <circle cx={x + w - 50} cy={y + h - 40} r={36} fill="none" {...ink} strokeWidth={5} />
          <path d={`M${x + 50} ${y + h - 40} L${cx - 10} ${y + h - 90} L${x + w - 50} ${y + h - 40} M${cx - 10} ${y + h - 90} L${cx + 40} ${y + h - 90} L${x + w - 50} ${y + h - 40} M${cx - 20} ${y + h - 104} h30 M${cx + 40} ${y + h - 90} l10 -26 h22`} stroke="#F2A541" strokeWidth={7} fill="none" strokeLinecap="round" />
          <rect x={cx + 30} y={y + h - 112} width={30} height={16} fill={SOFT} {...ink} />
        </g>
      );
    case "tree":
      return (
        <g>
          <path d={`M${cx - 12} ${y + h} L${cx - 8} ${y + h * 0.45} L${cx + 8} ${y + h * 0.45} L${cx + 12} ${y + h}z`} fill="#9B7E62" {...ink} />
          <circle cx={cx} cy={y + h * 0.3} r={w * 0.42} fill="#7DB07A" {...ink} />
          <circle cx={cx - w * 0.25} cy={y + h * 0.4} r={w * 0.22} fill="#6FA86B" {...ink} />
          <circle cx={cx + w * 0.26} cy={y + h * 0.38} r={w * 0.22} fill="#8ABD86" {...ink} />
        </g>
      );
    case "map":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill={CANVAS} {...ink} />
          <path d={`M${x + 16} ${cy + 8} H${x + w - 16}`} stroke={STRONG} strokeWidth={7} />
          <path d={`M${x + w * 0.2} ${y + 14} L${x + w * 0.55} ${cy + 8} L${x + w * 0.8} ${y + h - 12}`} stroke="#3B7BBF" strokeWidth={7} fill="none" />
          <path d={`M${x + w * 0.3} ${y + h - 12} L${x + w * 0.62} ${y + 16}`} stroke="#4E9A45" strokeWidth={7} fill="none" />
          {[0.15, 0.35, 0.55, 0.75, 0.9].map((t) => <circle key={t} cx={x + w * t} cy={cy + 8} r={6} fill={CANVAS} {...ink} />)}
        </g>
      );
    case "fares":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill={CANVAS} {...ink} />
          <rect x={x} y={y} width={w} height={28} fill={SOFT} {...ink} />
          <Label x={cx} y={y + 14} size={16}>票价表</Label>
          {["3元", "4元", "5元", "6元"].map((t, i) => (
            <g key={t}>
              <path d={`M${x + 12} ${y + 46 + i * 22} h${w * 0.45}`} stroke="#B9B2A8" strokeWidth={6} />
              <Label x={x + w - 30} y={y + 46 + i * 22} size={14}>{t}</Label>
            </g>
          ))}
        </g>
      );
    case "qr":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={4} fill={TINT} {...ink} />
          <Label x={cx} y={y + 14} size={14} fill={STRONG}>扫码乘车</Label>
          <rect x={x + 22} y={y + 28} width={w - 44} height={h - 36} rx={9} fill="#2E3038" {...ink} />
          <rect x={x + 28} y={y + 38} width={w - 56} height={h - 60} fill={CANVAS} />
          {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => ((r * 4 + c) * 7) % 3 !== 0 && <rect key={`${r}${c}`} x={x + 32 + c * 12} y={y + 44 + r * 12} width={10} height={10} fill={INK} />))}
        </g>
      );
    case "gate":
      return (
        <g>
          {[0, 1, 2].map((i) => {
            const gx = x + i * (w / 3);
            return (
              <g key={i}>
                <rect x={gx + 8} y={y + 20} width={w / 3 - 40} height={h - 20} fill="#C9CDD2" {...ink} />
                <rect x={gx + 14} y={y + 30} width={w / 3 - 52} height={18} fill="#4E9A45" {...ink} />
                <path d={`M${gx + w / 3 - 32} ${y + 70} q26 0 30 -14`} stroke={STRONG} strokeWidth={8} fill="none" />
              </g>
            );
          })}
          <rect x={x} y={y} width={w} height={20} fill="#8A8F99" {...ink} />
          <Contact cx={cx} y={y + h} rx={w * 0.5} />
        </g>
      );
    case "ticket":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={4} fill={SOFT} {...ink} transform={`rotate(-4 ${cx} ${cy})`} />
          <Label x={cx} y={cy} size={13}>单程票</Label>
        </g>
      );
    case "screen":
      if (scene === "tech_conference_stage")
        return (
          <g>
            <rect x={x} y={y} width={w} height={h} fill="#1F2430" {...ink} />
            <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} fill="#2F3A52" />
            <Label x={x + 40} y={y + 84} size={30} fill={CANVAS} anchor="start">城市出行的未来</Label>
            <Label x={x + 40} y={y + 120} size={18} fill={SOFT} anchor="start" weight={500}>轨道交通 · 网约车 · 数据</Label>
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={x + 60 + i * 80} y={y + h - 30 - (20 + i * 16)} width={46} height={20 + i * 16} fill={i === 4 ? STRONG : MID} {...ink} />)}
          </g>
        );
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#1F2430" {...ink} />
          <Label x={x + 20} y={y + 30} size={20} fill="#F2C14E" anchor="start">下一班 2分钟</Label>
          <Label x={x + 20} y={y + 68} size={20} fill="#9FE0A0" anchor="start">往 静安寺</Label>
        </g>
      );
    case "seat":
      return (
        <g>
          <rect x={x} y={y + h * 0.45} width={w} height={24} fill="#3B7BBF" {...ink} />
          {[0.15, 0.85].map((t) => <path key={t} d={`M${x + w * t} ${y + h * 0.45 + 24} V${y + h}`} {...ink} strokeWidth={6} />)}
          <rect x={x} y={y} width={w} height={h * 0.4} fill="#5E8FC4" {...ink} />
        </g>
      );
    case "line":
      return (
        <g>
          <rect x={x} y={y + 8} width={w} height={h - 16} fill="#F2C14E" {...ink} />
          {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={x + 16 + i * 31} cy={cy} r={4} fill="#C99A1E" />)}
        </g>
      );
    case "clock":
      return (
        <g>
          <circle cx={cx} cy={cy} r={Math.min(w, h) / 2 - 4} fill={CANVAS} {...ink} strokeWidth={4} />
          <path d={`M${cx} ${cy} V${cy - 34} M${cx} ${cy} L${cx + 24} ${cy + 10}`} {...ink} strokeWidth={4} />
        </g>
      );
    case "tower":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#9FB5C8" {...ink} />
          <Windows x={x + 6} y={y + 10} w={w - 12} h={h - 20} cols={Math.max(2, Math.round(w / 45))} rows={Math.round(h / 40)} lit="#E9F4FA" off="#7F99B0" />
        </g>
      );
    case "exit":
      return (
        <g>
          {[x + 30, x + w - 30].map((px) => <path key={px} d={`M${px} ${y + 110} V${y + h}`} stroke="#6E7480" strokeWidth={8} />)}
          <Contact cx={cx} y={y + h} rx={w * 0.45} />
          <rect x={x} y={y} width={w} height={110} fill="#4E9A45" {...ink} />
          <Label x={cx} y={y + 43} size={30} fill={CANVAS}>出口 C</Label>
          <path d={`M${cx - 30} ${y + 81} h50 l-12 -10 M${cx + 20} ${y + 81} l-12 10`} stroke={CANVAS} strokeWidth={5} fill="none" />
        </g>
      );
    case "bus":
      return (
        <g>
          <path d={`M${x + 20} ${y + h} V${y}`} {...ink} strokeWidth={6} />
          <rect x={x + 6} y={y} width={70} height={46} fill="#3B7BBF" {...ink} />
          <Label x={x + 41} y={y + 23} size={16} fill={CANVAS}>公交</Label>
          <rect x={x + 30} y={y + 70} width={w - 30} height={h - 110} fill={GLASS} fillOpacity={0.6} {...ink} />
          <rect x={x + 30} y={y + 60} width={w - 30} height={14} fill="#6E7480" {...ink} />
          <rect x={x + 50} y={y + h - 60} width={w - 70} height={14} fill="#9B7E62" {...ink} />
        </g>
      );
    case "coffee":
      return (
        <g>
          <path d={`M${x + w * 0.12} ${y + h * 0.22} H${x + w * 0.88} L${x + w * 0.76} ${y + h} H${x + w * 0.24}z`} fill={CANVAS} {...ink} />
          <rect x={x} y={y + h * 0.06} width={w} height={h * 0.18} rx={3} fill="#7A5A44" {...ink} />
          <rect x={x + w * 0.2} y={y + h * 0.5} width={w * 0.6} height={h * 0.24} fill={SOFT} />
        </g>
      );
    case "watch":
      return (
        <g>
          <rect x={x} y={y + h * 0.55} width={w} height={h * 0.4} rx={h * 0.2} fill="#7A5A44" {...ink} />
          <ellipse cx={cx} cy={y + h * 0.5} rx={h * 0.55} ry={h * 0.48} fill={CANVAS} {...ink} strokeWidth={2.5} />
          <path d={`M${cx} ${y + h * 0.5} V${y + h * 0.22} M${cx} ${y + h * 0.5} l${h * 0.25} ${h * 0.08}`} {...ink} strokeWidth={2} />
        </g>
      );
    case "mall":
      return (
        <g>
          <rect x={x} y={y + 30} width={w} height={h - 30} fill="#EADBC8" {...ink} />
          <rect x={x - 6} y={y} width={w + 12} height={44} fill={MID} {...ink} />
          <Label x={cx} y={y + 22} size={24} fill={CANVAS}>商场 · 购物中心</Label>
          <Windows x={x + 10} y={y + 56} w={w - 20} h={h - 70} cols={6} rows={3} lit="#FFF3C4" off="#C9D9E3" />
        </g>
      );
    case "pin":
      return (
        <g>
          <Contact cx={cx} y={y + h} rx={w * 0.4} />
          <path d={`M${cx} ${y + w * 1.2} V${y + h}`} stroke="#6E7480" strokeWidth={7} />
          <rect x={cx - w * 0.3} y={y + h - 8} width={w * 0.6} height={8} rx={3} fill="#6E7480" {...ink} />
          <path d={`M${cx} ${y + w * 1.25} C${x} ${y + w * 0.65} ${x + 4} ${y} ${cx} ${y} C${x + w - 4} ${y} ${x + w} ${y + w * 0.65} ${cx} ${y + w * 1.25}z`} fill={STRONG} {...ink} />
          <circle cx={cx} cy={y + w * 0.45} r={w * 0.2} fill={CANVAS} {...ink} />
          <rect x={x - 4} y={y + w * 1.45} width={w + 8} height={28} rx={4} fill={CANVAS} {...ink} />
          <Label x={cx} y={y + w * 1.45 + 14} size={15}>上车点</Label>
        </g>
      );
    case "plate":
      return (
        <g>
          <path d={`M${x + 10} ${y + h - 30} L${x + 50} ${y + 40} Q${x + 70} ${y + 10} ${x + 120} ${y + 10} H${x + w - 120} Q${x + w - 70} ${y + 10} ${x + w - 50} ${y + 40} L${x + w - 10} ${y + h - 30} V${y + h - 10} H${x + 10}z`} fill={scene === "rainy_hangzhou_street" ? "#E7E9EC" : CANVAS} {...ink} />
          <path d={`M${x + 70} ${y + 50} L${x + 100} ${y + 22} H${x + w - 100} L${x + w - 70} ${y + 50}z`} fill={GLASS} {...ink} />
          <circle cx={x + 80} cy={y + h - 12} r={26} fill="#2E3038" {...ink} />
          <circle cx={x + w - 80} cy={y + h - 12} r={26} fill="#2E3038" {...ink} />
          <rect x={cx - 70} y={y + h - 64} width={140} height={34} fill="#2F5D8C" {...ink} />
          <Label x={cx} y={y + h - 47} size={20} fill={CANVAS}>{CAR_PLATES[scene] ?? CAR_PLATES.chengdu_didi_pickup}</Label>
        </g>
      );
    case "panda":
      return (
        <g>
          <Contact cx={cx} y={y + h} rx={w * 0.55} />
          <rect x={x + w * 0.04} y={y + h * 0.7} width={w * 0.92} height={h * 0.3} rx={4} fill="#C9C2B6" {...ink} />
          <rect x={x} y={y + h * 0.66} width={w} height={h * 0.07} rx={3} fill="#DDD6CA" {...ink} />
          <Label x={cx} y={y + h * 0.86} size={14} fill={INK} weight={500}>熊猫</Label>
          {/* the panda sits on the plinth: the drawing keeps the proportions of a ~1 m sculpture */}
          <ellipse cx={cx} cy={y + h * 0.5} rx={w * 0.4} ry={h * 0.17} fill={CANVAS} {...ink} />
          <circle cx={cx} cy={y + h * 0.24} r={w * 0.28} fill={CANVAS} {...ink} />
          <circle cx={cx - w * 0.22} cy={y + h * 0.1} r={w * 0.09} fill={INK} />
          <circle cx={cx + w * 0.22} cy={y + h * 0.1} r={w * 0.09} fill={INK} />
          <ellipse cx={cx - w * 0.1} cy={y + h * 0.24} rx={w * 0.07} ry={w * 0.09} fill={INK} />
          <ellipse cx={cx + w * 0.1} cy={y + h * 0.24} rx={w * 0.07} ry={w * 0.09} fill={INK} />
          <circle cx={cx} cy={y + h * 0.3} r={3.5} fill={INK} />
          <ellipse cx={cx - w * 0.32} cy={y + h * 0.5} rx={w * 0.1} ry={h * 0.08} fill={INK} />
          <ellipse cx={cx + w * 0.32} cy={y + h * 0.5} rx={w * 0.1} ry={h * 0.08} fill={INK} />
          <ellipse cx={cx - w * 0.18} cy={y + h * 0.63} rx={w * 0.14} ry={h * 0.04} fill={INK} />
          <ellipse cx={cx + w * 0.18} cy={y + h * 0.63} rx={w * 0.14} ry={h * 0.04} fill={INK} />
        </g>
      );
    case "phone":
      return (
        <g>
          {h < 70 && <Contact cx={cx} y={y + h} rx={w * 0.55} />}
          <rect x={x + w * 0.15} y={y} width={w * 0.7} height={h} rx={Math.min(12, w * 0.15)} fill="#2E3038" {...ink} />
          <rect x={x + w * 0.15 + Math.min(6, w * 0.08)} y={y + h * 0.1} width={w * 0.7 - 2 * Math.min(6, w * 0.08)} height={h * 0.75} rx={3} fill={TINT} />
          <circle cx={cx} cy={y + h * 0.4} r={Math.min(w, h) * 0.14} fill={STRONG} />
          <path d={`M${x + w * 0.3} ${y + h * 0.65} h${w * 0.4}`} stroke={MID} strokeWidth={5} />
        </g>
      );
    case "door":
      return (
        <g>
          <rect x={x} y={y + 14} width={w} height={h - 14} fill={GLASS} fillOpacity={0.85} {...ink} />
          <path d={`M${cx} ${y + 14} V${y + h}`} {...ink} />
          <path d={`M${cx - 8} ${y + h * 0.55} v24 M${cx + 8} ${y + h * 0.55} v24`} {...ink} strokeWidth={4} />
          <rect x={x - 6} y={y} width={w + 12} height={16} fill={MID} {...ink} />
          <Label x={cx} y={y + 8} size={12} fill={CANVAS}>入口</Label>
        </g>
      );
    case "nav":
      return (
        <g>
          <path d={`M${cx} ${y + 110} V${y + h - 8}`} stroke="#2E3038" strokeWidth={10} />
          <ellipse cx={cx} cy={y + h - 6} rx={26} ry={7} fill="#2E3038" {...ink} />
          <rect x={x} y={y} width={w} height={114} rx={10} fill="#1F2430" {...ink} />
          <rect x={x + 8} y={y + 8} width={w - 16} height={98} rx={4} fill="#E8EDE4" />
          <path d={`M${x + 20} ${y + 92} Q${cx} ${y + 57} ${x + w - 30} ${y + 24}`} stroke="#3B7BBF" strokeWidth={7} fill="none" />
          <path d={`M${cx - 8} ${y + 63} l8 -18 l8 18 l-8 -5z`} fill={STRONG} {...ink} />
        </g>
      );
    case "window":
      return (
        <g>
          <path d={`M${x} ${y + h} V${y + 30} Q${x} ${y} ${x + 40} ${y} H${x + w} V${y + h}z`} fill={GLASS} fillOpacity={0.45} {...ink} strokeWidth={4} />
          {scene === "didi_car_interior" && <path d={`M${x + 40} ${y + 30} l-14 40 M${x + 110} ${y + 60} l-14 40 M${x + 180} ${y + 20} l-14 40`} stroke="#FFFFFF" strokeOpacity={0.8} strokeWidth={2} />}
        </g>
      );
    case "wheel":
      return (
        <g>
          <circle cx={cx} cy={cy} r={Math.min(w, h) / 2 - 6} fill="none" stroke="#2E3038" strokeWidth={18} />
          <circle cx={cx} cy={cy} r={Math.min(w, h) / 2 - 6} fill="none" {...ink} />
          <path d={`M${x + 20} ${cy} H${x + w - 20} M${cx} ${cy} V${y + h - 16}`} stroke="#2E3038" strokeWidth={14} />
          <circle cx={cx} cy={cy} r={26} fill="#4A4652" {...ink} />
        </g>
      );
    case "belt":
      return (
        <g>
          <path d={`M${x + 20} ${y} L${x + w - 20} ${y + h - 40}`} stroke="#2E3038" strokeWidth={20} strokeLinecap="round" />
          <rect x={x + w - 50} y={y + h - 50} width={40} height={30} fill={STEEL} {...ink} />
        </g>
      );
    case "umbrella":
      if (h > w * 1.8)
        return (
          <g>
            <Contact cx={cx} y={y + h} rx={w * 0.55} />
            <path d={`M${cx} ${y + 10} q0 -10 10 -10 q8 0 8 8`} {...ink} strokeWidth={4} fill="none" />
            <path d={`M${cx - 9} ${y + 22} L${cx} ${y + h - 30} L${cx + 9} ${y + 22}z`} fill={MID} {...ink} />
            <path d={`M${cx} ${y + 10} V${y + 22}`} {...ink} strokeWidth={4} />
            <rect x={x + 4} y={y + h - 48} width={w - 8} height={48} rx={6} fill="#6E7480" {...ink} />
            <path d={`M${x + 4} ${y + h - 36} H${x + w - 4}`} stroke="#8A8F99" strokeWidth={4} />
          </g>
        );
      if (w > h * 2)
        return (
          <g>
            <path d={`M${x + 10} ${cy} H${x + w - 40}`} stroke={MID} strokeWidth={22} strokeLinecap="round" />
            <path d={`M${x + w - 40} ${cy} h20 q10 0 10 12`} {...ink} strokeWidth={5} fill="none" />
          </g>
        );
      return (
        <g>
          <path d={`M${x} ${y + h * 0.45} Q${cx} ${y - h * 0.15} ${x + w} ${y + h * 0.45} Q${x + w * 0.83} ${y + h * 0.36} ${x + w * 0.66} ${y + h * 0.45} Q${cx} ${y + h * 0.36} ${x + w * 0.33} ${y + h * 0.45} Q${x + w * 0.17} ${y + h * 0.36} ${x} ${y + h * 0.45}z`} fill={scene === "metro_lost_and_found" ? "#3B7BBF" : MID} {...ink} />
          <path d={`M${cx} ${y + h * 0.42} V${y + h - 10} q0 10 -12 10`} {...ink} strokeWidth={4} fill="none" />
        </g>
      );
    case "receipt":
      return (
        <g>
          <path d={`M${x} ${y} H${x + w} V${y + h} ${Array.from({ length: Math.floor(w / 12) }, () => `l-${w / Math.floor(w / 12) / 2} -5 l-${w / Math.floor(w / 12) / 2} 5`).join(" ")}z`} fill={CANVAS} {...ink} transform={`rotate(-5 ${cx} ${cy})`} />
          <Label x={cx} y={y + 14} size={14}>行程单</Label>
          {[0, 1].map((i) => <path key={i} d={`M${x + 12} ${y + 30 + i * 11} H${x + w - 20}`} stroke="#B9B2A8" strokeWidth={4} transform={`rotate(-5 ${cx} ${cy})`} />)}
        </g>
      );
    case "transfer":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#F2C14E" {...ink} />
          <Label x={x + 110} y={cy} size={30}>换乘 13号线</Label>
          <path d={`M${x + w - 80} ${cy} h50 l-14 -14 M${x + w - 30} ${cy} l-14 14`} {...ink} strokeWidth={6} fill="none" />
        </g>
      );
    case "escalator":
      return (
        <g>
          <path d={`M${x} ${y + h} L${x + w - 40} ${y + 30} H${x + w} V${y + 70} L${x + 50} ${y + h}z`} fill="#8A8F99" {...ink} />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${x + 30 + i * 30} ${y + h - 20 - i * 28} h36`} stroke={CANVAS} strokeWidth={4} />)}
          <path d={`M${x} ${y + h - 60} L${x + w - 40} ${y - 10}`} stroke="#2E3038" strokeWidth={10} strokeLinecap="round" />
        </g>
      );
    case "exitsign":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#4E9A45" {...ink} />
          <Label x={cx} y={cy} size={34} fill={CANVAS}>出站 →</Label>
        </g>
      );
    case "store":
      return (
        <g>
          <rect x={x} y={y + 50} width={w} height={h - 50} fill="#F4F4F2" {...ink} />
          <rect x={x - 6} y={y} width={w + 12} height={56} fill="#3B7BBF" {...ink} />
          <Label x={cx} y={y + 28} size={26} fill={CANVAS}>便利店 24h</Label>
          <rect x={x + 20} y={y + 80} width={w * 0.45} height={h - 100} fill="#FFF3C4" {...ink} />
          <rect x={x + w * 0.55} y={y + 80} width={w * 0.38} height={h - 100} fill={GLASS} {...ink} />
        </g>
      );
    case "lamp":
      return (
        <g>
          <path d={`M${cx} ${y + h} V${y + 30} q0 -20 -26 -20`} {...ink} strokeWidth={8} fill="none" />
          <path d={`M${cx - 50} ${y + 6} h40 l-6 16 h-28z`} fill="#4A4652" {...ink} />
          <ellipse cx={cx - 30} cy={y + 26} rx={14} ry={6} fill="#FFF3C4" />
        </g>
      );
    case "puddle":
      return (
        <g>
          <ellipse cx={cx} cy={cy} rx={w / 2} ry={h / 2} fill="#8FA5B8" {...ink} />
          <ellipse cx={cx - 30} cy={cy - 4} rx={w / 5} ry={h / 7} fill="#BFD0DE" />
        </g>
      );
    case "board":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#1F2430" {...ink} />
          <Label x={x + 16} y={y + 22} size={16} fill={SOFT} anchor="start">航班 · 目的地 · 状态</Label>
          {["CZ3101 北京 准点", "CZ3539 上海 延误", "MU5310 成都 值机"].map((t, i) => (
            <Label key={t} x={x + 16} y={y + 52 + i * 24} size={16} fill={i === 1 ? STRONG : "#F2C14E"} anchor="start" weight={500}>{t}</Label>
          ))}
        </g>
      );
    case "counter":
      return (
        <g>
          <Contact cx={cx} y={y + h} rx={w * 0.5} />
          <rect x={x} y={y + 12} width={w} height={h - 12} fill="#DCE3EA" {...ink} />
          <rect x={x - 6} y={y} width={w + 12} height={14} rx={3} fill="#F4F6F8" {...ink} />
          <rect x={x + 30} y={y + 34} width={70} height={46} fill="#1F2430" {...ink} />
          <rect x={x + w - 120} y={y + 44} width={90} height={30} fill={STEEL} {...ink} />
          <rect x={x} y={y + h - 26} width={w} height={14} fill="#2F5D8C" />
        </g>
      );
    case "security":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#2F5D8C" {...ink} />
          <Label x={cx} y={cy} size={34} fill={CANVAS}>安检 →</Label>
        </g>
      );
    case "suitcase":
      return (
        <g>
          <path d={`M${cx - 20} ${y + 30} V${y + 6} H${cx + 20} V${y + 30}`} {...ink} strokeWidth={6} fill="none" />
          <rect x={x + 10} y={y + 30} width={w - 20} height={h - 56} rx={14} fill={MID} {...ink} />
          {[0.35, 0.65].map((t) => <path key={t} d={`M${x + w * t} ${y + 40} V${y + h - 36}`} stroke="#E06A6A" strokeWidth={6} />)}
          <circle cx={x + 30} cy={y + h - 14} r={10} fill={INK} />
          <circle cx={x + w - 30} cy={y + h - 14} r={10} fill={INK} />
        </g>
      );
    case "pass":
      return (
        <g>
          <g transform={`rotate(-3 ${cx} ${cy})`}>
            <rect x={x} y={y} width={w} height={h} fill={CANVAS} {...ink} />
            <rect x={x} y={y} width={w} height={16} fill="#2F5D8C" />
            <Label x={x + 8} y={y + 8} size={11} fill={CANVAS} anchor="start">登机牌</Label>
            <Label x={x + 8} y={y + 31} size={15} anchor="start">CAN → PEK</Label>
            <path d={`M${x + w - 22} ${y + 20} V${y + h - 4}`} stroke={INK} strokeWidth={1.5} strokeDasharray="3 3" />
          </g>
        </g>
      );
    case "express":
      return (
        <g>
          <Contact cx={cx} y={y + h} rx={w * 0.45} />
          <rect x={cx - 10} y={y + 118} width={20} height={h - 126} fill="#6E7480" {...ink} />
          <rect x={cx - 36} y={y + h - 10} width={72} height={10} rx={3} fill="#6E7480" {...ink} />
          <rect x={x} y={y} width={w} height={120} fill="#7A4FA0" {...ink} />
          <rect x={x + 14} y={y + 14} width={w - 28} height={46} rx={10} fill={CANVAS} {...ink} />
          <path d={`M${x + 26} ${y + 46} h${w - 52}`} stroke="#7A4FA0" strokeWidth={6} />
          <Label x={cx} y={y + 94} size={18} fill={CANVAS}>机场快线</Label>
        </g>
      );
    case "venue":
      return (
        <g>
          <path d={`M${x} ${y + h} V${y + 70} Q${cx} ${y - 10} ${x + w} ${y + 70} V${y + h}z`} fill="#5A4E80" {...ink} />
          <path d={`M${x + 30} ${y + 90} Q${cx} ${y + 30} ${x + w - 30} ${y + 90}`} stroke={SOFT} strokeWidth={6} fill="none" />
          <Label x={cx} y={y + 130} size={30} fill={CANVAS}>演唱会</Label>
          {[0.2, 0.5, 0.8].map((t) => <path key={t} d={`M${x + w * t} ${y + 60} L${x + w * t - 40} ${y - 10}`} stroke="#FFF3C4" strokeOpacity={0.6} strokeWidth={10} />)}
        </g>
      );
    case "lasttrain":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#1F2430" {...ink} />
          <Label x={cx} y={y + 36} size={22} fill={SOFT}>末班车</Label>
          <Label x={cx} y={y + 86} size={40} fill="#F2C14E">23:40</Label>
        </g>
      );
    case "barrier":
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={x + i * (w / 4.2)} y={y} width={12} height={h} fill={STEEL} {...ink} />)}
          <path d={`M${x} ${y + 24} H${x + w}`} stroke={STRONG} strokeWidth={10} />
          <path d={`M${x} ${y + 64} H${x + w}`} stroke={STRONG} strokeWidth={10} />
        </g>
      );
    case "xray":
      return (
        <g>
          <Contact cx={cx} y={y + h} rx={w * 0.5} />
          {[x + 20, x + w - 30].map((lx) => <rect key={lx} x={lx} y={y + h - 30} width={10} height={30} fill="#2E3038" {...ink} />)}
          <rect x={x} y={y} width={w} height={h - 30} fill="#DCE3EA" {...ink} />
          <path d={`M${x + 60} ${y} V${y + h - 30} M${x + w - 60} ${y} V${y + h - 30}`} {...ink} />
          <rect x={x + 60} y={y + 14} width={w - 120} height={54} fill="#2E3038" {...ink} />
          <Label x={cx} y={y + 41} size={22} fill={CANVAS}>安检</Label>
          <rect x={x} y={y + h - 52} width={w} height={20} fill="#2E3038" {...ink} />
        </g>
      );
    case "lightstick":
      return (
        <g>
          <rect x={x - 6} y={y - 4} width={w * 0.62 + 12} height={h + 4} rx={h / 2 + 2} fill="#B2F2E0" opacity={0.35} />
          <rect x={x} y={y + 2} width={w * 0.62} height={h - 4} rx={(h - 4) / 2} fill="#B2F2E0" {...ink} />
          <rect x={x + w * 0.6} y={y + 5} width={w * 0.4} height={h - 10} rx={5} fill="#2E3038" {...ink} />
        </g>
      );
    case "desk":
      return (
        <g>
          <rect x={x} y={y + 20} width={w} height={h - 20} fill="#EAD9C2" {...ink} />
          <rect x={x - 10} y={y} width={w + 20} height={24} fill="#CDB696" {...ink} />
          <Label x={cx} y={y + 70} size={26}>服务台</Label>
        </g>
      );
    case "form":
      return (
        <g>
          <g transform={`rotate(-3 ${cx} ${cy})`}>
            <rect x={x} y={y} width={w} height={h} fill={CANVAS} {...ink} />
            <Label x={cx} y={y + 14} size={15}>登记表</Label>
            {[0, 1].map((i) => <path key={i} d={`M${x + 14} ${y + 32 + i * 14} H${x + w - 14}`} stroke="#B9B2A8" strokeWidth={2} />)}
          </g>
        </g>
      );
    case "bag":
      return (
        <g>
          <path d={`M${cx - 22} ${y + 24} q22 -30 44 0`} {...ink} strokeWidth={6} fill="none" />
          <rect x={x + 8} y={y + 22} width={w - 16} height={h - 22} rx={22} fill="#E2A93B" {...ink} />
          <rect x={x + 22} y={y + h * 0.55} width={w - 44} height={h * 0.3} rx={8} fill="#C98F2A" {...ink} />
        </g>
      );
    case "id":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={5} fill="#DCEBF5" {...ink} />
          <rect x={x + w * 0.66} y={y + h * 0.18} width={w * 0.24} height={h * 0.64} fill={CANVAS} {...ink} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${x + 8} ${y + h * (0.28 + i * 0.22)} H${x + w * 0.58}`} stroke="#8FB8DE" strokeWidth={3} />)}
        </g>
      );
    case "podium":
      return (
        <g>
          <path d={`M${x + 10} ${y} H${x + w - 10} L${x + w - 30} ${y + h} H${x + 30}z`} fill="#4A4060" {...ink} />
          <rect x={x} y={y} width={w} height={22} fill="#5E5478" {...ink} />
          <rect x={cx - 40} y={y + 60} width={80} height={36} fill={STRONG} {...ink} />
        </g>
      );
    case "mic":
      return (
        <g>
          <path d={`M${cx} ${y + 40} L${cx + 14} ${y + h}`} stroke="#2E3038" strokeWidth={6} />
          <rect x={cx - 12} y={y} width={24} height={46} rx={12} fill={STEEL} {...ink} />
        </g>
      );
    case "audience":
      return (
        <g>
          {Array.from({ length: 11 }, (_, i) => (
            <g key={i} fill={i % 2 ? "#5E5478" : "#4A4060"} {...ink}>
              <circle cx={x + 24 + i * 46} cy={y + 26} r={18} />
              <path d={`M${x + 2 + i * 46} ${y + h} Q${x + 24 + i * 46} ${y + 34} ${x + 46 + i * 46} ${y + h}z`} />
            </g>
          ))}
        </g>
      );
    case "badge":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={4} fill={CANVAS} {...ink} />
          <rect x={x} y={y} width={w} height={9} rx={4} fill={STRONG} />
          <Label x={cx} y={y + 19} size={13}>嘉宾</Label>
        </g>
      );
    case "chart":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill={CANVAS} {...ink} />
          <path d={`M${x + 12} ${y + h - 12} L${x + 50} ${y + h - 30} L${x + 90} ${y + h - 24} L${x + w - 14} ${y + 12}`} stroke={STRONG} strokeWidth={4} fill="none" />
        </g>
      );
    default:
      return <rect x={x} y={y} width={w} height={h} fill={TINT} {...ink} />;
  }
}
