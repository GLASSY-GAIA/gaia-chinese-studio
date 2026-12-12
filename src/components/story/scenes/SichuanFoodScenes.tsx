"use client";
import type { ReactNode } from "react";
import { STAGE_H, STAGE_W, type SichuanProp } from "@/data/stories/sichuan/world";
import { useNpcVoice } from "@/lib/story/ttsEngine";
import type { NpcId, SichuanBackgroundId } from "@/types/story";
import { CeilingBeams, Counter25D, PerspectiveFloor, Stool25D, Table25D, WarmLight } from "../SceneDepthLayout";
import { BodyShade, Face, HairShine, BackHair, Head, MoodAccent, Pose, RimGlow, type FigureMood, type FigureProp } from "../art/Figure";
import { GarmentArt, type Garment } from "../art/Clothing";
import { HairBack, HairFront, isGaiaHairStyle, type GaiaHairStyle } from "../art/HairStyles";

/*
 * 四川街头美食探索记: original warm, vivid street-food scenes drawn in SVG (viewBox 0 0 1200 675).
 *
 *   SichuanRoom      the backdrop of one scene: sky / walls, light of the hour, the counter
 *   SichuanPropArt   one teachable prop drawn exactly inside its rectangle (no text brands)
 *   SichuanPerson    the speaking NPC on the shared Figure rig (face, pose, moods, speaking glow)
 *
 * No real shop signage or logos: signs carry only generic words (面, 早餐, 茶, 夜市…).
 */

const INK = "#37343A";
const FONT = "'Noto Sans SC','PingFang SC',sans-serif";

/* ------------------------------------------------------------------ light */

const SKY: Record<string, [string, string]> = {
  dusk: ["#F7A766", "#FCE1B0"],
  morning: ["#BFE3F2", "#FFF3DA"],
  day: ["#A9D8F0", "#F4F9FF"],
  night: ["#1C2148", "#3A2C5C"],
  indoor: ["#F3E2C7", "#F9EEDC"],
};

function Gradient({ id, top, bottom }: { id: string; top: string; bottom: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={top} />
      <stop offset="1" stopColor={bottom} />
    </linearGradient>
  );
}

function Glow({ x, y, r, color = "#FFC76B", o = 0.55 }: { x: number; y: number; r: number; color?: string; o?: number }) {
  return <circle cx={x} cy={y} r={r} fill={color} opacity={o} style={{ filter: "blur(18px)" }} data-decor />;
}

function Steam({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={5 * s} fill="none" strokeLinecap="round" className="sc-steam" data-decor>
      <path d={`M${x} ${y} q${-12 * s} ${-22 * s} 0 ${-44 * s} q${12 * s} ${-22 * s} 0 ${-44 * s}`} />
      <path d={`M${x + 22 * s} ${y + 6 * s} q${-10 * s} ${-18 * s} 0 ${-36 * s} q${10 * s} ${-18 * s} 0 ${-36 * s}`} opacity={0.7} />
    </g>
  );
}

function Lantern({ x, y, s = 1, lit = true }: { x: number; y: number; s?: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} data-surface="lantern">
      {lit && <Glow x={0} y={30} r={46} o={0.45} />}
      <path d="M0 -20 V0" stroke={INK} strokeWidth={3} />
      <rect x={-14} y={0} width={28} height={8} fill="#2B2226" />
      <ellipse cx={0} cy={32} rx={30} ry={26} fill="#E2453C" />
      <path d="M-18 14 Q-26 32 -18 50 M0 8 V56 M18 14 Q26 32 18 50" stroke="#B22E2A" strokeWidth={2.5} fill="none" />
      <ellipse cx={-10} cy={24} rx={8} ry={12} fill="#FFFFFF" opacity={0.25} />
      <rect x={-14} y={56} width={28} height={8} fill="#2B2226" />
      <path d="M-6 64 v16 M0 64 v20 M6 64 v16" stroke="#F2B640" strokeWidth={2.5} />
    </g>
  );
}

function Queue({ tone = "#2B2540" }: { tone?: string }) {
  // Rush hour: a soft row of waiting silhouettes behind the counter line.
  return (
    <g opacity={0.5} fill={tone} pointerEvents="none" data-testid="rush-queue" data-surface="customer">
      {[560, 620, 690, 740].map((x, i) => (
        <g key={x} transform={`translate(${x} ${300 + (i % 2) * 10})`}>
          <circle cx={0} cy={0} r={22} />
          <path d="M-34 120 Q-30 34 0 30 Q30 34 34 120z" />
        </g>
      ))}
    </g>
  );
}

/** Tiled eaves, as on old Chengdu streets. */
function Eaves({ x, y, w, color = "#4A4550" }: { x: number; y: number; w: number; color?: string }) {
  return (
    <g data-surface="eaves">
      <path d={`M${x - 20} ${y + 40} Q${x + w / 2} ${y + 10} ${x + w + 20} ${y + 40} L${x + w} ${y} L${x} ${y}z`} fill={color} />
      {Array.from({ length: Math.floor(w / 22) }, (_, i) => (
        <path key={i} d={`M${x + i * 22} ${y + 4} v${30}`} stroke="#000" strokeOpacity={0.18} strokeWidth={6} />
      ))}
    </g>
  );
}

/* ------------------------------------------------------------------ rooms */

export function SichuanRoom({ id, light, rush }: { id: SichuanBackgroundId; light: string; rush?: boolean }) {
  const [top, bottom] = SKY[light] ?? SKY.day;
  const g = `sc-sky-${id}`;
  return (
    <g pointerEvents="none" data-testid="sichuan-room">
      <defs>
        <Gradient id={g} top={top} bottom={bottom} />
        <Gradient id={`${g}-wood`} top="#9A5B34" bottom="#6E3C22" />
        <Gradient id={`${g}-floor`} top="#C9A27A" bottom="#9E7A58" />
      </defs>
      <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill={`url(#${g})`} data-surface={SKY_SURFACE[id]} />
      {ROOM[id]?.(g)}
      {rush && <Queue tone={light === "night" ? "#0F1230" : "#5B4A44"} />}
    </g>
  );
}

/**
 * 老面馆 on the 3-plane depth system (SceneDepthLayout):
 *   plane 1  timber rafters (HUD band, nothing clickable) → tiled eave → red wall with the hanging
 *            sign, the framed menu board and the lit kitchen pass-through window
 *   plane 2  the service counter with an angled oak top; the noodle pot sits in a burner ring on it
 *   plane 3  the slate floor in perspective, the dining table in front of the counter, two stools
 */
export const NOODLE = {
  floor: 440,
  counter: { x: 30, w: 640, top: 318, depth: 36 },
  table: { x: 136, w: 446, top: 424, depth: 78, legsTo: 600 },
  burner: { cx: 174, y: 340 },
} as const;

function NoodleShopRoom({ g }: { g: string }) {
  const { floor, counter: c, table: t, burner } = NOODLE;
  return (
    <>
      {/* plane 1: ceiling, eave, wall */}
      <CeilingBeams h={58} fill="#4A2219" light="#6B3326" />
      <Eaves x={0} y={58} w={STAGE_W} color="#4A4550" />
      <rect x={0} y={100} width={STAGE_W} height={floor - 100} fill="#8E3B2E" data-surface="wall" />
      <rect x={0} y={100} width={STAGE_W} height={14} fill="#5C2A20" data-surface="beam" />
      {[0, 320, 540, 930, 1176].map((x) => <rect key={x} x={x} y={100} width={24} height={floor - 100} fill="#5C2A20" data-surface="pillar" />)}
      {/* kitchen pass-through window, recessed and lit from inside */}
      <g data-testid="kitchen-window" data-surface="kitchenWindow">
        <rect x={553} y={148} width={330} height={190} fill="#3E1E16" />
        <rect x={565} y={160} width={306} height={170} fill="#F6D8A8" />
        <g data-surface="frostedGlass">
          <rect x={565} y={160} width={306} height={58} fill="#FFF3DE" opacity={0.7} />
          <path d="M565 218 H871 M667 160 V218 M769 160 V218" stroke="#C9A77A" strokeWidth={4} />
        </g>
        <path d="M600 236 H850" stroke="#8C6A44" strokeWidth={6} data-surface="rail" />
        {[620, 650, 680].map((x, i) => (
          <g key={x} stroke="#7D858C" strokeWidth={3} fill="#A9B0B6" data-surface="ladle">
            <path d={`M${x} 236 V${270 + i * 6}`} />
            <ellipse cx={x} cy={276 + i * 6} rx={9} ry={6} />
          </g>
        ))}
        {[740, 790].map((x) => (
          <g key={x} data-surface="plates">
            {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={x} cy={318 - k * 9} rx={20} ry={6} fill="#FBF6EC" stroke="#B9A88E" strokeWidth={2} />)}
          </g>
        ))}
        <rect x={553} y={148} width={330} height={190} fill="none" stroke="#5C2A20" strokeWidth={10} />
        <rect x={565} y={160} width={306} height={18} fill="#000" opacity={0.12} data-decor />
      </g>
      <WarmLight id={`${g}-win`} x={718} y={250} r={260} color="#FFD9A0" o={0.3} />
      {/* plane 3 floor (drawn before the counter so the counter stands on it) */}
      <PerspectiveFloor id={`${g}-fl`} y={floor} a="#4E7A68" b="#5D8B78" vx={520} />
      {/* plane 2: service counter with the burner the pot sits in */}
      <Counter25D x={c.x} w={c.w} top={c.top} depth={c.depth} floor={floor} topFill="#B87A44" frontFill="#8B4D2B" edge="#D9A066" panels={5} tile="#6E3A22" />
      <g data-testid="burner" data-surface="stove">
        <ellipse cx={burner.cx} cy={burner.y} rx={76} ry={13} fill="#2B2628" stroke={INK} strokeWidth={3} />
        <ellipse cx={burner.cx} cy={burner.y - 2} rx={64} ry={9} fill="#3E3639" />
        <path d={`M${burner.cx - 60} ${burner.y - 2} H${burner.cx + 60} M${burner.cx} ${burner.y - 10} V${burner.y + 7}`} stroke="#141214" strokeWidth={3} />
        <ellipse cx={burner.cx} cy={burner.y + 1} rx={46} ry={5} fill="#FF8A3D" opacity={0.55} />
      </g>
      {/* plane 3: a stool tucked by the table's far end, the dining table */}
      <Stool25D x={58} y={440} w={74} h={90} seat="#C9733E" />
      <Table25D x={t.x} w={t.w} top={t.top} depth={t.depth} floor={t.legsTo} fill="#D1945A" legFill="#8F5229" />
      <WarmLight id={`${g}-lamp`} x={330} y={230} r={300} color="#FFC98A" o={0.18} />
    </>
  );
}

/** What the full-stage backdrop is: open sky outdoors, the room's wall indoors. */
const SKY_SURFACE: Record<SichuanBackgroundId, string> = {
  sc_noodle_shop: "wall",
  sc_breakfast: "sky",
  sc_teahouse: "sky",
  sc_night_market: "sky",
  sc_wet_market: "wall",
  sc_kitchen: "wall",
  sc_leshan: "sky",
  sc_zigong: "wall",
  sc_archive: "wall",
  sc_edit_suite: "wall",
};

const ROOM: Record<SichuanBackgroundId, (g: string) => ReactNode> = {
  sc_noodle_shop: (g) => <NoodleShopRoom g={g} />,
  sc_breakfast: () => (
    <>
      <ellipse cx={180} cy={120} rx={160} ry={70} fill="#9FCB8E" data-surface="trees" data-behind="wall" />
      <ellipse cx={1050} cy={110} rx={180} ry={80} fill="#9FCB8E" data-surface="trees" data-behind="wall" />
      <rect x={0} y={130} width={STAGE_W} height={240} fill="#E9DCC6" data-surface="wall" />
      <Eaves x={0} y={110} w={STAGE_W} color="#5E5966" />
      {[160, 420, 680, 940].map((x) => <rect key={x} x={x} y={170} width={150} height={120} fill="#B7D4E4" stroke="#7B6B5E" strokeWidth={8} data-surface="window" />)}
      <PerspectiveFloor id="sc-bf-fl" y={370} a="#C7B9A6" b="#BBAC97" />
      <WarmLight id="sc-bf-sun" x={420} y={300} r={420} color="#FFF3DA" o={0.35} />
    </>
  ),
  sc_teahouse: () => (
    <>
      <rect x={0} y={170} width={STAGE_W} height={190} fill="#E6B54F" data-surface="wall" />
      <rect x={0} y={170} width={STAGE_W} height={16} fill="#8A3B2A" data-surface="beam" />
      <Eaves x={-20} y={120} w={1240} color="#56505E" />
      <path d="M840 360 V200 h300 v160" fill="#8A3B2A" data-surface="door" />
      <circle cx={990} cy={270} r={60} fill="#C7DDE6" stroke="#5C2A20" strokeWidth={10} data-surface="lattice" />
      <PerspectiveFloor id="sc-th-fl" y={360} a="#B9B0A2" b="#ADA393" />
      {/* low tea tables: angled tops, legs on the paving */}
      {[[30, 396, 440, 104], [610, 422, 140, 78]].map(([x, y, w, h]) => (
        <Table25D key={x} x={x} w={w} top={y - 12} depth={24} thick={10} floor={y + h} fill="#A86B38" legFill="#6B4A2E" inset={14} grain={false} />
      ))}
    </>
  ),
  sc_night_market: () => (
    <>
      <g data-surface="stars">{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 137) % 1200} cy={(i * 53) % 110 + 10} r={1.6} fill="#FFFFFF" opacity={0.6} />)}</g>
      <g data-surface="stringLights">
        <path d="M0 90 Q300 130 600 92 Q900 130 1200 92" stroke="#2C2440" strokeWidth={3} fill="none" />
        {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={40 + i * 75} cy={100 + Math.sin(i) * 12} r={7} fill={["#FFD166", "#F78C6B", "#7FD1B9"][i % 3]} />)}
      </g>
      {[[0, "#C4473A"], [300, "#2F7F7A"], [600, "#C98A2E"], [900, "#7B4B9A"]].map(([x, c]) => (
        <g key={x as number}>
          <rect x={x as number} y={150} width={290} height={330} fill="#2A2238" data-surface="stall" />
          <rect x={x as number} y={150} width={290} height={46} fill={c as string} data-surface="awning" />
          <Glow x={(x as number) + 145} y={260} r={120} color="#FFB35C" o={0.35} />
        </g>
      ))}
      <PerspectiveFloor id="sc-nm-fl" y={480} a="#3A2F2A" b="#463931" grout="rgba(255,220,180,0.12)" ao={0.4} />
      {/* stall cart (back) with an angled top, and a low table in front of it */}
      <Counter25D x={44} w={632} top={296} depth={24} floor={480} topFill="#9C7A58" frontFill="#5A4438" edge="#C9A27A" panels={4} />
      <Table25D x={80} w={700} top={430} depth={20} thick={8} floor={480} fill="#B07F58" legFill="#6B4A2E" inset={20} grain={false} />
      <WarmLight id="sc-nm-glow" x={360} y={300} r={340} color="#FFB35C" o={0.22} />
    </>
  ),
  sc_wet_market: () => (
    <>
      <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill="#E7EEE3" data-surface="wall" />
      <path d="M0 40 L600 0 L1200 40 V60 H0z" fill="#8FA7A0" data-surface="roof" />
      <g data-surface="pillar">{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 130} 60 V260`} stroke="#B8C6BF" strokeWidth={6} />)}</g>
      {[200, 520, 840].map((x) => (
        <g key={x} data-surface="lamp">
          <path d={`M${x} 60 v40`} stroke={INK} strokeWidth={2} />
          <Glow x={x} y={110} r={40} o={0.5} />
          <path d={`M${x - 18} 100 h36 l-6 14 h-24z`} fill="#F2C14E" />
        </g>
      ))}
      <rect x={0} y={260} width={STAGE_W} height={50} fill="#D2DCD4" data-surface="wall" />
      <PerspectiveFloor id="sc-wm-fl" y={500} a="#B5BDB4" b="#A9B2A8" />
      <Counter25D x={-10} w={1220} top={444} depth={24} floor={500} topFill="#E4EAE3" frontFill="#4E8C6A" edge="#FFFFFF" panels={8} inset={0} />
      {/* overhead rail the chilies, steelyard and pork hang from */}
      <g data-surface="rail">
        <path d="M20 136 H790" stroke="#7E8A86" strokeWidth={8} strokeLinecap="round" />
        <path d="M130 60 V136 M650 60 V136" stroke="#7E8A86" strokeWidth={6} />
      </g>
    </>
  ),
  sc_kitchen: () => (
    <>
      <rect x={0} y={0} width={STAGE_W} height={420} fill="#F2EBDD" data-surface="wall" />
      <g data-surface="wallTiles">
        <rect x={0} y={160} width={STAGE_W} height={260} fill="#F2EBDD" />
        {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${i * 80} 160 V420`} stroke="#E0D6C4" strokeWidth={3} />)}
        {[200, 280, 360].map((y) => <path key={y} d={`M0 ${y} H1200`} stroke="#E0D6C4" strokeWidth={3} />)}
      </g>
      <g data-surface="window">
        <rect x={760} y={60} width={300} height={220} fill="#CDE7F2" stroke="#8A7A66" strokeWidth={12} />
        <path d="M910 60 V280 M760 170 H1060" stroke="#8A7A66" strokeWidth={8} />
      </g>
      <Glow x={910} y={170} r={160} color="#FFF4C8" o={0.5} />
      <Counter25D x={-10} w={1220} top={404} depth={32} floor={675} topFill="#D9B48A" frontFill="#B98E62" edge="#F0D2AA" panels={6} inset={0} />
    </>
  ),
  sc_leshan: () => (
    <>
      <path d="M0 230 Q200 120 380 200 Q560 110 760 190 Q980 100 1200 200 V300 H0z" fill="#9C7E8E" opacity={0.6} data-surface="hill" />
      <path d="M0 270 H1200 V330 H0z" fill="#7FB1C1" opacity={0.7} data-surface="river" />
      <rect x={0} y={300} width={STAGE_W} height={180} fill="#6D3E2A" data-surface="wall" />
      {[0, 240, 480, 720, 960].map((x) => <rect key={x} x={x} y={300} width={14} height={180} fill="#4A2618" data-surface="pillar" />)}
      <Eaves x={-10} y={270} w={1220} color="#3F3A44" />
      {[760, 1040].map((x) => <Lantern key={x} x={x} y={310} s={0.7} />)}
      <PerspectiveFloor id="sc-ls-fl" y={480} a="#8E8278" b="#82766C" />
      {/* snack counter with an angled top */}
      <Counter25D x={244} w={542} top={398} depth={24} floor={480} topFill="#B07F58" frontFill="#7A4A2E" edge="#D9A879" panels={4} />
    </>
  ),
  sc_zigong: () => (
    <>
      <rect x={0} y={0} width={STAGE_W} height={470} fill="#EADFCB" data-surface="wall" />
      <g data-surface="rafter">
        <path d="M0 0 H1200 V30 H0z" fill="#B48A5C" />
        {[0, 300, 600, 900].map((x) => <path key={x} d={`M${x} 30 L${x + 150} 0 L${x + 300} 30`} stroke="#8E6A44" strokeWidth={6} fill="none" />)}
      </g>
      <Glow x={600} y={60} r={260} color="#FFFFFF" o={0.45} />
      <Counter25D x={-10} w={1220} top={456} depth={30} floor={675} topFill="#C99B70" frontFill="#A07656" edge="#E2BC92" panels={6} inset={0} />
    </>
  ),
  sc_archive: () => (
    <>
      <rect x={0} y={0} width={STAGE_W} height={490} fill="#E9DCC3" data-surface="wall" />
      <rect x={0} y={0} width={STAGE_W} height={490} fill="#7A5236" opacity={0.08} data-decor />
      {[300, 900].map((x) => (
        <g key={x} data-surface="lamp">
          <path d={`M${x} 0 v40`} stroke={INK} strokeWidth={2} />
          <path d={`M${x - 30} 40 h60 l-12 24 h-36z`} fill="#2F5D50" />
          <Glow x={x} y={80} r={90} o={0.4} />
        </g>
      ))}
      <Counter25D x={-10} w={1220} top={476} depth={30} floor={675} topFill="#B07F58" frontFill="#8C5E3E" edge="#D3A275" panels={6} inset={0} />
    </>
  ),
  sc_edit_suite: () => (
    <>
      <rect x={0} y={0} width={STAGE_W} height={500} fill="#2B2D3E" data-surface="wall" />
      <Glow x={240} y={160} r={220} color="#6CA8FF" o={0.25} />
      <Glow x={980} y={180} r={180} color="#FF9F6B" o={0.18} />
      <Counter25D x={-10} w={1220} top={486} depth={30} floor={675} topFill="#6E5A50" frontFill="#4A3B36" edge="#8C786C" panels={6} inset={0} />
    </>
  ),
};

/** Which bare surface a stage point (stage units) falls on. */
export function sichuanSurfaceAt(bg: SichuanBackgroundId, x: number, y: number): "sky" | "street" | "wall" | "floor" | "table" {
  if (bg === "sc_noodle_shop") {
    const { counter: c, table: t, floor } = NOODLE;
    if (y >= t.top && y <= t.top + t.depth + 16 && x >= t.x && x <= t.x + t.w) return "table";
    if (y >= c.top && y < floor && x >= c.x && x <= c.x + c.w) return "table";
    return y >= floor ? "floor" : "wall";
  }
  const outdoor = bg === "sc_breakfast" || bg === "sc_teahouse" || bg === "sc_night_market" || bg === "sc_leshan";
  const counter = bg === "sc_kitchen" || bg === "sc_zigong" || bg === "sc_archive" || bg === "sc_edit_suite";
  const line = bg === "sc_kitchen" ? 420 : bg === "sc_zigong" ? 470 : bg === "sc_archive" ? 490 : bg === "sc_edit_suite" ? 500 : 480;
  if (outdoor && y < (bg === "sc_leshan" ? 270 : 120)) return "sky";
  if (y >= line) return counter ? "table" : outdoor ? "street" : "floor";
  if (x > 0 && y < line) return "wall";
  return "floor";
}

/* ------------------------------------------------------------------ props */

type Box = { x: number; y: number; w: number; h: number };
type Draw = (b: Box) => ReactNode;

const bowl = (b: Box, soup: string, top?: ReactNode) => {
  const cx = b.x + b.w / 2;
  const rw = b.w * 0.46;
  const y = b.y + b.h * 0.45;
  return (
    <g>
      <ellipse cx={cx} cy={b.y + b.h - 6} rx={rw * 0.9} ry={8} fill="#000" opacity={0.15} data-shadow />
      <path d={`M${cx - rw} ${y} Q${cx - rw * 0.9} ${b.y + b.h - 8} ${cx} ${b.y + b.h - 8} Q${cx + rw * 0.9} ${b.y + b.h - 8} ${cx + rw} ${y}z`} fill="#F7F2EA" stroke={INK} strokeWidth={3} />
      <path d={`M${cx - rw * 0.8} ${y + (b.h - 8 - (y - b.y)) * 0.55} h${rw * 1.6}`} stroke="#3B6EA5" strokeWidth={4} />
      <ellipse cx={cx} cy={y} rx={rw} ry={b.h * 0.13} fill={soup} stroke={INK} strokeWidth={3} />
      {top}
    </g>
  );
};

/**
 * A bowl on a tabletop seen from above at the table's angle: a perspective oval rim, a shallow body and a
 * contact shadow under its foot.
 */
const tableBowl = (b: Box, soup: string, top: (cx: number, cy: number, rx: number) => ReactNode, depth = 0.6) => {
  const cx = b.x + b.w / 2;
  const rx = b.w / 2 - 2;
  const ry = Math.min(b.h * 0.3, rx * 0.32);
  const rimY = b.y + ry + 2;
  const foot = b.y + b.h - 3;
  return (
    <g>
      <ellipse cx={cx} cy={foot} rx={rx * 0.72} ry={Math.max(3, ry * 0.4)} fill="rgba(45,39,48,0.24)" data-contact-shadow />
      <path d={`M${cx - rx} ${rimY} Q${cx - rx * 0.9} ${foot - 2} ${cx - rx * 0.35} ${foot - 2} H${cx + rx * 0.35} Q${cx + rx * 0.9} ${foot - 2} ${cx + rx} ${rimY}z`} fill="#F7F2EA" stroke={INK} strokeWidth={2.5} />
      <path d={`M${cx - rx * 0.8} ${rimY + (foot - rimY) * 0.5} Q${cx} ${rimY + (foot - rimY) * 0.5 + 4} ${cx + rx * 0.8} ${rimY + (foot - rimY) * 0.5}`} stroke="#3B6EA5" strokeWidth={3} fill="none" />
      <ellipse cx={cx} cy={rimY} rx={rx} ry={ry} fill="#F7F2EA" stroke={INK} strokeWidth={2.5} />
      <ellipse cx={cx} cy={rimY + 1} rx={rx * 0.86} ry={ry * depth * 1.2} fill={soup} />
      {top(cx, rimY, rx)}
    </g>
  );
};

const jar = (b: Box, body: string, lid: string, label?: string) => (
  <g>
    <rect x={b.x + b.w * 0.15} y={b.y + b.h * 0.08} width={b.w * 0.7} height={b.h * 0.14} rx={4} fill={lid} stroke={INK} strokeWidth={3} />
    <path d={`M${b.x + b.w * 0.1} ${b.y + b.h * 0.22} h${b.w * 0.8} q6 ${b.h * 0.35} 0 ${b.h * 0.74} h${-b.w * 0.8} q-6 ${-b.h * 0.39} 0 ${-b.h * 0.74}z`} fill={body} stroke={INK} strokeWidth={3} />
    <rect x={b.x + b.w * 0.18} y={b.y + b.h * 0.42} width={b.w * 0.64} height={b.h * 0.28} rx={3} fill="#FFF6E0" />
    {label && (
      <text x={b.x + b.w / 2} y={b.y + b.h * 0.6} textAnchor="middle" fontSize={Math.min(22, b.w * 0.24)} fontWeight={800} fill="#B3261E" fontFamily={FONT}>
        {label}
      </text>
    )}
  </g>
);

const sign = (b: Box, text: string, bgc = "#2D2A2E", fg = "#F6D26B") => (
  <g>
    <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={6} fill={bgc} stroke={INK} strokeWidth={4} />
    <rect x={b.x + 6} y={b.y + 6} width={b.w - 12} height={b.h - 12} rx={4} fill="none" stroke={fg} strokeOpacity={0.5} strokeWidth={2} />
    <text x={b.x + b.w / 2} y={b.y + b.h / 2 + b.h * 0.18} textAnchor="middle" fontSize={b.h * 0.5} fontWeight={900} fill={fg} fontFamily={FONT} letterSpacing={6}>
      {text}
    </text>
  </g>
);

const board = (b: Box, lines: string[], bgc = "#2F3B32") => {
  const lh = (b.h - 24) / lines.length;
  const fs = Math.min(22, lh * 0.62, (b.w - 28) / 6.5);
  const light = bgc === "#F4E9D4" || bgc === "#FFF6DA";
  return (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={6} fill={bgc} stroke="#8C6A44" strokeWidth={8} />
      {lines.map((t, i) => (
        <text key={t} x={b.x + 16} y={b.y + 12 + lh * (i + 0.5) + fs * 0.35} fontSize={fs} fontWeight={700} fill={light ? "#5C2A20" : "#FFF3D6"} fontFamily={FONT}>
          {t}
        </text>
      ))}
    </g>
  );
};

const sticks = (b: Box, n: number, food: string[]) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = b.x + 12 + (i * (b.w - 24)) / Math.max(1, n - 1);
      return (
        <g key={i} transform={`rotate(${(i - n / 2) * 3} ${x} ${b.y + b.h})`}>
          <path d={`M${x} ${b.y + 4} V${b.y + b.h - 4}`} stroke="#D9B77E" strokeWidth={3} />
          {food.map((c, k) => <ellipse key={k} cx={x} cy={b.y + 16 + k * 16} rx={7} ry={7} fill={c} stroke={INK} strokeWidth={1.5} />)}
        </g>
      );
    })}
  </g>
);

const SHARED: Record<string, Draw> = {
  lantern: (b) => <Lantern x={b.x + b.w / 2} y={b.y + 18} s={Math.min(b.w / 64, b.h / 110)} />,
  lanterns: (b) => (
    <g>
      <path d={`M${b.x} ${b.y + 8} Q${b.x + b.w / 2} ${b.y + 26} ${b.x + b.w} ${b.y + 8}`} stroke={INK} strokeWidth={3} fill="none" />
      {[0.12, 0.38, 0.62, 0.88].map((t) => <Lantern key={t} x={b.x + b.w * t} y={b.y + 14} s={0.5} />)}
    </g>
  ),
  pepper: (b) => (
    <g>
      {bowl({ x: b.x, y: b.y + b.h * 0.25, w: b.w, h: b.h * 0.75 }, "#8E2A1E")}
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={b.x + b.w * 0.2 + ((i * 37) % (b.w * 0.6))} cy={b.y + b.h * 0.56 + ((i * 13) % 10) - 5} r={4} fill="#A3322A" stroke={INK} strokeWidth={1} />)}
    </g>
  ),
  doubanjiang: (b) => jar(b, "#9E3A22", "#C9A86A", "豆瓣"),
};

const BY_SCENE: Partial<Record<SichuanBackgroundId, Record<string, Draw>>> = {
  sc_noodle_shop: {
    sign: (b) => (
      <g>
        {/* iron brackets from the beam */}
        <path d={`M${b.x + 30} ${b.y - 12} v14 M${b.x + b.w - 30} ${b.y - 12} v14`} stroke="#2B2226" strokeWidth={5} />
        <path d={`M${b.x + 18} ${b.y - 12} h24 M${b.x + b.w - 42} ${b.y - 12} h24`} stroke="#2B2226" strokeWidth={5} />
        <rect x={b.x + 4} y={b.y + 6} width={b.w} height={b.h} rx={6} fill="#000" opacity={0.22} />
        {sign(b, "老 面 馆")}
      </g>
    ),
    menu: (b) => (
      <g>
        <rect x={b.x + 4} y={b.y + 6} width={b.w} height={b.h} rx={6} fill="rgba(55,52,58,0.22)" />
        {board(b, ["担担面 ··· 12", "燃　面 ··· 13", "钟水饺 ··· 15", "抄　手 ··· 14"])}
        <path d={`M${b.x + 4} ${b.y + 4} H${b.x + b.w - 4}`} stroke="#C9A06A" strokeWidth={2} />
      </g>
    ),
    pot: (b) => {
      const cx = b.x + b.w / 2;
      const base = b.y + b.h - 4;
      const rw = b.w / 2 - 8;
      const rimY = b.y + 22;
      return (
        <g>
          <Steam x={cx - 14} y={rimY - 6} s={0.9} />
          <path d={`M${cx - rw} ${rimY} V${base - 10} Q${cx - rw} ${base} ${cx - rw + 12} ${base} H${cx + rw - 12} Q${cx + rw} ${base} ${cx + rw} ${base - 10} V${rimY}z`} fill="#A7AEB4" stroke={INK} strokeWidth={4} />
          <path d={`M${cx - rw + 10} ${rimY + 8} V${base - 12}`} stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={8} />
          <path d={`M${cx + rw - 18} ${rimY + 8} V${base - 12}`} stroke="#6E757B" strokeOpacity={0.5} strokeWidth={6} />
          <path d={`M${cx - rw - 10} ${rimY + 14} h10 M${cx + rw} ${rimY + 14} h10`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <ellipse cx={cx} cy={rimY} rx={rw} ry={12} fill="#EEE8DA" stroke={INK} strokeWidth={3} />
          <ellipse cx={cx} cy={rimY + 2} rx={rw - 10} ry={7} fill="#F7F1E4" />
        </g>
      );
    },
    chopsticks: (b) => (
      <g>
        <ellipse cx={b.x + b.w / 2} cy={b.y + b.h - 2} rx={b.w * 0.6} ry={4} fill="rgba(45,39,48,0.24)" data-contact-shadow />
        {[-6, -2, 2, 6].map((d, i) => <path key={d} d={`M${b.x + b.w / 2 + d} ${b.y + b.h * 0.4} L${b.x + b.w / 2 + d * 2.2} ${b.y + 2 + (i % 2) * 4}`} stroke={i % 2 ? "#E8CFA0" : "#C99E62"} strokeWidth={3} strokeLinecap="round" />)}
        <rect x={b.x + 3} y={b.y + b.h * 0.38} width={b.w - 6} height={b.h * 0.62 - 2} rx={5} fill="#B9C36A" stroke={INK} strokeWidth={2.5} />
        <path d={`M${b.x + 3} ${b.y + b.h * 0.62} h${b.w - 6} M${b.x + 3} ${b.y + b.h * 0.84} h${b.w - 6}`} stroke="#7E8A3A" strokeWidth={2} />
        <ellipse cx={b.x + b.w / 2} cy={b.y + b.h * 0.38} rx={(b.w - 6) / 2} ry={3} fill="#8E9A48" stroke={INK} strokeWidth={2} />
      </g>
    ),
    dandan: (b) =>
      tableBowl(b, "#C8471F", (cx, cy, rx) => (
        <g>
          <path d={`M${cx - rx * 0.55} ${cy} q${rx * 0.25} -6 ${rx * 0.5} 0 q${rx * 0.25} 6 ${rx * 0.5} 0`} stroke="#F3D58C" strokeWidth={4} fill="none" />
          <circle cx={cx + rx * 0.3} cy={cy - 1} r={5} fill="#6B3B22" />
          <circle cx={cx - rx * 0.25} cy={cy - 2} r={3.5} fill="#5FA34A" />
        </g>
      )),
    dumplings: (b) =>
      tableBowl(b, "#B3321E", (cx, cy, rx) => (
        <g>
          {[-0.4, 0, 0.4].map((t) => <path key={t} d={`M${cx + rx * t - 9} ${cy + 2} q9 -14 18 0z`} fill="#F8EEDC" stroke={INK} strokeWidth={1.6} />)}
        </g>
      )),
    pepper: (b) =>
      tableBowl(b, "#8E2A1E", (cx, cy, rx) => (
        <g>
          {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={cx - rx * 0.6 + ((i * 7) % 10) * rx * 0.13} cy={cy - 1 + ((i * 5) % 3) - 1} r={2.4} fill="#A3322A" stroke={INK} strokeWidth={0.8} />)}
        </g>
      ), 0.5),
    chili_oil: (b) => (
      <g>
        <ellipse cx={b.x + b.w / 2} cy={b.y + b.h - 2} rx={b.w * 0.52} ry={5} fill="rgba(45,39,48,0.24)" data-contact-shadow />
        {jar(b, "#C0301E", "#E6C36A", "红油")}
      </g>
    ),
    vinegar: (b) => (
      <g>
        <ellipse cx={b.x + b.w / 2} cy={b.y + b.h - 2} rx={b.w * 0.5} ry={4} fill="rgba(45,39,48,0.24)" data-contact-shadow />
        <rect x={b.x + b.w * 0.38} y={b.y} width={b.w * 0.24} height={b.h * 0.2} fill="#3B2A22" stroke={INK} strokeWidth={2} />
        <path d={`M${b.x + b.w * 0.38} ${b.y + b.h * 0.2} q${-b.w * 0.24} ${b.h * 0.1} ${-b.w * 0.24} ${b.h * 0.24} V${b.y + b.h - 3} H${b.x + b.w * 0.86} V${b.y + b.h * 0.44} q0 ${-b.h * 0.14} ${-b.w * 0.24} ${-b.h * 0.24}z`} fill="#4A2A1C" stroke={INK} strokeWidth={2.5} />
        <path d={`M${b.x + b.w * 0.24} ${b.y + b.h * 0.5} V${b.y + b.h - 8}`} stroke="#FFFFFF" strokeOpacity={0.3} strokeWidth={3} />
        <rect x={b.x + b.w * 0.2} y={b.y + b.h * 0.54} width={b.w * 0.6} height={b.h * 0.26} fill="#F4E6C4" />
        <text x={b.x + b.w / 2} y={b.y + b.h * 0.74} textAnchor="middle" fontSize={Math.min(14, b.w * 0.5)} fontWeight={800} fill="#4A2A1C" fontFamily={FONT}>醋</text>
      </g>
    ),
    stool: (b) => <Stool25D x={b.x} y={b.y} w={b.w} h={b.h} seat="#C9733E" />,
  },
  sc_breakfast: {
    awning: (b) => (
      <g>
        <path d={`M${b.x} ${b.y + b.h} L${b.x + 20} ${b.y} H${b.x + b.w - 20} L${b.x + b.w} ${b.y + b.h}z`} fill="#3E78B2" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${b.x + (i + 0.5) * (b.w / 8)} ${b.y + 4} v${b.h - 8}`} stroke="#FFFFFF" strokeWidth={14} strokeOpacity={0.85} />)}
        <path d={`M${b.x} ${b.y + b.h} ${Array(10).fill(`q${b.w / 20} 16 ${b.w / 10} 0`).join(" ")}`} fill="#3E78B2" stroke={INK} strokeWidth={3} />
      </g>
    ),
    board: (b) => board(b, ["豆浆 2", "豆花 6", "锅盔 8", "包子 2"], "#F4E9D4"),
    steamer: (b) => (
      <g>
        <Steam x={b.x + b.w * 0.45} y={b.y + 30} />
        {[0, 1, 2].map((i) => <rect key={i} x={b.x + 8} y={b.y + 30 + i * 36} width={b.w - 16} height={34} rx={14} fill="#D8B477" stroke={INK} strokeWidth={3} />)}
        <path d={`M${b.x + 20} ${b.y + 30} Q${b.x + b.w / 2} ${b.y + 4} ${b.x + b.w - 20} ${b.y + 30}`} fill="#C9A161" stroke={INK} strokeWidth={3} />
      </g>
    ),
    soymilk: (b) => (
      <g>
        <path d={`M${b.x + 14} ${b.y + 20} h${b.w - 28} l-8 ${b.h - 30} h${-(b.w - 44)}z`} fill="#FBF3DF" stroke={INK} strokeWidth={3} />
        <rect x={b.x + 10} y={b.y + 12} width={b.w - 20} height={12} rx={4} fill="#F2E3BE" stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + b.w * 0.6} ${b.y + 12} l12 -12`} stroke="#E2453C" strokeWidth={5} />
      </g>
    ),
    douhua: (b) => bowl(b, "#F7EBD0", <path d={`M${b.x + b.w * 0.3} ${b.y + b.h * 0.44} q${b.w * 0.2} -10 ${b.w * 0.4} 0`} stroke="#C8471F" strokeWidth={6} fill="none" />),
    guokui: (b) => (
      <g>
        <ellipse cx={b.x + b.w / 2} cy={b.y + b.h * 0.55} rx={b.w * 0.46} ry={b.h * 0.36} fill="#D99A4E" stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + b.w * 0.15} ${b.y + b.h * 0.5} q${b.w * 0.35} -18 ${b.w * 0.7} 0`} stroke="#8E5A26" strokeWidth={3} fill="none" />
        <path d={`M${b.x + b.w * 0.3} ${b.y + b.h * 0.62} h${b.w * 0.4}`} stroke="#5FA34A" strokeWidth={5} />
      </g>
    ),
    condiments: (b) => (
      <g>
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={b.x + 22 + i * ((b.w - 44) / 3)} cy={b.y + b.h * 0.55} r={16} fill={["#C0301E", "#4A2A1C", "#F2D16B", "#5FA34A"][i]} stroke={INK} strokeWidth={3} />)}
      </g>
    ),
    // drawn before the things on it (SichuanFoodStage draws furniture first): the angled top spans their feet
    table: (b) => <Table25D x={b.x} w={b.w} top={b.y - 16} depth={30} thick={10} floor={b.y + b.h} fill="#B97C46" legFill="#8E5A2E" inset={18} grain={false} />,
  },
  sc_teahouse: {
    ginkgo: (b) => (
      <g>
        <path d={`M${b.x + b.w * 0.5} ${b.y + b.h} V${b.y + b.h * 0.45}`} stroke="#6B4A2E" strokeWidth={18} />
        {[[0.3, 0.35, 0.3], [0.6, 0.25, 0.32], [0.5, 0.5, 0.3], [0.78, 0.45, 0.22], [0.2, 0.55, 0.22]].map(([cx, cy, r], i) => (
          <circle key={i} cx={b.x + b.w * cx} cy={b.y + b.h * cy} r={b.w * r * 0.6} fill={i % 2 ? "#F2C94C" : "#E8B230"} stroke={INK} strokeWidth={3} />
        ))}
      </g>
    ),
    birdcage: (b) => (
      <g>
        <path d={`M${b.x + b.w / 2} ${b.y} v14`} stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + 10} ${b.y + b.h - 10} V${b.y + 50} Q${b.x + b.w / 2} ${b.y + 6} ${b.x + b.w - 10} ${b.y + 50} V${b.y + b.h - 10}z`} fill="#FFF7E8" fillOpacity={0.4} stroke="#8E5A2E" strokeWidth={4} />
        {[0.3, 0.5, 0.7].map((t) => <path key={t} d={`M${b.x + b.w * t} ${b.y + 26} V${b.y + b.h - 10}`} stroke="#8E5A2E" strokeWidth={2} />)}
        <ellipse cx={b.x + b.w / 2} cy={b.y + b.h * 0.62} rx={14} ry={10} fill="#F2C14E" stroke={INK} strokeWidth={2} />
        <rect x={b.x + 4} y={b.y + b.h - 12} width={b.w - 8} height={10} rx={3} fill="#8E5A2E" />
      </g>
    ),
    kettle: (b) => (
      <g>
        <ellipse cx={b.x + b.w * 0.4} cy={b.y + b.h * 0.72} rx={b.w * 0.3} ry={b.h * 0.26} fill="#C77B3E" stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + b.w * 0.66} ${b.y + b.h * 0.68} L${b.x + b.w} ${b.y + 6}`} stroke="#C77B3E" strokeWidth={8} strokeLinecap="round" />
        <path d={`M${b.x + b.w * 0.2} ${b.y + b.h * 0.52} Q${b.x + b.w * 0.4} ${b.y + b.h * 0.22} ${b.x + b.w * 0.6} ${b.y + b.h * 0.52}`} stroke={INK} strokeWidth={4} fill="none" />
        <ellipse cx={b.x + b.w * 0.32} cy={b.y + b.h * 0.64} rx={8} ry={12} fill="#FFFFFF" opacity={0.3} />
      </g>
    ),
    gaiwan: (b) => (
      <g>
        <ellipse cx={b.x + b.w / 2} cy={b.y + b.h - 10} rx={b.w * 0.45} ry={9} fill="#E9C46A" stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + b.w * 0.18} ${b.y + b.h * 0.4} Q${b.x + b.w / 2} ${b.y + b.h} ${b.x + b.w * 0.82} ${b.y + b.h * 0.4}z`} fill="#F7F2EA" stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + b.w * 0.2} ${b.y + b.h * 0.4} Q${b.x + b.w / 2} ${b.y + b.h * 0.12} ${b.x + b.w * 0.8} ${b.y + b.h * 0.4}z`} fill="#F7F2EA" stroke={INK} strokeWidth={3} />
        <circle cx={b.x + b.w / 2} cy={b.y + b.h * 0.2} r={6} fill="#3B6EA5" />
      </g>
    ),
    chair: (b) => (
      <g stroke="#8E6A2E" strokeLinecap="round">
        <path d={`M${b.x + 20} ${b.y + 10} V${b.y + b.h} M${b.x + b.w - 20} ${b.y + 10} V${b.y + b.h}`} strokeWidth={12} />
        <rect x={b.x + 14} y={b.y + 10} width={b.w - 28} height={b.h * 0.42} rx={8} fill="#D9B85F" strokeWidth={4} />
        <rect x={b.x + 6} y={b.y + b.h * 0.6} width={b.w - 12} height={18} rx={6} fill="#D9B85F" strokeWidth={4} />
        {[0.3, 0.5, 0.7].map((t) => <path key={t} d={`M${b.x + b.w * t} ${b.y + 14} V${b.y + b.h * 0.5}`} strokeWidth={3} />)}
      </g>
    ),
    tangyuan: (b) => bowl(b, "#FFF7EC", <g>{[0.35, 0.5, 0.65].map((t) => <circle key={t} cx={b.x + b.w * t} cy={b.y + b.h * 0.42} r={9} fill="#FFFFFF" stroke={INK} strokeWidth={2} />)}</g>),
    mahjong: (b) => (
      <g>
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} transform={`translate(${b.x + 6 + i * ((b.w - 40) / 5)} ${b.y + 18 + (i % 2) * 8})`}>
            <rect width={30} height={42} rx={5} fill="#F7F2E6" stroke={INK} strokeWidth={2.5} />
            <rect y={30} width={30} height={12} rx={3} fill="#4E9C6A" />
            <circle cx={15} cy={16} r={6} fill={i % 2 ? "#C0301E" : "#3B6EA5"} />
          </g>
        ))}
      </g>
    ),
  },
  sc_night_market: {
    banner: (b) => sign(b, "夜 市 小 吃", "#C4473A", "#FFF1C9"),
    potato: (b) => (
      <g>
        <path d={`M${b.x + 10} ${b.y + 30} h${b.w - 20} l-10 ${b.h - 36} h${-(b.w - 40)}z`} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${b.x + 22 + (i % 3) * 30} ${b.y + 34 + Math.floor(i / 3) * 16} l8 -8 l8 8 l8 -8`} stroke="#E7A93B" strokeWidth={7} fill="none" strokeLinejoin="round" />)}
        <circle cx={b.x + b.w * 0.6} cy={b.y + 40} r={4} fill="#C0301E" />
      </g>
    ),
    grill: (b) => (
      <g>
        <rect x={b.x} y={b.y + b.h * 0.55} width={b.w} height={b.h * 0.42} rx={4} fill="#3A3436" stroke={INK} strokeWidth={3} />
        <Glow x={b.x + b.w / 2} y={b.y + b.h * 0.6} r={50} color="#FF7A3C" o={0.6} />
        {sticks({ x: b.x + 10, y: b.y, w: b.w - 20, h: b.h * 0.6 }, 6, ["#8E3B22", "#C8642E", "#8E3B22"])}
      </g>
    ),
    fridge: (b) => (
      <g>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={8} fill="#D7E9EE" stroke={INK} strokeWidth={4} />
        <rect x={b.x + 10} y={b.y + 10} width={b.w - 20} height={b.h - 20} rx={4} fill="#EAF7FA" />
        {[0, 1].map((r) => <g key={r}>{sticks({ x: b.x + 16, y: b.y + 16 + r * 62, w: b.w - 32, h: 56 }, 8, r ? ["#5FA34A", "#F2D16B"] : ["#E2453C", "#C77B3E"])}</g>)}
      </g>
    ),
    pot: (b) => (
      <g>
        <ellipse cx={b.x + b.w / 2} cy={b.y + b.h * 0.68} rx={b.w * 0.48} ry={b.h * 0.3} fill="#B5281A" stroke={INK} strokeWidth={4} />
        <ellipse cx={b.x + b.w / 2} cy={b.y + b.h * 0.66} rx={b.w * 0.4} ry={b.h * 0.22} fill="#D63A22" />
        {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={b.x + b.w * 0.2 + ((i * 29) % (b.w * 0.6))} cy={b.y + b.h * 0.62 + ((i * 7) % 14)} r={4} fill="#7E1A10" />)}
        <Steam x={b.x + b.w * 0.45} y={b.y + b.h * 0.3} s={0.8} />
      </g>
    ),
    sticks: (b) => (
      <g>
        <rect x={b.x + 8} y={b.y + b.h * 0.45} width={b.w - 16} height={b.h * 0.55} rx={6} fill="#6E8C5A" stroke={INK} strokeWidth={3} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${b.x + 16 + i * ((b.w - 32) / 8)} ${b.y + 4 + (i % 3) * 6} V${b.y + b.h * 0.6}`} stroke="#E3C48A" strokeWidth={3} />)}
      </g>
    ),
    bingfen: (b) => bowl(b, "#EAF4F1", <g>{[0.38, 0.6].map((t) => <circle key={t} cx={b.x + b.w * t} cy={b.y + b.h * 0.42} r={6} fill="#C0301E" />)}<path d={`M${b.x + b.w * 0.3} ${b.y + b.h * 0.46} h${b.w * 0.4}`} stroke="#8E5A26" strokeWidth={4} /></g>),
  },
  sc_wet_market: {
    chilies: (b) => (
      <g>
        <path d={`M${b.x + b.w / 2} ${b.y} V${b.y + b.h}`} stroke="#8E6A44" strokeWidth={4} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${b.x + b.w / 2} ${b.y + 14 + i * 12} q${i % 2 ? 34 : -34} 6 ${i % 2 ? 50 : -50} 22`} stroke="#C0301E" strokeWidth={9} strokeLinecap="round" fill="none" />)}
      </g>
    ),
    price: (b) => board(b, ["二荆条 ¥60/斤", "青菜 ¥4/斤"], "#FFF6DA"),
    pork: (b) => (
      <g>
        <path d={`M${b.x + b.w * 0.5} ${b.y} V${b.y + 20}`} stroke="#9DA3A8" strokeWidth={4} />
        <path d={`M${b.x + 16} ${b.y + 30} Q${b.x + b.w / 2} ${b.y + 10} ${b.x + b.w - 16} ${b.y + 30} Q${b.x + b.w} ${b.y + b.h * 0.7} ${b.x + b.w / 2} ${b.y + b.h - 6} Q${b.x} ${b.y + b.h * 0.7} ${b.x + 16} ${b.y + 30}z`} fill="#E88C86" stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + 30} ${b.y + 50} q${b.w * 0.3} 20 ${b.w * 0.6} 0`} stroke="#FFF0E6" strokeWidth={8} fill="none" />
      </g>
    ),
    scale: (b) => (
      <g>
        <path d={`M${b.x + 10} ${b.y + 40} L${b.x + b.w - 10} ${b.y + 30}`} stroke="#6B4A2E" strokeWidth={7} strokeLinecap="round" />
        <path d={`M${b.x + b.w * 0.35} ${b.y} V${b.y + 36}`} stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + 26} ${b.y + 42} V${b.y + 120} M${b.x + b.w - 30} ${b.y + 32} V${b.y + 80}`} stroke={INK} strokeWidth={2.5} />
        <ellipse cx={b.x + 26} cy={b.y + 126} rx={30} ry={8} fill="#C7B28A" stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + b.w - 44} ${b.y + 80} h28 v30 h-28z`} fill="#3A3436" />
      </g>
    ),
    pepper: SHARED.pepper,
    greens: (b) => (
      <g>
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${b.x + 14 + i * ((b.w - 28) / 5)} ${b.y + b.h} q-14 ${-b.h * 0.6} 6 ${-b.h * 0.9} q14 ${b.h * 0.4} -6 ${b.h * 0.9}z`} fill={i % 2 ? "#5FA34A" : "#7DBB5E"} stroke={INK} strokeWidth={2.5} />)}
      </g>
    ),
    garlic: (b) => (
      <g>
        {[0.32, 0.68, 0.5].map((t, i) => <path key={i} d={`M${b.x + b.w * t} ${b.y + b.h * (i === 2 ? 0.3 : 0.45)} q-24 22 -8 40 q8 8 16 0 q16 -18 -8 -40z`} fill="#F7F1E4" stroke={INK} strokeWidth={2.5} />)}
      </g>
    ),
  },
  sc_kitchen: {
    hood: (b) => (
      <g>
        <path d={`M${b.x + b.w * 0.3} ${b.y} h${b.w * 0.4} v${b.h * 0.4} l${b.w * 0.3} ${b.h * 0.5} h${-b.w} l${b.w * 0.3} ${-b.h * 0.5}z`} fill="#C9CDD1" stroke={INK} strokeWidth={4} />
        <rect x={b.x} y={b.y + b.h * 0.86} width={b.w} height={b.h * 0.14} fill="#9DA3A8" stroke={INK} strokeWidth={3} />
      </g>
    ),
    shelf: (b) => (
      <g>
        <rect x={b.x} y={b.y + b.h - 14} width={b.w} height={14} fill="#8E6A44" stroke={INK} strokeWidth={3} />
        {[0, 1, 2, 3, 4].map((i) => <g key={i}>{jar({ x: b.x + 6 + i * (b.w / 5), y: b.y + 10, w: b.w / 5 - 10, h: b.h - 24 }, ["#C0301E", "#E7A93B", "#5FA34A", "#4A2A1C", "#F2D16B"][i], "#D9B77E")}</g>)}
      </g>
    ),
    cleaver: (b) => (
      <g>
        <rect x={b.x + b.w * 0.45} y={b.y + 6} width={b.w * 0.52} height={b.h - 12} rx={4} fill="#C9CDD1" stroke={INK} strokeWidth={3} />
        <rect x={b.x + 4} y={b.y + b.h * 0.38} width={b.w * 0.44} height={b.h * 0.26} rx={6} fill="#6B4A2E" stroke={INK} strokeWidth={3} />
      </g>
    ),
    wok: (b) => (
      <g>
        <path d={`M${b.x + 10} ${b.y + b.h * 0.4} Q${b.x + b.w * 0.45} ${b.y + b.h} ${b.x + b.w * 0.82} ${b.y + b.h * 0.4}z`} fill="#3A3436" stroke={INK} strokeWidth={4} />
        <path d={`M${b.x + b.w * 0.82} ${b.y + b.h * 0.42} L${b.x + b.w} ${b.y + b.h * 0.3}`} stroke="#6B4A2E" strokeWidth={10} strokeLinecap="round" />
        <path d={`M${b.x + b.w * 0.2} ${b.y + b.h * 0.42} q${b.w * 0.25} 20 ${b.w * 0.5} 0`} stroke="#E88C4A" strokeWidth={10} fill="none" />
        <Steam x={b.x + b.w * 0.4} y={b.y + b.h * 0.3} s={0.7} />
      </g>
    ),
    board: (b) => (
      <g>
        <ellipse cx={b.x + b.w / 2} cy={b.y + b.h * 0.55} rx={b.w * 0.48} ry={b.h * 0.4} fill="#D9B77E" stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + b.w * 0.3} ${b.y + b.h * 0.5} h${b.w * 0.15} M${b.x + b.w * 0.5} ${b.y + b.h * 0.6} h${b.w * 0.15}`} stroke="#5FA34A" strokeWidth={8} strokeLinecap="round" />
      </g>
    ),
    doubanjiang: SHARED.doubanjiang,
    pickle: (b) => (
      <g>
        <path d={`M${b.x + b.w * 0.3} ${b.y + 10} h${b.w * 0.4} v14 h${-b.w * 0.4}z`} fill="#7A5236" stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + b.w * 0.2} ${b.y + 24} h${b.w * 0.6} q${b.w * 0.2} ${b.h * 0.4} -${b.w * 0.05} ${b.h * 0.8} h${-b.w * 0.5} q${-b.w * 0.25} ${-b.h * 0.4} ${-b.w * 0.05} ${-b.h * 0.8}z`} fill="#8E6A44" stroke={INK} strokeWidth={3} />
        <ellipse cx={b.x + b.w / 2} cy={b.y + 24} rx={b.w * 0.36} ry={8} fill="#5C3E28" stroke={INK} strokeWidth={3} />
      </g>
    ),
    stove: (b) => (
      <g>
        <rect x={b.x} y={b.y + 10} width={b.w} height={b.h - 10} rx={6} fill="#3A3436" stroke={INK} strokeWidth={3} />
        {[0.28, 0.72].map((t) => <circle key={t} cx={b.x + b.w * t} cy={b.y + b.h * 0.5} r={b.h * 0.26} fill="none" stroke="#5B8FD6" strokeWidth={5} />)}
      </g>
    ),
  },
  sc_leshan: {
    duck: (b) => (
      <g>
        <path d={`M${b.x} ${b.y + 10} H${b.x + b.w}`} stroke="#6B4A2E" strokeWidth={6} />
        {[0.25, 0.55, 0.82].map((t) => (
          <g key={t}>
            <path d={`M${b.x + b.w * t} ${b.y + 10} v20`} stroke="#9DA3A8" strokeWidth={3} />
            <path d={`M${b.x + b.w * t - 30} ${b.y + 40} q30 -14 60 0 q8 60 -30 100 q-38 -40 -30 -100z`} fill="#B5541E" stroke={INK} strokeWidth={3} />
            <ellipse cx={b.x + b.w * t - 8} cy={b.y + 64} rx={6} ry={14} fill="#FFFFFF" opacity={0.3} />
          </g>
        ))}
      </g>
    ),
    sign: (b) => sign(b, "老 街 小 吃", "#5C2A20", "#F6D26B"),
    plaque: (b) => (
      <g>
        <rect x={b.x + 10} y={b.y} width={b.w - 20} height={b.h} rx={4} fill="#2F4F46" stroke="#C9A86A" strokeWidth={6} />
        {["老", "街"].map((c, i) => <text key={c} x={b.x + b.w / 2} y={b.y + 56 + i * 58} textAnchor="middle" fontSize={44} fontWeight={900} fill="#F6D26B" fontFamily={FONT}>{c}</text>)}
      </g>
    ),
    bobo: (b) => (
      <g>
        <path d={`M${b.x + 6} ${b.y + b.h * 0.35} Q${b.x + b.w / 2} ${b.y + b.h * 1.15} ${b.x + b.w - 6} ${b.y + b.h * 0.35}z`} fill="#8E5A2E" stroke={INK} strokeWidth={4} />
        <ellipse cx={b.x + b.w / 2} cy={b.y + b.h * 0.35} rx={b.w / 2 - 6} ry={14} fill="#C8471F" stroke={INK} strokeWidth={3} />
        {sticks({ x: b.x + 20, y: b.y - 6, w: b.w - 40, h: b.h * 0.5 }, 9, ["#F2D16B", "#8E3B22"])}
      </g>
    ),
    beef: (b) => bowl(b, "#E9DCC0", <g><path d={`M${b.x + b.w * 0.3} ${b.y + b.h * 0.42} h${b.w * 0.18} M${b.x + b.w * 0.52} ${b.y + b.h * 0.44} h${b.w * 0.18}`} stroke="#8E4A2E" strokeWidth={8} strokeLinecap="round" /><circle cx={b.x + b.w * 0.45} cy={b.y + b.h * 0.4} r={5} fill="#5FA34A" /><Steam x={b.x + b.w * 0.45} y={b.y + b.h * 0.32} s={0.6} /></g>),
    tofu: (b) => bowl(b, "#E7C88A", <path d={`M${b.x + b.w * 0.3} ${b.y + b.h * 0.44} q${b.w * 0.2} -10 ${b.w * 0.4} 0`} stroke="#8E5A26" strokeWidth={5} fill="none" />),
    ticket: (b) => (
      <g transform={`rotate(-6 ${b.x + b.w / 2} ${b.y + b.h / 2})`}>
        <rect x={b.x + 2} y={b.y + 2} width={b.w - 4} height={b.h - 4} rx={3} fill="#9ED0E6" stroke={INK} strokeWidth={2.5} />
        <text x={b.x + b.w / 2} y={b.y + b.h * 0.62} textAnchor="middle" fontSize={Math.min(14, b.h * 0.42, b.w / 7)} fontWeight={800} fill={INK} fontFamily={FONT}>成都 → 乐山</text>
      </g>
    ),
  },
  sc_zigong: {
    derrick: (b) => (
      <g stroke="#6B4A2E" strokeWidth={6} strokeLinecap="round">
        <path d={`M${b.x + b.w * 0.2} ${b.y + b.h} L${b.x + b.w / 2} ${b.y} L${b.x + b.w * 0.8} ${b.y + b.h}`} fill="none" />
        {[0.25, 0.45, 0.65, 0.85].map((t) => <path key={t} d={`M${b.x + b.w * (0.5 - t * 0.3)} ${b.y + b.h * t} h${b.w * t * 0.6}`} />)}
        <circle cx={b.x + b.w / 2} cy={b.y + 20} r={14} fill="#C9A86A" />
      </g>
    ),
    map: (b) => (
      <g>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={4} fill="#F2E3C2" stroke="#8E6A44" strokeWidth={6} />
        <path d={`M${b.x + 30} ${b.y + b.h - 40} C${b.x + 90} ${b.y + 60} ${b.x + 170} ${b.y + 140} ${b.x + b.w - 30} ${b.y + 40}`} stroke="#C0301E" strokeWidth={5} strokeDasharray="10 8" fill="none" />
        {[[0.12, 0.76], [0.5, 0.55], [0.88, 0.25]].map(([x, y]) => <circle key={x} cx={b.x + b.w * x} cy={b.y + b.h * y} r={9} fill="#2F4F46" />)}
        <text x={b.x + 16} y={b.y + 28} fontSize={18} fontWeight={800} fill="#5C3E28" fontFamily={FONT}>川盐古道</text>
      </g>
    ),
    panel: (b) => board(b, ["自贡井盐", "两千年历史", "盐商 · 盐工"], "#2F4F46"),
    salt: (b) => (
      <g>
        <path d={`M${b.x + 10} ${b.y + b.h - 6} L${b.x + b.w / 2} ${b.y + 18} L${b.x + b.w - 10} ${b.y + b.h - 6}z`} fill="#F7F5EF" stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + b.w * 0.35} ${b.y + b.h * 0.6} l10 -10 M${b.x + b.w * 0.55} ${b.y + b.h * 0.7} l10 -10`} stroke="#C9CDD1" strokeWidth={3} />
      </g>
    ),
    rabbit: (b) => (
      <g>
        <ellipse cx={b.x + b.w / 2} cy={b.y + b.h * 0.7} rx={b.w * 0.46} ry={b.h * 0.24} fill="#F7F2EA" stroke={INK} strokeWidth={3} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={b.x + b.w * 0.18 + ((i * 23) % (b.w * 0.6))} y={b.y + b.h * 0.52 + ((i * 11) % 18)} width={12} height={9} rx={2} fill={i % 3 ? "#9E3A22" : "#C0301E"} stroke={INK} strokeWidth={1} />)}
      </g>
    ),
    noodles: (b) => bowl(b, "#C8471F", <g><path d={`M${b.x + b.w * 0.25} ${b.y + b.h * 0.4} q16 -8 30 0 q16 8 30 0 q16 -8 30 0`} stroke="#F3D58C" strokeWidth={5} fill="none" /><circle cx={b.x + b.w * 0.55} cy={b.y + b.h * 0.38} r={6} fill="#5C3E28" /></g>),
    yacai: (b) => jar(b, "#6B5A2E", "#C9A86A", "芽菜"),
  },
  sc_archive: {
    shelves: (b) => (
      <g>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#7A5236" stroke={INK} strokeWidth={4} />
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x={b.x + 8} y={b.y + 8 + r * (b.h / 4)} width={b.w - 16} height={b.h / 4 - 14} fill="#5C3E28" />
            {Array.from({ length: 9 }, (_, i) => <rect key={i} x={b.x + 12 + i * ((b.w - 24) / 9)} y={b.y + 14 + r * (b.h / 4) + (i % 3) * 4} width={(b.w - 24) / 9 - 3} height={b.h / 4 - 26 - (i % 3) * 4} fill={["#C0301E", "#3B6EA5", "#E7A93B", "#5FA34A", "#F2E3C2"][(i + r) % 5]} />)}
          </g>
        ))}
      </g>
    ),
    photo: (b) => (
      <g>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#6B4A2E" stroke={INK} strokeWidth={3} />
        <rect x={b.x + 10} y={b.y + 10} width={b.w - 20} height={b.h - 20} fill="#D8CBB0" />
        <path d={`M${b.x + 20} ${b.y + b.h - 18} q30 -50 60 0 M${b.x + 70} ${b.y + b.h - 18} q24 -36 50 0`} fill="#8C7A60" />
        <rect x={b.x + 28} y={b.y + 30} width={36} height={22} fill="#8C7A60" />
      </g>
    ),
    screen: (b) => (
      <g>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#F7F4EC" stroke={INK} strokeWidth={4} />
        <text x={b.x + 24} y={b.y + 50} fontSize={26} fontWeight={900} fill="#5C2A20" fontFamily={FONT}>川菜与城市记忆</text>
        <path d={`M${b.x + 24} ${b.y + 80} h${b.w * 0.6} M${b.x + 24} ${b.y + 108} h${b.w * 0.5} M${b.x + 24} ${b.y + 136} h${b.w * 0.55}`} stroke="#B8AFA0" strokeWidth={8} strokeLinecap="round" />
      </g>
    ),
    lectern: (b) => (
      <g>
        <path d={`M${b.x} ${b.y + 20} h${b.w} l-10 30 h${-(b.w - 20)}z`} fill="#8E5A2E" stroke={INK} strokeWidth={3} />
        <rect x={b.x + b.w * 0.2} y={b.y + 50} width={b.w * 0.6} height={b.h - 50} fill="#7A4A26" stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + b.w / 2} ${b.y + 20} l20 -20`} stroke={INK} strokeWidth={4} />
        <circle cx={b.x + b.w / 2 + 22} cy={b.y - 2} r={7} fill="#3A3436" />
      </g>
    ),
    recipe: (b) => (
      <g transform={`rotate(-4 ${b.x + b.w / 2} ${b.y + b.h / 2})`}>
        <rect x={b.x + 4} y={b.y + 4} width={b.w - 8} height={b.h - 8} fill="#F2E3C2" stroke="#8E6A44" strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${b.x + 18} ${b.y + 22 + i * 15} q${b.w * 0.2} -4 ${b.w * 0.4} 0 t${b.w * 0.3} 0`} stroke="#5C3E28" strokeWidth={2.5} fill="none" />)}
      </g>
    ),
    laptop: (b) => (
      <g>
        <rect x={b.x + 14} y={b.y + 4} width={b.w - 28} height={b.h * 0.66} rx={6} fill="#3A3436" stroke={INK} strokeWidth={3} />
        <rect x={b.x + 22} y={b.y + 12} width={b.w - 44} height={b.h * 0.66 - 16} fill="#9ED0E6" />
        <path d={`M${b.x} ${b.y + b.h * 0.7} h${b.w} l-10 ${b.h * 0.24} h${-(b.w - 20)}z`} fill="#C9CDD1" stroke={INK} strokeWidth={3} />
      </g>
    ),
    recorder: (b) => (
      <g>
        <rect x={b.x + b.w * 0.15} y={b.y + 8} width={b.w * 0.7} height={b.h - 16} rx={14} fill="#3A3436" stroke={INK} strokeWidth={3} />
        <circle cx={b.x + b.w * 0.3} cy={b.y + b.h / 2} r={8} fill="#E2453C" />
        <rect x={b.x + b.w * 0.45} y={b.y + b.h / 2 - 6} width={b.w * 0.3} height={12} rx={3} fill="#9ED0E6" />
      </g>
    ),
  },
  sc_edit_suite: {
    monitors: (b) => (
      <g>
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x={b.x + i * (b.w / 2 + 6)} y={b.y} width={b.w / 2 - 6} height={b.h} rx={6} fill="#14161F" stroke={INK} strokeWidth={4} />
            <rect x={b.x + 10 + i * (b.w / 2 + 6)} y={b.y + 10} width={b.w / 2 - 26} height={b.h - 20} fill={i ? "#F2A65A" : "#6CA8FF"} opacity={0.75} />
          </g>
        ))}
        <path d={`M${b.x + 40} ${b.y + 40} q40 30 80 10 M${b.x + b.w / 2 + 40} ${b.y + 60} l40 30 l40 -20`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.7} />
      </g>
    ),
    poster: (b) => (
      <g>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#C4473A" stroke={INK} strokeWidth={4} />
        <circle cx={b.x + b.w / 2} cy={b.y + b.h * 0.42} r={b.h * 0.24} fill="#F2E3C2" />
        <path d={`M${b.x + b.w / 2 - 30} ${b.y + b.h * 0.42} q30 26 60 0`} stroke="#C8471F" strokeWidth={6} fill="none" />
        <text x={b.x + b.w / 2} y={b.y + b.h - 24} textAnchor="middle" fontSize={24} fontWeight={900} fill="#FFF1C9" fontFamily={FONT}>一口四川</text>
      </g>
    ),
    timeline: (b) => (
      <g>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={6} fill="#1E2030" stroke={INK} strokeWidth={3} />
        {[["#6CA8FF", 0.02, 0.3], ["#F2A65A", 0.34, 0.22], ["#7FD1B9", 0.58, 0.18], ["#C9A0E6", 0.78, 0.2]].map(([c, s, w]) => <rect key={c as string} x={b.x + b.w * (s as number)} y={b.y + 12} width={b.w * (w as number)} height={20} rx={3} fill={c as string} />)}
        <rect x={b.x + 8} y={b.y + 40} width={b.w - 16} height={18} rx={3} fill="#3D7A5A" />
        <path d={`M${b.x + b.w * 0.46} ${b.y + 4} V${b.y + b.h - 4}`} stroke="#E2453C" strokeWidth={3} />
      </g>
    ),
    camera: (b) => (
      <g>
        <path d={`M${b.x + b.w * 0.5} ${b.y + b.h * 0.55} L${b.x + b.w * 0.3} ${b.y + b.h} M${b.x + b.w * 0.5} ${b.y + b.h * 0.55} L${b.x + b.w * 0.7} ${b.y + b.h}`} stroke="#3A3436" strokeWidth={6} />
        <rect x={b.x + b.w * 0.15} y={b.y + b.h * 0.2} width={b.w * 0.55} height={b.h * 0.36} rx={8} fill="#2D2A2E" stroke={INK} strokeWidth={3} />
        <path d={`M${b.x + b.w * 0.7} ${b.y + b.h * 0.26} l${b.w * 0.2} -10 v${b.h * 0.36} l${-b.w * 0.2} -10z`} fill="#3A3436" stroke={INK} strokeWidth={3} />
        <circle cx={b.x + b.w * 0.25} cy={b.y + b.h * 0.26} r={5} fill="#E2453C" />
      </g>
    ),
    consent: (b) => (
      <g>
        <rect x={b.x + 6} y={b.y + 4} width={b.w - 12} height={b.h - 8} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
        <text x={b.x + 18} y={b.y + 28} fontSize={15} fontWeight={800} fill={INK} fontFamily={FONT}>知情同意书</text>
        {[0, 1, 2].map((i) => <path key={i} d={`M${b.x + 18} ${b.y + 44 + i * 12} h${b.w - 40}`} stroke="#B8AFA0" strokeWidth={3} />)}
        <path d={`M${b.x + b.w * 0.55} ${b.y + b.h - 18} q10 -12 20 0 t20 0`} stroke="#3B6EA5" strokeWidth={3} fill="none" />
      </g>
    ),
    headphones: (b) => (
      <g>
        <path d={`M${b.x + 20} ${b.y + b.h * 0.7} Q${b.x + 20} ${b.y + 4} ${b.x + b.w / 2} ${b.y + 4} Q${b.x + b.w - 20} ${b.y + 4} ${b.x + b.w - 20} ${b.y + b.h * 0.7}`} stroke="#3A3436" strokeWidth={8} fill="none" />
        <rect x={b.x + 6} y={b.y + b.h * 0.5} width={30} height={b.h * 0.45} rx={10} fill="#C4473A" stroke={INK} strokeWidth={3} />
        <rect x={b.x + b.w - 36} y={b.y + b.h * 0.5} width={30} height={b.h * 0.45} rx={10} fill="#C4473A" stroke={INK} strokeWidth={3} />
      </g>
    ),
    drive: (b) => (
      <g>
        <rect x={b.x + 6} y={b.y + 8} width={b.w - 12} height={b.h - 16} rx={8} fill="#5B6470" stroke={INK} strokeWidth={3} />
        <circle cx={b.x + b.w - 22} cy={b.y + b.h - 22} r={4} fill="#7FD1B9" />
      </g>
    ),
  },
};

export function SichuanPropArt({ scene, prop }: { scene: SichuanBackgroundId; prop: SichuanProp }) {
  const [x, y, w, h] = prop.r;
  const draw = BY_SCENE[scene]?.[prop.slot] ?? SHARED[prop.slot];
  return (
    <g data-slot={prop.slot} pointerEvents="none">
      {draw ? draw({ x, y, w, h }) : <rect x={x} y={y} width={w} height={h} rx={8} fill="#F2E3C2" stroke={INK} strokeWidth={3} />}
    </g>
  );
}

/* ------------------------------------------------------------------ people */

export type HairStyle = "short" | "spiky" | "granny" | "pony" | "bob" | "crop" | "bun" | "bald" | "braid";

export interface Look {
  skin: string;
  shade: string;
  hair: string;
  hairStyle: HairStyle | GaiaHairStyle;
  /** Headband / hair-tie colour for the shared styles. */
  hairAccent?: string;
  lips: string;
  sleeve: string;
  edge: string;
  top: string;
  apron?: string;
  vest?: string;
  scarf?: string;
  glasses?: boolean;
  /** A call-centre headset with a boom mic (customer service). */
  headset?: boolean;
  lines?: boolean;
  stubble?: boolean;
  hand?: string;
  prop?: FigureProp;
  /** A garment from the shared wardrobe (replaces top/vest). */
  garment?: Garment;
  /** A towel over the shoulder (the noodle master). */
  towel?: boolean;
  /** Iris colour and liner weight passed through to the shared Face. */
  iris?: string;
  liner?: "soft" | "bold";
  /** Tassel earrings in this colour (with gold caps). */
  earrings?: string;
  /** A small beauty mark under the eye. */
  beautyMark?: boolean;
  /** A qipao: mandarin collar, diagonal placket with frog buttons, cloud-and-dragon embroidery. */
  qipao?: { trim: string; motif: string };
}

/** Original character designs for the cast (no real people). */
const LOOKS: Record<string, Look> = {
  // 小王: Chengdu college friend, tousled hair, teal hoodie
  sc_wang: { skin: "#F0C4A0", shade: "#D9A47E", hair: "#1E1A1A", hairStyle: "tousled", lips: "#BF6B5E", sleeve: "#2F8F8A", edge: "#1F6460", top: "#2F8F8A", garment: { kind: "hoodie", color: "#2F8F8A", edge: "#1F6460" } },
  // 王婆婆: tight grey perm, plum cardigan over a flowered blouse
  sc_popo: { skin: "#EDBE9C", shade: "#D29E7C", hair: "#BDB6B2", hairStyle: "granny_perm", lips: "#B5675A", sleeve: "#7E3F5E", edge: "#5A2C43", top: "#F4D9C8", vest: "#7E3F5E", lines: true, prop: "ladle", garment: { kind: "tangzhuang", color: "#7E3F5E", edge: "#5A2C43", accent: "#E2B33A" } },
  // 老周: noodle master, flat-top crew cut, white chef top, red apron, towel
  sc_zhou: { skin: "#E3AE85", shade: "#C88F66", hair: "#3A3333", hairStyle: "grey_crew", lips: "#A85A4E", sleeve: "#F7F4EC", edge: "#B8B4AC", top: "#F7F4EC", apron: "#C4473A", lines: true, stubble: true, towel: true },
  // 阿杰: entrepreneur, neat side part, mustard bomber, phone
  sc_jie: { skin: "#EDBE9A", shade: "#D49E78", hair: "#2A2322", hairStyle: "side_part", lips: "#B0604E", sleeve: "#D9A23B", edge: "#A9781E", top: "#2D2A2E", vest: "#D9A23B", prop: "tablet", garment: { kind: "bomber", color: "#D9A23B", edge: "#A9781E", accent: "#2D2A2E" } },
  // 林教授: long straight hair half-up, glasses, sage blazer, scarf
  sc_prof: { skin: "#F2C9A6", shade: "#DCA882", hair: "#3A2E2A", hairStyle: "half_up", hairAccent: "#C98A6B", lips: "#B8434F", sleeve: "#5E7A62", edge: "#3E5642", top: "#F7EFE6", vest: "#5E7A62", glasses: true, scarf: "#C98A6B", prop: "notepad", garment: { kind: "blazer", color: "#5E7A62", edge: "#3E5642", inner: "#F7EFE6", neck: "crew" } },
  // 安娜: exchange student, light brown hair with a blunt fringe and high ponytail, lavender sweater
  sc_anna: { skin: "#F6D5C0", shade: "#E3B49C", hair: "#8A5A3A", hairStyle: "blunt_pony", hairAccent: "#7560A3", lips: "#D45C66", sleeve: "#F8AAAA", edge: "#C95C5C", top: "#A58BD1", prop: "notepad", garment: { kind: "knit_sweater", color: "#F8AAAA", edge: "#C95C5C", motif: "flowers", accent: "#FFFFFF" } },
  // 刘姐: Shaanxi vendor, side braid, red neck scarf, blue apron, sleeve covers
  sc_vendor: { skin: "#E9B791", shade: "#CF9870", hair: "#2B211F", hairStyle: "side_braid", lips: "#C9566A", sleeve: "#E9DCC6", edge: "#B8A88E", top: "#E9DCC6", apron: "#3E78B2", scarf: "#E2453C", prop: "scoop" },
  // 张大爷: old uncle, grey comb-over, white undershirt, fan-less hands
  sc_uncle: { skin: "#E1A97E", shade: "#C48A60", hair: "#9C9590", hairStyle: "comb_over", lips: "#A85A4E", sleeve: "#3E4A5E", edge: "#2A3342", top: "#F2F0EA", vest: "#5B6470", lines: true, prop: "basket", garment: { kind: "tangzhuang", color: "#3E4A5E", edge: "#2A3342", accent: "#C9C4BA" } },
};

const TORSO = "M66 640 L84 388 Q94 338 150 324 L250 324 Q306 338 316 388 L334 640z";

function Hair({ look, back }: { look: Look; back?: boolean }) {
  const c = look.hair;
  if (isGaiaHairStyle(look.hairStyle)) {
    return back ? <HairBack style={look.hairStyle} color={c} accent={look.hairAccent} /> : <HairFront style={look.hairStyle} color={c} accent={look.hairAccent} />;
  }
  switch (look.hairStyle) {
    case "spiky":
      return back ? null : (
        <g>
          <path d="M116 170 Q104 110 130 96 L138 66 L160 92 L178 58 L198 88 L222 56 L238 90 L262 64 L268 98 Q296 112 284 170 Q270 122 232 116 Q190 130 142 128 Q124 140 116 170z" fill={c} />
          <HairShine opacity={0.16} />
        </g>
      );
    case "granny":
      return back ? <circle cx={200} cy={92} r={40} fill={c} /> : (
        <g>
          <path d="M118 172 Q110 96 200 90 Q290 96 282 172 Q272 126 232 118 Q200 130 168 118 Q128 126 118 172z" fill={c} />
          <path d="M170 104 q30 -10 60 0" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={4} fill="none" />
        </g>
      );
    case "bun":
      return back ? <circle cx={200} cy={84} r={36} fill={c} /> : (
        <g>
          <path d="M118 170 Q112 92 200 88 Q288 92 282 170 Q270 128 232 120 Q210 140 160 136 Q130 140 118 170z" fill={c} />
          {look.scarf && <path d="M114 150 Q200 70 286 150 L282 128 Q200 52 118 128z" fill={look.scarf} />}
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
    case "bob":
      return back ? <path d="M108 170 Q104 84 200 82 Q296 84 292 170 L296 250 Q284 264 268 254 L132 254 Q116 264 104 250z" fill={c} /> : (
        <g>
          <path d="M116 176 Q112 96 200 90 Q288 96 284 176 Q266 118 214 116 Q172 150 116 176z" fill={c} />
          <path d="M150 104 q20 -8 40 -4" stroke="#BDB6B2" strokeWidth={6} fill="none" />
          <HairShine />
        </g>
      );
    case "braid":
      // centre part, straight wispy bangs, face-framing locks, long braid over the shoulder
      return back ? (
        <path d="M108 178 Q96 78 200 74 Q304 78 292 178 Q304 256 286 306 Q270 318 254 304 L146 304 Q130 318 114 306 Q96 256 108 178z" fill={c} />
      ) : (
        <g data-hair="braid">
          {/* long braid: from behind the far ear, down over the chest */}
          <g data-braid>
            <path d="M282 286 Q286 324 266 346" stroke={c} strokeWidth={28} fill="none" strokeLinecap="round" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const cy = 344 + i * 24;
              const cx = 266 - i * 2.5;
              const side = i % 2 === 0 ? -1 : 1;
              return (
                <g key={i}>
                  <ellipse cx={cx + side * 6} cy={cy} rx={19} ry={13} transform={`rotate(${side * 34} ${cx + side * 6} ${cy})`} fill={c} />
                  <path d={`M${cx + side * 16} ${cy - 10} q${-side * 12} 6 ${-side * 20} 18`} stroke="#FFFFFF" strokeOpacity={0.16} strokeWidth={3} fill="none" strokeLinecap="round" />
                </g>
              );
            })}
            <rect x={238} y={506} width={32} height={12} rx={5} fill="#D8332B" />
            <path d="M240 518 Q232 560 244 586 Q254 568 256 542 Q260 568 270 588 Q278 560 268 518z" fill={c} />
          </g>
          {/* crown with a centre part and straight bangs ending just above the brows */}
          <path d="M118 182 Q108 86 200 82 Q292 86 282 182 L276 184 Q272 166 256 166 Q254 154 246 148 Q244 162 234 168 Q232 154 222 150 Q220 164 210 168 Q208 154 200 150 Q192 154 190 168 Q180 164 178 150 Q168 154 166 168 Q156 162 154 148 Q146 154 144 166 Q138 166 124 184z" fill={c} />
          <path d="M200 84 Q197 104 200 124" stroke="#FFFFFF" strokeOpacity={0.12} strokeWidth={3} fill="none" />
          <g stroke="#000000" strokeOpacity={0.22} strokeWidth={2} fill="none" strokeLinecap="round">
            <path d="M176 112 Q170 132 170 160 M224 112 Q230 132 230 160 M150 122 Q146 140 152 156 M250 122 Q254 140 248 156" />
          </g>
          {/* face-framing locks */}
          <path d="M130 146 Q92 196 104 252 Q112 294 98 324 Q134 300 136 262 Q132 212 144 158z" fill={c} />
          <path d="M270 146 Q308 196 296 252 Q288 294 302 324 Q266 300 264 262 Q268 212 256 158z" fill={c} />
          <path d="M134 176 Q124 222 132 258 M266 176 Q276 222 268 258" stroke="#FFFFFF" strokeOpacity={0.14} strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <HairShine opacity={0.12} />
          {look.earrings && (
            <g data-earrings>
              {[110, 290].map((x) => (
                <g key={x}>
                  <path d={`M${x} 226 v8`} stroke="#C99A3B" strokeWidth={2} />
                  <path d={`M${x} 234 l7 7 l-7 7 l-7 -7z`} fill="#E3B65A" stroke="#B0832E" strokeWidth={1.5} />
                  <rect x={x - 3} y={248} width={6} height={6} fill="#C99A3B" />
                  <path d={`M${x - 5} 254 h10 l2 34 h-14z`} fill={look.earrings} />
                  <path d={`M${x - 1} 256 v30`} stroke="#000000" strokeOpacity={0.15} strokeWidth={1.5} />
                </g>
              ))}
            </g>
          )}
        </g>
      );
    case "crop":
      return back ? null : (
        <g>
          <path d="M122 160 Q116 92 202 90 Q284 94 278 156 Q262 118 200 114 Q148 116 122 160z" fill={c} />
          <path d="M130 140 q70 -40 140 0" stroke="#7A7470" strokeOpacity={0.6} strokeWidth={3} fill="none" />
        </g>
      );
    case "bald":
      return back ? null : (
        <g>
          <path d="M120 170 q-6 -30 8 -46 M280 166 q6 -30 -8 -44" stroke={c} strokeWidth={14} strokeLinecap="round" />
          <ellipse cx={190} cy={110} rx={30} ry={10} fill="#FFFFFF" opacity={0.2} />
        </g>
      );
    default:
      return back ? null : (
        <g>
          <path d="M120 168 Q110 84 204 84 Q290 88 282 160 Q272 118 236 112 Q196 132 140 124 Q126 138 120 168z" fill={c} />
          <HairShine opacity={0.18} />
        </g>
      );
  }
}

function Outfit({ look }: { look: Look }) {
  if (look.garment) {
    return (
      <g>
        <GarmentArt g={look.garment} />
        {look.scarf && <path d="M150 326 Q200 372 250 326 L262 344 Q200 400 138 344z" fill={look.scarf} />}
      </g>
    );
  }
  return (
    <g>
      <path d={TORSO} fill={look.top} />
      <BodyShade d={TORSO} />
      {look.vest && (
        <path d="M84 390 Q94 338 150 324 L176 330 L190 470 L160 640 H70z M316 390 Q306 338 250 324 L224 330 L210 470 L240 640 H330z" fill={look.vest} />
      )}
      {look.apron && (
        <g>
          <path d="M140 400 H260 L276 640 H124z" fill={look.apron} />
          <path d="M140 400 L170 330 M260 400 L230 330" stroke={look.apron} strokeWidth={8} />
          <rect x={160} y={470} width={80} height={46} rx={6} fill="#000" opacity={0.12} />
        </g>
      )}
      {look.scarf && look.hairStyle !== "bun" && <path d="M150 326 Q200 372 250 326 L262 344 Q200 400 138 344z" fill={look.scarf} />}
      {look.qipao && (
        <g data-qipao>
          {/* diagonal placket from the collar to the side seam, with frog buttons */}
          <path d="M190 332 Q166 372 104 398" stroke={look.qipao.trim} strokeWidth={5} fill="none" strokeLinecap="round" />
          {[[176, 356], [140, 382]].map(([x, y]) => (
            <g key={x} fill="none" stroke={look.qipao!.trim} strokeWidth={3}>
              <circle cx={x - 8} cy={y} r={5} />
              <circle cx={x + 8} cy={y} r={5} />
              <path d={`M${x - 3} ${y} h6`} />
            </g>
          ))}
          {/* auspicious-cloud embroidery: red clouds outlined in gold */}
          {[[122, 452, 1], [214, 566, 1.2]].map(([x, y, k]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
              <path d="M0 0 q4 -16 20 -12 q6 -14 22 -8 q16 -4 16 12 q12 4 6 16 h-58 q-12 -2 -6 -8z" fill={look.qipao!.motif} stroke={look.qipao!.trim} strokeWidth={2.5} strokeLinejoin="round" />
              <path d="M14 0 q2 -6 8 -4 q4 2 0 6 M36 -6 q2 -6 8 -4 q4 2 0 6" stroke={look.qipao!.trim} strokeWidth={2} fill="none" strokeLinecap="round" />
              <path d="M-4 8 q-14 4 -22 -4" stroke={look.qipao!.trim} strokeWidth={2.5} fill="none" strokeLinecap="round" />
            </g>
          ))}
          {/* mandarin collar with gold trim */}
          <path d="M166 300 Q200 288 234 300 L238 336 Q200 346 162 336z" fill={look.top} stroke={look.qipao.trim} strokeWidth={4} />
          <path d="M196 312 Q182 318 186 330 M200 330 v12" stroke={look.qipao.motif} strokeOpacity={0.7} strokeWidth={2.5} fill="none" />
          <circle cx={200} cy={338} r={5} fill="none" stroke={look.qipao.trim} strokeWidth={3} />
        </g>
      )}
      {look.towel && <path d="M240 330 Q290 336 300 420 L282 424 Q272 356 232 348z" fill="#FFFFFF" stroke="#D8D2C8" strokeWidth={2} />}
    </g>
  );
}

export function SichuanPerson({ id, mood }: { id: NpcId; mood: FigureMood }) {
  return <LookPerson id={id} look={LOOKS[id] ?? LOOKS.sc_wang} mood={mood} />;
}

/** Any cast member drawn on the shared Figure rig from a Look (also used by the livestream story). */
export function LookPerson({ id, look, mood }: { id: NpcId; look: Look; mood: FigureMood }) {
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
          <Face seed={id} skin={look.skin} shade={look.shade} brow={look.hairStyle === "granny" || look.hairStyle === "bald" || look.hairStyle === "granny_perm" || look.hairStyle === "comb_over" ? "#6E6662" : look.hair} lips={look.lips} mood={mood} speaking={speaking} lines={look.lines} stubble={look.stubble} iris={look.iris} liner={look.liner} hair={<Hair look={look} />}>
            {look.beautyMark && <circle cx={246} cy={222} r={2.2} fill="#3A2A28" opacity={0.85} />}
            {look.headset && (
              <g data-headset>
                <path d="M112 196 Q110 86 200 82 Q290 86 288 196" stroke="#3A3640" strokeWidth={7} fill="none" />
                <rect x={100} y={180} width={22} height={40} rx={9} fill="#3A3640" />
                <rect x={278} y={180} width={22} height={40} rx={9} fill="#3A3640" />
                <path d="M112 216 Q130 262 180 262" stroke="#3A3640" strokeWidth={5} fill="none" />
                <circle cx={184} cy={262} r={7} fill="#3A3640" />
              </g>
            )}
            {look.glasses && (
              <g stroke="#3A3234" strokeWidth={4} fill="rgba(255,255,255,0.12)">
                <circle cx={166} cy={196} r={22} />
                <circle cx={234} cy={196} r={22} />
                <path d="M188 196 h24" fill="none" />
              </g>
            )}
          </Face>
        </Head>
        <Pose mood={mood} sleeve={look.sleeve} skin={look.skin} shade={look.shade} outline={look.edge} prop={look.prop} rolled={Boolean(look.apron)} />
      </g>
      <MoodAccent mood={mood} />
    </g>
  );
}

/** Head-and-shoulders portrait for cards. */
export function SichuanPortrait({ id, size = 56, mood = "idle" }: { id: NpcId; size?: number; mood?: FigureMood }) {
  return (
    <svg viewBox="70 60 260 300" width={size} height={size * (300 / 260)} aria-hidden className="shrink-0">
      <rect x={70} y={60} width={260} height={300} rx={40} fill="#FCE9D2" />
      <SichuanPerson id={id} mood={mood} />
    </svg>
  );
}
