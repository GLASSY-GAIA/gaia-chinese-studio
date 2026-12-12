"use client";
import type { ReactNode } from "react";
import type { NpcExpression, NpcId, PkuBackgroundId } from "@/types/story";
import { useNpcVoice } from "@/lib/story/ttsEngine";
import { pkuSceneById, type PkuProp } from "@/data/stories/pku/world";
import { BodyShade, Face, HairShine, BackHair, Head, Pose, RimGlow, Stitch, type FigureMood, type FigureProp } from "./Figure";
import { GarmentArt, type Garment } from "./Clothing";
import { HairBack as SharedHairBack, HairFront as SharedHairFront, isGaiaHairStyle, type GaiaHairStyle } from "./HairStyles";

/*
 * 北京大学租房记 art: nine Haidian scenes on one 1200 × 675 stage, every prop drawn inside its own
 * rectangle with crisp ink outlines (the hover bolds the drawing's own silhouette, never a box),
 * and nine original characters on the shared Figure rig with a light anime touch (big fringe
 * locks, bright catchlights from the rig). The campus gate is a generic grey-tile gateway, not
 * any real university's gate, and no school seal or logo is drawn.
 */

export const PW = 1200;
export const PH = 675;
const INK = "#37343A";
const CORAL = "#F8AAAA";
const CORAL_D = "#F47676";
const PEACH = "#F9D2B5";
const CREAM = "#FFFDF9";
const TINT = "#FEF4F1";

/* ------------------------------------------------------------------ rooms (surfaces) */

export type PkuSurfaceKind = "wall" | "floor" | "window" | "sky" | "ground" | "tree" | "table";
type Box = readonly [number, number, number, number];

interface RoomSpec {
  floorY: number;
  wall: string;
  wallLow: string;
  floor: string;
  windows?: Box[];
  tables?: Box[];
  trees?: Box[];
  outdoor?: boolean;
}

export const PKU_ROOMS: Record<PkuBackgroundId, RoomSpec> = {
  pku_campus: { outdoor: true, floorY: 320, wall: "#D2E9F3", wallLow: "#E4F2F6", floor: "#E1DBD2", trees: [[780, 0, 420, 330]] },
  pku_guestroom: { floorY: 480, wall: "#F7ECE2", wallLow: "#F0E1D2", floor: "#C7AC95", windows: [[580, 40, 190, 170]], tables: [[40, 382, 520, 98]] },
  pku_weigongcun: { floorY: 480, wall: "#EEF2ED", wallLow: "#DFE7DE", floor: "#C3A38A", windows: [[320, 36, 260, 150]] },
  pku_shared: { floorY: 480, wall: "#FAF0E8", wallLow: "#F3E2D5", floor: "#D2B79D", tables: [[196, 400, 390, 80]] },
  pku_agency: { floorY: 480, wall: "#F3F5F8", wallLow: "#E6EBF0", floor: "#C0C2C6", windows: [[790, 30, 400, 420]], tables: [[50, 460, 720, 20]] },
  pku_studio: { floorY: 480, wall: "#F6F1EB", wallLow: "#ECE5DA", floor: "#CEB497", windows: [[300, 30, 240, 180]] },
  pku_property: { floorY: 480, wall: "#E6ECE9", wallLow: "#D8E0DC", floor: "#B7BBB8", tables: [[270, 460, 410, 20]] },
  pku_legal: { floorY: 480, wall: "#F2EBDF", wallLow: "#D2BCA1", floor: "#AE9079", windows: [[700, 40, 90, 200]], tables: [[270, 460, 510, 20]] },
  pku_forum: { floorY: 470, wall: "#EDE6E0", wallLow: "#E0D4C9", floor: "#B49283" },
};

const inBox = (b: Box, x: number, y: number) => x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3];

/** What a click on bare room (no prop, no NPC) hits, in stage units. */
export function pkuSurfaceAt(bg: PkuBackgroundId, x: number, y: number): PkuSurfaceKind {
  const r = PKU_ROOMS[bg];
  if (r.trees?.some((b) => inBox(b, x, y))) return "tree";
  if (r.windows?.some((b) => inBox(b, x, y))) return "window";
  if (r.tables?.some((b) => inBox(b, x, y))) return "table";
  if (r.outdoor) return y >= r.floorY ? "ground" : "sky";
  return y >= r.floorY ? "floor" : "wall";
}

const T = ({ x, y, s = 14, c = INK, w = 700, a = "middle", children }: { x: number; y: number; s?: number; c?: string; w?: number; a?: "start" | "middle" | "end"; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontFamily="'Noto Sans SC','PingFang SC',sans-serif">
    {children}
  </text>
);

const Lines = ({ x, y, w, n, gap = 11, c = "#D6D0CA", h = 4 }: { x: number; y: number; w: number; n: number; gap?: number; c?: string; h?: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => <rect key={i} x={x} y={y + i * gap} width={w * (i % 3 === 2 ? 0.6 : 1)} height={h} rx={2} fill={c} />)}
  </g>
);

/** The floor in perspective: boards / tiles converging on the room's centre, a baseboard, and soft shade along the wall. */
function Floor({ r }: { r: RoomSpec }) {
  const H = PH - r.floorY;
  const rows = [0.08, 0.2, 0.38, 0.62, 0.92].map((t) => r.floorY + H * t);
  return (
    <g data-depth-floor data-surface="floor" data-plane>
      <defs>
        <linearGradient id={`pku-ao-${r.floorY}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2D2730" stopOpacity={0.22} />
          <stop offset="1" stopColor="#2D2730" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={0} y={r.floorY} width={PW} height={H} fill={r.floor} />
      {rows.map((y) => <path key={y} d={`M0 ${y} H${PW}`} stroke="#000" strokeOpacity={0.06} strokeWidth={2} />)}
      {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${i * 110 - 170} ${PH} L${600 + (i * 110 - 770) * 0.42} ${r.floorY}`} stroke="#000" strokeOpacity={0.07} strokeWidth={2} />)}
      <rect x={0} y={r.floorY} width={PW} height={34} fill={`url(#pku-ao-${r.floorY})`} />
      {/* baseboard */}
      <g data-surface="baseboard">
        <rect x={0} y={r.floorY - 10} width={PW} height={10} fill="#FFFFFF" opacity={0.55} />
        <rect x={0} y={r.floorY - 1} width={PW} height={3} fill="#000" opacity={0.14} />
      </g>
    </g>
  );
}

function Window({ b, view = "brick" }: { b: Box; view?: "brick" | "trees" | "street" | "sky" }) {
  const [x, y, w, h] = b;
  return (
    <g data-surface="window">
      <rect x={x} y={y} width={w} height={h} fill="#DEEDF5" />
      {view === "brick" && (
        <g data-surface="building">
          <rect x={x} y={y + h * 0.35} width={w * 0.55} height={h * 0.65} fill="#C49082" />
          <rect x={x + w * 0.6} y={y + h * 0.5} width={w * 0.4} height={h * 0.5} fill="#BD8576" />
          {Array.from({ length: 4 }, (_, i) => <rect key={i} x={x + 12 + i * (w * 0.12)} y={y + h * 0.48} width={w * 0.07} height={h * 0.14} fill="#F5E9CC" stroke={INK} strokeWidth={1} />)}
          {Array.from({ length: 3 }, (_, i) => <rect key={i} x={x + w * 0.64 + i * (w * 0.11)} y={y + h * 0.62} width={w * 0.07} height={h * 0.12} fill="#EFF4F6" stroke={INK} strokeWidth={1} />)}
          <path d={`M${x} ${y + h * 0.35} h${w * 0.55}`} stroke="#B67361" strokeWidth={4} />
        </g>
      )}
      {view === "trees" && (
        <g data-surface="trees">
          <circle cx={x + w * 0.25} cy={y + h * 0.75} r={h * 0.35} fill="#AFD0B6" />
          <circle cx={x + w * 0.7} cy={y + h * 0.8} r={h * 0.3} fill="#A2C5AA" />
        </g>
      )}
      {view === "street" && (
        <g data-surface="building">
          {[0.05, 0.3, 0.55, 0.78].map((k, i) => <rect key={k} x={x + w * k} y={y + h * (0.25 + (i % 2) * 0.12)} width={w * 0.18} height={h} fill={i % 2 ? "#C1CDD7" : "#B3C1CC"} />)}
          {[0.05, 0.3, 0.55, 0.78].map((k) => Array.from({ length: 6 }, (_, j) => <rect key={`${k}${j}`} x={x + w * k + 8} y={y + h * 0.32 + j * 44} width={w * 0.12} height={10} fill="#F7FAFB" opacity={0.7} />))}
          <rect x={x} y={y + h * 0.82} width={w} height={h * 0.18} fill="#A1A8AE" />
        </g>
      )}
      <path d={`M${x} ${y} h${w} v${h} h${-w}z M${x + w / 2} ${y} v${h} M${x} ${y + h / 2} h${w}`} stroke={INK} strokeWidth={5} fill="none" />
      <rect x={x - 8} y={y + h} width={w + 16} height={10} fill="#EEE9E2" stroke={INK} strokeWidth={2} />
    </g>
  );
}

function Wall({ r }: { r: RoomSpec }) {
  return (
    <g data-surface="wall" data-plane>
      <rect x={0} y={0} width={PW} height={r.floorY} fill={r.wall} />
      <rect x={0} y={r.floorY * 0.7} width={PW} height={r.floorY * 0.3} fill={r.wallLow} />
      <rect x={0} y={r.floorY * 0.7 - 4} width={PW} height={4} fill="#000" opacity={0.06} />
      <rect data-surface="baseboard" x={0} y={r.floorY - 14} width={PW} height={14} fill="#FFFFFF" opacity={0.6} />
    </g>
  );
}

function Willow({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g data-surface="tree" data-ground={y + 330 * s} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M60 330 Q70 200 40 120 M60 330 Q90 220 140 150" stroke="#9D7D68" strokeWidth={16} fill="none" strokeLinecap="round" />
      <ellipse cx={90} cy={110} rx={150} ry={100} fill="#B9D5AF" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-50 + i * 18} ${110 + (i % 3) * 8} q${4 - (i % 2) * 8} 70 ${(i % 2 ? -6 : 6)} ${130 + (i % 4) * 18}`} stroke={i % 2 ? "#A2C498" : "#AFCEA3"} strokeWidth={6} fill="none" strokeLinecap="round" />)}
    </g>
  );
}

/** The room behind the props: walls, floors, windows and big furniture. Never interactive. */
export function PkuRoom({ id }: { id: PkuBackgroundId }) {
  const r = PKU_ROOMS[id];
  if (r.outdoor)
    return (
      <g pointerEvents="none">
        <defs>
          <linearGradient id="pku-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#BCDDEE" />
            <stop offset="1" stopColor="#EDF6F9" />
          </linearGradient>
        </defs>
        <rect data-surface="sky" x={0} y={0} width={PW} height={r.floorY} fill="url(#pku-sky)" />
        {[[160, 60, 50], [980, 80, 40], [560, 40, 34]].map(([cx, cy, rr]) => (
          <g key={cx} data-surface="cloud" fill="#FFFFFF" opacity={0.9}>
            <ellipse cx={cx} cy={cy} rx={rr * 1.6} ry={rr * 0.6} />
            <ellipse cx={cx - rr * 0.6} cy={cy - 8} rx={rr * 0.7} ry={rr * 0.5} />
          </g>
        ))}
        {/* distant campus: low roofs, a pagoda-like silhouette (generic), trees */}
        <path data-surface="hill" d="M0 300 L0 250 Q120 220 240 250 L360 240 Q480 210 600 245 L760 230 Q900 200 1200 240 L1200 300z" fill="#C1D9BC" />
        <path data-surface="building" d="M640 250 v-60 h-12 l18 -14 l-6 0 l20 -16 l20 16 l-6 0 l18 14 h-12 v60z" fill="#AAB4BC" opacity={0.6} />
        <g data-surface="pavement" data-depth-floor>
        <rect x={0} y={r.floorY} width={PW} height={PH - r.floorY} fill={r.floor} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0 ${r.floorY + 30 + i * 36} H${PW}`} stroke="#CAC3B7" strokeWidth={2} opacity={0.6} />)}
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${i * 100} ${r.floorY} L${i * 100 - 60} ${PH}`} stroke="#CAC3B7" strokeWidth={2} opacity={0.5} />)}
        </g>
        <Willow x={820} y={-10} s={1.2} />
        {/* flower bed */}
        <g data-surface="planter">
        <rect x={600} y={480} width={200} height={20} fill="#AC9179" />
        {[620, 650, 680, 710, 740, 770].map((x, i) => <circle key={x} cx={x} cy={478} r={8} fill={i % 2 ? CORAL : "#F0D88A"} stroke={INK} strokeWidth={1} />)}
        </g>
      </g>
    );
  let extra: ReactNode = null;
  switch (id) {
    case "pku_guestroom":
      extra = (
        <g>
          <Window b={r.windows![0]} view="trees" />
          <g data-surface="desk">
            <rect x={40} y={378} width={520} height={14} fill="#BA9E87" stroke={INK} strokeWidth={2} />
            <rect x={60} y={392} width={16} height={88} fill="#B08D71" />
            <rect x={524} y={392} width={16} height={88} fill="#B08D71" />
          </g>
          {/* bed edge, right */}
          <g data-surface="bed">
            <rect x={800} y={380} width={400} height={100} fill="#F6F4F0" stroke={INK} strokeWidth={2} />
            <rect x={800} y={360} width={400} height={30} fill="#D9E6F2" />
          </g>
        </g>
      );
      break;
    case "pku_weigongcun":
      extra = (
        <g>
          <Window b={r.windows![0]} view="brick" />
          {/* kitchen doorway with tiles, right */}
          <g data-surface="wallTiles">
            <rect x={780} y={60} width={240} height={420} fill="#F6F4F0" stroke={INK} strokeWidth={3} />
            {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M780 ${100 + i * 46} h240`} stroke="#E3DED6" strokeWidth={2} />)}
          </g>
          <rect data-surface="cabinet" x={800} y={300} width={200} height={180} fill="#E0D8CC" stroke={INK} strokeWidth={2} />
          <path data-decor d="M0 30 H1200" stroke="#000" strokeOpacity={0.06} strokeWidth={6} />
        </g>
      );
      break;
    case "pku_shared":
      extra = (
        <g>
          {/* tiled backsplash behind the counter */}
          <g data-surface="wallTiles">
            <rect x={196} y={220} width={390} height={50} fill="#FFFFFF" />
            {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${196 + i * 30} 220 v50`} stroke="#EAE5DF" strokeWidth={2} />)}
          </g>
          <g data-surface="cabinet">
            <rect x={196} y={396} width={390} height={84} fill="#E7D7C2" stroke={INK} strokeWidth={2} />
            {[260, 390, 520].map((x) => <circle key={x} cx={x} cy={430} r={4} fill={INK} />)}
          </g>
          {/* hallway door, right */}
          <g data-surface="door">
            <rect x={820} y={70} width={210} height={410} fill="#ECDED0" stroke={INK} strokeWidth={3} />
            <circle cx={1004} cy={290} r={7} fill="#D0B983" stroke={INK} strokeWidth={1.5} />
          </g>
          {/* rug */}
          <ellipse data-surface="rug" cx={680} cy={560} rx={260} ry={42} fill={PEACH} opacity={0.7} />
        </g>
      );
      break;
    case "pku_agency":
      extra = (
        <g>
          <Window b={r.windows![0]} view="street" />
          <g data-surface="shopSign">
            <rect x={0} y={0} width={PW} height={24} fill={CORAL} />
            <T x={60} y={18} s={14} c="#FFFFFF" a="start">安居地产 · 海淀中关村门店</T>
          </g>
          <g data-surface="counter">
            <rect x={40} y={456} width={740} height={20} fill="#F9F9F9" stroke={INK} strokeWidth={2} />
            <rect x={60} y={476} width={700} height={60} fill="#E3E7EA" stroke={INK} strokeWidth={2} />
          </g>
          {/* pot plant */}
          <g data-surface="plant">
          <rect x={720} y={404} width={40} height={52} fill="#D09783" stroke={INK} strokeWidth={1.5} />
          <ellipse cx={740} cy={392} rx={30} ry={24} fill="#A2C5AA" stroke={INK} strokeWidth={1.5} />
          </g>
        </g>
      );
      break;
    case "pku_studio":
      extra = (
        <g>
          <Window b={r.windows![0]} view="street" />
          <g data-surface="curtain">
            <rect x={300} y={30} width={18} height={190} fill={CORAL} opacity={0.75} />
            <rect x={522} y={30} width={18} height={190} fill={CORAL} opacity={0.75} />
          </g>
          <g data-surface="cabinet">
            <rect x={780} y={300} width={140} height={180} fill="#E2CCB2" stroke={INK} strokeWidth={2} />
            <rect x={790} y={310} width={120} height={70} fill="#EAD8C1" stroke={INK} strokeWidth={1.5} />
          </g>
        </g>
      );
      break;
    case "pku_property":
      extra = (
        <g>
          {/* counter */}
          <g data-surface="counter">
            <rect x={260} y={458} width={430} height={22} fill="#A0A8A4" stroke={INK} strokeWidth={2} />
            <rect x={270} y={480} width={410} height={60} fill="#CBD3CF" stroke={INK} strokeWidth={2} />
          </g>
          {/* door to the boiler room */}
          <g data-surface="door">
            <rect x={20} y={130} width={240} height={350} fill="#949D98" stroke={INK} strokeWidth={3} />
            <T x={140} y={124} s={14}>锅炉房</T>
          </g>
          <g data-surface="hours">
            <rect x={800} y={60} width={260} height={110} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
            <T x={930} y={100} s={18}>物业服务中心</T>
            <T x={930} y={130} s={12} w={500}>服务时间 8:00–20:00</T>
          </g>
        </g>
      );
      break;
    case "pku_legal":
      extra = (
        <g>
          <Window b={r.windows![0]} view="trees" />
          <g data-surface="wall" data-plane>
            {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 100} ${r.floorY * 0.7} v${r.floorY * 0.3}`} stroke="#BBA58B" strokeWidth={3} />)}
          </g>
          <g data-surface="counter">
            <rect x={270} y={456} width={510} height={22} fill="#AB815D" stroke={INK} strokeWidth={2} />
            <rect x={290} y={478} width={470} height={70} fill="#B1957B" stroke={INK} strokeWidth={2} />
          </g>
        </g>
      );
      break;
    case "pku_forum":
      extra = (
        <g>
          <g data-surface="banner">
            <rect x={0} y={0} width={PW} height={24} fill="#CE8680" />
            <rect x={0} y={24} width={PW} height={8} fill="#E5C282" />
          </g>
          {/* audience rows */}
          {[500, 560, 620].map((y, i) => (
            <g key={y} data-surface="audience">
              {Array.from({ length: 13 }, (_, j) => (
                <g key={j}>
                  <rect x={20 + j * 92 + (i % 2) * 40} y={y} width={70} height={40} rx={6} fill="#B7645E" stroke={INK} strokeWidth={1.5} />
                  {(i + j) % 3 !== 0 && <circle cx={55 + j * 92 + (i % 2) * 40} cy={y - 6} r={16} fill={j % 2 ? "#3B2E2A" : "#5A4034"} />}
                </g>
              ))}
            </g>
          ))}
          <rect data-surface="stage" x={0} y={466} width={800} height={12} fill="#AB735D" />
        </g>
      );
      break;
  }
  return (
    <g pointerEvents="none">
      <Wall r={r} />
      <Floor r={r} />
      {extra}
      <Sparkles id={id} />
    </g>
  );
}

/* ------------------------------------------------------------------ sticker touches */

/** A tiny four-point sparkle and a heart, the sticker-sheet accents. */
const Spark = ({ x, y, s = 1, c = "#FFFFFF" }: { x: number; y: number; s?: number; c?: string }) => (
  <path d={`M${x} ${y - 9 * s} Q${x + 1.5 * s} ${y - 1.5 * s} ${x + 9 * s} ${y} Q${x + 1.5 * s} ${y + 1.5 * s} ${x} ${y + 9 * s} Q${x - 1.5 * s} ${y + 1.5 * s} ${x - 9 * s} ${y} Q${x - 1.5 * s} ${y - 1.5 * s} ${x} ${y - 9 * s}z`} fill={c} opacity={0.9} />
);
const Heart = ({ x, y, s = 1, c = "#FFB3BE" }: { x: number; y: number; s?: number; c?: string }) => (
  <path d={`M${x} ${y + 6 * s} C${x - 10 * s} ${y - 1 * s} ${x - 7 * s} ${y - 10 * s} ${x} ${y - 4 * s} C${x + 7 * s} ${y - 10 * s} ${x + 10 * s} ${y - 1 * s} ${x} ${y + 6 * s}z`} fill={c} stroke="#FFFFFF" strokeWidth={1.5} />
);

/** Candidate accent spots (left of the NPC), kept only where no prop is drawn. */
const ACCENTS: Array<[number, number, "s" | "h"]> = [
  [40, 40, "s"], [300, 30, "h"], [560, 46, "s"], [740, 120, "s"], [120, 210, "h"], [470, 190, "s"],
  [660, 300, "h"], [30, 420, "s"], [250, 470, "s"], [720, 480, "h"], [400, 360, "s"], [600, 140, "h"],
];

function Sparkles({ id }: { id: PkuBackgroundId }) {
  const props = pkuSceneById(id).props;
  const free = ACCENTS.filter(([x, y]) => !props.some((p) => x > p.r[0] - 24 && x < p.r[0] + p.r[2] + 24 && y > p.r[1] - 24 && y < p.r[1] + p.r[3] + 24)).slice(0, 6);
  return (
    <g aria-hidden data-decor="sparkles">
      {free.map(([x, y, k], i) => (k === "h" ? <Heart key={i} x={x} y={y} s={0.9} c={i % 2 ? "#FFC4CC" : "#FFD9A8"} /> : <Spark key={i} x={x} y={y} s={i % 2 ? 1 : 1.35} c={i % 3 === 0 ? "#FFD86B" : i % 3 === 1 ? "#FFB8C6" : "#A8D8F0"} />))}
    </g>
  );
}

/** A kawaii face for household appliances, as on the sticker sheets. */
function Cute({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g aria-hidden data-decor="face">
      <ellipse cx={cx - 11 * s} cy={cy} rx={2.6 * s} ry={3.4 * s} fill={INK} />
      <ellipse cx={cx + 11 * s} cy={cy} rx={2.6 * s} ry={3.4 * s} fill={INK} />
      <circle cx={cx - 10.2 * s} cy={cy - 1.2 * s} r={0.9 * s} fill="#FFFFFF" />
      <circle cx={cx + 11.8 * s} cy={cy - 1.2 * s} r={0.9 * s} fill="#FFFFFF" />
      <ellipse cx={cx - 18 * s} cy={cy + 6 * s} rx={4.5 * s} ry={2.6 * s} fill="#FFAFBD" opacity={0.85} />
      <ellipse cx={cx + 18 * s} cy={cy + 6 * s} rx={4.5 * s} ry={2.6 * s} fill="#FFAFBD" opacity={0.85} />
      <path d={`M${cx - 4 * s} ${cy + 5 * s} q${2 * s} ${3 * s} ${4 * s} 0 q${2 * s} ${3 * s} ${4 * s} 0`} stroke={INK} strokeWidth={1.6 * s} fill="none" strokeLinecap="round" />
    </g>
  );
}

/** Where the appliances wear their faces (relative to the prop rectangle). */
const FACES: Record<string, (x: number, y: number, w: number, h: number) => [number, number, number]> = {
  "pku_weigongcun:washer": (x, y, w, h) => [x + w / 2, y + h * 0.56, Math.min(1.1, w / 110)],
  "pku_shared:fridge": (x, y, w, h) => [x + w * 0.5, y + h * 0.2, Math.min(1.2, w / 100)],
  "pku_weigongcun:ac": (x, y, w, h) => [x + w * 0.42, y + (h - 14) * 0.42, 0.9],
  "pku_property:boiler": (x, y, w) => [x + w / 2, y + 95, 1.3],
  "pku_shared:washer": (x, y, w, h) => [x + w / 2, y + h * 0.56, Math.min(1.1, w / 110)],
};

/* ------------------------------------------------------------------ props */

const Paper = ({ x, y, w, h, title, lines = 4, tilt = 0, stamp }: { x: number; y: number; w: number; h: number; title?: string; lines?: number; tilt?: number; stamp?: boolean }) => (
  <g transform={tilt ? `rotate(${tilt} ${x + w / 2} ${y + h / 2})` : undefined}>
    <rect data-ink x={x} y={y} width={w} height={h} fill={CREAM} stroke={INK} strokeWidth={1.8} />
    {title && (
      <T x={x + w / 2} y={y + 20} s={Math.min(15, w / 6)}>
        {title}
      </T>
    )}
    <Lines x={x + 10} y={y + (title ? 32 : 12)} w={w - 20} n={lines} gap={Math.max(9, (h - 44) / Math.max(1, lines))} />
    {stamp && <circle cx={x + w - 22} cy={y + h - 20} r={13} fill="none" stroke={CORAL_D} strokeWidth={3} />}
  </g>
);

const Key = ({ x, y, c = "#E1C37B" }: { x: number; y: number; c?: string }) => (
  <g>
    <circle data-ink cx={x} cy={y} r={11} fill={c} stroke={INK} strokeWidth={1.8} />
    <circle cx={x} cy={y} r={4} fill={CREAM} />
    <path data-ink d={`M${x} ${y + 11} v26 h7 M${x} ${y + 28} h6`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d={`M${x} ${y + 11} v26 h7 M${x} ${y + 28} h6`} stroke={c} strokeWidth={2} fill="none" strokeLinecap="round" />
  </g>
);

function Meter({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect data-ink x={x} y={y} width={w} height={h} rx={0} fill="#EDEFEF" stroke={INK} strokeWidth={2} />
      <rect x={x + 8} y={y + 8} width={w / 2 - 12} height={h - 30} fill="#FFFFFF" stroke={INK} strokeWidth={1.5} />
      <rect x={x + w / 2 + 4} y={y + 8} width={w / 2 - 12} height={h - 30} fill="#FFFFFF" stroke={INK} strokeWidth={1.5} />
      <circle cx={x + w / 4 + 2} cy={y + h / 2 - 12} r={Math.min(w, h) / 7} fill="#D2E7F3" stroke={INK} strokeWidth={1.5} />
      <rect x={x + w / 2 + 10} y={y + h / 2 - 20} width={w / 2 - 24} height={14} fill="#2D3A33" />
      <T x={x + w * 0.75 - 4} y={y + h / 2 - 9} s={10} c="#A5EFBB" w={600}>
        0421.6
      </T>
      <T x={x + w / 4 + 2} y={y + h - 8} s={11}>
        水
      </T>
      <T x={x + w * 0.75 - 4} y={y + h - 8} s={11}>
        电
      </T>
    </g>
  );
}

/** A cast-iron radiator fixed to the wall on two brackets, its feed pipes running down into the baseboard. */
function Radiator({ x, y, w, h, floorY = 480 }: { x: number; y: number; w: number; h: number; floorY?: number }) {
  const n = Math.max(6, Math.floor(w / 22));
  return (
    <g>
      {/* shadow it throws on the wall */}
      <rect x={x + 6} y={y + 10} width={w} height={h - 6} rx={6} fill="rgba(45,39,48,0.12)" />
      {/* pipes into the baseboard */}
      {[x + 12, x + w - 12].map((px) => <path key={px} d={`M${px} ${y + h - 14} V${floorY}`} stroke="#C9CDCD" strokeWidth={7} />)}
      {[x + 12, x + w - 12].map((px) => <rect key={px} x={px - 7} y={floorY - 12} width={14} height={6} rx={2} fill="#AEB3B3" stroke={INK} strokeWidth={1} />)}
      {Array.from({ length: n }, (_, i) => (
        <rect data-ink key={i} x={x + i * (w / n) + 2} y={y + 6} width={w / n - 4} height={h - 12} rx={6} fill="#F4F5F5" stroke={INK} strokeWidth={1.8} />
      ))}
      <rect x={x} y={y + 14} width={w} height={8} fill="#E2E5E5" stroke={INK} strokeWidth={1.2} />
      <rect x={x} y={y + h - 22} width={w} height={8} fill="#E2E5E5" stroke={INK} strokeWidth={1.2} />
      {/* wall brackets */}
      {[x + w * 0.25, x + w * 0.75].map((bx) => <rect key={bx} x={bx - 6} y={y + 2} width={12} height={8} rx={2} fill="#8E9393" stroke={INK} strokeWidth={1} />)}
      <circle cx={x + w - 8} cy={y + h - 10} r={7} fill={CORAL} stroke={INK} strokeWidth={1.5} />
    </g>
  );
}

function Desk({ x, y, w, h, scratches }: { x: number; y: number; w: number; h: number; scratches?: boolean }) {
  return (
    <g>
      {/* the top, seen slightly from above: what stands on the desk has its feet on this band */}
      <path data-ink d={`M${x + 10} ${y - 12} H${x + w - 10} L${x + w} ${y + 4} H${x}z`} fill="#E0C6A8" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <rect data-ink x={x} y={y + 4} width={w} height={14} fill="#C5A889" stroke={INK} strokeWidth={2} />
      <rect data-ink x={x + 10} y={y + 18} width={w * 0.38} height={h - 18} fill="#C5A889" stroke={INK} strokeWidth={2} />
      {[0.35, 0.7].map((k) => <rect key={k} x={x + 20} y={y + 18 + (h - 18) * k - 18} width={w * 0.38 - 20} height={8} rx={2} fill="#B38C6B" />)}
      <rect x={x + w - 22} y={y + 18} width={12} height={h - 18} fill="#C5A889" stroke={INK} strokeWidth={2} />
      {scratches && <path d={`M${x + w * 0.55} ${y + 6} l30 6 M${x + w * 0.6} ${y + 11} l22 3`} stroke="#6B4529" strokeWidth={1.6} />}
    </g>
  );
}

function Laptop({ x, y, w, h, listing }: { x: number; y: number; w: number; h: number; listing?: boolean }) {
  const sh = h * 0.8;
  return (
    <g>
      <rect data-ink x={x + w * 0.06} y={y} width={w * 0.88} height={sh} rx={6} fill="#3B3F46" stroke={INK} strokeWidth={2} />
      <rect x={x + w * 0.09} y={y + 10} width={w * 0.82} height={sh - 20} fill={CREAM} />
      {listing && (
        <g>
          <rect x={x + w * 0.09} y={y + 10} width={w * 0.82} height={22} fill={CORAL} />
          <T x={x + w * 0.12} y={y + 26} s={13} c="#FFFFFF" a="start">找房 · 海淀区</T>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={x + w * 0.12} y={y + 42 + i * 48} width={60} height={40} fill={["#D9E6F2", "#F6E3CE", "#E0ECD8"][i]} stroke={INK} strokeWidth={1} />
              <Lines x={x + w * 0.12 + 70} y={y + 46 + i * 48} w={w * 0.5} n={2} gap={12} />
              <T x={x + w * 0.88} y={y + 62 + i * 48} s={13} c={CORAL_D} a="end">¥{[3600, 3900, 3300][i]}</T>
            </g>
          ))}
        </g>
      )}
      <path data-ink d={`M${x} ${y + sh} h${w} l-14 ${h - sh} h${-w + 28}z`} fill="#D0D3D8" stroke={INK} strokeWidth={2} />
    </g>
  );
}

function Lamp({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <path data-ink d={`M${x + w * 0.15} ${y + h * 0.42} L${x + w * 0.35} ${y} H${x + w * 0.75} L${x + w * 0.95} ${y + h * 0.42}z`} fill={PEACH} stroke={INK} strokeWidth={2} />
      <path d={`M${x + w * 0.55} ${y + h * 0.42} v${h * 0.48}`} stroke={INK} strokeWidth={5} />
      <ellipse data-ink cx={x + w * 0.55} cy={y + h - 6} rx={w * 0.38} ry={7} fill="#ABA8A6" stroke={INK} strokeWidth={1.8} />
      <path d={`M${x + w * 0.15} ${y + h * 0.42} L${x} ${y + h * 0.9} H${x + w} L${x + w * 0.95} ${y + h * 0.42}z`} fill="#FAECC3" opacity={0.35} />
    </g>
  );
}

function Contract({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <Paper x={x + 14} y={y + 6} w={w - 20} h={h - 12} tilt={4} lines={0} />
      <Paper x={x + 4} y={y + 2} w={w - 20} h={h - 10} title="租赁合同" lines={5} stamp />
      <path d={`M${x + w - 50} ${y + h - 30} l40 -20`} stroke="#5977C3" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
}

/** One prop, drawn inside its rectangle. */
/**
 * One prop, drawn as a die-cut sticker: the drawing sits on a white contour with a soft drop shadow
 * (.pku-sticker in PkuRentalStage), and appliances get a little face.
 */
export function PkuPropArt({ scene, prop }: { scene: PkuBackgroundId; prop: PkuProp }) {
  const [x, y, w, h] = prop.r;
  const face = FACES[`${scene}:${prop.slot}`]?.(x, y, w, h);
  return (
    <g className="pku-sticker">
      <PropBody scene={scene} prop={prop} />
      {face && <Cute cx={face[0]} cy={face[1]} s={face[2]} />}
    </g>
  );
}

function PropBody({ scene, prop }: { scene: PkuBackgroundId; prop: PkuProp }) {
  const [x, y, w, h] = prop.r;
  const k = `${scene}:${prop.slot}`;
  switch (k) {
    case "pku_campus:gate":
      return (
        <g>
          {/* generic grey-tile gateway with red columns; no real university's gate or seal */}
          <path data-ink d={`M${x} ${y + 60} Q${x + w / 2} ${y + 20} ${x + w} ${y + 60} L${x + w - 18} ${y + 80} H${x + 18}z`} fill="#73818F" stroke={INK} strokeWidth={2} />
          <path d={`M${x + 30} ${y + 46} Q${x + w / 2} ${y + 6} ${x + w - 30} ${y + 46}`} stroke="#85929C" strokeWidth={10} fill="none" />
          <rect data-ink x={x + 24} y={y + 80} width={w - 48} height={30} fill="#60AC99" stroke={INK} strokeWidth={2} />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={x + 34 + i * ((w - 68) / 8)} y={y + 86} width={(w - 68) / 8 - 6} height={18} fill={i % 2 ? "#E5C282" : "#82AEC3"} />)}
          {[0.12, 0.38, 0.62, 0.88].map((k2) => <rect data-ink key={k2} x={x + w * k2 - 12} y={y + 110} width={24} height={h - 110} fill="#CD6560" stroke={INK} strokeWidth={2} />)}
          <rect data-ink x={x + w / 2 - 60} y={y + 116} width={120} height={36} fill="#2E2A2A" stroke="#E5C282" strokeWidth={3} />
          <T x={x + w / 2} y={y + 142} s={20} c="#E5C282">
            迎新
          </T>
          <rect x={x} y={y + h - 10} width={w} height={10} fill="#B3ABA1" />
          {/* stone lions, simplified */}
          {[x + 4, x + w - 40].map((lx) => (
            <g key={lx}>
              <rect data-ink x={lx} y={y + h - 50} width={36} height={40} fill="#CDC9C1" stroke={INK} strokeWidth={1.6} />
              <circle cx={lx + 18} cy={y + h - 58} r={14} fill="#D7D3CC" stroke={INK} strokeWidth={1.6} />
            </g>
          ))}
        </g>
      );
    case "pku_campus:banner":
      return (
        <g>
          {/* two poles down to the pavement (floor line 320) */}
          <path d={`M${x} ${y + 4} V320 M${x + w} ${y + 4} V320`} stroke={INK} strokeWidth={4} />
          <rect data-ink x={x + 6} y={y + 8} width={w - 12} height={h - 16} fill={CORAL_D} stroke={INK} strokeWidth={2} />
          <T x={x + w / 2} y={y + h / 2 + 8} s={24} c="#FDF8EA">
            欢迎新同学 · 迎新季
          </T>
        </g>
      );
    case "pku_campus:board":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h - 30} fill="#C6A98D" stroke={INK} strokeWidth={2} />
          <rect x={x + 8} y={y + 8} width={w - 16} height={h - 46} fill="#ECDEC9" />
          <T x={x + w / 2} y={y + 28} s={15}>租房信息</T>
          {[[x + 14, y + 38, -4, "#FFFFFF"], [x + 80, y + 42, 3, TINT], [x + 146, y + 36, -2, "#FCF6DA"], [x + 40, y + 96, 2, "#EBF4FB"], [x + 116, y + 94, -3, "#FFFFFF"]].map(([px, py, t, c], i) => (
            <g key={i} transform={`rotate(${t} ${Number(px) + 25} ${Number(py) + 24})`}>
              <rect x={px as number} y={py as number} width={54} height={50} fill={c as string} stroke={INK} strokeWidth={1.2} />
              <Lines x={(px as number) + 6} y={(py as number) + 8} w={42} n={3} gap={11} />
              <circle cx={(px as number) + 27} cy={(py as number) + 2} r={3.5} fill={CORAL_D} />
            </g>
          ))}
          <path d={`M${x + 24} ${y + h - 30} v30 M${x + w - 24} ${y + h - 30} v30`} stroke={INK} strokeWidth={6} />
        </g>
      );
    case "pku_campus:map":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h - 26} fill="#F8F5ED" stroke={INK} strokeWidth={2} />
          <T x={x + w / 2} y={y + 20} s={14}>校园地图</T>
          <rect x={x + 12} y={y + 30} width={w - 24} height={h - 66} fill="#E3EFDE" />
          <ellipse cx={x + w * 0.62} cy={y + h * 0.5} rx={24} ry={16} fill="#BCDDEE" stroke={INK} strokeWidth={1} />
          {[[0.25, 0.4], [0.3, 0.65], [0.75, 0.35]].map(([a, b]) => <rect key={a} x={x + w * a - 12} y={y + h * b - 8} width={24} height={14} fill={CORAL} stroke={INK} strokeWidth={1} />)}
          <path d={`M${x + 12} ${y + h * 0.55} H${x + w - 12} M${x + w * 0.45} ${y + 30} V${y + h - 36}`} stroke="#FFFFFF" strokeWidth={5} />
          <circle cx={x + w * 0.45} cy={y + h * 0.55} r={6} fill={CORAL_D} stroke={INK} strokeWidth={1.5} />
          <path d={`M${x + w / 2} ${y + h - 26} v26`} stroke={INK} strokeWidth={6} />
        </g>
      );
    case "pku_campus:bike":
      return (
        <g>
          {[x + 38, x + w - 38].map((cx) => (
            <g key={cx}>
              <circle data-ink cx={cx} cy={y + h - 36} r={34} fill="none" stroke={INK} strokeWidth={5} />
              <circle cx={cx} cy={y + h - 36} r={4} fill={INK} />
            </g>
          ))}
          <path data-ink d={`M${x + 38} ${y + h - 36} L${x + 86} ${y + h - 80} L${x + w - 60} ${y + h - 80} L${x + w - 38} ${y + h - 36} M${x + 86} ${y + h - 80} L${x + 100} ${y + h - 36} L${x + w - 60} ${y + h - 80}`} stroke="#DF9F76" strokeWidth={7} fill="none" strokeLinejoin="round" />
          <path d={`M${x + 80} ${y + h - 92} h22 M${x + w - 62} ${y + h - 80} l-8 -30 h24`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <rect data-ink x={x + w - 58} y={y + 4} width={44} height={30} fill="#D9E6F2" stroke={INK} strokeWidth={2} />
        </g>
      );
    case "pku_campus:desk":
      return (
        <g>
          <rect data-ink x={x} y={y + 28} width={w} height={h - 28} fill={CORAL} stroke={INK} strokeWidth={2} />
          <rect x={x + 8} y={y + 40} width={w - 16} height={26} fill="#FFFFFF" />
          <T x={x + w / 2} y={y + 59} s={16} c={CORAL_D}>新生咨询台</T>
          <rect data-ink x={x - 6} y={y + 18} width={w + 12} height={12} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
          <rect x={x + 30} y={y} width={60} height={18} fill="#BCDDEE" stroke={INK} strokeWidth={1.5} />
          <rect x={x + 110} y={y + 4} width={40} height={14} fill="#FCF6DA" stroke={INK} strokeWidth={1.5} />
          <circle cx={x + w - 50} cy={y + 8} r={10} fill="#F0D88A" stroke={INK} strokeWidth={1.5} />
        </g>
      );
    case "pku_campus:handbook":
      return (
        <g>
          <rect data-ink x={x + 10} y={y + h - 54} width={w - 20} height={54} fill="#E8E0D6" stroke={INK} strokeWidth={2} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect data-ink x={x + 18 + i * 4} y={y + 6 + i * 16} width={w - 44} height={h - 70} fill={i === 2 ? "#82AEC3" : "#A4C5D4"} stroke={INK} strokeWidth={1.8} />
            </g>
          ))}
          <T x={x + w / 2 + 4} y={y + 64} s={12} c="#FFFFFF">留学生手册</T>
          <T x={x + w / 2 + 4} y={y + 82} s={10} c="#FFFFFF" w={500}>Handbook</T>
        </g>
      );
    case "pku_guestroom:laptop":
      return <Laptop x={x} y={y} w={w} h={h} listing />;
    case "pku_guestroom:lamp":
    case "pku_legal:lamp":
      return <Lamp x={x} y={y} w={w} h={h} />;
    case "pku_guestroom:phone":
      return (
        <g>
          <rect data-ink x={x + w * 0.1} y={y} width={w * 0.8} height={h} rx={w * 0.14} fill="#2F3440" stroke={INK} strokeWidth={2} />
          <rect x={x + w * 0.18} y={y + h * 0.1} width={w * 0.64} height={h * 0.78} rx={3} fill={TINT} />
          {[0, 1, 2].map((i) => <rect key={i} x={x + w * (i % 2 ? 0.3 : 0.24)} y={y + h * (0.16 + i * 0.22)} width={w * 0.46} height={h * 0.14} rx={3} fill={i % 2 ? CORAL : "#FFFFFF"} stroke={INK} strokeWidth={1} />)}
        </g>
      );
    case "pku_guestroom:suitcase":
      return (
        <g>
          <path d={`M${x + w / 2 - 26} ${y + 30} v-26 h52 v26`} stroke={INK} strokeWidth={6} fill="none" />
          <rect data-ink x={x + 10} y={y + 30} width={w - 20} height={h - 52} rx={14} fill="#F8AAAA" stroke={INK} strokeWidth={2} />
          {[0.3, 0.55, 0.8].map((k2) => <path key={k2} d={`M${x + 10 + (w - 20) * k2} ${y + 40} v${h - 72}`} stroke="#E28D8D" strokeWidth={4} />)}
          <rect x={x + 30} y={y + 80} width={46} height={30} fill="#FFFFFF" stroke={INK} strokeWidth={1.4} transform={`rotate(-8 ${x + 53} ${y + 95})`} />
          {[x + 30, x + w - 30].map((cx) => <circle key={cx} cx={cx} cy={y + h - 12} r={10} fill={INK} />)}
        </g>
      );
    case "pku_guestroom:card":
      return (
        <g>
          {/* lying on top of the suitcase */}
          <rect data-ink x={x} y={y} width={w} height={h} rx={4} fill="#CD6560" stroke={INK} strokeWidth={2} transform={`rotate(-4 ${x + w / 2} ${y + h / 2})`} />
          <rect x={x + 6} y={y + 6} width={h * 0.55} height={h - 12} fill="#F7ECDE" stroke={INK} strokeWidth={1} />
          <T x={x + w * 0.62} y={y + h * 0.62} s={13} c="#FFFFFF">校园卡</T>
        </g>
      );
    case "pku_guestroom:notes":
      return (
        <g>
          <rect data-ink x={x + 6} y={y + 10} width={w - 12} height={h - 20} fill="#FCF6DA" stroke={INK} strokeWidth={2} transform={`rotate(-3 ${x + w / 2} ${y + h / 2})`} />
          <T x={x + w / 2 - 6} y={y + h / 2 + 4} s={11} a="middle">预算 ¥4000 · 近地铁</T>
          <path d={`M${x + w - 16} ${y + 8} l10 ${h - 16}`} stroke="#5977C3" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case "pku_weigongcun:ac":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h - 14} rx={12} fill="#FCFCFB" stroke={INK} strokeWidth={2} />
          <path d={`M${x + 16} ${y + h - 30} h${w - 32}`} stroke="#D6D6D4" strokeWidth={6} />
          <rect x={x + w - 46} y={y + 14} width={30} height={10} fill="#A5EFBB" stroke={INK} strokeWidth={1} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${x + 50 + i * 60} ${y + h - 8} q10 8 0 14`} stroke="#BCDDEE" strokeWidth={3} fill="none" />)}
        </g>
      );
    case "pku_weigongcun:receipt":
      return (
        <g>
          <path d={`M${x + w / 2} ${y} v10`} stroke={INK} strokeWidth={3} />
          <rect data-ink x={x + 6} y={y + 8} width={w - 12} height={h - 10} fill="#D2B996" stroke={INK} strokeWidth={2} />
          <rect x={x + 12} y={y + 14} width={w - 24} height={h - 22} fill={CREAM} stroke={INK} strokeWidth={1.2} />
          <T x={x + w / 2} y={y + 34} s={13}>收 据</T>
          <T x={x + w / 2} y={y + 54} s={11} w={500}>押金 ¥3600</T>
          <circle cx={x + w - 30} cy={y + h - 22} r={12} fill="none" stroke={CORAL_D} strokeWidth={2.5} />
        </g>
      );
    case "pku_weigongcun:keys":
    case "pku_studio:keys":
      return (
        <g>
          <rect data-ink x={x + 6} y={y + 6} width={w - 12} height={16} fill="#C5A889" stroke={INK} strokeWidth={1.8} />
          {[x + w * 0.32, x + w * 0.68].map((kx, i) => (
            <g key={kx}>
              <path d={`M${kx} ${y + 22} v8`} stroke={INK} strokeWidth={3} />
              <Key x={kx} y={y + 40} c={i ? "#D8DBDD" : "#E1C37B"} />
            </g>
          ))}
        </g>
      );
    case "pku_weigongcun:radiator":
    case "pku_studio:radiator":
      return <Radiator x={x} y={y} w={w} h={h} />;
    case "pku_weigongcun:desk":
      return (
        <g>
          <Desk x={x} y={y} w={w} h={h} />
          <rect x={x + w * 0.55} y={y - 30} width={70} height={30} fill="#EAE1D1" stroke={INK} strokeWidth={1.5} />
        </g>
      );
    case "pku_studio:desk":
      return <Desk x={x} y={y} w={w} h={h} scratches />;
    case "pku_weigongcun:router":
      return (
        <g>
          <path d={`M${x + 30} ${y + 20} l-10 -18 M${x + w - 30} ${y + 20} l10 -18`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <rect data-ink x={x + 10} y={y + 18} width={w - 20} height={h - 22} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={x + 30 + i * 18} cy={y + h - 14} r={3.5} fill={i < 3 ? "#80CB9E" : "#D6D6D4"} />)}
        </g>
      );
    case "pku_weigongcun:washer":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} rx={0} fill="#F9F9F8" stroke={INK} strokeWidth={2} />
          <rect x={x} y={y} width={w} height={30} fill="#EBECEC" stroke={INK} strokeWidth={1.5} />
          <circle cx={x + w - 24} cy={y + 15} r={8} fill="#D6D6D4" stroke={INK} strokeWidth={1.2} />
          <circle data-ink cx={x + w / 2} cy={y + h * 0.58} r={w * 0.32} fill="#D2E7F3" stroke={INK} strokeWidth={3} />
          <circle cx={x + w / 2} cy={y + h * 0.58} r={w * 0.22} fill="#BBD9E9" />
          <path d={`M${x + w * 0.35} ${y + h * 0.6} q${w * 0.15} -14 ${w * 0.3} 0`} stroke="#FFFFFF" strokeWidth={3} fill="none" />
        </g>
      );
    case "pku_shared:fridge":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} rx={10} fill="#EFF4F6" stroke={INK} strokeWidth={2} />
          <path d={`M${x} ${y + h * 0.36} h${w}`} stroke={INK} strokeWidth={2} />
          <rect x={x + w - 22} y={y + 30} width={8} height={50} rx={4} fill="#C0C7CB" />
          <rect x={x + w - 22} y={y + h * 0.42} width={8} height={70} rx={4} fill="#C0C7CB" />
          <rect x={x + 16} y={y + h * 0.48} width={44} height={36} fill="#FCF6DA" stroke={INK} strokeWidth={1} transform={`rotate(-5 ${x + 38} ${y + h * 0.52})`} />
          <circle cx={x + 38} cy={y + h * 0.48} r={4} fill={CORAL_D} />
        </g>
      );
    case "pku_shared:meter":
    case "pku_studio:meter":
      return <Meter x={x} y={y} w={w} h={h} />;
    case "pku_shared:rota":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} fill={CREAM} stroke={INK} strokeWidth={2} />
          <rect x={x} y={y} width={w} height={26} fill={PEACH} stroke={INK} strokeWidth={1.5} />
          <T x={x + w / 2} y={y + 19} s={14}>值日表</T>
          {["小林", "小陈", "安娜", "小林"].map((n, i) => (
            <g key={i}>
              <T x={x + 14} y={y + 50 + i * 28} s={11} a="start" w={500}>{`第${i + 1}周`}</T>
              <T x={x + w - 14} y={y + 50 + i * 28} s={12} a="end">{n}</T>
              <path d={`M${x + 8} ${y + 58 + i * 28} h${w - 16}`} stroke="#EAE5DF" strokeWidth={1.5} />
            </g>
          ))}
        </g>
      );
    case "pku_shared:agreement":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} fill="#D2B996" stroke={INK} strokeWidth={2} />
          <Paper x={x + 14} y={y + 10} w={w * 0.55} h={h - 20} title="合租协议" lines={5} />
          <rect x={x + w * 0.66} y={y + 18} width={w * 0.26} height={44} fill="#FCF6DA" stroke={INK} strokeWidth={1.2} transform={`rotate(6 ${x + w * 0.79} ${y + 40})`} />
          <circle cx={x + 22} cy={y + 14} r={4} fill={CORAL_D} />
        </g>
      );
    case "pku_shared:stove":
      return (
        <g>
          <rect data-ink x={x} y={y + h - 30} width={w} height={30} fill="#3B3F46" stroke={INK} strokeWidth={2} />
          {[x + w * 0.28, x + w * 0.72].map((cx) => <ellipse key={cx} cx={cx} cy={y + h - 22} rx={28} ry={6} fill="#838891" stroke="#1F2126" strokeWidth={2} />)}
          <path data-ink d={`M${x + w * 0.12} ${y + h - 40} h${w * 0.36} v-34 q0 -14 -14 -14 h${-w * 0.36 + 28} q-14 0 -14 14z`} fill="#D7DADD" stroke={INK} strokeWidth={2} />
          <path d={`M${x + w * 0.48} ${y + h - 64} h40`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path data-ink d={`M${x + w * 0.58} ${y + h - 40} q0 -46 36 -46 q36 0 36 46z`} fill={CORAL} stroke={INK} strokeWidth={2} />
          <path d={`M${x + w * 0.3} ${y + 6} q-8 12 0 24 M${x + w * 0.38} ${y + 2} q-8 12 0 24`} stroke="#D7D7D7" strokeWidth={3} fill="none" />
        </g>
      );
    case "pku_shared:sink":
      return (
        <g>
          <path d={`M${x + w / 2 + 20} ${y + 10} v30 q0 10 -14 10 h-10`} stroke="#B5BBBF" strokeWidth={7} fill="none" strokeLinecap="round" />
          <rect data-ink x={x + 6} y={y + h - 54} width={w - 12} height={50} fill="#E4E9EC" stroke={INK} strokeWidth={2} />
          {[0, 1, 2, 3].map((i) => <ellipse data-ink key={i} cx={x + 40 + (i % 2) * 14} cy={y + h - 60 - i * 9} rx={28} ry={7} fill={i % 2 ? "#FFFFFF" : "#F3EFE9"} stroke={INK} strokeWidth={1.6} />)}
          <ellipse cx={x + w - 40} cy={y + h - 58} rx={20} ry={10} fill="#F3EAD8" stroke={INK} strokeWidth={1.5} />
          <path d={`M${x + w - 54} ${y + h - 70} l-10 -30 M${x + w - 46} ${y + h - 70} l-4 -32`} stroke="#B38C6B" strokeWidth={3} />
        </g>
      );
    case "pku_shared:sofa":
      return (
        <g>
          <rect data-ink x={x + 10} y={y + 10} width={w - 20} height={70} rx={14} fill="#A4C5D4" stroke={INK} strokeWidth={2} />
          <rect data-ink x={x} y={y + 60} width={w} height={60} rx={14} fill="#95B9CA" stroke={INK} strokeWidth={2} />
          <rect x={x + 30} y={y + 30} width={50} height={40} rx={8} fill={PEACH} stroke={INK} strokeWidth={1.5} transform={`rotate(-10 ${x + 55} ${y + 50})`} />
          {[x + 20, x + w - 20].map((lx) => <rect key={lx} x={lx - 5} y={y + 120} width={10} height={h - 120} fill={INK} />)}
        </g>
      );
    case "pku_agency:screen":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} fill="#2F3440" stroke={INK} strokeWidth={2} />
          <rect x={x + 8} y={y + 8} width={w - 16} height={26} fill={CORAL} />
          <T x={x + 18} y={y + 26} s={14} c="#FFFFFF" a="start">今日房源 · 中关村 / 五道口</T>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={x + 12 + (i % 2) * ((w - 24) / 2)} y={y + 42 + Math.floor(i / 2) * 76} width={(w - 36) / 2} height={68} fill={CREAM} />
              <rect x={x + 18 + (i % 2) * ((w - 24) / 2)} y={y + 48 + Math.floor(i / 2) * 76} width={50} height={36} fill={["#D9E6F2", "#F6E3CE", "#E0ECD8", "#EDE1F2"][i]} />
              <T x={x + 6 + (i % 2) * ((w - 24) / 2) + (w - 36) / 2} y={y + 102 + Math.floor(i / 2) * 76} s={13} c={CORAL_D} a="end">¥{[4600, 4900, 3700, 4100][i]}</T>
            </g>
          ))}
        </g>
      );
    case "pku_agency:metro":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
          <T x={x + w / 2} y={y + 20} s={13}>地铁线路图（示意）</T>
          <path d={`M${x + 40} ${y + 34} V${y + h - 14}`} stroke="#5AC7BC" strokeWidth={6} />
          <path d={`M${x + 14} ${y + 80} H${x + w - 14}`} stroke="#3BBEEF" strokeWidth={6} />
          <path d={`M${x + 100} ${y + 34} Q${x + 160} ${y + 60} ${x + w - 20} ${y + 40}`} stroke="#EBCC71" strokeWidth={6} fill="none" />
          {[[40, 80, "海淀黄庄"], [40, 130, "魏公村"], [120, 80, "知春路"], [150, 50, "五道口"]].map(([dx, dy, n]) => (
            <g key={n as string}>
              <circle cx={x + (dx as number)} cy={y + (dy as number)} r={6} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
              <T x={x + (dx as number) + 10} y={y + (dy as number) + 18} s={10} a="start" w={500}>{n}</T>
            </g>
          ))}
          <T x={x + w - 12} y={y + h - 10} s={10} a="end" w={500}>4号线 · 10号线 · 13号线</T>
        </g>
      );
    case "pku_agency:photo":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} fill="#EAE1D1" stroke={INK} strokeWidth={2} />
          <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill="#F8F3ED" />
          <rect x={x + 18} y={y + 20} width={60} height={48} fill="#DEEDF5" stroke={INK} strokeWidth={1} />
          <rect x={x + 18} y={y + 80} width={w - 36} height={30} fill="#BCDDEE" stroke={INK} strokeWidth={1} />
          <rect x={x + 92} y={y + 40} width={46} height={40} fill={PEACH} stroke={INK} strokeWidth={1} />
        </g>
      );
    case "pku_agency:contract":
    case "pku_legal:contract":
      return <Contract x={x} y={y} w={w} h={h} />;
    case "pku_agency:calc":
      return (
        <g>
          <rect data-ink x={x + 10} y={y + 4} width={w - 20} height={h - 8} rx={8} fill="#3B3F46" stroke={INK} strokeWidth={2} />
          <rect x={x + 18} y={y + 12} width={w - 36} height={22} fill="#D7ECD9" />
          <T x={x + w - 22} y={y + 28} s={13} a="end" w={600}>4600</T>
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={x + 18 + (i % 3) * ((w - 36) / 3)} y={y + 42 + Math.floor(i / 3) * 14} width={(w - 36) / 3 - 4} height={10} rx={2} fill={i === 11 ? CORAL : "#D7DADD"} />)}
        </g>
      );
    case "pku_agency:computer":
      return (
        <g>
          <rect data-ink x={x + 10} y={y} width={w - 20} height={h - 50} rx={6} fill="#2F3440" stroke={INK} strokeWidth={2} />
          <rect x={x + 18} y={y + 8} width={w - 36} height={h - 66} fill="#F3F5F8" />
          <rect x={x + 18} y={y + 8} width={w - 36} height={18} fill={CORAL} />
          <Lines x={x + 28} y={y + 36} w={w - 60} n={5} gap={14} c="#CCD3DA" />
          <path d={`M${x + w / 2} ${y + h - 50} v26`} stroke={INK} strokeWidth={10} />
          <rect data-ink x={x + w / 2 - 40} y={y + h - 26} width={80} height={10} fill="#ACB0B4" stroke={INK} strokeWidth={1.5} />
        </g>
      );
    case "pku_agency:card":
      return (
        <g>
          <rect x={x + 18} y={y + 14} width={w - 30} height={h - 22} fill="#FFFFFF" stroke={INK} strokeWidth={1.2} transform={`rotate(6 ${x + w / 2} ${y + h / 2})`} />
          <rect data-ink x={x + 8} y={y + 8} width={w - 30} height={h - 22} fill="#FFFFFF" stroke={INK} strokeWidth={1.8} />
          <rect x={x + 8} y={y + 8} width={10} height={h - 22} fill={CORAL} />
          <T x={x + 30} y={y + 30} s={13} a="start">张 · 置业顾问</T>
          <Lines x={x + 30} y={y + 38} w={w - 80} n={2} gap={9} />
        </g>
      );
    case "pku_studio:bed":
      return (
        <g>
          <rect data-ink x={x} y={y + 10} width={34} height={h - 10} fill="#C5A889" stroke={INK} strokeWidth={2} />
          <rect data-ink x={x + 20} y={y + 44} width={w - 20} height={56} fill="#F9F7F3" stroke={INK} strokeWidth={2} />
          <rect data-ink x={x + 90} y={y + 38} width={w - 90} height={62} rx={8} fill="#D9E6F2" stroke={INK} strokeWidth={2} />
          <rect x={x + 34} y={y + 28} width={56} height={26} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={1.5} />
          <rect x={x + 20} y={y + 100} width={w - 20} height={h - 100} fill="#C5A889" stroke={INK} strokeWidth={2} />
        </g>
      );
    case "pku_studio:door":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} fill="#DFCBB0" stroke={INK} strokeWidth={3} />
          <rect x={x + 18} y={y + 20} width={w - 36} height={h * 0.38} fill="#D6BFA3" stroke={INK} strokeWidth={1.5} />
          <rect x={x + 18} y={y + h * 0.48} width={w - 36} height={h * 0.45} fill="#D6BFA3" stroke={INK} strokeWidth={1.5} />
          <circle cx={x + w - 24} cy={y + h * 0.5} r={8} fill="#D0B983" stroke={INK} strokeWidth={1.5} />
          <rect x={x + w / 2 - 30} y={y + 40} width={60} height={22} fill="#FFFFFF" stroke={INK} strokeWidth={1} />
          <T x={x + w / 2} y={y + 56} s={12}>502</T>
        </g>
      );
    case "pku_property:pipe":
      return (
        <g>
          <rect data-ink x={x} y={y + 6} width={w} height={18} fill="#D2D6D3" stroke={INK} strokeWidth={2} />
          <rect data-ink x={x} y={y + 30} width={w} height={18} fill="#C0887E" stroke={INK} strokeWidth={2} />
          {[0.15, 0.45, 0.75].map((k2) => <rect key={k2} x={x + w * k2} y={y} width={16} height={54} fill="#ACB0B4" stroke={INK} strokeWidth={1.5} />)}
        </g>
      );
    case "pku_property:boiler":
      return (
        <g>
          <rect data-ink x={x + 20} y={y + 20} width={w - 40} height={h - 40} rx={30} fill="#B9C4C9" stroke={INK} strokeWidth={2} />
          <rect x={x + 40} y={y + 60} width={w - 80} height={70} fill="#A1ABB0" stroke={INK} strokeWidth={1.5} />
          <circle cx={x + w / 2} cy={y + 180} r={30} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
          <path d={`M${x + w / 2} ${y + 180} l18 -14`} stroke={CORAL_D} strokeWidth={4} />
          <rect x={x + w / 2 - 30} y={y + 230} width={60} height={30} fill="#3B3F46" />
          <rect x={x + w / 2 - 22} y={y + 238} width={44} height={14} fill="#F5B683" opacity={0.8} />
          <rect x={x + w / 2 - 10} y={y} width={20} height={24} fill="#ACB0B4" stroke={INK} strokeWidth={1.5} />
        </g>
      );
    case "pku_property:thermo":
      return (
        <g>
          <rect data-ink x={x + 10} y={y} width={w - 20} height={h} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
          <rect x={x + w / 2 - 6} y={y + 16} width={12} height={h - 50} rx={6} fill="#EEE" stroke={INK} strokeWidth={1.2} />
          <rect x={x + w / 2 - 4} y={y + h - 80} width={8} height={46} fill={CORAL_D} />
          <circle data-ink cx={x + w / 2} cy={y + h - 26} r={12} fill={CORAL_D} stroke={INK} strokeWidth={1.5} />
          <T x={x + w - 14} y={y + h - 72} s={11} a="end" w={600}>14°</T>
        </g>
      );
    case "pku_property:notice":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
          <rect x={x} y={y} width={w} height={30} fill={CORAL_D} />
          <T x={x + w / 2} y={y + 21} s={15} c="#FFFFFF">供暖通知</T>
          <T x={x + w / 2} y={y + 54} s={12} w={600}>11月15日—3月15日</T>
          <Lines x={x + 14} y={y + 66} w={w - 28} n={6} gap={12} />
        </g>
      );
    case "pku_property:keybox":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} fill="#ACB0B4" stroke={INK} strokeWidth={2} />
          <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill="#EFF2F4" />
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i}>
              <circle cx={x + 30 + (i % 4) * ((w - 60) / 3)} cy={y + 34 + Math.floor(i / 4) * 46} r={4} fill={INK} />
              {i % 3 !== 1 && <Key x={x + 30 + (i % 4) * ((w - 60) / 3)} y={y + 48 + Math.floor(i / 4) * 46} c={i % 2 ? "#D8DBDD" : "#E1C37B"} />}
            </g>
          ))}
        </g>
      );
    case "pku_property:form":
      return <Paper x={x + 10} y={y + 6} w={w - 20} h={h - 12} title="报修单" lines={5} tilt={-3} />;
    case "pku_property:register":
      return <Paper x={x + 8} y={y + 4} w={w - 16} h={h - 8} title="临时住宿登记表" lines={5} tilt={2} stamp />;
    case "pku_legal:shelf":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} fill="#AB815D" stroke={INK} strokeWidth={2} />
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <rect x={x + 8} y={y + 8 + r * ((h - 16) / 4)} width={w - 16} height={(h - 16) / 4 - 8} fill="#5E412A" />
              {Array.from({ length: 9 }, (_, i) => (
                <rect key={i} x={x + 14 + i * ((w - 30) / 9)} y={y + 18 + r * ((h - 16) / 4) + (i % 3) * 4} width={(w - 30) / 9 - 3} height={(h - 16) / 4 - 28 - (i % 3) * 4} fill={["#CD6560", "#5977C3", "#E5C282", "#60AC99", "#F3EAD8"][(i + r) % 5]} stroke={INK} strokeWidth={1} />
              ))}
            </g>
          ))}
        </g>
      );
    case "pku_legal:sign":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} fill="#5977C3" stroke={INK} strokeWidth={2} />
          <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} fill="none" stroke="#E5C282" strokeWidth={2} />
          <T x={x + w / 2} y={y + 50} s={28} c="#FFFFFF">法律援助</T>
          <T x={x + w / 2} y={y + 80} s={13} c="#E5C282" w={500}>免费咨询 · 学生优先</T>
        </g>
      );
    case "pku_legal:book":
      return (
        <g>
          <rect data-ink x={x + 8} y={y + h - 34} width={w - 16} height={30} fill="#CD6560" stroke={INK} strokeWidth={2} />
          <rect data-ink x={x + 14} y={y + h - 62} width={w - 28} height={28} fill="#5977C3" stroke={INK} strokeWidth={2} />
          <rect data-ink x={x + 4} y={y + 10} width={w - 8} height={h - 72} fill="#F3EAD8" stroke={INK} strokeWidth={2} />
          <path d={`M${x + w / 2} ${y + 10} v${h - 72}`} stroke={INK} strokeWidth={1.5} />
          <Lines x={x + 12} y={y + 22} w={w / 2 - 18} n={3} gap={10} />
          <Lines x={x + w / 2 + 6} y={y + 22} w={w / 2 - 18} n={3} gap={10} />
        </g>
      );
    case "pku_legal:form":
      return <Paper x={x + 8} y={y + 6} w={w - 16} h={h - 12} title="咨询登记表" lines={5} tilt={-2} />;
    case "pku_forum:screen":
      return (
        <g>
          <rect data-ink x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
          <rect x={x + 12} y={y + 12} width={w - 24} height={36} fill={CORAL} />
          <T x={x + w / 2} y={y + 37} s={20} c="#FFFFFF">留学生租房论坛</T>
          <T x={x + 24} y={y + 80} s={15} a="start">① 核实房源</T>
          <T x={x + 24} y={y + 110} s={15} a="start">② 看清合同</T>
          <T x={x + 24} y={y + 140} s={15} a="start">③ 入住拍照</T>
          <T x={x + 24} y={y + 170} s={15} a="start">④ 24小时内住宿登记</T>
          {[60, 100, 140].map((bh, i) => <rect key={i} x={x + w - 140 + i * 40} y={y + h - 20 - bh} width={28} height={bh} fill={[PEACH, CORAL, CORAL_D][i]} stroke={INK} strokeWidth={1.2} />)}
        </g>
      );
    case "pku_forum:poster":
      return <Paper x={x + 6} y={y + 4} w={w - 12} h={h - 8} title="住宿登记" lines={9} stamp />;
    case "pku_forum:mic":
      return (
        <g>
          <path d={`M${x + w / 2} ${y + h - 4} l${-18} -24`} stroke={INK} strokeWidth={4} />
          <rect data-ink x={x + w / 2 - 34} y={y + 14} width={22} height={34} rx={11} fill="#3B3F46" stroke={INK} strokeWidth={2} transform={`rotate(-30 ${x + w / 2 - 23} ${y + 31})`} />
        </g>
      );
    case "pku_forum:podium":
      return (
        <g>
          <path data-ink d={`M${x} ${y} h${w} l-14 ${h} h${-w + 28}z`} fill="#B48368" stroke={INK} strokeWidth={2} />
          <rect data-ink x={x - 6} y={y - 4} width={w + 12} height={16} fill="#BB927A" stroke={INK} strokeWidth={2} />
          <rect x={x + 26} y={y + 50} width={w - 52} height={60} fill={CORAL_D} stroke={INK} strokeWidth={1.5} />
          <T x={x + w / 2} y={y + 88} s={16} c="#FFFFFF">租房论坛</T>
        </g>
      );
    case "pku_forum:guide":
      return (
        <g>
          <rect data-ink x={x + 20} y={y + h - 30} width={w - 40} height={30} fill="#BB927A" stroke={INK} strokeWidth={2} />
          {[0, 1].map((i) => (
            <g key={i} transform={`rotate(${i ? 6 : -4} ${x + w / 2} ${y + h / 2})`}>
              <rect data-ink x={x + 16 + i * 30} y={y + 6} width={w * 0.6} height={h - 40} fill={i ? "#A4C5D4" : CORAL} stroke={INK} strokeWidth={2} />
              {!i && (
                <>
                  <T x={x + 16 + w * 0.3} y={y + 40} s={15} c="#FFFFFF">租房指南</T>
                  <T x={x + 16 + w * 0.3} y={y + 60} s={10} c="#FFFFFF" w={500}>中文 · English</T>
                </>
              )}
            </g>
          ))}
        </g>
      );
    case "pku_forum:box":
      return (
        <g>
          <rect data-ink x={x + 10} y={y + 20} width={w - 20} height={h - 20} fill="#60AC99" stroke={INK} strokeWidth={2} />
          <rect x={x + w / 2 - 30} y={y + 32} width={60} height={8} fill={INK} />
          <rect x={x + 22} y={y + 54} width={w - 44} height={30} fill="#FFFFFF" stroke={INK} strokeWidth={1.2} />
          <T x={x + w / 2} y={y + 75} s={15}>意见箱</T>
          <rect x={x + w / 2 - 20} y={y + 4} width={36} height={26} fill="#FCF6DA" stroke={INK} strokeWidth={1.2} transform={`rotate(-12 ${x + w / 2} ${y + 17})`} />
        </g>
      );
    default:
      return <rect x={x} y={y} width={w} height={h} fill={TINT} stroke={INK} strokeWidth={1.5} />;
  }
}

/* ------------------------------------------------------------------ characters */

type Hair = "fringe" | "bob_perm" | "slick" | "messy" | "long_pony" | "crop" | "grey_short" | "low_bun" | "side_long" | GaiaHairStyle;

interface Look {
  skin: string;
  shade: string;
  hair: string;
  style: Hair;
  /** Headband / hair-tie colour for the shared styles. */
  hairAccent?: string;
  lips: string;
  sleeve: string;
  edge: string;
  shirt: string;
  jacket?: string;
  hood?: boolean;
  vest?: string;
  tie?: string;
  glasses?: boolean;
  lines?: boolean;
  scarf?: string;
  badge?: string;
  iris?: string;
  prop?: FigureProp;
  /** A garment from the shared wardrobe (replaces shirt/jacket). */
  garment?: Garment;
}

/** Nine original characters (no likeness of anyone in the reference images). */
const LOOKS: Record<string, Look> = {
  // 小王 senior student: textured crop, round glasses, sage hoodie over a white tee
  pku_wang: { skin: "#F2C9A8", shade: "#DCA882", hair: "#22202A", style: "textured_crop", lips: "#C0675E", sleeve: "#8FB59A", edge: "#5E8A6B", shirt: "#FFFFFF", jacket: "#8FB59A", hood: true, glasses: true, garment: { kind: "hoodie", color: "#8FB59A", edge: "#5E8A6B" } },
  // 李阿姨 landlord: tight dark perm, plum cardigan, pearl studs
  pku_li: { skin: "#EDBE98", shade: "#D49F78", hair: "#3A2A2A", style: "granny_perm", lips: "#B8434F", sleeve: "#8C4A6B", edge: "#62304A", shirt: "#F7EFE6", jacket: "#8C4A6B", lines: true, prop: "receipt", garment: { kind: "cardigan", color: "#8C4A6B", edge: "#62304A", inner: "#F7EFE6", motif: "flowers", accent: "#F4C2D0" } },
  // 张先生 agent: quiff, navy suit, coral tie, name badge, folder
  pku_zhang: { skin: "#EBB894", shade: "#CF9870", hair: "#1E1C22", style: "quiff", lips: "#AD5F50", sleeve: "#24324F", edge: "#141C30", shirt: "#F2F4F7", jacket: "#24324F", tie: CORAL_D, badge: "张", prop: "folder", garment: { kind: "blazer", color: "#24324F", edge: "#141C30", inner: "#F2F4F7", tie: CORAL_D, accent: CORAL } },
  // 小陈 roommate: curtain fringe, mustard sweatshirt
  pku_chen: { skin: "#E9B48C", shade: "#CC946C", hair: "#1A1716", style: "curtain", lips: "#B66A5A", sleeve: "#E2A93B", edge: "#A9781E", shirt: "#E2A93B", garment: { kind: "streetwear", color: "#3A3640", edge: "#24212A", layer: "#E2A93B", accent: "#FFFFFF" } },
  // 安娜 friend: long straight hair, blunt fringe and a high ponytail, coral knit, light eyes
  pku_anna: { skin: "#F6D6C2", shade: "#E3B49A", hair: "#8A5A3C", style: "blunt_pony", hairAccent: CORAL_D, lips: "#D45C66", sleeve: CORAL, edge: "#C95C5C", shirt: TINT, jacket: CORAL, iris: "#4E7A5A", garment: { kind: "knit_sweater", color: CORAL, edge: "#C95C5C", motif: "flowers", accent: "#FFFFFF" } },
  // 物业经理: receding grey hair swept back, teal work jacket with badge, tablet
  pku_wuye: { skin: "#E3AE85", shade: "#C88F66", hair: "#55504E", style: "receding", lips: "#A85A4E", sleeve: "#2F7A78", edge: "#1E5654", shirt: "#E9EEF0", jacket: "#2F7A78", badge: "物业", lines: true, prop: "tablet" },
  // 刘叔叔 neighbour: tired, grey crew cut, brown cardigan over pyjamas
  pku_neighbor: { skin: "#E0A87E", shade: "#C48A62", hair: "#6A6460", style: "grey_crew", lips: "#A55A4E", sleeve: "#7A5A44", edge: "#56402F", shirt: "#B9D0E6", jacket: "#7A5A44", lines: true, garment: { kind: "cardigan", color: "#7A5A44", edge: "#56402F", inner: "#B9D0E6", neck: "collar" } },
  // 周老师 legal adviser: soft pixie cut, glasses, charcoal blazer, folder
  pku_legal: { skin: "#F2CBAE", shade: "#DDAB8A", hair: "#2B2120", style: "pixie", lips: "#B8434F", sleeve: "#3E4048", edge: "#25272D", shirt: "#FFFFFF", jacket: "#3E4048", glasses: true, prop: "folder", garment: { kind: "blazer", color: "#3E4048", edge: "#25272D", inner: "#F2EDE4", neck: "turtle" } },
  // 孙老师 coordinator: wavy half ponytail, coral-red lanyard, cream blazer, tablet
  pku_office: { skin: "#F4CDB2", shade: "#E0AE8E", hair: "#2B211F", style: "wavy_half", hairAccent: CORAL_D, lips: "#D45C66", sleeve: "#F3E3CC", edge: "#C9B08E", shirt: "#FFFFFF", jacket: "#F3E3CC", badge: "迎新", scarf: CORAL_D, prop: "tablet", garment: { kind: "blazer", color: "#F3E3CC", edge: "#C9B08E", inner: "#FFFFFF", neck: "crew", pattern: "check" } },
};

const TORSO = "M66 640 L84 388 Q94 338 150 324 L250 324 Q306 338 316 388 L334 640z";

function HairBack({ l }: { l: Look }) {
  const c = l.hair;
  if (isGaiaHairStyle(l.style)) return <SharedHairBack style={l.style} color={c} accent={l.hairAccent} />;
  switch (l.style) {
    case "bob_perm":
      return <path d="M104 176 Q96 86 200 80 Q304 86 296 176 Q312 230 288 262 Q270 280 250 266 L150 266 Q130 280 112 262 Q88 230 104 176z" fill={c} />;
    case "long_pony":
      return <path d="M248 96 Q340 120 330 250 Q320 330 280 380 Q300 300 268 220z" fill={c} />;
    case "low_bun":
      return <circle cx={200} cy={270} r={34} fill={c} />;
    case "side_long":
      return <path d="M106 170 Q100 80 200 78 Q300 80 296 170 L310 400 Q270 410 250 380 L150 380 Q128 412 92 396z" fill={c} />;
    default:
      return null;
  }
}

function HairFront({ l }: { l: Look }) {
  const c = l.hair;
  if (isGaiaHairStyle(l.style)) return <SharedHairFront style={l.style} color={c} accent={l.hairAccent} />;
  const shine = <HairShine opacity={0.2} />;
  switch (l.style) {
    case "messy":
      // anime-style fringe: pointed locks over the brow
      return (
        <g>
          <path d="M116 172 Q104 84 200 80 Q298 84 286 172 L270 132 L258 160 L242 122 L222 156 L206 118 L186 154 L170 120 L152 156 L140 126z" fill={c} />
          <path d="M150 90 l-12 -18 l22 10 M210 82 l6 -20 l10 22" fill={c} stroke={c} strokeWidth={6} strokeLinejoin="round" />
          {shine}
        </g>
      );
    case "bob_perm":
      return (
        <g>
          <path d="M112 176 Q108 92 200 88 Q292 92 288 176 Q276 130 236 124 Q196 146 150 134 Q124 146 112 176z" fill={c} />
          {[130, 160, 190, 220, 250].map((x) => <circle key={x} cx={x} cy={112 + Math.abs(x - 190) * 0.2} r={16} fill={c} />)}
          {shine}
        </g>
      );
    case "slick":
      return (
        <g>
          <path d="M118 166 Q110 84 202 82 Q290 86 284 160 Q278 120 250 108 Q190 98 148 120 Q126 136 118 166z" fill={c} />
          <path d="M148 120 Q196 92 252 108" stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={4} fill="none" />
          {shine}
        </g>
      );
    case "crop":
      return (
        <g>
          <path d="M122 160 Q114 86 202 86 Q286 88 280 156 Q270 120 236 116 L220 132 L206 112 L188 130 L172 112 L156 132 Q132 132 122 160z" fill={c} />
          {shine}
        </g>
      );
    case "long_pony":
      return (
        <g>
          <path d="M114 176 Q106 86 200 82 Q294 86 286 176 L272 136 L256 164 L238 124 L214 158 L196 120 L176 158 L156 126 L136 160z" fill={c} />
          <circle cx={262} cy={96} r={10} fill={CORAL_D} stroke={INK} strokeWidth={1.5} />
          {shine}
        </g>
      );
    case "grey_short":
      return (
        <g>
          <path d="M122 162 Q116 90 202 88 Q284 92 278 158 Q268 118 242 112 Q190 104 152 124 Q130 136 122 162z" fill={c} />
          <path d="M126 156 q-4 -22 6 -36 M274 152 q4 -22 -6 -36" stroke="#A39D9A" strokeWidth={8} strokeLinecap="round" />
          <HairShine opacity={0.12} />
        </g>
      );
    case "low_bun":
      return (
        <g>
          <path d="M114 178 Q110 92 200 88 Q290 92 286 178 Q270 124 220 118 Q180 132 140 140 Q120 152 114 178z" fill={c} />
          {shine}
        </g>
      );
    case "side_long":
      return (
        <g>
          <path d="M112 182 Q108 90 200 86 Q292 90 288 176 Q262 118 200 120 Q160 150 112 182z" fill={c} />
          <path d="M112 182 Q100 260 120 320" stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" />
          {shine}
        </g>
      );
    default:
      return (
        <g>
          <path d="M116 172 Q110 90 200 86 Q290 90 284 172 Q272 124 226 116 Q180 128 140 132 Q122 144 116 172z" fill={c} />
          {shine}
        </g>
      );
  }
}

function Outfit({ l }: { l: Look }) {
  if (l.garment) {
    return (
      <g>
        <GarmentArt g={l.garment} />
        {l.scarf && <path d="M176 336 L196 430 M224 336 L204 430" stroke={l.scarf} strokeWidth={6} />}
        {l.badge && (
          <g>
            <rect x={226} y={410} width={58} height={26} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
            <text x={255} y={428} textAnchor="middle" fontSize={12} fontWeight={700} fill={CORAL_D} fontFamily="'Noto Sans SC',sans-serif">
              {l.badge}
            </text>
          </g>
        )}
      </g>
    );
  }
  return (
    <g>
      <path data-ink d={TORSO} fill={l.shirt} />
      <path d="M166 312 l34 30 l34 -30 l8 22 l-42 16 l-42 -16z" fill={l.shirt} stroke="#00000022" strokeWidth={2} />
      {l.tie && <path d="M192 338 l8 8 l8 -8 l-3 92 l-5 10 l-5 -10z" fill={l.tie} />}
      {l.jacket && (
        <>
          <path d="M84 390 Q94 338 150 324 L176 330 L196 470 L150 640 H70z M316 390 Q306 338 250 324 L224 330 L204 470 L250 640 H330z" fill={l.jacket} />
          <path d="M150 324 L176 330 L170 380 L196 470 M250 324 L224 330 L230 380 L204 470" stroke="#00000033" strokeWidth={3} fill="none" />
        </>
      )}
      {l.hood && <path d="M130 330 Q200 372 270 330 Q262 356 200 372 Q138 356 130 330z" fill={l.jacket} stroke={l.edge} strokeWidth={3} />}
      {l.hood && <path d="M184 372 v60 M216 372 v60" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" />}
      {l.scarf && <path d="M176 336 L196 430 M224 336 L204 430" stroke={l.scarf} strokeWidth={6} />}
      {l.badge && (
        <g>
          <rect x={226} y={410} width={58} height={26} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
          <text x={255} y={428} textAnchor="middle" fontSize={12} fontWeight={700} fill={CORAL_D} fontFamily="'Noto Sans SC',sans-serif">
            {l.badge}
          </text>
        </g>
      )}
      <BodyShade d={TORSO} />
      {!l.jacket && <Stitch d="M90 600 H310" color="#FFFFFF" opacity={0.3} />}
    </g>
  );
}

/** How an expression reads on the rig, plus an accent (?, sweat drop, …, 💢). */
function moodOf(e: NpcExpression, intro: boolean): { mood: FigureMood; tilt?: boolean; accent?: "question" | "sweat" | "dots" | "vein" | "spark" | "bang" } {
  switch (e) {
    case "happy_delighted":
      return { mood: "pleased", accent: "spark" };
    case "confused":
      return { mood: "thoughtful", accent: "question" };
    case "explaining":
      return { mood: "attentive" };
    case "surprised":
      return { mood: "attentive", accent: "bang" };
    case "strict":
      return { mood: "idle", accent: "vein" };
    case "apologetic":
      return { mood: "thoughtful", accent: "sweat" };
    case "skeptical":
      return { mood: "thoughtful", accent: "dots" };
    default:
      return { mood: intro ? "welcoming" : "idle" };
  }
}

function Accent({ kind }: { kind: ReturnType<typeof moodOf>["accent"] }) {
  if (!kind) return null;
  if (kind === "question")
    return (
      <g data-testid="npc-confused-bubble">
        <circle cx={318} cy={110} r={8} fill="#FFFFFF" stroke={INK} strokeWidth={1.5} />
        <circle cx={336} cy={80} r={12} fill="#FFFFFF" stroke={INK} strokeWidth={1.5} />
        <rect x={334} y={6} width={64} height={56} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />
        <text x={366} y={50} textAnchor="middle" fontSize={40} fontWeight={800} fill={CORAL_D} fontFamily="'Press Start 2P',monospace,system-ui">
          ?
        </text>
      </g>
    );
  if (kind === "sweat") return <path d="M292 120 q10 18 0 26 q-10 -8 0 -26z" fill="#9ED3EE" stroke={INK} strokeWidth={2} />;
  if (kind === "dots")
    return (
      <g>
        <rect x={300} y={40} width={84} height={40} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
        {[322, 342, 362].map((x) => <circle key={x} cx={x} cy={60} r={5} fill={INK} />)}
      </g>
    );
  if (kind === "vein") return <path d="M286 100 l14 0 l0 14 M304 96 l0 -14 l14 0 M300 118 l14 0 M318 104 l0 14" stroke={CORAL_D} strokeWidth={5} fill="none" strokeLinecap="round" />;
  if (kind === "bang")
    return (
      <text x={330} y={80} fontSize={54} fontWeight={900} fill={CORAL_D} stroke={INK} strokeWidth={2} fontFamily="system-ui">
        !
      </text>
    );
  return (
    <g className="npc-sparkle" fill="#FFD25A" stroke={INK} strokeWidth={1.2}>
      <path d="M70 104 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5 l12 -5z" />
      <path d="M336 84 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4z" />
    </g>
  );
}

/** One character in the shared 400 × 640 figure box. */
export function PkuPerson({ id, expression, intro = false }: { id: NpcId; expression: NpcExpression; intro?: boolean }) {
  const l = LOOKS[id] ?? LOOKS.pku_wang;
  const speaking = useNpcVoice((s) => s.speaking && (s.npcId === id || s.npcId === null));
  const m = moodOf(expression, intro);
  return (
    <g data-testid="npc-character" data-npc={id} data-state={speaking ? "speaking" : expression} data-mood={m.mood} data-expression={expression}>
      <RimGlow on={speaking} />
      <g className="npc-breathe">
        <BackHair mood={m.mood} speaking={speaking}>
          <HairBack l={l} />
        </BackHair>
        <Outfit l={l} />
        <Head mood={m.mood} speaking={speaking}>
          <Face seed={id} skin={l.skin} shade={l.shade} brow={l.style === "grey_short" || l.style === "receding" || l.style === "grey_crew" ? "#5A5250" : l.hair} lips={l.lips} mood={m.mood} speaking={speaking} lines={l.lines} iris={l.iris} hair={<HairFront l={l} />}>
            {l.glasses && (
              <g stroke="#3A3234" strokeWidth={4} fill="rgba(255,255,255,0.12)">
                <circle cx={166} cy={197} r={24} />
                <circle cx={234} cy={197} r={24} />
                <path d="M190 194 h20" fill="none" />
              </g>
            )}
            {expression === "strict" && <path d="M192 168 l-6 -10 M208 168 l6 -10" stroke="#5A3A30" strokeWidth={3} strokeLinecap="round" />}
          </Face>
        </Head>
        <Pose mood={m.mood} sleeve={l.sleeve} skin={l.skin} shade={l.shade} outline={l.edge} prop={l.prop} />
      </g>
      <Accent kind={m.accent} />
    </g>
  );
}
