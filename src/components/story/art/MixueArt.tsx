"use client";
/*
 * 蜜雪冰城 scenes: original flat vector art in the scene's own units (viewBox 0 0 1200 675).
 *
 * Bright shop red, cream white and lemon yellow with clean ink edges; everything stays still (only
 * the NPC breathes and blinks). Every object is drawn inside its own rectangle from MIXUE_PROPS, so
 * the stage can measure the drawing (getBBox) and fit a tight hit target around it.
 *
 * No real logos or the official mascot are reproduced: the sign is plain type, cups carry a simple
 * stripe, and the crowned snowman standee is an original drawing in the spirit of the shop's mascot.
 */
import type { ReactNode } from "react";
import { useNpcVoice } from "@/lib/story/ttsEngine";
import { productByName, type MixueArtKind, type Rect } from "@/data/stories/mixue/catalog";
import type { MixueZoneId, NpcId } from "@/types/story";
import { BodyShade, Face, HairShine, BackHair, Head, MoodAccent, Pose, RimGlow, Stitch, type FigureMood, type FigureProp } from "./Figure";

export const MXC = {
  red: "#E2312B",
  redDeep: "#B71F1C",
  redSoft: "#F8D9D4",
  cream: "#FFF8EC",
  white: "#FFFFFF",
  lemon: "#F7D348",
  lemonDeep: "#E2B21C",
  mint: "#BFE3D0",
  sky: "#CFE8F6",
  tile: "#F3EEE6",
  wood: "#D9B68A",
  woodDeep: "#B88E5C",
  steel: "#C9CED6",
  steelDeep: "#9AA1AC",
  ink: "#2B2438",
  mute: "#8C8A92",
  gold: "#F2C230",
  goldDeep: "#C9931A",
} as const;

const ZH = "'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif";
const LINE = { stroke: MXC.ink, strokeWidth: 2, strokeLinejoin: "round" as const };

function Txt({ x, y, size, children, fill = MXC.ink, weight = 700, anchor = "middle" }: { x: number; y: number; size: number; children: string; fill?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} fontFamily={ZH}>
      {children}
    </text>
  );
}

function QrBlocks({ x, y, s }: { x: number; y: number; s: number }) {
  const c = s / 7;
  const on = [0, 1, 2, 4, 6, 7, 9, 13, 14, 16, 18, 20, 21, 22, 24, 26, 28, 30, 31, 33, 35, 36, 38, 41, 42, 43, 44, 46, 48];
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} fill={MXC.white} />
      {on.map((i) => (
        <rect key={i} x={x + (i % 7) * c} y={y + Math.floor(i / 7) * c} width={c} height={c} fill={MXC.ink} />
      ))}
    </g>
  );
}

/* ------------------------------------------------------------------ cups & cones */

const CUP_INK = "#5A3A28";
const CUP_LIQUID: Record<string, { top: string; bottom: string; fill: "slices" | "pearls" | "seeds" | "bubbles" }> = {
  lemon: { top: "#FFF3A6", bottom: "#F6D743", fill: "slices" },
  tea: { top: "#F7B866", bottom: "#D9772E", fill: "slices" },
  passion: { top: "#FFD25C", bottom: "#F2A12E", fill: "seeds" },
  milktea: { top: "#F2DCC0", bottom: "#C99568", fill: "pearls" },
  peach: { top: "#FFD1C2", bottom: "#F38C78", fill: "bubbles" },
};

/** The shop's little crowned-snowman sticker (head only): used on cups, the poster and the bag. */
export function SnowSticker({ cx, cy, r, face = "smile" }: { cx: number; cy: number; r: number; face?: SnowFace }) {
  const k = r / 30;
  return (
    <g transform={`translate(${cx - 54 * k} ${cy - 70 * k}) scale(${k})`}>
      <SnowHead face={face} />
    </g>
  );
}

/**
 * A sealed bucket cup in the shop's style: a domed sealing film over a wide rim, a two-tone drink
 * (fruit slices, pearls, seeds or bubbles) and a crowned-snowman sticker, all in warm brown outlines.
 */
export function MxCup({ r, word }: { r: Rect; word: string }) {
  const look = productByName(word)?.look ?? (word.includes("奶茶") ? "milktea" : word.includes("柠檬") ? "lemon" : word.includes("桃") ? "peach" : "passion");
  const liq = CUP_LIQUID[look] ?? CUP_LIQUID.lemon;
  const id = `mxcup-${look}-${Math.round(r.x)}-${Math.round(r.y)}`;
  const { x, y, w, h } = r;
  const rimY = y + h * 0.13;
  const top = y + h * 0.2;
  const bottom = y + h * 0.95;
  const body = `M${x + w * 0.07} ${top} L${x + w * 0.93} ${top} Q${x + w * 0.9} ${bottom - h * 0.06} ${x + w * 0.8} ${bottom} L${x + w * 0.2} ${bottom} Q${x + w * 0.1} ${bottom - h * 0.06} ${x + w * 0.07} ${top}z`;
  const stroke = { stroke: CUP_INK, strokeWidth: 2.6, strokeLinejoin: "round" as const };
  const fills =
    liq.fill === "slices"
      ? [0.28, 0.72, 0.5].map((fx, i) => (
          <g key={i}>
            <circle cx={x + w * fx} cy={y + h * (0.36 + i * 0.12)} r={w * 0.14} fill="#FFFBE0" opacity={0.75} />
            <path d={`M${x + w * fx} ${y + h * (0.36 + i * 0.12) - w * 0.11} V${y + h * (0.36 + i * 0.12) + w * 0.11} M${x + w * fx - w * 0.11} ${y + h * (0.36 + i * 0.12)} H${x + w * fx + w * 0.11}`} stroke="#F2C230" strokeWidth={1.5} opacity={0.8} />
          </g>
        ))
      : liq.fill === "pearls"
        ? Array.from({ length: 9 }, (_, i) => <circle key={i} cx={x + w * (0.2 + (i % 5) * 0.15)} cy={bottom - h * (0.06 + Math.floor(i / 5) * 0.07)} r={w * 0.055} fill="#3A2418" />)
        : liq.fill === "seeds"
          ? Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={x + w * (0.18 + (i % 4) * 0.2)} cy={y + h * (0.4 + Math.floor(i / 4) * 0.36)} rx={w * 0.03} ry={w * 0.045} fill="#3B2A20" opacity={0.8} />)
          : Array.from({ length: 7 }, (_, i) => <circle key={i} cx={x + w * (0.2 + (i % 4) * 0.2)} cy={y + h * (0.34 + Math.floor(i / 4) * 0.4)} r={w * 0.06} fill="#FFFFFF" opacity={0.4} />);
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={liq.top} />
          <stop offset="1" stopColor={liq.bottom} />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <path d={body} />
        </clipPath>
      </defs>
      <ellipse cx={x + w / 2} cy={bottom + 2} rx={w * 0.34} ry={3.5} fill={CUP_INK} opacity={0.18} />
      <path d={body} fill={`url(#${id})`} />
      <g clipPath={`url(#${id}c)`}>{fills}</g>
      <rect x={x + w * 0.22} y={bottom - h * 0.03} width={w * 0.56} height={h * 0.03} fill={liq.bottom} opacity={0.9} />
      <path d={body} fill="none" {...stroke} />
      <path d={`M${x + w * 0.17} ${top + h * 0.05} Q${x + w * 0.15} ${y + h * 0.6} ${x + w * 0.22} ${bottom - h * 0.1}`} stroke="#FFFFFF" strokeWidth={3} opacity={0.55} fill="none" strokeLinecap="round" />
      <SnowSticker cx={x + w * 0.52} cy={y + h * 0.6} r={w * 0.2} />
      {/* sealing film: domed white top over a wavy rim */}
      <path d={`M${x + w * 0.02} ${rimY + h * 0.06} Q${x + w * 0.5} ${rimY + h * 0.11} ${x + w * 0.98} ${rimY + h * 0.06} L${x + w * 0.96} ${top + 2} Q${x + w * 0.5} ${top + h * 0.06} ${x + w * 0.04} ${top + 2}z`} fill="#FFFFFF" {...stroke} />
      <ellipse cx={x + w / 2} cy={rimY + h * 0.03} rx={w * 0.47} ry={h * 0.06} fill="#FFFFFF" {...stroke} />
      <ellipse cx={x + w / 2} cy={rimY + h * 0.03} rx={w * 0.38} ry={h * 0.035} fill="none" stroke={CUP_INK} strokeWidth={1.4} opacity={0.5} />
    </g>
  );
}

/** A soft-serve swirl on a waffle cone. */
export function MxCone({ r }: { r: Rect }) {
  const { x, y, w, h } = r;
  const cx = x + w / 2;
  const coneTop = y + h * 0.46;
  return (
    <g>
      <path d={`M${cx - w * 0.3} ${coneTop} L${cx} ${y + h} L${cx + w * 0.3} ${coneTop}z`} fill="#E9B872" {...LINE} />
      <path d={`M${cx - w * 0.18} ${coneTop + h * 0.1} L${cx + w * 0.12} ${coneTop + h * 0.3} M${cx + w * 0.18} ${coneTop + h * 0.1} L${cx - w * 0.12} ${coneTop + h * 0.3} M${cx - w * 0.24} ${coneTop + h * 0.02} L${cx + w * 0.22} ${coneTop + h * 0.2}`} stroke="#B9803E" strokeWidth={2.5} />
      <path
        d={`M${cx - w * 0.36} ${coneTop} Q${cx - w * 0.42} ${coneTop - h * 0.12} ${cx - w * 0.2} ${coneTop - h * 0.14} Q${cx - w * 0.3} ${coneTop - h * 0.28} ${cx - w * 0.04} ${coneTop - h * 0.28} Q${cx - w * 0.1} ${y + h * 0.04} ${cx + w * 0.06} ${y} Q${cx + w * 0.08} ${y + h * 0.1} ${cx + w * 0.22} ${coneTop - h * 0.26} Q${cx + w * 0.38} ${coneTop - h * 0.16} ${cx + w * 0.24} ${coneTop - h * 0.12} Q${cx + w * 0.44} ${coneTop - h * 0.06} ${cx + w * 0.36} ${coneTop}z`}
        fill={MXC.cream}
        {...LINE}
      />
      <path d={`M${cx - w * 0.22} ${coneTop - h * 0.06} q${w * 0.2} ${h * 0.04} ${w * 0.42} -${h * 0.02} M${cx - w * 0.12} ${coneTop - h * 0.2} q${w * 0.14} ${h * 0.03} ${w * 0.28} 0`} stroke="#E6D8C0" strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
}

/* ------------------------------------------------------------------ the Snow King standee */

export type SnowFace = "smile" | "wink" | "love";

const K_INK = "#231F2A";
const K_LINE = { stroke: K_INK, strokeWidth: 2.8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const heart = (x: number, y: number, s: number) => `M${x} ${y + s * 0.9} C${x - s * 1.4} ${y - s * 0.1} ${x - s * 0.7} ${y - s * 1.1} ${x} ${y - s * 0.35} C${x + s * 0.7} ${y - s * 1.1} ${x + s * 1.4} ${y - s * 0.1} ${x} ${y + s * 0.9}z`;

/** The crowned head (local units: centre 54,70, radius 30), with its sticker faces. */
function SnowHead({ face }: { face: SnowFace }) {
  return (
    <g>
      <circle cx={54} cy={70} r={30} fill="#FFFFFF" {...K_LINE} />
      {/* small gold crown: three rounded points, a band and a red gem */}
      <path d="M41 47 L39 33 L47 40 L54 29 L61 40 L69 33 L67 47z" fill={MXC.gold} {...K_LINE} strokeWidth={2.2} />
      <circle cx={39} cy={32} r={2.6} fill={MXC.gold} stroke={K_INK} strokeWidth={1.6} />
      <circle cx={54} cy={28} r={2.6} fill={MXC.gold} stroke={K_INK} strokeWidth={1.6} />
      <circle cx={69} cy={32} r={2.6} fill={MXC.gold} stroke={K_INK} strokeWidth={1.6} />
      <circle cx={54} cy={43} r={2.2} fill={MXC.red} />
      {/* eyes */}
      {face === "love" ? (
        <>
          <path d={heart(44, 64, 4.2)} fill={MXC.red} />
          <path d={heart(64, 64, 4.2)} fill={MXC.red} />
        </>
      ) : (
        <>
          <ellipse cx={44} cy={64} rx={3.4} ry={4.8} fill="#22306B" />
          <circle cx={45.2} cy={62.2} r={1.3} fill="#FFFFFF" />
          {face === "wink" ? (
            <path d="M60 61 L66 64 L60 67" fill="none" stroke="#22306B" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <>
              <ellipse cx={64} cy={64} rx={3.4} ry={4.8} fill="#22306B" />
              <circle cx={65.2} cy={62.2} r={1.3} fill="#FFFFFF" />
            </>
          )}
        </>
      )}
      {/* carrot nose, cheeks, mouth */}
      <path d="M53 70 Q56 67 70 72 Q57 77 53 75z" fill="#F29A2E" stroke={K_INK} strokeWidth={1.6} strokeLinejoin="round" />
      <ellipse cx={37} cy={76} rx={4.5} ry={2.8} fill="#F6A0A6" opacity={0.85} />
      <ellipse cx={71} cy={78} rx={4.5} ry={2.8} fill="#F6A0A6" opacity={0.85} />
      {face === "smile" ? (
        <path d="M43 82 Q54 91 65 82" fill="none" stroke={K_INK} strokeWidth={2.4} strokeLinecap="round" />
      ) : (
        <>
          <path d="M44 81 Q54 94 64 81z" fill="#8C2430" stroke={K_INK} strokeWidth={2} strokeLinejoin="round" />
          <path d="M48 86 Q54 91 60 86" fill="#F27C86" />
        </>
      )}
    </g>
  );
}

/**
 * An original crowned snowman standee in the spirit of the shop's mascot: a round white body, a
 * small gold crown, a red cape over the shoulders and a soft-serve cone sceptre, with bold outlines.
 * `face` swaps sticker expressions: smile (idle), wink (hover / focus), love (clicked).
 * Drawn in a 100×200 local box and fitted inside its rectangle; it never moves.
 */
export function SnowKingStandee({ r, face = "smile" }: { r: Rect; face?: SnowFace }) {
  const s = Math.min(r.w / 100, r.h / 200);
  const ox = r.x + (r.w - 100 * s) / 2;
  const oy = r.y + r.h - 200 * s;
  return (
    <g data-testid="snow-king-art" data-face={face} transform={`translate(${ox} ${oy}) scale(${s})`}>
      {/* cardboard foot + shadow */}
      <ellipse cx={52} cy={196} rx={40} ry={3.5} fill={K_INK} opacity={0.16} />
      <path d="M22 196 L28 188 L76 188 L82 196z" fill={MXC.wood} {...K_LINE} strokeWidth={2} />
      {/* red cape behind the body */}
      <path d="M30 96 Q10 140 10 184 Q52 192 94 184 Q94 140 78 96z" fill={MXC.red} {...K_LINE} />
      {/* round snow body */}
      <ellipse cx={53} cy={146} rx={37} ry={41} fill="#FFFFFF" {...K_LINE} />
      <path d="M30 160 Q52 176 76 160" fill="none" stroke="#DCE8F2" strokeWidth={5} strokeLinecap="round" />
      {/* right mitten resting on the body */}
      <ellipse cx={86} cy={136} rx={8} ry={10} fill="#FFFFFF" {...K_LINE} strokeWidth={2.4} />
      {/* cape collar over the shoulders */}
      <path d="M26 104 Q40 94 54 100 Q68 94 84 104 L80 112 Q54 104 30 112z" fill={MXC.red} {...K_LINE} strokeWidth={2.4} />
      <circle cx={54} cy={104} r={3} fill={MXC.gold} stroke={K_INK} strokeWidth={1.5} />
      {/* soft-serve cone sceptre in the left mitten */}
      <path d="M15 190 L15 62" stroke={MXC.goldDeep} strokeWidth={7} strokeLinecap="round" />
      <path d="M15 190 L15 62" stroke={MXC.gold} strokeWidth={4} strokeLinecap="round" />
      <path d="M6 44 L24 44 L15 66z" fill="#E9B872" {...K_LINE} strokeWidth={2.2} />
      <path d="M9 48 L19 58 M21 48 L12 58" stroke="#B9803E" strokeWidth={1.6} />
      <path d="M5 44 Q2 36 10 34 Q8 25 16 24 Q15 15 20 12 Q22 20 24 26 Q30 30 25 36 Q28 42 25 44z" fill="#FFFFFF" {...K_LINE} strokeWidth={2.2} />
      <ellipse cx={18} cy={126} rx={8.5} ry={9.5} fill="#FFFFFF" {...K_LINE} strokeWidth={2.4} />
      <SnowHead face={face} />
      {face === "love" && (
        <g data-testid="snow-king-hearts">
          <path d={heart(90, 46, 5)} fill={MXC.red} stroke={K_INK} strokeWidth={1.4} />
          <path d={heart(84, 26, 3.6)} fill="#F6A0A6" stroke={K_INK} strokeWidth={1.2} />
        </g>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ props */

function Rider({ r }: { r: Rect }) {
  const { x, y, w, h } = r;
  const wheelY = y + h - 26;
  return (
    <g data-surface="customer">
      <ellipse cx={x + w / 2} cy={y + h - 4} rx={w * 0.46} ry={6} fill={MXC.ink} opacity={0.14} />
      {/* scooter */}
      <circle cx={x + w * 0.2} cy={wheelY} r={22} fill="#3A3640" />
      <circle cx={x + w * 0.2} cy={wheelY} r={9} fill={MXC.steel} />
      <circle cx={x + w * 0.8} cy={wheelY} r={22} fill="#3A3640" />
      <circle cx={x + w * 0.8} cy={wheelY} r={9} fill={MXC.steel} />
      <path d={`M${x + w * 0.12} ${wheelY - 22} Q${x + w * 0.3} ${wheelY - 58} ${x + w * 0.58} ${wheelY - 44} L${x + w * 0.78} ${wheelY - 30} L${x + w * 0.86} ${wheelY - 104}`} fill="#5BA4C9" {...LINE} />
      <path d={`M${x + w * 0.86} ${wheelY - 104} l-${w * 0.08} -6`} stroke={MXC.ink} strokeWidth={5} strokeLinecap="round" />
      {/* delivery box */}
      <rect x={x + w * 0.04} y={wheelY - 120} width={w * 0.3} height={68} fill="#F2A33A" {...LINE} />
      <path d={`M${x + w * 0.04} ${wheelY - 100} h${w * 0.3}`} stroke={MXC.white} strokeWidth={4} />
      {/* rider (seated, ambient, does not speak in this pose) */}
      <path d={`M${x + w * 0.4} ${wheelY - 48} L${x + w * 0.46} ${wheelY - 120} Q${x + w * 0.52} ${wheelY - 136} ${x + w * 0.6} ${wheelY - 120} L${x + w * 0.64} ${wheelY - 60}z`} fill="#F2A33A" {...LINE} />
      <path d={`M${x + w * 0.6} ${wheelY - 110} L${x + w * 0.8} ${wheelY - 100}`} stroke="#F2A33A" strokeWidth={12} strokeLinecap="round" />
      <circle cx={x + w * 0.53} cy={wheelY - 150} r={20} fill="#E8BC97" {...LINE} />
      <path d={`M${x + w * 0.53 - 22} ${wheelY - 152} Q${x + w * 0.53} ${wheelY - 186} ${x + w * 0.53 + 22} ${wheelY - 152}z`} fill="#F7F3EC" {...LINE} />
      <path d={`M${x + w * 0.46} ${wheelY - 48} L${x + w * 0.66} ${wheelY - 30}`} stroke="#4A5060" strokeWidth={12} strokeLinecap="round" />
    </g>
  );
}

function PropDrawing({ art, r, word, face }: { art: MixueArtKind; r: Rect; word: string; face?: SnowFace }) {
  const { x, y, w, h } = r;
  switch (art) {
    case "sign":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill={MXC.red} {...LINE} />
          <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} fill="none" stroke={MXC.white} strokeOpacity={0.6} strokeWidth={2} />
          <Txt x={x + w / 2} y={y + h * 0.68} size={h * 0.5} fill={MXC.white} weight={900}>
            蜜雪冰城
          </Txt>
          <g transform={`translate(${x + 40} ${y + h / 2})`} stroke={MXC.white} strokeWidth={3} strokeLinecap="round">
            <path d="M0 -16 V16 M-14 -8 L14 8 M-14 8 L14 -8" />
          </g>
          <g transform={`translate(${x + w - 40} ${y + h / 2})`} stroke={MXC.white} strokeWidth={3} strokeLinecap="round">
            <path d="M0 -16 V16 M-14 -8 L14 8 M-14 8 L14 -8" />
          </g>
        </g>
      );
    case "lightbox":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill={MXC.white} {...LINE} />
          <rect x={x} y={y} width={w} height={30} fill={MXC.red} {...LINE} />
          <Txt x={x + w / 2} y={y + 21} size={15} fill={MXC.white}>
            菜单
          </Txt>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <circle cx={x + 24} cy={y + 54 + i * 36} r={11} fill={[MXC.lemon, MXC.redSoft, "#D8B48C", MXC.cream][i]} {...LINE} strokeWidth={1.5} />
              <rect x={x + 42} y={y + 48 + i * 36} width={w * 0.42} height={6} fill={MXC.mute} opacity={0.5} />
              <Txt x={x + w - 14} y={y + 59 + i * 36} size={13} fill={MXC.red} anchor="end">
                {["¥4", "¥2", "¥7", "¥5"][i]}
              </Txt>
            </g>
          ))}
        </g>
      );
    case "door":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#E8EEF2" {...LINE} />
          <rect x={x + 8} y={y + 8} width={w / 2 - 12} height={h - 16} fill={MXC.sky} fillOpacity={0.7} {...LINE} strokeWidth={1.5} />
          <rect x={x + w / 2 + 4} y={y + 8} width={w / 2 - 12} height={h - 16} fill={MXC.sky} fillOpacity={0.7} {...LINE} strokeWidth={1.5} />
          <path d={`M${x + 20} ${y + 40} L${x + 54} ${y + 12} M${x + w / 2 + 16} ${y + 60} L${x + w / 2 + 56} ${y + 24}`} stroke={MXC.white} strokeWidth={6} opacity={0.7} strokeLinecap="round" />
          <rect x={x + w / 2 - 16} y={y + h * 0.5} width={6} height={44} fill={MXC.steelDeep} />
          <rect x={x + w / 2 + 10} y={y + h * 0.5} width={6} height={44} fill={MXC.steelDeep} />
          <rect x={x + w / 2 - 36} y={y + h * 0.3} width={72} height={24} fill={MXC.white} {...LINE} strokeWidth={1.5} />
          <Txt x={x + w / 2} y={y + h * 0.3 + 17} size={13} fill={MXC.red}>
            欢迎光临
          </Txt>
        </g>
      );
    case "snow_king":
      return <SnowKingStandee r={r} face={face} />;
    case "poster":
      return (
        <g>
          <rect x={x + 8} y={y} width={w - 16} height={h} fill={MXC.lemon} {...LINE} />
          <Txt x={x + w / 2} y={y + 34} size={22} fill={MXC.red} weight={900}>
            第二支半价
          </Txt>
          <MxCone r={{ x: x + w / 2 - 44, y: y + 46, w: 38, h: 66 }} />
          <SnowSticker cx={x + w / 2 + 22} cy={y + 82} r={26} face="wink" />
          <Txt x={x + w / 2} y={y + h - 10} size={11} fill={MXC.ink} weight={500}>
            活动期间 · 限量
          </Txt>
        </g>
      );
    case "rider":
      return <Rider r={r} />;
    case "menu_board":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill={MXC.red} {...LINE} />
          {[0, 1, 2, 3, 4].map((i) => {
            const cw = (w - 24) / 5;
            const cx0 = x + 12 + i * cw;
            const names = ["甜筒", "柠檬水", "果茶", "奶茶", "新品"];
            const fills = [MXC.cream, MXC.lemon, "#F4B13E", "#D8B48C", "#F8B6A2"];
            return (
              <g key={i}>
                <rect x={cx0 + 4} y={y + 12} width={cw - 8} height={h - 24} fill={MXC.white} />
                <circle cx={cx0 + cw / 2} cy={y + h * 0.42} r={Math.min(cw, h) * 0.2} fill={fills[i]} stroke={MXC.ink} strokeWidth={1.5} />
                <Txt x={cx0 + cw / 2} y={y + h - 22} size={Math.min(15, cw * 0.18)} fill={MXC.ink}>
                  {names[i]}
                </Txt>
              </g>
            );
          })}
        </g>
      );
    case "softserve":
      return (
        <g>
          <rect x={x + 6} y={y + 6} width={w - 12} height={h * 0.62} fill={MXC.steel} {...LINE} />
          <rect x={x + 16} y={y + 18} width={w - 32} height={40} fill={MXC.white} {...LINE} strokeWidth={1.5} />
          <Txt x={x + w / 2} y={y + 44} size={14} fill={MXC.red}>
            冰淇淋
          </Txt>
          {[0.3, 0.5, 0.7].map((f) => (
            <rect key={f} x={x + w * f - 7} y={y + h * 0.62 + 6} width={14} height={24} fill={MXC.steelDeep} {...LINE} strokeWidth={1.5} />
          ))}
          {[0.3, 0.5, 0.7].map((f) => (
            <path key={f} d={`M${x + w * f - 12} ${y + h * 0.3} h24`} stroke={MXC.ink} strokeWidth={5} strokeLinecap="round" />
          ))}
          <rect x={x} y={y + h * 0.62 + 34} width={w} height={h * 0.38 - 34} fill={MXC.steelDeep} {...LINE} />
          <rect x={x + 14} y={y + h * 0.62 + 44} width={w - 28} height={10} fill="#7E858F" />
        </g>
      );
    case "shaker":
      return (
        <g>
          <path d={`M${x + w * 0.22} ${y + h * 0.2} L${x + w * 0.78} ${y + h * 0.2} L${x + w * 0.7} ${y + h} L${x + w * 0.3} ${y + h}z`} fill={MXC.steel} {...LINE} />
          <path d={`M${x + w * 0.28} ${y + h * 0.26} L${x + w * 0.36} ${y + h * 0.94}`} stroke={MXC.white} strokeWidth={5} opacity={0.7} strokeLinecap="round" />
          <path d={`M${x + w * 0.26} ${y + h * 0.2} L${x + w * 0.36} ${y} L${x + w * 0.64} ${y} L${x + w * 0.74} ${y + h * 0.2}z`} fill={MXC.steelDeep} {...LINE} />
          <rect x={x + w * 0.24} y={y + h * 0.48} width={w * 0.52} height={8} fill={MXC.steelDeep} />
        </g>
      );
    case "ice_bin":
      return (
        <g>
          <rect x={x} y={y + h * 0.3} width={w} height={h * 0.7} fill={MXC.steel} {...LINE} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={x + 10 + (i % 4) * (w - 20) / 4} y={y + h * 0.12 + Math.floor(i / 4) * 18 + (i % 2) * 6} width={(w - 20) / 4 - 4} height={22} fill="#E8F4FA" stroke="#9CC2D8" strokeWidth={1.5} transform={`rotate(${(i % 3) * 6 - 6} ${x + 22 + (i % 4) * 30} ${y + 30})`} />
          ))}
          <path d={`M${x + 12} ${y + h * 0.56} h${w - 24}`} stroke={MXC.steelDeep} strokeWidth={4} />
          <path d={`M${x + w * 0.7} ${y + h * 0.2} L${x + w * 0.9} ${y + h * 0.02}`} stroke={MXC.steelDeep} strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    case "lemons":
      return (
        <g>
          <path d={`M${x + 4} ${y + h * 0.5} Q${x + w / 2} ${y + h * 1.12} ${x + w - 4} ${y + h * 0.5}z`} fill={MXC.wood} {...LINE} />
          {[
            [0.26, 0.4],
            [0.5, 0.32],
            [0.74, 0.42],
            [0.38, 0.18],
            [0.62, 0.16],
          ].map(([fx, fy], i) => (
            <ellipse key={i} cx={x + w * fx} cy={y + h * fy + 10} rx={w * 0.14} ry={h * 0.16} fill={MXC.lemon} {...LINE} strokeWidth={1.5} />
          ))}
          <circle cx={x + w * 0.5} cy={y + h * 0.66} r={w * 0.11} fill="#FBEFA0" {...LINE} strokeWidth={1.5} />
          <path d={`M${x + w * 0.5} ${y + h * 0.66 - w * 0.09} V${y + h * 0.66 + w * 0.09} M${x + w * 0.42} ${y + h * 0.66} H${x + w * 0.58}`} stroke={MXC.lemonDeep} strokeWidth={1.5} />
        </g>
      );
    case "cup_stack":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              {[0, 1, 2, 3].map((j) => (
                <path key={j} d={`M${x + 6 + i * (w / 3)} ${y + h * 0.18 + j * 6} h${w / 3 - 12} l-5 ${h * 0.76 - j * 6} h-${w / 3 - 22}z`} fill={MXC.white} fillOpacity={0.6} stroke={MXC.ink} strokeWidth={1.5} />
              ))}
              <rect x={x + 10 + i * (w / 3)} y={y + h * 0.58} width={w / 3 - 20} height={10} fill={MXC.red} />
            </g>
          ))}
        </g>
      );
    case "sealer":
      return (
        <g>
          <rect x={x + 10} y={y} width={w - 20} height={h * 0.3} fill={MXC.red} {...LINE} />
          <rect x={x + 24} y={y + 10} width={w - 48} height={20} fill={MXC.white} />
          <Txt x={x + w / 2} y={y + 25} size={12} fill={MXC.red}>
            封口
          </Txt>
          <rect x={x + 26} y={y + h * 0.3} width={w - 52} height={h * 0.36} fill="#E8EEF2" {...LINE} />
          <MxCup r={{ x: x + w / 2 - 22, y: y + h * 0.38, w: 44, h: h * 0.28 }} word="冰鲜柠檬水" />
          <rect x={x} y={y + h * 0.66} width={w} height={h * 0.34} fill={MXC.red} {...LINE} />
          <circle cx={x + w * 0.8} cy={y + h * 0.82} r={8} fill={MXC.lemon} {...LINE} strokeWidth={1.5} />
        </g>
      );
    case "pickup_shelf":
      return (
        <g>
          <rect x={x} y={y + h * 0.46} width={w} height={16} fill={MXC.wood} {...LINE} />
          <rect x={x} y={y + h - 16} width={w} height={16} fill={MXC.wood} {...LINE} />
          <MxCup r={{ x: x + 20, y: y + h * 0.06, w: 46, h: h * 0.4 }} word="冰鲜柠檬水" />
          <MxCup r={{ x: x + 80, y: y + h * 0.06, w: 46, h: h * 0.4 }} word="珍珠奶茶" />
          <MxCup r={{ x: x + 140, y: y + h * 0.56, w: 46, h: h * 0.34 }} word="百香果果茶" />
          <rect x={x + 196} y={y + h * 0.56} width={52} height={h * 0.34} fill={MXC.cream} {...LINE} />
          <Txt x={x + 222} y={y + h * 0.8} size={13} fill={MXC.red}>
            取餐
          </Txt>
        </g>
      );
    case "price_card":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill={MXC.white} {...LINE} />
          <rect x={x} y={y} width={w} height={26} fill={MXC.lemon} {...LINE} />
          <Txt x={x + w / 2} y={y + 19} size={14}>
            价格
          </Txt>
          {["甜筒 ¥2", "柠檬水 ¥4", "奶茶 ¥7"].map((t, i) => (
            <Txt key={t} x={x + w / 2} y={y + 52 + i * 26} size={14} fill={i === 0 ? MXC.red : MXC.ink} weight={600}>
              {t}
            </Txt>
          ))}
        </g>
      );
    case "promo_tent":
      return (
        <g>
          <path d={`M${x + 6} ${y + h} L${x + w / 2} ${y} L${x + w - 6} ${y + h}z`} fill={MXC.red} {...LINE} />
          <rect x={x + w * 0.2} y={y + h * 0.36} width={w * 0.6} height={h * 0.4} fill={MXC.white} />
          <Txt x={x + w / 2} y={y + h * 0.52} size={16} fill={MXC.red} weight={900}>
            优惠
          </Txt>
          <Txt x={x + w / 2} y={y + h * 0.68} size={11} fill={MXC.ink} weight={500}>
            满20减3
          </Txt>
        </g>
      );
    case "cone":
      return <MxCone r={{ x: x + 6, y: y + 6, w: w - 12, h: h - 12 }} />;
    case "register":
      return (
        <g>
          <rect x={x + 8} y={y + h * 0.56} width={w - 16} height={h * 0.44} fill="#3A3640" {...LINE} />
          <path d={`M${x + w * 0.2} ${y + h * 0.56} L${x + w * 0.3} ${y} L${x + w * 0.9} ${y} L${x + w * 0.86} ${y + h * 0.56}`} fill="#4A4652" {...LINE} />
          <rect x={x + w * 0.36} y={y + 10} width={w * 0.46} height={h * 0.36} fill={MXC.sky} />
          <Txt x={x + w * 0.59} y={y + h * 0.3} size={15} fill={MXC.ink}>
            ¥6.00
          </Txt>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={x + 24 + i * 34} y={y + h * 0.66} width={26} height={12} fill={MXC.steel} />
          ))}
        </g>
      );
    case "qr":
      return (
        <g>
          <rect x={x + 6} y={y} width={w - 12} height={h * 0.86} fill={MXC.red} {...LINE} />
          <Txt x={x + w / 2} y={y + 22} size={13} fill={MXC.white}>
            扫码付款
          </Txt>
          <QrBlocks x={x + 18} y={y + 32} s={w - 36} />
          <rect x={x + w / 2 - 20} y={y + h * 0.86} width={40} height={h * 0.14} fill={MXC.steelDeep} {...LINE} />
        </g>
      );
    case "receipt":
      return (
        <g>
          <path d={`M${x + 12} ${y} H${x + w - 12} V${y + h - 10} l-10 10 l-10 -10 l-10 10 l-10 -10 l-10 10 l-10 -10 l-10 10 l-10 -10 l-10 10 l-${Math.max(0, w - 24 - 90)} -10 V${y}z`} fill={MXC.white} {...LINE} />
          <Txt x={x + w / 2} y={y + 22} size={13}>
            小票
          </Txt>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={x + 22} y={y + 36 + i * 16} width={w - 44 - (i % 2) * 18} height={5} fill={MXC.mute} opacity={0.5} />
          ))}
          <Txt x={x + w / 2} y={y + h - 22} size={15} fill={MXC.red}>
            028
          </Txt>
        </g>
      );
    case "queue_sign":
      return (
        <g>
          <rect x={x + w / 2 - 4} y={y + 40} width={8} height={h - 52} fill={MXC.steelDeep} />
          <ellipse cx={x + w / 2} cy={y + h - 8} rx={34} ry={8} fill={MXC.steelDeep} {...LINE} />
          <rect x={x + 10} y={y} width={w - 20} height={70} fill={MXC.white} {...LINE} />
          <Txt x={x + w / 2} y={y + 32} size={20} fill={MXC.red} weight={900}>
            请排队
          </Txt>
          <Txt x={x + w / 2} y={y + 56} size={12} fill={MXC.ink} weight={500}>
            一米线 →
          </Txt>
          <path d={`M${x + w / 2 + 4} ${y + 120} Q${x + w * 0.8} ${y + 140} ${x + w - 6} ${y + 120}`} stroke={MXC.red} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    case "pickup_screen":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#26232C" {...LINE} />
          <rect x={x + 10} y={y + 10} width={w - 20} height={30} fill={MXC.red} />
          <Txt x={x + w / 2} y={y + 31} size={17} fill={MXC.white}>
            请取餐 · 取餐号
          </Txt>
          {["028", "029", "031", "033"].map((n, i) => (
            <Txt key={n} x={x + 56 + i * ((w - 112) / 3)} y={y + h - 34} size={34} fill={i === 0 ? MXC.lemon : MXC.white} weight={800}>
              {n}
            </Txt>
          ))}
        </g>
      );
    case "cup":
      return <MxCup r={r} word={word} />;
    case "label":
      return (
        <g>
          <rect x={x + 6} y={y + 10} width={w - 12} height={h - 20} fill={MXC.white} {...LINE} transform={`rotate(-4 ${x + w / 2} ${y + h / 2})`} />
          <g transform={`rotate(-4 ${x + w / 2} ${y + h / 2})`}>
            <Txt x={x + w / 2} y={y + 36} size={18} fill={MXC.red}>
              028
            </Txt>
            <Txt x={x + w / 2} y={y + 60} size={12}>
              少冰 · 少糖
            </Txt>
            <rect x={x + 18} y={y + 72} width={w - 36} height={5} fill={MXC.mute} opacity={0.5} />
            <rect x={x + 18} y={y + 84} width={w - 50} height={5} fill={MXC.mute} opacity={0.5} />
          </g>
        </g>
      );
    case "bag":
      return (
        <g>
          <path d={`M${x + w * 0.3} ${y + h * 0.2} Q${x + w / 2} ${y - 6} ${x + w * 0.7} ${y + h * 0.2}`} stroke={MXC.ink} strokeWidth={4} fill="none" />
          <path d={`M${x + 8} ${y + h * 0.2} H${x + w - 8} L${x + w - 2} ${y + h} H${x + 2}z`} fill={MXC.cream} {...LINE} />
          <SnowSticker cx={x + w / 2} cy={y + h * 0.38} r={w * 0.17} />
          <rect x={x + 10} y={y + h * 0.58} width={w - 20} height={26} fill={MXC.red} />
          <Txt x={x + w / 2} y={y + h * 0.58 + 19} size={14} fill={MXC.white}>
            外带
          </Txt>
        </g>
      );
    case "straws":
      return (
        <g>
          {[0.25, 0.42, 0.58, 0.75].map((f, i) => (
            <path key={f} d={`M${x + w * f} ${y + h * 0.42} L${x + w * f + (i - 1.5) * 4} ${y + 4}`} stroke={i % 2 ? MXC.red : MXC.lemonDeep} strokeWidth={6} strokeLinecap="round" />
          ))}
          <path d={`M${x + 4} ${y + h * 0.4} H${x + w - 4} L${x + w - 10} ${y + h} H${x + 10}z`} fill={MXC.steel} {...LINE} />
          <Txt x={x + w / 2} y={y + h * 0.74} size={13}>
            吸管
          </Txt>
        </g>
      );
  }
}

/** One prop's drawing (no hit testing: the stage adds the hit target around it). */
export function MixuePropArt({ art, r, word, face }: { art: MixueArtKind; r: Rect; word: string; face?: SnowFace }) {
  return <PropDrawing art={art} r={r} word={word} face={face} />;
}

/* ------------------------------------------------------------------ backgrounds */

/** A street tree whose trunk runs down to `ground` (the pavement, or a window's sill when seen through glass). */
function Tree({ x, y, s = 1, ground, inWindow }: { x: number; y: number; s?: number; ground: number; inWindow?: boolean }) {
  return (
    <g data-surface="tree" data-ground={ground} data-in-window={inWindow || undefined}>
      <rect x={x - 6 * s} y={y} width={12 * s} height={ground - y} fill="#9A7350" />
      <circle cx={x} cy={y - 20 * s} r={52 * s} fill="#8FC79A" />
      <circle cx={x - 34 * s} cy={y + 6 * s} r={36 * s} fill="#7DB98A" />
      <circle cx={x + 34 * s} cy={y + 2 * s} r={38 * s} fill="#9ACFA4" />
    </g>
  );
}

function AmbientPerson({ x, y, s = 1, coat = "#9CA6B8", hair = "#4A4452" }: { x: number; y: number; s?: number; coat?: string; hair?: string }) {
  return (
    <g data-surface="customer" data-full-body data-ground={y + 92 * s} opacity={0.5}>
      <circle cx={x} cy={y} r={16 * s} fill="#E8C4A6" />
      <path d={`M${x - 17 * s} ${y - 2 * s} Q${x} ${y - 26 * s} ${x + 17 * s} ${y - 2 * s}z`} fill={hair} />
      <path d={`M${x - 26 * s} ${y + 92 * s} L${x - 20 * s} ${y + 24 * s} Q${x} ${y + 14 * s} ${x + 20 * s} ${y + 24 * s} L${x + 26 * s} ${y + 92 * s}z`} fill={coat} />
    </g>
  );
}

function Outside() {
  return (
    <g>
      <rect data-surface="sky" width={1200} height={460} fill={MXC.sky} />
      {/* campus behind the shop, on the right */}
      <g data-surface="building">
        <rect x={600} y={150} width={600} height={310} fill="#E4EEF0" />
        <rect x={860} y={180} width={300} height={200} fill="#EDE6DA" stroke="#C9C0B0" strokeWidth={2} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={880 + i * 70} y={200} width={50} height={40} fill="#BFD7E4" />
        ))}
      </g>
      <Tree x={680} y={330} s={1.1} ground={460} />
      <Tree x={1196} y={360} s={0.8} ground={460} />
      <AmbientPerson x={1010} y={384} s={0.8} coat="#A8B8C8" />
      {/* the shop facade */}
      <rect data-surface="storefront" x={20} y={20} width={580} height={440} fill={MXC.cream} stroke={MXC.ink} strokeWidth={2} />
      <rect data-surface="shopSign" x={20} y={20} width={580} height={120} fill={MXC.redDeep} />
      {/* awning stripes (between the sign and the windows) */}
      {Array.from({ length: 12 }, (_, i) => (
        <path data-surface="awning" key={i} d={`M${20 + i * 48.3} 124 h48.3 v16 q-24 10 -48.3 0z`} fill={i % 2 ? MXC.white : MXC.red} stroke={MXC.ink} strokeWidth={1} />
      ))}
      {/* shop window behind the door and the standee */}
      <g data-surface="shopWindow">
        <rect x={384} y={150} width={204} height={300} fill="#DDEFF6" stroke={MXC.ink} strokeWidth={2} />
        <path d="M404 170 L460 150 M420 200 L500 168" stroke={MXC.white} strokeWidth={8} opacity={0.6} />
      </g>
      <rect data-surface="storefront" x={20} y={450} width={580} height={10} fill={MXC.redDeep} />
      {/* pavement + street */}
      <g data-surface="pavement" data-depth-floor>
        <rect y={460} width={1200} height={100} fill="#E8E2D8" />
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M${i * 100} 460 l-30 100`} stroke="#D4CCBE" strokeWidth={2} />
        ))}
        <rect data-decor x={0} y={460} width={1200} height={14} fill="#2D2730" opacity={0.08} />
      </g>
      <g data-surface="road">
        <rect y={560} width={1200} height={115} fill="#7D8088" />
        <path d="M0 618 H1200" stroke="#F2F2EC" strokeWidth={6} strokeDasharray="60 40" />
      </g>
    </g>
  );
}

function ShopWall({ tile = false }: { tile?: boolean }) {
  return (
    <g>
      <g data-surface={tile ? "wallTiles" : "wall"} data-plane>
      <rect width={1200} height={500} fill={tile ? MXC.tile : MXC.cream} />
      {tile &&
        Array.from({ length: 30 }, (_, i) => (
          <path key={i} d={`M${i * 40} 0 V500`} stroke="#E6DED2" strokeWidth={1.5} />
        ))}
      {tile &&
        Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M0 ${i * 40} H1200`} stroke="#E6DED2" strokeWidth={1.5} />
        ))}
      </g>
      <g data-surface="ceilingLight">
      <rect width={1200} height={30} fill={MXC.redDeep} />
      {[200, 600, 1000].map((x) => (
        <g key={x}>
          <rect x={x - 40} y={22} width={80} height={10} fill={MXC.white} opacity={0.85} />
        </g>
      ))}
      </g>
      <rect data-surface="baseboard" y={480} width={1200} height={20} fill={MXC.red} />
      <g data-surface="floor" data-plane data-depth-floor>
        <rect y={500} width={1200} height={175} fill="#E9DFD0" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${i * 150} 500 l-60 175`} stroke="#D9CDBA" strokeWidth={2} />
        ))}
        {[540, 590, 650].map((y) => <path key={y} d={`M0 ${y} H1200`} stroke="#D9CDBA" strokeWidth={1.5} />)}
        <rect data-decor x={0} y={500} width={1200} height={16} fill="#2D2730" opacity={0.1} />
      </g>
    </g>
  );
}

function BackCounter({ top }: { top: number }) {
  return (
    <g data-surface="counter">
      <rect x={0} y={top} width={800} height={500 - top} fill={MXC.white} stroke={MXC.ink} strokeWidth={2} />
      <rect x={0} y={top} width={800} height={14} fill={MXC.steel} />
      <rect x={0} y={top + 40} width={800} height={10} fill={MXC.red} opacity={0.85} />
    </g>
  );
}

function Inside() {
  return (
    <g>
      <ShopWall />
      <rect data-surface="window" x={800} y={60} width={360} height={260} fill="#DDEFF6" stroke={MXC.ink} strokeWidth={2} />
      <Tree x={980} y={250} s={0.8} ground={320} inWindow />
      <BackCounter top={300} />
      <AmbientPerson x={760} y={434} s={0.7} coat="#E7A9A3" />
    </g>
  );
}

function CounterScene() {
  return (
    <g>
      <ShopWall />
      <g data-surface="window">
        <rect x={800} y={60} width={360} height={240} fill="#DDEFF6" stroke={MXC.ink} strokeWidth={2} />
        <path d="M820 90 L880 64 M830 130 L940 82" stroke={MXC.white} strokeWidth={8} opacity={0.6} />
      </g>
      <g data-surface="counter">
        <rect x={0} y={396} width={800} height={104} fill={MXC.red} stroke={MXC.ink} strokeWidth={2} />
        <rect x={0} y={396} width={800} height={14} fill={MXC.white} />
        <path d="M200 440 h400" stroke={MXC.white} strokeWidth={3} opacity={0.5} />
      </g>
    </g>
  );
}

function Pickup() {
  return (
    <g>
      <ShopWall tile />
      <rect data-surface="window" x={800} y={40} width={400} height={200} fill="#DDEFF6" stroke={MXC.ink} strokeWidth={2} />
      <Tree x={1000} y={190} s={0.7} ground={240} inWindow />
      <g data-surface="pickupCounter">
        <rect x={0} y={410} width={800} height={90} fill={MXC.white} stroke={MXC.ink} strokeWidth={2} />
        <rect x={0} y={410} width={800} height={12} fill={MXC.wood} />
        <Txt x={400} y={470} size={22} fill={MXC.red}>
          取餐处 · PICK UP
        </Txt>
      </g>
    </g>
  );
}

/** The background of an environment (walls, floor, windows): never interactive. */
export function MixueBackdrop({ id }: { id: MixueZoneId }) {
  return <g pointerEvents="none">{id === "mx_outside" ? <Outside /> : id === "mx_inside" ? <Inside /> : id === "mx_counter" ? <CounterScene /> : <Pickup />}</g>;
}

/* ------------------------------------------------------------------ NPCs */

const TORSO = "M66 640 L84 388 Q94 338 150 324 L250 324 Q306 338 316 388 L334 640z";

interface RoleLook {
  skin: string;
  shade: string;
  hair: string;
  lips: string;
  sleeve: string;
  outline: string;
  prop?: FigureProp;
  back?: (hair: string) => ReactNode;
  front: (hair: string) => ReactNode;
  outfit: () => ReactNode;
  glasses?: boolean;
}

const hairF = (hair: string) => (
  <g>
    <path d="M118 170 Q112 92 200 88 Q288 92 282 170 Q270 128 232 120 Q210 140 160 136 Q130 140 118 170z" fill={hair} />
    <HairShine />
  </g>
);
const hairM = (hair: string) => (
  <g>
    <path d="M120 168 Q110 84 204 84 Q290 88 282 160 Q272 118 236 112 Q196 132 140 124 Q126 138 120 168z" fill={hair} />
    <HairShine opacity={0.16} />
  </g>
);
const visor = (color: string) => (
  <g>
    <path d="M118 140 Q120 76 200 74 Q280 76 282 140z" fill={color} />
    <path d="M200 138 h96 q4 10 -6 14 h-90z" fill={color} opacity={0.85} />
    <g transform="translate(200 108)" stroke={MXC.white} strokeWidth={3} strokeLinecap="round">
      <path d="M0 -12 V12 M-10 -6 L10 6 M-10 6 L10 -6" />
    </g>
  </g>
);

function Apron({ color, text }: { color: string; text?: string }) {
  const d = "M120 640 L126 420 Q130 392 160 392 L240 392 Q270 392 274 420 L280 640z";
  return (
    <g>
      <path d={d} fill={color} />
      <path d="M160 392 L176 330 M240 392 L224 330" stroke={color} strokeWidth={8} />
      <Stitch d="M132 430 H268" color="#FFFFFF" opacity={0.4} />
      {text && (
        <text x={200} y={470} textAnchor="middle" fontSize={22} fontWeight={800} fill={MXC.white} fontFamily={ZH}>
          {text}
        </text>
      )}
      <BodyShade d={d} />
    </g>
  );
}

function Badge({ text, color = MXC.red }: { text: string; color?: string }) {
  return (
    <g>
      <rect x={226} y={410} width={70} height={24} rx={3} fill="#FFFFFF" stroke="#D7D2CB" strokeWidth={1.5} />
      <rect x={226} y={410} width={70} height={6} rx={2} fill={color} />
      <text x={261} y={430} textAnchor="middle" fontSize={11} fontWeight={700} fill="#2E2A33" fontFamily={ZH}>
        {text}
      </text>
    </g>
  );
}

const longBack = (hair: string) => <path d="M104 170 Q100 80 200 78 Q300 80 296 170 L292 262 Q270 276 250 262 L150 262 Q130 276 108 262z" fill={hair} />;
const ponytail = (hair: string) => <path d="M262 150 Q330 190 300 300 Q290 250 262 220z" fill={hair} />;

const LOOKS: Record<string, RoleLook> = {
  mx_staff: {
    skin: "#F6D2B8", shade: "#E4AE8E", hair: "#2A1E1C", lips: "#D45C66", sleeve: MXC.white, outline: "#B8B4AC", prop: "receipt",
    back: ponytail,
    front: (hair) => (
      <g>
        {hairF(hair)}
        {visor(MXC.red)}
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill={MXC.white} />
        <BodyShade d={TORSO} folds={false} />
        <Apron color={MXC.red} text="蜜雪" />
        <Badge text="店员 · 小桃" />
      </g>
    ),
  },
  mx_maker: {
    skin: "#EFC39F", shade: "#D8A27C", hair: "#1F1A1A", lips: "#B86A5E", sleeve: MXC.red, outline: MXC.redDeep,
    front: (hair) => (
      <g>
        {hairM(hair)}
        {visor(MXC.redDeep)}
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill={MXC.red} />
        <BodyShade d={TORSO} />
        <Apron color={MXC.white} />
        <Badge text="饮品 · 阿凯" />
      </g>
    ),
  },
  mx_friend: {
    skin: "#F7D6BF", shade: "#E5B497", hair: "#3B2A26", lips: "#CF6070", sleeve: MXC.lemon, outline: MXC.lemonDeep,
    back: longBack,
    front: (hair) => (
      <g>
        {hairF(hair)}
        <path d="M140 110 q20 -24 40 -6" stroke="#F4A3A0" strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill={MXC.lemon} />
        <path d="M150 324 Q200 372 250 324" fill="none" stroke={MXC.lemonDeep} strokeWidth={6} />
        <circle cx={200} cy={470} r={30} fill={MXC.white} opacity={0.8} />
        <path d="M188 470 h24 M200 458 v24" stroke={MXC.red} strokeWidth={5} strokeLinecap="round" />
        <BodyShade d={TORSO} />
      </g>
    ),
  },
  mx_classmate: {
    skin: "#EDC09C", shade: "#D49E78", hair: "#241C1A", lips: "#B66A5E", sleeve: "#6F8FC8", outline: "#4E6EA8", glasses: true,
    front: (hair) => (
      <g>
        <path d="M118 168 Q104 78 206 80 Q298 84 284 164 Q276 110 240 106 Q230 126 196 118 Q170 130 140 120 Q128 136 118 168z" fill={hair} />
        <HairShine opacity={0.14} />
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill="#6F8FC8" />
        <path d="M150 324 Q200 380 250 324 L240 360 Q200 392 160 360z" fill="#5E7EB8" />
        <path d="M110 400 L150 330 M290 400 L250 330" stroke="#3A3640" strokeWidth={10} />
        <BodyShade d={TORSO} />
      </g>
    ),
  },
  mx_coworker: {
    skin: "#F4CDB2", shade: "#DFA98A", hair: "#2B1F22", lips: "#C2505E", sleeve: "#D9C3A3", outline: "#B49C7A", prop: "folder",
    front: (hair) => (
      <g>
        {hairF(hair)}
        <circle cx={200} cy={80} r={28} fill={hair} />
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill="#D9C3A3" />
        <path d="M166 324 L200 420 L234 324z" fill={MXC.white} />
        <path d="M150 324 L200 470 M250 324 L200 470" stroke="#B49C7A" strokeWidth={3} fill="none" />
        <BodyShade d={TORSO} />
        <rect x={180} y={450} width={40} height={52} rx={4} fill={MXC.white} stroke="#C9CED4" strokeWidth={2} />
      </g>
    ),
  },
  mx_manager: {
    skin: "#EBC1A0", shade: "#D29F7E", hair: "#1C1818", lips: "#AE6A5E", sleeve: MXC.redDeep, outline: "#7E1414", prop: "notepad",
    front: (hair) => (
      <g>
        <path d="M122 160 Q114 86 202 84 Q288 88 280 156 Q266 112 200 110 Q150 112 122 160z" fill={hair} />
        <HairShine opacity={0.14} />
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill={MXC.redDeep} />
        <path d="M168 324 L200 410 L232 324z" fill={MXC.white} />
        <path d="M150 324 L196 450 M250 324 L204 450" stroke="#7E1414" strokeWidth={4} fill="none" />
        <BodyShade d={TORSO} />
        <Badge text="店长 · 陈" color={MXC.gold} />
      </g>
    ),
  },
  mx_rider: {
    skin: "#E5B48F", shade: "#C99370", hair: "#1E1A18", lips: "#A8624F", sleeve: "#F2A33A", outline: "#C27A20",
    front: () => (
      <g>
        <path d="M112 160 Q112 70 200 68 Q288 70 288 160 L284 172 Q200 150 116 172z" fill="#F7F3EC" stroke={MXC.ink} strokeWidth={2} />
        <path d="M120 150 Q200 128 280 150" stroke="#F2A33A" strokeWidth={10} fill="none" />
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill="#F2A33A" />
        <path d="M200 330 V640" stroke="#C27A20" strokeWidth={4} />
        <path d="M90 470 H310" stroke="#FFF3B0" strokeWidth={10} opacity={0.85} />
        <BodyShade d={TORSO} />
      </g>
    ),
  },
  mx_club_lead: {
    skin: "#F6D4BC", shade: "#E2B092", hair: "#33231F", lips: "#C85868", sleeve: "#7BBFA0", outline: "#559A7C", prop: "notepad",
    back: longBack,
    front: (hair) => hairF(hair),
    outfit: () => (
      <g>
        <path d={TORSO} fill="#7BBFA0" />
        <path d="M166 324 L200 380 L234 324z" fill={MXC.white} />
        <BodyShade d={TORSO} />
        <Badge text="社长 · 周敏" color="#559A7C" />
      </g>
    ),
  },
  mx_club_member: {
    skin: "#EEC4A2", shade: "#D6A07E", hair: "#201A18", lips: "#B26A5C", sleeve: "#B79AD6", outline: "#8E72B0",
    front: (hair) => (
      <g>
        {hairM(hair)}
        <path d="M128 150 Q200 112 274 146" stroke={hair} strokeWidth={14} fill="none" />
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill="#B79AD6" />
        <path d="M150 324 Q200 372 250 324" fill="none" stroke="#8E72B0" strokeWidth={6} />
        <rect x={150} y={450} width={100} height={40} fill="#8E72B0" opacity={0.6} />
        <BodyShade d={TORSO} />
      </g>
    ),
  },
};

function Glasses() {
  return (
    <g fill="none" stroke="#2F3440" strokeWidth={3.5}>
      <rect x={150} y={180} width={46} height={32} rx={9} />
      <rect x={204} y={180} width={46} height={32} rx={9} />
      <path d="M196 192 h8" />
    </g>
  );
}

/** One of the nine Mixue roles on the shared rig (400×640, waist at the bottom edge). */
export function MixueNpc({ id, mood }: { id: NpcId; mood: FigureMood }) {
  const speaking = useNpcVoice((s) => s.speaking);
  const look = LOOKS[id] ?? LOOKS.mx_staff;
  return (
    <g data-testid="npc-character" data-npc={id} data-state={speaking ? "speaking" : mood} data-mood={mood} pointerEvents="none">
      <RimGlow on={speaking} />
      <g className="npc-breathe">
        <BackHair mood={mood} speaking={speaking}>{look.back?.(look.hair)}</BackHair>
        {look.outfit()}
        <Head mood={mood} speaking={speaking}>
          <Face seed={id} skin={look.skin} shade={look.shade} brow={look.hair} lips={look.lips} mood={mood} speaking={speaking} hair={look.front(look.hair)}>
            {look.glasses && <Glasses />}
          </Face>
        </Head>
        <Pose mood={mood} sleeve={look.sleeve} skin={look.skin} shade={look.shade} outline={look.outline} prop={look.prop} />
      </g>
      <MoodAccent mood={mood} />
    </g>
  );
}
