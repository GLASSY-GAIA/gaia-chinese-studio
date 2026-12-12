"use client";
import type { ReactNode } from "react";
import type { NpcId, RetailBackgroundId } from "@/types/story";
import { useNpcVoice } from "@/lib/story/ttsEngine";
import type { RetailProp } from "@/data/stories/retail/world";
import { BodyShade, Face, HairShine, BackHair, Head, MoodAccent, Pose, RimGlow, Stitch, type FigureMood, type FigureProp } from "./Figure";
import { GarmentArt, type Garment } from "./Clothing";
import { HairBack, HairFront, isGaiaHairStyle, type GaiaHairStyle } from "./HairStyles";

/*
 * 零售求职冒险 art: thirteen rooms on one 1200 × 675 stage, the props drawn inside their own
 * rectangles (so the click target is exactly the drawing), and the nine interviewers built on the
 * shared Figure rig in office and store attire. Flat, calm vector shapes; nothing floats or drifts.
 * The only motion is the speaking NPC's own breathing and talking (from the rig).
 */

export const RW = 1200;
export const RH = 675;
const INK = "#2B2438";
/** 星禾零售 brand: a deep green with a warm orange star. */
export const BRAND = "#1E7F6E";
export const BRAND_D = "#155E52";
export const STAR = "#F2A541";

/* ------------------------------------------------------------------ rooms (surfaces) */

export type SurfaceKind = "wall" | "floor" | "ceiling" | "window" | "screen" | "table";
type Box = readonly [number, number, number, number];

export interface RoomSpec {
  ceilingY: number;
  floorY: number;
  wall: string;
  wallLow: string;
  floor: string;
  /** Windows and wall screens: clicks there teach 窗户 / 屏幕. */
  windows?: Box[];
  screens?: Box[];
  /** Desk tops and counters drawn by the room (clicks teach 桌子). */
  tables?: Box[];
}

const HQ = { wall: "#E6EAEE", wallLow: "#D5DCE3", floor: "#A9A39A" };
const STORE = { wall: "#F5F2EA", wallLow: "#E9E3D4", floor: "#DCD6C8" };
const HOME = { wall: "#EFE3D3", wallLow: "#E3D2BD", floor: "#B48B63" };

export const ROOMS: Record<RetailBackgroundId, RoomSpec> = {
  rj_portal: { ...HOME, ceilingY: 0, floorY: 560, screens: [[90, 60, 520, 330]], tables: [[0, 440, 800, 120]] },
  rj_chat: { ...HOME, ceilingY: 0, floorY: 560, screens: [[60, 40, 1110, 410]], tables: [[0, 470, 1200, 90]] },
  rj_home: { ...HOME, ceilingY: 0, floorY: 560, windows: [[700, 50, 260, 230]], tables: [[0, 470, 800, 90]] },
  rj_reception: { ...HQ, ceilingY: 36, floorY: 470, windows: [[790, 40, 380, 360]] },
  rj_interview: { ...HQ, ceilingY: 36, floorY: 470, windows: [[790, 50, 380, 330]], tables: [[120, 400, 560, 70]] },
  rj_boardroom: { ...HQ, wall: "#DCE1E6", ceilingY: 30, floorY: 470, windows: [[790, 40, 380, 360]], tables: [] },
  rj_store_floor: { ...STORE, ceilingY: 24, floorY: 470 },
  rj_service_desk: { ...STORE, ceilingY: 24, floorY: 470 },
  rj_checkout: { ...STORE, ceilingY: 24, floorY: 470 },
  rj_manager_office: { ...STORE, wall: "#ECE9E1", ceilingY: 30, floorY: 480 },
  rj_case_room: { ...HQ, ceilingY: 30, floorY: 470, tables: [[60, 360, 660, 70]] },
  rj_presentation: { ...HQ, wall: "#D9DEE5", ceilingY: 30, floorY: 470, tables: [[100, 410, 290, 60]] },
  rj_hr_room: { ...HQ, wall: "#E9E6E1", ceilingY: 30, floorY: 470, windows: [[790, 50, 380, 330]], tables: [[60, 370, 700, 70]] },
};

const inBox = (b: Box, x: number, y: number) => x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3];

/** What a click on bare room (no prop, no NPC) hits, in stage units. */
export function surfaceKindAt(bg: RetailBackgroundId, x: number, y: number): SurfaceKind {
  const r = ROOMS[bg];
  if (r.screens?.some((b) => inBox(b, x, y))) return "screen";
  if (r.windows?.some((b) => inBox(b, x, y))) return "window";
  if (r.tables?.some((b) => inBox(b, x, y))) return "table";
  if (y < r.ceilingY) return "ceiling";
  return y >= r.floorY ? "floor" : "wall";
}

function Skyline({ b, dusk }: { b: Box; dusk?: boolean }) {
  const [x, y, w, h] = b;
  const blds: Array<[number, number, number]> = [[0.02, 0.5, 0.1], [0.13, 0.3, 0.09], [0.23, 0.45, 0.12], [0.36, 0.18, 0.08], [0.45, 0.4, 0.13], [0.6, 0.28, 0.1], [0.71, 0.52, 0.12], [0.84, 0.36, 0.14]];
  return (
    <g data-surface="skyline">
      <rect x={x} y={y} width={w} height={h} fill={dusk ? "#F3D3B5" : "#CFE3EE"} />
      <rect x={x} y={y + h * 0.55} width={w} height={h * 0.45} fill={dusk ? "#E9C1A0" : "#BBD5E3"} />
      {blds.map(([bx, by, bw], i) => (
        <rect key={i} x={x + bx * w} y={y + by * h} width={bw * w} height={h * (1 - by)} fill={i % 2 ? "#9FB4C4" : "#8CA3B5"} />
      ))}
      {/* 广州塔-like slender tower, generic */}
      <path d={`M${x + w * 0.4} ${y + h} L${x + w * 0.415} ${y + h * 0.08} L${x + w * 0.43} ${y + h}z`} fill="#7D93A6" />
      <path d={`M${x} ${y} h${w} v${h} h${-w}z M${x + w / 3} ${y} v${h} M${x + (2 * w) / 3} ${y} v${h}`} stroke="#6F7D89" strokeWidth={6} fill="none" />
    </g>
  );
}

function CeilingLights({ y, n = 4, x0 = 60, span = 1080 }: { y: number; n?: number; x0?: number; span?: number }) {
  return (
    <g data-surface="lamp">
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={x0 + (span / n) * i + span / n / 2 - 70} y={y - 14} width={140} height={10} rx={3} fill="#FFFFFF" opacity={0.9} />
      ))}
    </g>
  );
}

function Floor({ y, color, tiles }: { y: number; color: string; tiles?: boolean }) {
  return (
    <g data-surface="floor" data-plane data-depth-floor>
      <rect x={0} y={y} width={RW} height={RH - y} fill={color} />
      {/* every floor converges on the room's centre (tiles in the store, boards elsewhere) */}
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M${i * 100 - 40} ${RH} L${600 + (i * 100 - 640) * 0.55} ${y}`} stroke="#000" strokeOpacity={tiles ? 0.06 : 0.04} strokeWidth={2} />
      ))}
      {[0.12, 0.3, 0.55, 0.85].map((k) => <path key={k} d={`M0 ${y + (RH - y) * k} H${RW}`} stroke="#000" strokeOpacity={tiles ? 0.06 : 0.035} strokeWidth={2} />)}
      <rect data-decor x={0} y={y} width={RW} height={6} fill="#000" opacity={0.08} />
      <rect data-decor x={0} y={y + 6} width={RW} height={18} fill="#000" opacity={0.035} />
    </g>
  );
}

function WallBase({ r }: { r: RoomSpec }) {
  return (
    <g>
      <g data-surface="wall" data-plane>
        <rect x={0} y={0} width={RW} height={r.floorY} fill={r.wall} />
        <rect x={0} y={r.floorY * 0.62} width={RW} height={r.floorY * 0.38} fill={r.wallLow} />
      </g>
      <rect data-surface="baseboard" x={0} y={r.floorY - 8} width={RW} height={8} fill="#FFFFFF" opacity={0.5} />
      {r.ceilingY > 0 && <rect data-surface="ceiling" x={0} y={0} width={RW} height={r.ceilingY} fill="#F7F8F9" />}
      {r.ceilingY > 0 && <rect data-decor x={0} y={r.ceilingY - 3} width={RW} height={3} fill="#000" opacity={0.07} />}
    </g>
  );
}

/** The 星禾 star mark. */
export function StarMark({ x, y, s = 1, color = STAR }: { x: number; y: number; s?: number; color?: string }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? 8 * s : 18 * s;
    return `${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`;
  }).join(" ");
  return <polygon points={pts} fill={color} />;
}

/** The room behind the props: walls, floor, ceiling, windows and big furniture. Never interactive. */
export function RetailRoom({ id }: { id: RetailBackgroundId }) {
  const r = ROOMS[id];
  const store = id === "rj_store_floor" || id === "rj_service_desk" || id === "rj_checkout";
  let extra: ReactNode = null;
  switch (id) {
    case "rj_portal":
      extra = (
        <>
          {/* a monitor on a desk: the job board is on screen */}
          <g data-surface="screen">
          <rect x={80} y={50} width={540} height={350} rx={14} fill="#2F3440" />
          <rect x={90} y={60} width={520} height={330} rx={6} fill="#F7F8FA" />
          <rect x={90} y={60} width={520} height={26} rx={6} fill="#E3E8EE" />
          {[104, 118, 132].map((cx, i) => <circle key={cx} cx={cx} cy={73} r={5} fill={["#E66A5C", "#F2C14E", "#5BB974"][i]} />)}
          <rect x={150} y={67} width={300} height={12} rx={6} fill="#FFFFFF" />
          <path d="M330 400 l-30 40 h120 l-30 -40z" fill="#2F3440" />
          </g>
          {/* the desk the monitor (and the phone, brochure and coffee) stand on */}
          <g data-surface="table"><rect x={0} y={440} width={800} height={20} fill="#8E6A48" />
          <rect x={0} y={460} width={800} height={100} fill="#7A5A3C" /></g>
        </>
      );
      break;
    case "rj_chat":
      extra = (
        <>
          <g data-surface="screen">
          <rect x={50} y={30} width={1130} height={430} rx={16} fill="#2F3440" />
          <rect x={60} y={40} width={1110} height={410} rx={8} fill="#F3F5F8" />
          <rect x={60} y={40} width={1110} height={30} rx={8} fill="#E1E6EC" />
          <rect x={72} y={84} width={520} height={300} rx={8} fill="#FFFFFF" />
          {/* the video-call tile (the NPC is drawn inside it) */}
          <rect x={780} y={50} width={380} height={392} rx={12} fill="#DCC9B3" />
          <rect x={780} y={50} width={380} height={140} rx={12} fill="#E8D9C6" />
          <rect x={1010} y={82} width={110} height={80} rx={4} fill="#BFA68A" />
          <circle cx={1145} cy={420} r={12} fill="#E5484D" />
          </g>
          {/* the monitor's feet on the desk; phone and headphones lie on the desk in front */}
          {[300, 900].map((fx) => <rect data-surface="screen" key={fx} x={fx} y={460} width={60} height={10} rx={3} fill="#2F3440" />)}
          <g data-surface="table"><rect x={0} y={470} width={1200} height={18} fill="#8E6A48" />
          <rect x={0} y={488} width={1200} height={72} fill="#7A5A3C" /></g>
        </>
      );
      break;
    case "rj_home":
      extra = (
        <>
          <Skyline b={[700, 50, 260, 230]} dusk />
          <rect data-surface="window" x={692} y={42} width={276} height={246} fill="none" stroke="#FFFFFF" strokeWidth={10} />
          <g data-surface="table"><rect x={0} y={470} width={800} height={24} fill="#8E6A48" />
          <rect x={0} y={494} width={800} height={66} fill="#7A5A3C" /></g>
        </>
      );
      break;
    case "rj_reception":
      extra = (
        <>
          <Skyline b={[790, 40, 380, 360]} />
          <rect data-surface="ledge" x={150} y={150} width={420} height={6} fill={BRAND} opacity={0.5} />
          <rect x={580} y={100} width={190} height={370} fill="#C9D0D6" data-surface="pillar" />
        </>
      );
      break;
    case "rj_interview":
      extra = (
        <>
          <Skyline b={[790, 50, 380, 330]} />
          <g data-surface="table"><rect x={120} y={400} width={560} height={22} fill="#8B6B4E" />
          <rect x={150} y={422} width={20} height={48} fill="#6F5640" />
          <rect x={630} y={422} width={20} height={48} fill="#6F5640" /></g>
        </>
      );
      break;
    case "rj_boardroom":
      extra = (
        <>
          <Skyline b={[790, 40, 380, 360]} />
          <rect x={40} y={50} width={560} height={210} rx={4} fill="#CDD4DB" data-surface="whiteboard" />
        </>
      );
      break;
    case "rj_store_floor":
    case "rj_service_desk":
    case "rj_checkout":
      extra = (
        <>
          <g data-surface="banner">
            <rect x={0} y={r.ceilingY} width={RW} height={22} fill={BRAND} />
            {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 100 + 20} y={r.ceilingY + 6} width={60} height={10} rx={3} fill="#FFFFFF" opacity={0.5} />)}
          </g>
          {/* far shelves behind */}
          {[790, 990].map((x) => (
            <g key={x} data-surface="goodsShelf">
              <rect x={x} y={150} width={180} height={320} fill="#E3DDCF" />
              {[200, 260, 320, 380].map((y) => <rect key={y} x={x} y={y} width={180} height={6} fill="#BDB5A3" />)}
              {[180, 240, 300, 360, 420].map((y, j) => <rect key={y} x={x + 10 + (j % 2) * 20} y={y} width={150} height={18} fill={["#F2C14E", "#E66A5C", "#6FB1A0", "#9DB4D6", "#F0A35E"][j]} opacity={0.55} />)}
            </g>
          ))}
        </>
      );
      break;
    case "rj_manager_office":
      extra = <rect data-surface="beam" x={0} y={r.ceilingY} width={RW} height={10} fill={BRAND} opacity={0.6} />;
      break;
    case "rj_case_room":
      extra = (
        <>
          <g data-surface="table"><rect x={60} y={360} width={660} height={22} fill="#C9C2B6" />
          <rect x={90} y={382} width={16} height={88} fill="#9C9488" />
          <rect x={674} y={382} width={16} height={88} fill="#9C9488" /></g>
        </>
      );
      break;
    case "rj_presentation":
      extra = (
        <>
          <rect data-surface="beam" x={0} y={r.ceilingY} width={RW} height={8} fill="#3B4A5A" opacity={0.4} />
          {/* the judges' table: the scoring sheet and the timer lie on it */}
          <g data-surface="table"><rect x={100} y={410} width={290} height={16} fill="#B89B7E" />
          <rect x={118} y={426} width={14} height={44} fill="#8E765F" />
          <rect x={358} y={426} width={14} height={44} fill="#8E765F" /></g>
        </>
      );
      break;
    case "rj_hr_room":
      extra = (
        <>
          <Skyline b={[790, 50, 380, 330]} />
          <g data-surface="table"><rect x={60} y={370} width={700} height={22} fill="#B89B7E" />
          <rect x={90} y={392} width={18} height={78} fill="#8E765F" />
          <rect x={712} y={392} width={18} height={78} fill="#8E765F" /></g>
        </>
      );
      break;
  }
  return (
    <g pointerEvents="none" data-room={id}>
      <WallBase r={r} />
      {r.ceilingY > 0 && <CeilingLights y={r.ceilingY} n={store ? 6 : 4} />}
      <Floor y={r.floorY} color={r.floor} tiles={store} />
      {extra}
    </g>
  );
}

/* ------------------------------------------------------------------ props */

const T = ({ x, y, s = 14, c = INK, w = 700, a = "middle", children }: { x: number; y: number; s?: number; c?: string; w?: number; a?: "start" | "middle" | "end"; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontFamily="'Noto Sans SC','PingFang SC',sans-serif">
    {children}
  </text>
);

const Lines = ({ x, y, w, n, gap = 12, c = "#C5CCD4", h = 5 }: { x: number; y: number; w: number; n: number; gap?: number; c?: string; h?: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => <rect key={i} x={x} y={y + i * gap} width={w * (i === n - 1 ? 0.6 : 1)} height={h} rx={h / 2} fill={c} />)}
  </g>
);

const Card = ({ x, y, w, h, fill = "#FFFFFF", stroke = "#D5DBE2" }: { x: number; y: number; w: number; h: number; fill?: string; stroke?: string }) => <rect x={x + 2} y={y + 2} width={w - 4} height={h - 4} rx={8} fill={fill} stroke={stroke} strokeWidth={2} />;

function Doc({ x, y, w, h, title, seal, photo }: { x: number; y: number; w: number; h: number; title?: string; seal?: boolean; photo?: boolean }) {
  return (
    <g>
      <rect x={x + 6} y={y + 6} width={w - 8} height={h - 8} rx={3} fill="#000" opacity={0.08} />
      <rect x={x + 2} y={y + 2} width={w - 8} height={h - 8} rx={3} fill="#FFFFFF" stroke="#CFC8BC" strokeWidth={2} />
      {title && <T x={x + (w - 6) / 2} y={y + 22} s={Math.min(15, w / 7)}>{title}</T>}
      {photo && <rect x={x + 10} y={y + 30} width={w * 0.22} height={h * 0.3} fill="#D8E2EC" />}
      <Lines x={x + (photo ? w * 0.3 + 6 : 12)} y={y + 34} w={w - (photo ? w * 0.3 + 26 : 32)} n={Math.max(2, Math.floor((h - 50) / 12))} />
      {seal && <circle cx={x + w - 30} cy={y + h - 26} r={14} fill="none" stroke="#D7282F" strokeWidth={3} />}
    </g>
  );
}

function Bars({ x, y, w, h, vals, c = BRAND }: { x: number; y: number; w: number; h: number; vals: number[]; c?: string }) {
  const bw = w / (vals.length * 1.6);
  return (
    <g>
      <path d={`M${x} ${y} V${y + h} H${x + w}`} stroke="#8B95A1" strokeWidth={2} fill="none" />
      {vals.map((v, i) => <rect key={i} x={x + 8 + i * bw * 1.6} y={y + h - v * h} width={bw} height={v * h} fill={i === vals.length - 1 ? STAR : c} />)}
    </g>
  );
}

function Screen({ x, y, w, h, children, frame = "#2F3440" }: { x: number; y: number; w: number; h: number; children?: ReactNode; frame?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={frame} />
      <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={4} fill="#F7F9FB" />
      {children}
    </g>
  );
}

/** One prop, drawn to fill its own rect (x, y, w, h in stage units). */
export function RetailPropArt({ scene, prop }: { scene: RetailBackgroundId; prop: RetailProp }) {
  const [x, y, w, h] = prop.r;
  const cx = x + w / 2;
  const cy = y + h / 2;
  switch (prop.slot) {
    /* ---- online */
    case "post":
      return (
        <g>
          <Card x={x} y={y} w={w} h={h} />
          <T x={x + 16} y={y + 30} s={18} a="start">零售运营培训生</T>
          <T x={x + 16} y={y + 54} s={12} w={500} c="#5B6673" a="start">星禾零售集团 · 广州</T>
          {["五险一金", "带薪年假", "培训"].map((t, i) => (
            <g key={t}>
              <rect x={x + 16 + i * 80} y={y + 64} width={72} height={20} rx={10} fill="#E3F1EE" />
              <T x={x + 52 + i * 80} y={y + 79} s={11} c={BRAND_D}>{t}</T>
            </g>
          ))}
        </g>
      );
    case "salary":
      return (
        <g>
          <Card x={x} y={y} w={w} h={h} fill="#FFF7EA" stroke="#F2D3A0" />
          <T x={cx} y={y + 40} s={24} c="#D9782B">6–8K</T>
          <T x={cx} y={y + 66} s={12} w={500} c="#8A6A44">元/月</T>
        </g>
      );
    case "duty":
    case "req":
      return (
        <g>
          <Card x={x} y={y} w={w} h={h} />
          <T x={x + 14} y={y + 26} s={14} a="start">{prop.slot === "duty" ? "岗位职责" : "任职要求"}</T>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              {prop.slot === "duty" ? <circle cx={x + 20} cy={y + 44 + i * 16} r={3.5} fill={BRAND} /> : <path d={`M${x + 15} ${y + 44 + i * 16} l4 4 l7 -8`} stroke={BRAND} strokeWidth={2.5} fill="none" />}
              <rect x={x + 32} y={y + 41 + i * 16} width={(w - 54) * (i === 3 ? 0.6 : 1)} height={6} rx={3} fill="#C5CCD4" />
            </g>
          ))}
        </g>
      );
    case "apply":
      return (
        <g>
          <rect x={x + 2} y={y + 4} width={w - 4} height={h - 8} rx={(h - 8) / 2} fill={BRAND} />
          <T x={cx} y={cy + 6} s={16} c="#FFFFFF">投递简历</T>
        </g>
      );
    case "brochure":
      return (
        <g>
          <path d={`M${x + 4} ${y + 10} L${cx} ${y + 2} L${x + w - 4} ${y + 10} V${y + h - 4} L${cx} ${y + h - 12} L${x + 4} ${y + h - 4}z`} fill="#FFFFFF" stroke="#CFC8BC" strokeWidth={2} />
          <path d={`M${cx} ${y + 2} V${y + h - 12}`} stroke="#CFC8BC" strokeWidth={2} />
          <rect x={x + 12} y={y + 18} width={w / 2 - 22} height={22} fill={BRAND} />
          <StarMark x={x + w * 0.75} y={y + 32} s={0.7} />
          <Lines x={x + 12} y={y + 50} w={w / 2 - 22} n={2} gap={10} h={4} />
          <T x={x + w * 0.75} y={y + 66} s={10}>招聘简章</T>
        </g>
      );
    case "phone":
      return (
        <g>
          <rect x={cx - 20} y={y + 4} width={40} height={h - 8} rx={7} fill="#2F3440" />
          <rect x={cx - 16} y={y + 10} width={32} height={h - 22} rx={3} fill="#9FD3C7" />
          <rect x={cx - 10} y={y + 18} width={20} height={6} rx={3} fill="#FFFFFF" />
        </g>
      );
    case "cup":
    case "tea":
    case "water": {
      const fill = prop.slot === "water" ? "#D9EEF7" : "#FFFFFF";
      return (
        <g>
          {prop.slot !== "water" && <path d={`M${x + w - 14} ${y + h * 0.4} q14 0 14 14 q0 14 -14 14`} stroke="#B8B0A3" strokeWidth={5} fill="none" />}
          <path d={`M${x + 6} ${y + h * 0.25} h${w - 20} l-4 ${h * 0.7} h${-(w - 28)}z`} fill={fill} stroke="#B8B0A3" strokeWidth={2.5} />
          <rect x={x + 9} y={y + h * 0.3} width={w - 26} height={8} fill={prop.slot === "cup" ? "#7A4E2D" : prop.slot === "tea" ? "#C9A54A" : "#A9D8EC"} />
        </g>
      );
    }
    case "bubble":
      return (
        <g>
          <path d={`M${x + 14} ${y + 8} h${w - 40} q12 0 12 12 v${h - 44} q0 12 -12 12 h${-(w - 70)} l-18 16 v-16 h-10 q-12 0 -12 -12 v${-(h - 44)} q0 -12 12 -12z`} fill="#E3F1EE" stroke="#BFDCD4" strokeWidth={2} />
          <Lines x={x + 24} y={y + 24} w={w - 70} n={3} c="#8FBFB3" />
        </g>
      );
    case "invite":
      return (
        <g>
          <Card x={x} y={y} w={w} h={h} />
          <rect x={x + 14} y={y + 16} width={44} height={44} rx={8} fill={BRAND} />
          <T x={x + 36} y={y + 46} s={22} c="#FFFFFF">邀</T>
          <T x={x + 70} y={y + 34} s={15} a="start">面试邀请</T>
          <T x={x + 70} y={y + 56} s={12} w={500} c="#5B6673" a="start">周三 下午 2:00</T>
          <rect x={x + 14} y={y + h - 36} width={90} height={24} rx={12} fill={BRAND} />
          <T x={x + 59} y={y + h - 19} s={12} c="#FFFFFF">确认</T>
        </g>
      );
    case "resume":
      return <Doc x={x} y={y} w={w} h={h} title={w > 110 ? "个人简历" : undefined} photo />;
    case "calendar":
      return (
        <g>
          <Card x={x} y={y} w={w} h={h} />
          <rect x={x + 2} y={y + 2} width={w - 4} height={26} rx={8} fill="#E66A5C" />
          <T x={cx} y={y + 21} s={13} c="#FFFFFF">{scene === "rj_home" ? "六月" : "日程"}</T>
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={x + 12 + (i % 4) * ((w - 24) / 4)} y={y + 36 + Math.floor(i / 4) * ((h - 46) / 3)} width={(w - 24) / 4 - 6} height={(h - 46) / 3 - 6} rx={2} fill={i === 6 ? "#F2C14E" : "#EEF1F4"} />
          ))}
        </g>
      );
    case "input":
      return (
        <g>
          <rect x={x + 2} y={y + 4} width={w - 70} height={h - 8} rx={(h - 8) / 2} fill="#FFFFFF" stroke="#C9D1D9" strokeWidth={2} />
          <rect x={x + 20} y={cy - 3} width={160} height={6} rx={3} fill="#D5DBE2" />
          <rect x={x + w - 60} y={y + 4} width={58} height={h - 8} rx={(h - 8) / 2} fill={BRAND} />
          <T x={x + w - 31} y={cy + 5} s={13} c="#FFFFFF">发送</T>
        </g>
      );
    case "headphones":
      return (
        <g>
          <path d={`M${x + 16} ${y + h - 14} V${cy} a${w / 2 - 16} ${h / 2 - 6} 0 0 1 ${w - 32} 0 V${y + h - 14}`} stroke="#3B4250" strokeWidth={7} fill="none" />
          <rect x={x + 6} y={y + h - 34} width={22} height={30} rx={8} fill="#3B4250" />
          <rect x={x + w - 28} y={y + h - 34} width={22} height={30} rx={8} fill="#3B4250" />
        </g>
      );
    case "laptop":
      return (
        <g>
          <rect x={x + 10} y={y + 4} width={w - 20} height={h - 30} rx={6} fill="#2F3440" />
          <rect x={x + 18} y={y + 12} width={w - 36} height={h - 46} rx={2} fill="#F7F9FB" />
          {scene === "rj_case_room" ? (
            <>
              <T x={x + 26} y={y + 30} s={11} a="start">番禺店 销售报表</T>
              <Bars x={x + 28} y={y + 38} w={w - 60} h={h - 82} vals={[0.85, 0.8, 0.72, 0.64, 0.55]} c="#9DB4D6" />
            </>
          ) : (
            <>
              <rect x={x + 26} y={y + 20} width={(w - 52) * 0.4} height={h - 62} fill="#D8E2EC" />
              <Lines x={x + 32 + (w - 52) * 0.4} y={y + 22} w={(w - 52) * 0.55} n={4} gap={14} />
            </>
          )}
          <path d={`M${x} ${y + h - 18} h${w} l-12 14 h${-(w - 24)}z`} fill="#B9C0C9" />
        </g>
      );
    case "notes":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`rotate(${[-4, 3, -2][i]} ${x + 24 + i * (w / 3)} ${y + 30 + (i % 2) * 20})`}>
              <rect x={x + 4 + i * (w / 3.2)} y={y + 6 + (i % 2) * (h * 0.3)} width={w / 2.6} height={h / 1.8} fill={["#FCE38A", "#F9B4AB", "#A8E6CF"][i]} />
              <Lines x={x + 10 + i * (w / 3.2)} y={y + 18 + (i % 2) * (h * 0.3)} w={w / 2.6 - 14} n={2} gap={10} c="#00000033" h={3} />
            </g>
          ))}
        </g>
      );
    case "lamp":
      return (
        <g>
          <rect x={x + w * 0.2} y={y + h - 12} width={w * 0.6} height={10} rx={4} fill="#3B4250" />
          <path d={`M${cx} ${y + h - 12} L${cx - 10} ${y + h * 0.45} L${cx + 26} ${y + h * 0.25}`} stroke="#3B4250" strokeWidth={6} fill="none" />
          <path d={`M${cx + 6} ${y + h * 0.12} l42 22 l-22 30z`} fill={STAR} />
        </g>
      );
    case "bookshelf":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#8E6A48" />
          {[0.33, 0.66].map((k) => <rect key={k} x={x} y={y + h * k} width={w} height={6} fill="#6F5238" />)}
          {Array.from({ length: 18 }, (_, i) => {
            const row = Math.floor(i / 6);
            return <rect key={i} x={x + 8 + (i % 6) * ((w - 16) / 6)} y={y + 8 + row * (h / 3)} width={(w - 16) / 6 - 4} height={h / 3 - 16} fill={["#E66A5C", "#6FB1A0", "#F2C14E", "#9DB4D6", "#C48ACB", "#F0A35E"][(i * 7) % 6]} />;
          })}
        </g>
      );
    /* ---- HQ */
    case "logo":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={6} fill="#FFFFFF" stroke="#D5DBE2" strokeWidth={2} />
          <StarMark x={x + 50} y={cy} s={1.5} />
          <T x={x + 90} y={cy + 4} s={28} c={BRAND_D} a="start">星禾零售</T>
          <T x={x + 92} y={cy + 26} s={11} w={500} c="#5B6673" a="start">XINGHE RETAIL GROUP</T>
        </g>
      );
    case "desk":
      if (scene === "rj_manager_office")
        return (
          <g>
            <rect x={x} y={y} width={w} height={20} fill="#8B6B4E" />
            <rect x={x + 16} y={y + 20} width={18} height={h - 20} fill="#6F5640" />
            <rect x={x + w - 34} y={y + 20} width={18} height={h - 20} fill="#6F5640" />
          </g>
        );
      return (
        <g>
          <rect x={x} y={y} width={w} height={20} rx={4} fill={scene === "rj_service_desk" ? "#F2F2EF" : "#F7F8FA"} stroke="#C8CED5" strokeWidth={2} />
          <rect x={x + 10} y={y + 20} width={w - 20} height={h - 20} fill={scene === "rj_service_desk" ? BRAND : "#DDE3E8"} />
          {scene === "rj_service_desk" ? <T x={x + w / 2} y={y + 72} s={22} c="#FFFFFF">顾客服务台</T> : <StarMark x={x + w / 2} y={y + 66} s={1.2} />}
        </g>
      );
    case "badge":
      return (
        <g>
          <path d={`M${cx} ${y + 2} V${y + 14}`} stroke={BRAND} strokeWidth={4} />
          <rect x={x + 8} y={y + 12} width={w - 16} height={h - 14} rx={5} fill="#FFFFFF" stroke={BRAND} strokeWidth={2.5} />
          <T x={cx} y={y + h - 10} s={13} c={BRAND_D}>访客</T>
        </g>
      );
    case "register":
      return (
        <g>
          <rect x={x + 6} y={y + 6} width={w - 12} height={h - 10} rx={4} fill="#FFFFFF" stroke="#C8CED5" strokeWidth={2} />
          <path d={`M${cx} ${y + 6} V${y + h - 4}`} stroke="#C8CED5" strokeWidth={2} />
          <Lines x={x + 14} y={y + 16} w={w / 2 - 22} n={3} gap={9} h={3} />
          <Lines x={cx + 8} y={y + 16} w={w / 2 - 22} n={3} gap={9} h={3} />
        </g>
      );
    case "lift":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#AEB7C0" />
          <rect x={x + 10} y={y + 30} width={w / 2 - 12} height={h - 30} fill="#C9D1D9" />
          <rect x={cx + 2} y={y + 30} width={w / 2 - 12} height={h - 30} fill="#C9D1D9" />
          <rect x={cx - 24} y={y + 6} width={48} height={18} rx={3} fill="#2F3440" />
          <T x={cx} y={y + 20} s={12} c="#F2C14E">▲ 12</T>
        </g>
      );
    case "plant":
      return (
        <g>
          <path d={`M${x + 18} ${y + h - 60} h${w - 36} l-6 58 h${-(w - 48)}z`} fill="#D7D2C8" />
          {[-30, -12, 6, 22].map((a, i) => (
            <path key={i} d={`M${cx} ${y + h - 60} q${a} ${-h * 0.35} ${a * 1.4} ${-(h - 70)}`} stroke="#3E8B5E" strokeWidth={10} fill="none" strokeLinecap="round" />
          ))}
          {[-28, 0, 26].map((a, i) => <ellipse key={i} cx={cx + a} cy={y + 30 + i * 30} rx={20} ry={11} fill="#57A776" transform={`rotate(${a} ${cx + a} ${y + 30 + i * 30})`} />)}
        </g>
      );
    case "clock":
      return (
        <g>
          <circle cx={cx} cy={cy} r={Math.min(w, h) / 2 - 6} fill="#FFFFFF" stroke="#3B4250" strokeWidth={5} />
          <path d={`M${cx} ${cy} V${cy - h * 0.28} M${cx} ${cy} L${cx + w * 0.18} ${cy + 6}`} stroke="#3B4250" strokeWidth={4} strokeLinecap="round" />
          {prop.word === "计时器" && <T x={cx} y={cy + h * 0.32} s={11} c="#D7282F">30:00</T>}
        </g>
      );
    case "glass":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#D9E8F0" opacity={0.85} />
          <rect x={x} y={y + h * 0.45} width={w} height={26} fill="#FFFFFF" opacity={0.7} />
          <path d={`M${x + w * 0.15} ${y + 20} l${w * 0.4} -8 M${x + w * 0.2} ${y + 60} l${w * 0.55} -14`} stroke="#FFFFFF" strokeWidth={5} opacity={0.8} />
          <rect x={x} y={y} width={w} height={h} fill="none" stroke="#9AA7B3" strokeWidth={4} />
        </g>
      );
    case "board":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={4} fill="#FFFFFF" stroke="#9AA7B3" strokeWidth={4} />
          {scene === "rj_case_room" ? (
            <>
              <T x={x + 20} y={y + 30} s={16} c="#1F5FA8" a="start">客流 × 转化率 × 客单价</T>
              <path d={`M${x + 20} ${y + 50} h${w * 0.5} M${x + 20} ${y + 70} h${w * 0.35}`} stroke="#D7282F" strokeWidth={3} />
              <circle cx={x + w * 0.8} cy={y + h * 0.55} r={30} fill="none" stroke="#1F5FA8" strokeWidth={3} />
            </>
          ) : (
            <>
              <path d={`M${x + 24} ${y + h - 30} L${x + w * 0.35} ${y + h * 0.5} L${x + w * 0.55} ${y + h * 0.62} L${x + w - 30} ${y + 30}`} stroke="#1F5FA8" strokeWidth={4} fill="none" />
              <T x={x + 20} y={y + 30} s={14} c="#1F5FA8" a="start">零售运营</T>
            </>
          )}
          <rect x={x + 10} y={y + h - 8} width={60} height={6} fill="#D7282F" />
        </g>
      );
    case "notebook":
      return (
        <g>
          <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx={3} fill="#2F4A6B" />
          <rect x={x + 16} y={y + 6} width={w - 22} height={h - 12} rx={2} fill="#3C5D85" />
          <rect x={x + 6} y={cy - 4} width={w - 12} height={8} fill="#F2C14E" opacity={0.7} />
        </g>
      );
    case "card":
      return (
        <g>
          <rect x={x + 4} y={y + 6} width={w - 8} height={h - 12} rx={3} fill="#FFFFFF" stroke="#CFC8BC" strokeWidth={2} />
          <StarMark x={x + 18} y={y + 22} s={0.45} />
          <Lines x={x + 30} y={y + 16} w={w - 44} n={2} gap={9} h={3} />
        </g>
      );
    case "chair":
      return (
        <g>
          <rect x={x + 20} y={y} width={w - 40} height={h * 0.5} rx={18} fill="#3B4250" />
          <rect x={x + 6} y={y + h * 0.5} width={w - 12} height={26} rx={10} fill="#4A5262" />
          <rect x={cx - 6} y={y + h * 0.5 + 26} width={12} height={h * 0.28} fill="#6B7380" />
          <path d={`M${x + 16} ${y + h - 6} L${cx} ${y + h * 0.86} L${x + w - 16} ${y + h - 6}`} stroke="#6B7380" strokeWidth={8} fill="none" />
        </g>
      );
    case "dashboard":
    case "kpi":
      return (
        <Screen x={x} y={y} w={w} h={h}>
          <T x={x + 20} y={y + 32} s={Math.min(16, w / 14)} a="start">门店业绩看板</T>
          {[["销售额", "98万"], ["转化率", "22%"], ["客单价", "¥146"]].map(([k, v], i) => (
            <g key={k}>
              <rect x={x + 18 + i * ((w - 36) / 3)} y={y + 42} width={(w - 36) / 3 - 8} height={h * 0.26} rx={4} fill="#EEF4F2" />
              <T x={x + 18 + i * ((w - 36) / 3) + ((w - 36) / 3 - 8) / 2} y={y + 42 + h * 0.12} s={10} w={500} c="#5B6673">{k}</T>
              <T x={x + 18 + i * ((w - 36) / 3) + ((w - 36) / 3 - 8) / 2} y={y + 42 + h * 0.23} s={Math.min(16, w / 18)} c={i === 0 ? "#D7282F" : BRAND_D}>{v}</T>
            </g>
          ))}
          {h > 140 && <Bars x={x + 24} y={y + 50 + h * 0.3} w={w - 48} h={h * 0.3} vals={[0.7, 0.8, 0.75, 0.62, 0.5, 0.45]} />}
        </Screen>
      );
    case "map":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={4} fill="#F3EFE6" stroke="#9AA7B3" strokeWidth={3} />
          <path d={`M${x + 10} ${y + h * 0.6} q${w * 0.3} ${-h * 0.2} ${w * 0.5} ${h * 0.05} t${w * 0.45} ${-h * 0.1}`} stroke="#9DC3E6" strokeWidth={12} fill="none" />
          {[[0.3, 0.3], [0.55, 0.42], [0.7, 0.25], [0.4, 0.75], [0.8, 0.7], [0.2, 0.5]].map(([a, b], i) => (
            <g key={i}>
              <circle cx={x + a * w} cy={y + b * h} r={9} fill={i === 3 ? "#D7282F" : BRAND} />
              <circle cx={x + a * w} cy={y + b * h} r={3.5} fill="#FFFFFF" />
            </g>
          ))}
          <T x={cx} y={y + h - 10} s={12}>广州门店</T>
        </g>
      );
    case "skyline":
      return (
        <g>
          <Skyline b={[x, y, w, h]} />
        </g>
      );
    case "table":
      return (
        <g>
          <ellipse cx={cx} cy={y + 30} rx={w / 2} ry={28} fill="#6F5640" />
          <ellipse cx={cx} cy={y + 24} rx={w / 2} ry={26} fill="#8B6B4E" />
          <rect x={cx - 40} y={y + 40} width={80} height={h - 40} fill="#5C4735" />
        </g>
      );
    case "folder":
    case "packet":
      return (
        <g>
          <rect x={x + 6} y={y + 6} width={w - 12} height={h - 10} rx={3} fill={prop.slot === "packet" ? "#FFFFFF" : "#E8B44C"} stroke="#B98A2E" strokeWidth={prop.slot === "packet" ? 0 : 2} />
          {prop.slot === "packet" ? (
            <>
              <rect x={x + 6} y={y + 6} width={w - 12} height={h - 10} rx={3} fill="none" stroke="#CFC8BC" strokeWidth={2} />
              <T x={cx} y={y + 28} s={13}>案例材料</T>
              <Lines x={x + 16} y={y + 38} w={w - 32} n={3} gap={10} h={4} />
              <rect x={x + w - 26} y={y + 2} width={10} height={20} fill="#D7282F" />
            </>
          ) : (
            <rect x={x + 16} y={y + 2} width={w * 0.35} height={10} rx={3} fill="#E8B44C" />
          )}
        </g>
      );
    case "projector":
      return (
        <g>
          <rect x={x + 6} y={y + 14} width={w - 12} height={h - 22} rx={8} fill="#E8ECF0" stroke="#9AA7B3" strokeWidth={2} />
          <circle cx={x + w - 26} cy={cy + 4} r={12} fill="#2F3440" />
          <circle cx={x + w - 26} cy={cy + 4} r={5} fill="#9DC3E6" />
        </g>
      );
    case "mic":
      return (
        <g>
          <rect x={cx - 9} y={y + 4} width={18} height={24} rx={9} fill="#2F3440" />
          <path d={`M${cx} ${y + 28} V${y + h - 6} M${cx - 14} ${y + h - 4} h28`} stroke="#2F3440" strokeWidth={4} />
        </g>
      );
    /* ---- store */
    case "sign":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={6} fill={BRAND} />
          <StarMark x={x + 40} y={cy} s={1.2} />
          <T x={x + 70} y={cy + 10} s={28} c="#FFFFFF" a="start">星禾超市 · 番禺店</T>
        </g>
      );
    case "shelf":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#EDE8DD" stroke="#BDB5A3" strokeWidth={3} />
          {[0.25, 0.5, 0.75].map((k) => <rect key={k} x={x} y={y + h * k} width={w} height={7} fill="#BDB5A3" />)}
          {Array.from({ length: 24 }, (_, i) => {
            const row = Math.floor(i / 6);
            const col = i % 6;
            const bw = (w - 20) / 6;
            return <rect key={i} x={x + 10 + col * bw} y={y + 10 + row * (h / 4) + (col % 2) * 6} width={bw - 6} height={h / 4 - 22 - (col % 2) * 6} rx={3} fill={["#E66A5C", "#F2C14E", "#6FB1A0", "#9DB4D6", "#F0A35E", "#C48ACB"][(i * 5) % 6]} />;
          })}
        </g>
      );
    case "endcap":
      return (
        <g>
          {[0, 1, 2].map((row) => Array.from({ length: 4 - row }, (_, i) => (
            <rect key={`${row}-${i}`} x={x + 10 + row * ((w - 20) / 8) + i * ((w - 20) / 4)} y={y + h - 30 - row * ((h - 60) / 3)} width={(w - 20) / 4 - 4} height={(h - 60) / 3} rx={3} fill={["#F2C14E", "#E66A5C", "#F0A35E"][row]} stroke="#FFFFFF" strokeWidth={2} />
          )))}
          <rect x={x + 6} y={y + 2} width={w - 12} height={34} rx={4} fill="#D7282F" />
          <T x={cx} y={y + 26} s={17} c="#FFFFFF">买二送一</T>
          <rect x={x} y={y + h - 30} width={w} height={30} fill="#BDB5A3" />
        </g>
      );
    case "price_tag":
      return (
        <g>
          <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx={3} fill="#2F3440" />
          <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={2} fill="#E9EEF1" />
          <T x={x + 16} y={y + h - 14} s={16} c="#D7282F" a="start">¥12.9</T>
          <rect x={x + w - 34} y={y + 12} width={20} height={h - 24} fill="#2F3440" opacity={0.6} />
        </g>
      );
    case "poster":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={4} fill="#FFF3E0" stroke="#F0A35E" strokeWidth={3} />
          <T x={cx} y={y + 34} s={20} c="#D7282F">会员日</T>
          <T x={cx} y={y + 62} s={14} c="#8A5A2B">全场 9 折</T>
        </g>
      );
    case "cart":
      return (
        <g>
          <path d={`M${x + 4} ${y + 30} h24 l20 ${h * 0.55} h${w - 70} l16 ${-h * 0.45}`} stroke="#6B7380" strokeWidth={6} fill="none" strokeLinejoin="round" />
          <path d={`M${x + 30} ${y + 40} h${w - 44} l-14 ${h * 0.4} h${-(w - 76)}z`} fill="#AEB7C0" opacity={0.45} />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${x + 40 + i * ((w - 70) / 6)} ${y + 42} v${h * 0.36}`} stroke="#6B7380" strokeWidth={2} />)}
          <rect x={x + 40} y={y + 20} width={40} height={30} rx={3} fill="#F2C14E" />
          <rect x={x + 84} y={y + 26} width={30} height={24} rx={3} fill="#6FB1A0" />
          <circle cx={x + 56} cy={y + h - 10} r={9} fill="#3B4250" />
          <circle cx={x + w - 34} cy={y + h - 10} r={9} fill="#3B4250" />
        </g>
      );
    case "stock":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#C9C2B4" />
          <rect x={x + 10} y={y + 26} width={w - 20} height={h - 26} fill="#8E867A" />
          <T x={cx} y={y + 19} s={14}>库存区 · 员工通道</T>
          {[[0, 0], [1, 0], [0, 1], [0.5, 2]].map(([a, b], i) => (
            <rect key={i} x={x + 14 + a * (w - 88)} y={y + h - 46 - b * 40} width={60} height={38} fill="#C69C6D" stroke="#8A6A44" strokeWidth={2} />
          ))}
        </g>
      );
    case "policy":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={6} fill="#FFFFFF" stroke={BRAND} strokeWidth={4} />
          <rect x={x} y={y} width={w} height={36} rx={6} fill={BRAND} />
          <T x={cx} y={y + 25} s={17} c="#FFFFFF">退换货政策</T>
          {["7天无理由退货", "凭小票办理", "生鲜当日有效"].map((t, i) => (
            <T key={t} x={x + 18} y={y + 62 + i * 26} s={13} w={500} a="start">{`${i + 1}. ${t}`}</T>
          ))}
        </g>
      );
    case "receipt":
      return (
        <g>
          <path d={`M${x + 10} ${y + 4} h${w - 20} v${h - 10} l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6z`} fill="#FFFFFF" stroke="#CFC8BC" strokeWidth={2} />
          <Lines x={x + 16} y={y + 12} w={w - 32} n={2} gap={9} h={3} />
        </g>
      );
    case "product":
      return (
        <g>
          <rect x={x + 6} y={y + 10} width={w - 12} height={h - 14} rx={4} fill="#F7E3C2" stroke="#C69C6D" strokeWidth={2} />
          <rect x={x + 6} y={y + 10} width={w - 12} height={18} fill="#E66A5C" />
          <T x={cx} y={y + h - 18} s={14} c="#8A5A2B">电饭锅</T>
        </g>
      );
    case "member":
      return (
        <g>
          <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx={5} fill={STAR} />
          <StarMark x={x + 20} y={cy} s={0.45} color="#FFFFFF" />
          <T x={x + w - 12} y={cy + 5} s={11} c="#FFFFFF" a="end">VIP</T>
        </g>
      );
    case "bell":
      return (
        <g>
          <path d={`M${x + 10} ${y + h - 10} q0 -28 ${w / 2 - 10} -28 q${w / 2 - 10} 0 ${w / 2 - 10} 28z`} fill="#D9B44A" />
          <rect x={x + 6} y={y + h - 10} width={w - 12} height={6} fill="#8A6A44" />
          <circle cx={cx} cy={y + h - 42} r={4} fill="#8A6A44" />
        </g>
      );
    case "screen":
      if (scene === "rj_presentation")
        return (
          <g>
            <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke="#9AA7B3" strokeWidth={4} />
            <T x={x + 24} y={y + 40} s={22} a="start" c={BRAND_D}>区域经营战略 · 2027</T>
            <Bars x={x + 30} y={y + 60} w={w * 0.5} h={h - 90} vals={[0.4, 0.55, 0.62, 0.8]} />
            <Lines x={x + w * 0.62} y={y + 70} w={w * 0.32} n={5} gap={18} />
          </g>
        );
      return (
        <Screen x={x} y={y} w={w} h={h} frame="#2F3440">
          <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={4} fill="#13202B" />
          <T x={cx} y={y + 44} s={14} c="#9FD3C7">请 A023 到 1 号窗口</T>
          <T x={cx} y={y + 84} s={26} c="#F2C14E">A023</T>
        </Screen>
      );
    case "counter":
      return (
        <g>
          <rect x={x} y={y} width={w} height={22} rx={4} fill="#3B4250" />
          <rect x={x + 10} y={y + 22} width={w - 20} height={h - 22} fill="#D8CFBC" stroke="#BDB5A3" strokeWidth={2} />
          <rect x={x + 10} y={y + 22} width={w - 20} height={12} fill={BRAND} />
        </g>
      );
    case "scanner":
      return (
        <g>
          <path d={`M${x + 10} ${y + 10} h${w - 24} q12 0 12 12 v8 q0 12 -12 12 h-14 l-10 ${h - 48} h-16 l6 ${-(h - 48)} h-6 q-12 0 -12 -12z`} fill="#2F3440" />
          <rect x={x + 10} y={y + 16} width={6} height={18} fill="#E5484D" />
        </g>
      );
    case "pos":
      return (
        <g>
          <rect x={x + 30} y={y + 4} width={w - 60} height={h * 0.55} rx={6} fill="#2F3440" />
          <rect x={x + 38} y={y + 12} width={w - 76} height={h * 0.55 - 16} rx={3} fill="#9FD3C7" />
          <T x={cx} y={y + h * 0.35} s={16}>¥ 86.50</T>
          <rect x={cx - 8} y={y + h * 0.55 + 4} width={16} height={h * 0.15} fill="#3B4250" />
          <rect x={x + 6} y={y + h * 0.72} width={w - 12} height={h * 0.26} rx={4} fill="#4A5262" />
        </g>
      );
    case "qr":
      return (
        <g>
          <rect x={x + 6} y={y + 2} width={w - 12} height={h - 4} rx={6} fill="#FFFFFF" stroke={BRAND} strokeWidth={3} />
          <rect x={x + 16} y={y + 14} width={w - 32} height={w - 32} fill="#2F3440" />
          {[[0, 0], [1, 0], [0, 1]].map(([a, b]) => <rect key={`${a}${b}`} x={x + 20 + a * (w - 52)} y={y + 18 + b * (w - 52)} width={12} height={12} fill="#FFFFFF" />)}
          <T x={cx} y={y + h - 8} s={10} c={BRAND_D}>扫码付款</T>
        </g>
      );
    case "bag":
      return (
        <g>
          <path d={`M${x + 24} ${y + 30} q0 -26 ${w / 2 - 24} -26 q${w / 2 - 24} 0 ${w / 2 - 24} 26`} stroke={BRAND} strokeWidth={5} fill="none" />
          <path d={`M${x + 8} ${y + 30} h${w - 16} l-6 ${h - 34} h${-(w - 28)}z`} fill="#F4F7F5" stroke={BRAND} strokeWidth={2} />
          <StarMark x={cx} y={y + h * 0.62} s={0.8} color={BRAND} />
        </g>
      );
    case "lane":
      return (
        <g>
          <rect x={cx - 6} y={y + 40} width={12} height={h - 40} fill="#6B7380" />
          <rect x={x + 20} y={y + 4} width={w - 40} height={50} rx={6} fill={BRAND} />
          <T x={cx} y={y + 38} s={22} c="#FFFFFF">3号</T>
        </g>
      );
    case "layout":
    case "planogram":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={4} fill="#FFFFFF" stroke="#9AA7B3" strokeWidth={3} />
          <T x={x + 12} y={y + 22} s={13} a="start">门店布局图</T>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={x + 16 + i * ((w - 32) / 4)} y={y + 36} width={(w - 32) / 4 - 10} height={h * 0.45} fill={["#CDE8DF", "#FCE7C2", "#DDE5F2", "#F6D6D2"][i]} />)}
          <rect x={x + 16} y={y + h - 34} width={w * 0.4} height={18} fill="#2F3440" opacity={0.7} />
          <path d={`M${x + w * 0.6} ${y + h - 24} h${w * 0.3}`} stroke="#D7282F" strokeWidth={3} strokeDasharray="6 5" />
        </g>
      );
    case "rota":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={4} fill="#FFFFFF" stroke="#9AA7B3" strokeWidth={3} />
          <T x={x + 12} y={y + 22} s={13} a="start">排班表</T>
          {Array.from({ length: 4 }, (_, r) => Array.from({ length: 7 }, (_, c) => (
            <rect key={`${r}${c}`} x={x + 12 + c * ((w - 24) / 7)} y={y + 34 + r * ((h - 46) / 4)} width={(w - 24) / 7 - 4} height={(h - 46) / 4 - 4} fill={(r + c) % 3 === 0 ? "#CDE8DF" : (r + c) % 3 === 1 ? "#FCE7C2" : "#EEF1F4"} />
          )))}
        </g>
      );
    case "cctv":
      return (
        <Screen x={x} y={y} w={w} h={h}>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={x + 12 + (i % 2) * ((w - 24) / 2)} y={y + 12 + Math.floor(i / 2) * ((h - 24) / 2)} width={(w - 24) / 2 - 4} height={(h - 24) / 2 - 4} fill={["#4A5A52", "#52606B", "#5A5348", "#4B5566"][i]} />)}
          <circle cx={x + w - 20} cy={y + 18} r={4} fill="#E5484D" />
        </Screen>
      );
    case "radio":
      return (
        <g>
          <rect x={x + w * 0.62} y={y + 2} width={6} height={22} fill="#2F3440" />
          <rect x={x + 12} y={y + 20} width={w - 24} height={h - 22} rx={6} fill="#2F3440" />
          <rect x={x + 18} y={y + 28} width={w - 36} height={16} rx={2} fill="#9FD3C7" />
        </g>
      );
    case "cabinet":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={3} fill="#AEB7C0" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={x + 6} y={y + 6 + i * (h / 3)} width={w - 12} height={h / 3 - 10} rx={2} fill="#C9D1D9" />
              <rect x={cx - 14} y={y + 20 + i * (h / 3)} width={28} height={6} rx={3} fill="#6B7380" />
            </g>
          ))}
        </g>
      );
    case "calc":
      return (
        <g>
          <rect x={x + 6} y={y + 4} width={w - 12} height={h - 8} rx={6} fill="#3B4250" />
          <rect x={x + 12} y={y + 10} width={w - 24} height={16} rx={2} fill="#C9E4D4" />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={x + 12 + (i % 3) * ((w - 24) / 3)} y={y + 32 + Math.floor(i / 3) * 12} width={(w - 24) / 3 - 4} height={8} rx={2} fill="#AEB7C0" />)}
        </g>
      );
    /* ---- assessment */
    case "chart":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={4} fill="#FFFFFF" stroke="#9AA7B3" strokeWidth={3} />
          <circle cx={x + w * 0.32} cy={cy + 6} r={Math.min(w, h) * 0.3} fill="#9DB4D6" />
          <path d={`M${x + w * 0.32} ${cy + 6} V${cy + 6 - Math.min(w, h) * 0.3} A${Math.min(w, h) * 0.3} ${Math.min(w, h) * 0.3} 0 0 1 ${x + w * 0.32 + Math.min(w, h) * 0.3} ${cy + 6}z`} fill={BRAND} />
          <path d={`M${x + w * 0.32} ${cy + 6} L${x + w * 0.32 + Math.min(w, h) * 0.3} ${cy + 6} A${Math.min(w, h) * 0.3} ${Math.min(w, h) * 0.3} 0 0 1 ${x + w * 0.32} ${cy + 6 + Math.min(w, h) * 0.3}z`} fill={STAR} />
          <Lines x={x + w * 0.62} y={y + 30} w={w * 0.3} n={5} gap={16} />
        </g>
      );
    case "pointer":
      return (
        <g>
          <rect x={x + 6} y={cy - 7} width={w - 24} height={14} rx={7} fill="#3B4250" />
          <circle cx={x + w - 14} cy={cy} r={5} fill="#E5484D" />
        </g>
      );
    case "lectern":
      return (
        <g>
          <path d={`M${x + 4} ${y + 10} h${w - 8} l-10 40 h${-(w - 28)}z`} fill="#6F5640" />
          <rect x={x + 30} y={y + 50} width={w - 60} height={h - 50} fill="#8B6B4E" />
          <StarMark x={cx} y={y + 100} s={1} />
        </g>
      );
    case "score":
      return (
        <g>
          <Doc x={x} y={y} w={w} h={h} title="评分表" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${x + w - 34} ${y + 38 + i * 14} l4 4 l7 -8`} stroke={BRAND} strokeWidth={2.5} fill="none" />)}
        </g>
      );
    case "timer":
      return (
        <g>
          <rect x={x + 8} y={y + 10} width={w - 16} height={h - 14} rx={8} fill="#2F3440" />
          <T x={cx} y={cy + 8} s={Math.min(22, (w - 16) / 3)} c="#F2C14E">09:59</T>
        </g>
      );
    case "seats":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={x + 6 + i * (w / 3)} y={y + 10} width={w / 3 - 14} height={h * 0.4} rx={8} fill="#4A5262" />
              <rect x={x + 2 + i * (w / 3)} y={y + 10 + h * 0.4} width={w / 3 - 6} height={18} rx={6} fill="#5C6474" />
              <rect x={x + i * (w / 3) + w / 6 - 8} y={y + 28 + h * 0.4} width={6} height={h * 0.4} fill="#6B7380" />
            </g>
          ))}
        </g>
      );
    /* ---- offer */
    case "offer":
      return <Doc x={x} y={y} w={w} h={h} title="录用通知书" seal />;
    case "pay":
      return (
        <g>
          <Doc x={x} y={y} w={w} h={h} title="薪资结构表" />
          {[0, 1, 2].map((i) => <rect key={i} x={x + w - 44} y={y + 36 + i * 14} width={28} height={6} rx={3} fill={STAR} />)}
        </g>
      );
    case "contract":
      return (
        <g>
          <rect x={x + 10} y={y + 2} width={w - 16} height={h - 10} rx={3} fill="#F1EEE8" stroke="#CFC8BC" strokeWidth={2} />
          <Doc x={x} y={y + 6} w={w - 6} h={h - 6} title="劳动合同" />
          <rect x={x + 12} y={y + 8} width={14} height={5} fill="#8B95A1" />
        </g>
      );
    case "handbook":
      return (
        <g>
          <rect x={x + 10} y={y + 8} width={w - 20} height={h - 14} rx={4} fill={BRAND} />
          <rect x={x + 10} y={y + 8} width={14} height={h - 14} fill={BRAND_D} />
          <StarMark x={cx + 6} y={cy - 16} s={1.1} />
          <T x={cx + 6} y={cy + 30} s={15} c="#FFFFFF">员工手册</T>
        </g>
      );
    case "checklist":
      return (
        <g>
          <rect x={x + 14} y={y + 10} width={w - 28} height={h - 14} rx={6} fill="#C69C6D" />
          <rect x={x + 22} y={y + 22} width={w - 44} height={h - 34} fill="#FFFFFF" />
          <rect x={cx - 20} y={y + 4} width={40} height={14} rx={4} fill="#8B95A1" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={x + 30} y={y + 36 + i * 24} width={12} height={12} fill="none" stroke={BRAND} strokeWidth={2} />
              {i < 2 && <path d={`M${x + 31} ${y + 42 + i * 24} l4 4 l7 -9`} stroke={BRAND} strokeWidth={2.5} fill="none" />}
              <rect x={x + 50} y={y + 39 + i * 24} width={w - 90} height={6} rx={3} fill="#C5CCD4" />
            </g>
          ))}
        </g>
      );
    case "pen":
      return (
        <g transform={`rotate(-8 ${cx} ${cy})`}>
          <rect x={x + 6} y={cy - 6} width={w - 30} height={12} rx={6} fill="#2F3440" />
          <path d={`M${x + w - 24} ${cy - 6} l18 6 l-18 6z`} fill="#D9B44A" />
          <rect x={x + 16} y={cy - 9} width={30} height={4} fill="#D9B44A" />
        </g>
      );
    default:
      return <Card x={x} y={y} w={w} h={h} />;
  }
}

/* ------------------------------------------------------------------ interviewers */

type HairStyle = "bob" | "bun" | "short" | "side" | "long" | "pony" | "grey" | GaiaHairStyle;

interface PersonLook {
  skin: string;
  shade: string;
  hair: string;
  hairStyle: HairStyle;
  /** Headband / hair-tie colour for the shared styles. */
  hairAccent?: string;
  lips: string;
  /** Sleeve (jacket or shirt) and its outline. */
  sleeve: string;
  edge: string;
  shirt: string;
  jacket?: string;
  tie?: string;
  polo?: boolean;
  glasses?: boolean;
  lines?: boolean;
  stubble?: boolean;
  necklace?: boolean;
  badge?: string;
  /** A tailored garment from the shared wardrobe (replaces shirt/jacket). */
  garment?: Garment;
  prop?: FigureProp;
}

const LOOKS: Partial<Record<NpcId, PersonLook>> = {
  // 林小姐 HR recruiter: 60s flipped bob with a navy headband, sky-blue blouse under a navy blazer, lanyard badge
  rjob_lin: { skin: "#F4CDB2", shade: "#E0AE8E", hair: "#2B211F", hairStyle: "flip_bob", hairAccent: "#2C3A5A", lips: "#D45C66", sleeve: "#2C3A5A", edge: "#1E2840", shirt: "#CFE3F5", jacket: "#2C3A5A", badge: "林 · 招聘", prop: "tablet", garment: { kind: "blazer", color: "#2C3A5A", edge: "#1E2840", inner: "#CFE3F5", neck: "crew", accent: "#F2C14E" } },
  // 王经理 HR manager: neat side part, glasses, grey suit, blue shirt, navy tie
  rjob_wang: { skin: "#E9B791", shade: "#CF9870", hair: "#252022", hairStyle: "side_part", lips: "#B5675A", sleeve: "#6B7178", edge: "#474C52", shirt: "#DCE8F5", jacket: "#6B7178", tie: "#23395B", glasses: true, prop: "folder", garment: { kind: "blazer", color: "#6B7178", edge: "#474C52", inner: "#DCE8F5", tie: "#23395B", pattern: "check" } },
  // 陈主管 retail operations manager: sleek low chignon, white shirt, brand-green vest, tablet
  rjob_chen: { skin: "#F2C9A6", shade: "#DCA882", hair: "#3A2A24", hairStyle: "low_chignon", lips: "#C9566A", sleeve: "#FFFFFF", edge: "#B8B4AC", shirt: "#FFFFFF", jacket: BRAND, badge: "陈 · 运营", prop: "tablet" },
  // 李店长 store manager: quiff, green store polo, name badge, notepad
  rjob_li: { skin: "#E3AE85", shade: "#C88F66", hair: "#2A2322", hairStyle: "quiff", lips: "#B0604E", sleeve: BRAND, edge: BRAND_D, shirt: BRAND, polo: true, badge: "李 · 店长", prop: "notepad" },
  // 张总 regional director: receding grey hair swept back, charcoal suit, burgundy tie
  rjob_zhang: { skin: "#E7B48E", shade: "#CC946C", hair: "#57504E", hairStyle: "receding", lips: "#A85A4E", sleeve: "#33363D", edge: "#1E2025", shirt: "#FFFFFF", jacket: "#33363D", tie: "#7A2531", lines: true, garment: { kind: "blazer", color: "#33363D", edge: "#1E2025", inner: "#FFFFFF", tie: "#7A2531", pattern: "pinstripe", accent: "#E9E1D2" } },
  // 周同事 current employee: young, curtain fringe, casual knit over a collar
  rjob_zhou: { skin: "#F0C4A0", shade: "#D9A47E", hair: "#1F1A1A", hairStyle: "curtain", lips: "#BF6B5E", sleeve: "#8BA88E", edge: "#5E7A62", shirt: "#8BA88E", badge: "周 · 星禾", garment: { kind: "knit_sweater", color: "#8BA88E", edge: "#5E7A62", neck: "collar", inner: "#FFFFFF" } },
  // 赵先生 recruitment consultant: swept fringe, navy blazer, open collar, light stubble
  rjob_zhao: { skin: "#E6B08A", shade: "#CB9068", hair: "#231E1E", hairStyle: "swept_fringe", lips: "#AD5F50", sleeve: "#1F2E4A", edge: "#121C30", shirt: "#F2F4F7", jacket: "#1F2E4A", stubble: true, prop: "folder", garment: { kind: "blazer", color: "#1F2E4A", edge: "#121C30", inner: "#EDE6D8", neck: "turtle" } },
  // 刘女士 senior HRBP: long straight hair half-up, burgundy blazer, pearl necklace
  rjob_liu: { skin: "#F2CBAE", shade: "#DDAB8A", hair: "#2E2321", hairStyle: "half_up", hairAccent: "#7A2E3A", lips: "#B8434F", sleeve: "#7A2E3A", edge: "#561E28", shirt: "#F7EFE6", jacket: "#7A2E3A", necklace: true, lines: true, prop: "folder", garment: { kind: "blazer", color: "#7A2E3A", edge: "#561E28", inner: "#F7EFE6", neck: "crew", accent: "#E9C9A8" } },
  // 小雅 friend: long hair with a blunt fringe and high ponytail, mustard cardigan, glasses
  rjob_friend: { skin: "#EFC39F", shade: "#D9A47E", hair: "#3B2A24", hairStyle: "blunt_pony", hairAccent: "#E2A93B", lips: "#CF5D6E", sleeve: "#E2A93B", edge: "#A9781E", shirt: "#FFF8EC", jacket: "#E2A93B", glasses: true, garment: { kind: "cardigan", color: "#E2A93B", edge: "#A9781E", inner: "#FFF8EC", motif: "flowers", accent: "#FFF3E0" } },
  // 城市出行记 cast (same rig, their own looks)
  // 小李 colleague: curly messy bun with a fringe, coral cardigan over a cream blouse, glasses
  colleague_xiaoli: { skin: "#F2C9A6", shade: "#DCA882", hair: "#2B211F", hairStyle: "curly_bun", hairAccent: "#FF8383", lips: "#D45C66", sleeve: "#FF8383", edge: "#C95E5E", shirt: "#FFFDF9", jacket: "#FF8383", glasses: true, garment: { kind: "cardigan", color: "#FF8383", edge: "#C95E5E", inner: "#FFFDF9", motif: "flowers", accent: "#FFFDF9" } },
  // 王师傅 DiDi driver: textured crop, stubble, laugh lines, grey work jacket over a white shirt
  driver_wang: { skin: "#E0A87E", shade: "#C48A60", hair: "#262122", hairStyle: "textured_crop", lips: "#A85A4E", sleeve: "#5E6670", edge: "#3E444C", shirt: "#F2F4F7", jacket: "#5E6670", stubble: true, lines: true, garment: { kind: "trucker", color: "#5E6670", edge: "#3E444C", inner: "#F2F4F7", accent: "#C9C4BA" } },
  // 陈阿姨 local auntie: silver bob, plum cardigan, pearl necklace
  auntie_chen: { skin: "#F0C7A6", shade: "#D8A783", hair: "#8C8582", hairStyle: "silver_bob", lips: "#B5566A", sleeve: "#9E4A6A", edge: "#713248", shirt: "#F4E3D0", jacket: "#9E4A6A", necklace: true, lines: true, garment: { kind: "cardigan", color: "#9E4A6A", edge: "#713248", inner: "#F4E3D0", motif: "flowers", accent: "#F4C2D0" } },
  // 小张 close friend: tousled top, peach hoodie
  friend_xiaozhang: { skin: "#EDBF98", shade: "#D49E76", hair: "#1F1A1A", hairStyle: "tousled", lips: "#B9675A", sleeve: "#FFC193", edge: "#D99A66", shirt: "#FFC193", garment: { kind: "hoodie", color: "#FFC193", edge: "#D99A66" } },
  // 地铁工作人员 station staff: low chignon, navy uniform, red tie, staff badge
  metro_staff: { skin: "#F2CBAE", shade: "#DDAB8A", hair: "#2A211F", hairStyle: "low_chignon", hairAccent: "#FF3737", lips: "#C9566A", sleeve: "#24395E", edge: "#16243E", shirt: "#FFFFFF", jacket: "#24395E", tie: "#FF3737", badge: "站务" },
  // 机场地勤 check-in agent: flipped bob with a yellow headband, teal uniform, yellow scarf-tie
  airport_staff: { skin: "#F4CDB2", shade: "#E0AE8E", hair: "#2B211F", hairStyle: "flip_bob", hairAccent: "#F2C14E", lips: "#D45C66", sleeve: "#2F6E7E", edge: "#1E4C58", shirt: "#FFFFFF", jacket: "#2F6E7E", tie: "#F2C14E", badge: "地勤" },
  // 滴滴客服 support agent: straight hime cut, cream shirt, soft coral jacket (always seen in the call card)
  didi_support: { skin: "#F1C8A8", shade: "#DAA885", hair: "#2E2321", hairStyle: "hime", lips: "#CF5D6E", sleeve: "#FFC193", edge: "#D99A66", shirt: "#FFF0EB", jacket: "#FFC193", prop: "tablet", garment: { kind: "blazer", color: "#FFC193", edge: "#D99A66", inner: "#FFF0EB", neck: "crew" } },
  // 交通专家 speaker: grey crew cut, glasses, charcoal suit, red tie
  panel_speaker: { skin: "#E7B48E", shade: "#CC946C", hair: "#57504E", hairStyle: "grey_crew", lips: "#A85A4E", sleeve: "#33363D", edge: "#1E2025", shirt: "#FFFFFF", jacket: "#33363D", tie: "#FF3737", glasses: true, lines: true, garment: { kind: "blazer", color: "#33363D", edge: "#1E2025", inner: "#FFFFFF", tie: "#FF3737", pattern: "check", accent: "#FFFFFF" } },
};

const TORSO = "M66 640 L84 388 Q94 338 150 324 L250 324 Q306 338 316 388 L334 640z";

/** Grey-haired styles get soft grey brows. */
const GREY_BROW = new Set<HairStyle>(["grey", "receding", "grey_crew", "silver_bob"]);

function Hair({ look, back }: { look: PersonLook; back?: boolean }) {
  const c = look.hair;
  if (isGaiaHairStyle(look.hairStyle)) {
    return back ? <HairBack style={look.hairStyle} color={c} accent={look.hairAccent} /> : <HairFront style={look.hairStyle} color={c} accent={look.hairAccent} />;
  }
  switch (look.hairStyle) {
    case "bun":
      return back ? <circle cx={200} cy={80} r={38} fill={c} /> : (
        <g>
          <path d="M118 170 Q112 92 200 88 Q288 92 282 170 Q270 128 232 120 Q210 140 160 136 Q130 140 118 170z" fill={c} />
          <HairShine />
        </g>
      );
    case "pony":
      return back ? <path d="M250 120 Q330 150 300 300 Q286 250 260 200z" fill={c} /> : (
        <g>
          <path d="M116 172 Q110 90 200 86 Q290 90 284 172 Q272 124 226 116 Q180 128 140 132 Q122 144 116 172z" fill={c} />
          <HairShine />
        </g>
      );
    case "short":
      return back ? null : (
        <g>
          <path d="M120 168 Q110 84 204 84 Q290 88 282 160 Q272 118 236 112 Q196 132 140 124 Q126 138 120 168z" fill={c} />
          <HairShine opacity={0.18} />
        </g>
      );
    case "side":
      return back ? null : (
        <g>
          <path d="M120 170 Q112 86 200 84 Q288 86 282 166 Q276 124 250 112 Q186 104 150 128 Q128 140 120 170z" fill={c} />
          <path d="M150 128 Q190 100 250 112" stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" />
          <HairShine opacity={0.16} />
        </g>
      );
    case "grey":
      return back ? null : (
        <g>
          <path d="M122 164 Q116 92 202 90 Q284 94 278 160 Q270 120 244 112 Q190 104 152 126 Q130 136 122 164z" fill={c} />
          <path d="M124 160 q-4 -24 6 -38 M276 156 q4 -24 -6 -38" stroke="#A39D9A" strokeWidth={9} strokeLinecap="round" />
          <HairShine opacity={0.14} />
        </g>
      );
    case "bob":
      return back ? <path d="M108 170 Q104 84 200 82 Q296 84 292 170 L296 262 Q284 276 268 266 L132 266 Q116 276 104 262z" fill={c} /> : (
        <g>
          <path d="M116 176 Q112 96 200 90 Q288 96 284 176 Q266 118 214 116 Q172 150 116 176z" fill={c} />
          <HairShine />
        </g>
      );
    case "long":
      return back ? <path d="M104 170 Q100 80 200 78 Q300 80 296 170 L306 380 Q270 396 246 372 L154 372 Q130 396 94 380z" fill={c} /> : (
        <g>
          <path d="M114 178 Q110 92 200 88 Q290 92 286 178 Q276 140 250 130 L150 132 Q124 140 114 178z M150 132 Q172 158 200 150 Q228 158 250 130" fill={c} />
          <HairShine />
        </g>
      );
  }
}

function Outfit({ look }: { look: PersonLook }) {
  if (look.garment) {
    return (
      <g>
        <GarmentArt g={look.garment} />
        {look.necklace && [-30, -18, -6, 6, 18, 30].map((dx) => <circle key={dx} cx={200 + dx} cy={352 + Math.abs(dx) * -0.4 + 8} r={4.5} fill="#F7F3EA" stroke="#D9D2C4" strokeWidth={1} />)}
        {look.badge && (
          <g>
            <path d="M176 340 L196 420 M224 340 L204 420" stroke={BRAND} strokeWidth={4} />
            <rect x={178} y={418} width={44} height={30} rx={4} fill="#FFFFFF" stroke={BRAND} strokeWidth={2} />
          </g>
        )}
      </g>
    );
  }
  return (
    <g>
      <path d={TORSO} fill={look.shirt} />
      {look.polo ? (
        <>
          <path d="M166 316 l34 30 l34 -30 l10 22 l-44 22 l-44 -22z" fill={BRAND_D} />
          <path d="M200 346 V420" stroke={BRAND_D} strokeWidth={3} />
          {[368, 396].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#FFFFFF" />)}
          <StarMark x={140} y={420} s={0.8} />
        </>
      ) : (
        <>
          <path d="M166 312 l34 30 l34 -30 l8 22 l-42 16 l-42 -16z" fill={look.shirt} stroke="#00000022" strokeWidth={2} />
          {look.tie && <path d="M192 338 l8 8 l8 -8 l-3 92 l-5 10 l-5 -10z" fill={look.tie} />}
        </>
      )}
      {look.jacket && !look.polo && (
        <>
          <path d="M84 390 Q94 338 150 324 L176 330 L196 470 L150 640 H70z M316 390 Q306 338 250 324 L224 330 L204 470 L250 640 H330z" fill={look.jacket} />
          <path d="M150 324 L176 330 L170 380 L196 470 M250 324 L224 330 L230 380 L204 470" stroke="#00000033" strokeWidth={3} fill="none" />
          <path d="M120 500 h36 M244 500 h36" stroke="#00000030" strokeWidth={4} />
        </>
      )}
      {look.necklace && [-30, -18, -6, 6, 18, 30].map((dx) => <circle key={dx} cx={200 + dx} cy={352 + Math.abs(dx) * -0.4 + 8} r={4.5} fill="#F7F3EA" stroke="#D9D2C4" strokeWidth={1} />)}
      {look.badge && (
        <g>
          {!look.polo && <path d="M176 340 L196 420 M224 340 L204 420" stroke={BRAND} strokeWidth={4} />}
          <rect x={look.polo ? 226 : 178} y={look.polo ? 404 : 418} width={look.polo ? 66 : 44} height={look.polo ? 24 : 30} rx={4} fill="#FFFFFF" stroke={BRAND} strokeWidth={2} />
          {look.polo && (
            <text x={259} y={421} textAnchor="middle" fontSize={11} fontWeight={700} fill={BRAND_D} fontFamily="'Noto Sans SC',sans-serif">
              {look.badge}
            </text>
          )}
        </g>
      )}
      <BodyShade d={TORSO} />
      {look.polo && <Stitch d="M90 600 H310" color="#FFFFFF" opacity={0.3} />}
    </g>
  );
}

/** One interviewer in the shared 400 × 640 figure box. */
export function RetailPerson({ id, mood }: { id: NpcId; mood: FigureMood }) {
  const look = LOOKS[id] ?? LOOKS.rjob_lin!;
  const speaking = useNpcVoice((s) => s.speaking && (s.npcId === id || s.npcId === null));
  return (
    <g data-testid="npc-character" data-npc={id} data-state={speaking ? "speaking" : mood} data-mood={mood} pointerEvents="none">
      <RimGlow on={speaking} />
      <g className="npc-breathe">
        <BackHair mood={mood} speaking={speaking}>
          <Hair look={look} back />
        </BackHair>
        <Outfit look={look} />
        <Head mood={mood} speaking={speaking}>
          <Face seed={id} skin={look.skin} shade={look.shade} brow={GREY_BROW.has(look.hairStyle) ? "#5A5250" : look.hair} lips={look.lips} mood={mood} speaking={speaking} lines={look.lines} stubble={look.stubble} hair={<Hair look={look} />}>
            {look.glasses && (
              <g stroke="#3A3234" strokeWidth={4} fill="rgba(255,255,255,0.12)">
                <rect x={140} y={178} width={50} height={36} rx={12} />
                <rect x={210} y={178} width={50} height={36} rx={12} />
                <path d="M190 194 h20" fill="none" />
              </g>
            )}
          </Face>
        </Head>
        <Pose mood={mood} sleeve={look.sleeve} skin={look.skin} shade={look.shade} outline={look.edge} prop={look.prop} />
      </g>
      <MoodAccent mood={mood} />
    </g>
  );
}

/** A standalone portrait (head and shoulders) for cards and the simulator. */
export function RetailPortrait({ id, size = 56, mood = "idle" }: { id: NpcId; size?: number; mood?: FigureMood }) {
  return (
    <svg viewBox="70 60 260 300" width={size} height={size * (300 / 260)} aria-hidden className="shrink-0">
      <rect x={70} y={60} width={260} height={300} rx={40} fill="#E8EEF2" />
      <RetailPerson id={id} mood={mood} />
    </svg>
  );
}
