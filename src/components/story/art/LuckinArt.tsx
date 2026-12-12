"use client";
/*
 * 瑞幸咖啡 scenes: original editorial vector art in the scene's own units (viewBox 0 0 1200 675).
 *
 * Soft cobalt, light oak and matte white, clear edges, still (no drifting or bobbing: only the NPC
 * breathes and blinks, and the espresso machine lets off a faint, slow wisp). The upper-left band
 * stays empty for the HUD and the floating tooltips.
 *
 * Hit-testing: every interactive object is a self-contained <g data-prop-id> drawn inside its own
 * rectangle from LUCKIN_PROPS, the same rectangle the hotspot uses, so the click area matches the
 * drawing exactly. Walls, floors, ambient people and the NPC wrapper are pointer-events="none".
 *
 * No real logos are reproduced: the shop sign is plain type and the cups carry a simple stripe.
 */
import { useNpcVoice } from "@/lib/story/ttsEngine";
import { cupLook, LUCKIN_PROPS, SCENE_H, SCENE_W, type Drink, type PropArtKind, type Rect } from "@/data/stories/luckin/catalog";
import type { LuckinZoneId, NpcId, SceneHotspot } from "@/types/story";
import { BodyShade, Face, HairShine, BackHair, Head, MoodAccent, Pose, RimGlow, Stitch, type FigureMood, type FigureProp } from "./Figure";
import { useSvgId } from "./PropArt";
import { GroundShadows } from "../SceneDepthLayout";

export const LK = {
  cobalt: "#2E4E9E",
  cobaltDeep: "#1F3772",
  cobaltSoft: "#DCE4F4",
  white: "#FAFAF7",
  oak: "#D8BC92",
  oakDeep: "#B8945F",
  oakPale: "#EFE2CB",
  stone: "#E6E2DA",
  ink: "#2B2438",
  mute: "#8C8A92",
} as const;

const ZH = "'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif";
const LINE = { stroke: LK.ink, strokeWidth: 2, strokeLinejoin: "round" as const };

/* ------------------------------------------------------------------ cups */

/**
 * Iced drinks are layered and marbled: a bright syrup or espresso layer on top that runs down into a
 * creamy base in soft streaks, with a little of the colour spilling over the rim.
 */
const LIQUID: Record<Drink["look"], { top: string; base: string; swirl: string; fleck?: string }> = {
  black: { top: "#4A2A18", base: "#B07A4E", swirl: "#2E180C" },
  milky: { top: "#B8692E", base: "#F5EDE0", swirl: "#C98A52" },
  coconut: { top: "#6E3A1E", base: "#FBF7EE", swirl: "#9A5E36" },
  thick: { top: "#E3A21F", base: "#FBF2DC", swirl: "#D98E12" },
  tea: { top: "#2FB3AE", base: "#E8F7F4", swirl: "#55C9C1" },
  milk: { top: "#8FB8EA", base: "#FBFCFF", swirl: "#B7D1F2" },
  orange: { top: "#F05A28", base: "#FFC94D", swirl: "#FF8A1F" },
  osmanthus: { top: "#F2B024", base: "#FFF4DA", swirl: "#E79A12", fleck: "#C9700E" },
  berry: { top: "#C2238E", base: "#FBEAF4", swirl: "#E05DB4", fleck: "#3B2A5C" },
  strawberry: { top: "#E0263F", base: "#FDECEF", swirl: "#F2667A" },
};

/** A cup filling its rectangle: a marbled iced drink in a clear cup, or a hot paper cup with a sleeve. */
export function Cup({ r, word, label, hot }: { r: Rect; word: string; label?: boolean; hot?: boolean }) {
  const look0 = cupLook(word);
  const look = look0.look;
  const iced = hot === undefined ? look0.iced : !hot;
  const id = useSvgId("cup");
  const liq = LIQUID[look];
  const { x, y, w, h } = r;
  const top = y + h * 0.16;
  const bottom = y + h;
  const inset = w * 0.14;
  const body = `M${x + w * 0.06} ${top} L${x + w * 0.94} ${top} L${x + w * 0.94 - inset} ${bottom} L${x + w * 0.06 + inset} ${bottom}z`;
  if (iced) {
    const X = (f: number) => x + w * f;
    const Y = (f: number) => top + (bottom - top) * f;
    // The coloured layer: a wavy lower edge with two drips running into the cream.
    const layer = `M${X(0)} ${Y(-0.02)} L${X(1)} ${Y(-0.02)} L${X(1)} ${Y(0.3)} C${X(0.86)} ${Y(0.36)} ${X(0.8)} ${Y(0.27)} ${X(0.72)} ${Y(0.33)} C${X(0.68)} ${Y(0.36)} ${X(0.7)} ${Y(0.6)} ${X(0.64)} ${Y(0.6)} C${X(0.58)} ${Y(0.6)} ${X(0.6)} ${Y(0.38)} ${X(0.5)} ${Y(0.36)} C${X(0.4)} ${Y(0.34)} ${X(0.36)} ${Y(0.44)} ${X(0.3)} ${Y(0.46)} C${X(0.24)} ${Y(0.48)} ${X(0.22)} ${Y(0.34)} ${X(0)} ${Y(0.38)}z`;
    return (
      <g>
        <defs>
          <clipPath id={`${id}c`}>
            <path d={body} />
          </clipPath>
          <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={liq.top} />
            <stop offset="1" stopColor={liq.swirl} />
          </linearGradient>
        </defs>
        <path d={`M${X(0.62)} ${y - h * 0.1} L${X(0.54)} ${Y(0.18)}`} stroke={LK.cobalt} strokeWidth={w * 0.07} strokeLinecap="round" />
        <g clipPath={`url(#${id}c)`}>
          <rect x={x} y={top} width={w} height={bottom - top} fill={liq.base} />
          <path d={layer} fill={`url(#${id}g)`} />
          {/* marbling: soft streaks of the top colour running down through the cream */}
          <path d={`M${X(0.18)} ${Y(0.4)} C${X(0.3)} ${Y(0.55)} ${X(0.12)} ${Y(0.7)} ${X(0.26)} ${Y(0.9)}`} fill="none" stroke={liq.swirl} strokeWidth={w * 0.05} strokeLinecap="round" opacity={0.45} />
          <path d={`M${X(0.46)} ${Y(0.38)} C${X(0.4)} ${Y(0.56)} ${X(0.56)} ${Y(0.66)} ${X(0.46)} ${Y(0.84)}`} fill="none" stroke={liq.swirl} strokeWidth={w * 0.035} strokeLinecap="round" opacity={0.35} />
          <path d={`M${X(0.82)} ${Y(0.32)} C${X(0.9)} ${Y(0.5)} ${X(0.76)} ${Y(0.62)} ${X(0.84)} ${Y(0.8)}`} fill="none" stroke={liq.swirl} strokeWidth={w * 0.045} strokeLinecap="round" opacity={0.4} />
          <path d={`M${X(0.08)} ${Y(0.2)} C${X(0.3)} ${Y(0.12)} ${X(0.5)} ${Y(0.26)} ${X(0.92)} ${Y(0.14)}`} fill="none" stroke="#FFFFFF" strokeWidth={w * 0.03} strokeLinecap="round" opacity={0.3} />
          {[0.3, 0.6].map((fx, i) => (
            <rect key={i} x={X(fx) - w * 0.08} y={Y(0.08 + i * 0.12)} width={w * 0.16} height={w * 0.14} rx={2} fill="#FFFFFF" opacity={0.35} />
          ))}
          {liq.fleck && [0.25, 0.6, 0.45, 0.72].map((fx, i) => <circle key={i} cx={X(fx)} cy={Y(0.1 + i * 0.07)} r={1.5} fill={liq.fleck} />)}
        </g>
        <path d={body} fill="#FFFFFF" fillOpacity={0.12} {...LINE} />
        {/* a little of the drink spills over the rim */}
        <path d={`M${x} ${top} Q${x + w / 2} ${y - h * 0.02} ${x + w} ${top}z`} fill={liq.top} fillOpacity={0.55} {...LINE} />
        <path d={`M${X(0.08)} ${top + 2} Q${X(0.12)} ${top + h * 0.07} ${X(0.16)} ${top + 2}`} fill={liq.top} />
        <rect x={X(0.02)} y={top - 3} width={w * 0.96} height={6} rx={3} fill="#FFFFFF" {...LINE} strokeWidth={1.5} />
        {label ? <CupLabel x={X(0.2)} y={Y(0.5)} w={w * 0.6} /> : <CupBadge cx={X(0.5)} cy={Y(0.62)} r={w * 0.15} />}
        <path d={`M${X(0.16)} ${top + 8} L${X(0.24)} ${bottom - 8}`} stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={3} strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g>
      <path d={body} fill={LK.white} {...LINE} />
      <path d={`M${x + w * 0.11} ${top + h * 0.32} L${x + w * 0.89} ${top + h * 0.32} L${x + w * 0.86} ${top + h * 0.6} L${x + w * 0.14} ${top + h * 0.6}z`} fill={LK.cobalt} />
      <rect x={x} y={top - h * 0.1} width={w} height={h * 0.12} rx={4} fill={LK.white} {...LINE} />
      <rect x={x + w * 0.16} y={y + h * 0.02} width={w * 0.68} height={h * 0.06} rx={3} fill={LK.white} {...LINE} strokeWidth={1.5} />
      <circle cx={x + w * 0.5} cy={top + h * 0.46} r={w * 0.09} fill="none" stroke={LK.white} strokeWidth={2} />
      {label && <CupLabel x={x + w * 0.2} y={top + h * 0.64} w={w * 0.6} />}
    </g>
  );
}

/** A small standalone cup picture for menus (the simulator's drink list and detail). */
export function CupThumb({ word, hot, size = 34 }: { word: string; hot?: boolean; size?: number }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 40 56" aria-hidden className="shrink-0" data-cup={word}>
      <Cup r={{ x: 4, y: 9, w: 32, h: 45 }} word={word} hot={hot} />
    </svg>
  );
}

/** An original café mark: a white roundel with a cobalt coffee bean (no real brand logo). */
function CupBadge({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" opacity={0.92} />
      <ellipse cx={cx} cy={cy} rx={r * 0.42} ry={r * 0.6} transform={`rotate(-28 ${cx} ${cy})`} fill={LK.cobalt} />
      <path d={`M${cx - r * 0.12} ${cy - r * 0.48} Q${cx + r * 0.16} ${cy} ${cx + r * 0.1} ${cy + r * 0.5}`} transform={`rotate(-28 ${cx} ${cy})`} fill="none" stroke="#FFFFFF" strokeWidth={Math.max(1, r * 0.12)} strokeLinecap="round" />
    </g>
  );
}

function CupLabel({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={w * 0.62} rx={2} fill="#FFFFFF" stroke="#C9CED8" strokeWidth={1} />
      <rect x={x + 3} y={y + 3} width={w * 0.5} height={3} fill={LK.cobalt} />
      <rect x={x + 3} y={y + 9} width={w - 6} height={2} fill="#9AA3B5" />
      <rect x={x + 3} y={y + 14} width={w * 0.7} height={2} fill="#9AA3B5" />
    </g>
  );
}

/* ------------------------------------------------------------------ props */

function Txt({ x, y, size, children, fill = LK.ink, weight = 700, anchor = "middle" }: { x: number; y: number; size: number; children: string; fill?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} fontFamily={ZH}>
      {children}
    </text>
  );
}

function QrBlocks({ x, y, s }: { x: number; y: number; s: number }) {
  const cells = [0b1110111, 0b1010101, 0b1110111, 0b0001000, 0b1101011, 0b0110110, 0b1011101];
  const c = s / 7;
  return (
    <g fill={LK.ink}>
      {cells.flatMap((row, ri) => [...Array(7)].map((_, ci) => ((row >> (6 - ci)) & 1 ? <rect key={`${ri}-${ci}`} x={x + ci * c} y={y + ri * c} width={c} height={c} /> : null)))}
    </g>
  );
}

/** Draws one prop inside its rectangle. */
/** The pickup screen's own numbers: orders being made, and orders ready to collect. */
const PICKUP_PREPARING = ["A038", "A041", "A045"];
const PICKUP_READY = ["A036", "A042"];

function PropDrawing({ art, r, word, orderCodes = [] }: { art: PropArtKind; r: Rect; word: string; orderCodes?: string[] }) {
  const { x, y, w, h } = r;
  switch (art) {
    case "sign":
      return (
        <g>
          <text x={x + 18} y={y + h * 0.62} fontSize={h * 0.44} fontWeight={800} fill={LK.white} fontStyle="italic" fontFamily="'Avenir Next','Helvetica Neue',Arial,sans-serif">
            luckin coffee
          </text>
          <Txt x={x + w - 16} y={y + h * 0.64} size={h * 0.4} fill={LK.white} anchor="end" weight={800}>
            瑞幸咖啡
          </Txt>
        </g>
      );
    case "door":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#B9C9DA" {...LINE} />
          <rect x={x + 10} y={y + 10} width={w / 2 - 15} height={h - 20} fill="#D6E1EC" stroke={LK.ink} strokeWidth={1.5} />
          <rect x={x + w / 2 + 5} y={y + 10} width={w / 2 - 15} height={h - 20} fill="#D6E1EC" stroke={LK.ink} strokeWidth={1.5} />
          <path d={`M${x + 24} ${y + 30} l40 60 M${x + w / 2 + 20} ${y + 40} l30 46`} stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={5} strokeLinecap="round" />
          <rect x={x + w / 2 - 12} y={y + h * 0.45} width={5} height={50} rx={2} fill={LK.ink} />
          <rect x={x + w / 2 + 7} y={y + h * 0.45} width={5} height={50} rx={2} fill={LK.ink} />
          <rect x={x + 20} y={y + h * 0.3} width={52} height={22} rx={3} fill={LK.white} stroke={LK.ink} strokeWidth={1} />
          <Txt x={x + 46} y={y + h * 0.3 + 16} size={13}>营业中</Txt>
        </g>
      );
    case "poster":
      return (
        <g>
          <path d={`M${x + 12} ${y + h} L${x + w / 2} ${y} L${x + w - 12} ${y + h}`} fill="none" stroke={LK.oakDeep} strokeWidth={6} />
          <rect x={x + 6} y={y + 10} width={w - 12} height={h * 0.7} rx={4} fill={LK.white} {...LINE} />
          <rect x={x + 6} y={y + 10} width={w - 12} height={30} rx={4} fill={LK.cobalt} />
          <Txt x={x + w / 2} y={y + 32} size={17} fill={LK.white}>新品上市</Txt>
          <Cup r={{ x: x + w / 2 - 22, y: y + 52, w: 44, h: 62 }} word="桂花拿铁" />
          <Txt x={x + w / 2} y={y + h * 0.7} size={15}>桂花拿铁</Txt>
        </g>
      );
    case "qr":
      return (
        <g>
          <rect x={x + w * 0.42} y={y + h * 0.72} width={w * 0.16} height={h * 0.24} fill={LK.mute} />
          <rect x={x + w * 0.2} y={y + h * 0.94} width={w * 0.6} height={h * 0.06} rx={2} fill={LK.ink} />
          <rect x={x} y={y} width={w} height={h * 0.74} rx={5} fill={LK.white} {...LINE} />
          <rect x={x} y={y} width={w} height={h * 0.16} rx={5} fill={LK.cobalt} />
          <Txt x={x + w / 2} y={y + h * 0.12} size={Math.min(12, w / 6)} fill={LK.white}>扫码点单</Txt>
          <QrBlocks x={x + w * 0.2} y={y + h * 0.22} s={w * 0.6} />
        </g>
      );
    case "bags":
      return (
        <g>
          <rect x={x} y={y + h * 0.86} width={w} height={h * 0.14} fill={LK.oak} {...LINE} />
          {[0, 1].map((i) => {
            const bx = x + 6 + i * (w / 2 - 2);
            const bw = w / 2 - 12;
            return (
              <g key={i}>
                <path d={`M${bx + bw * 0.25} ${y + h * 0.18} q${bw * 0.25} -${h * 0.18} ${bw * 0.5} 0`} fill="none" stroke="#9C7A4E" strokeWidth={3} />
                <rect x={bx} y={y + h * 0.18} width={bw} height={h * 0.68} rx={3} fill="#D9BE90" {...LINE} />
                <rect x={bx} y={y + h * 0.4} width={bw} height={h * 0.12} fill={LK.cobalt} />
                <rect x={bx + bw * 0.2} y={y + h * 0.58} width={bw * 0.6} height={h * 0.14} fill="#FFFFFF" stroke="#C9CED8" />
              </g>
            );
          })}
        </g>
      );
    case "scooter":
      return (
        <g>
          <circle cx={x + 34} cy={y + h - 26} r={24} fill="#3A3A44" />
          <circle cx={x + 34} cy={y + h - 26} r={10} fill="#C9CBD0" />
          <circle cx={x + w - 34} cy={y + h - 26} r={24} fill="#3A3A44" />
          <circle cx={x + w - 34} cy={y + h - 26} r={10} fill="#C9CBD0" />
          <path d={`M${x + 34} ${y + h - 26} L${x + 70} ${y + h - 60} L${x + w - 60} ${y + h - 60} L${x + w - 34} ${y + h - 26}`} fill="none" stroke="#6E7F96" strokeWidth={12} strokeLinecap="round" />
          <path d={`M${x + w - 50} ${y + h - 60} L${x + w - 30} ${y + 34} L${x + w - 6} ${y + 30}`} fill="none" stroke="#6E7F96" strokeWidth={8} strokeLinecap="round" />
          <rect x={x + 22} y={y + 10} width={84} height={64} rx={6} fill="#E9895A" {...LINE} />
          <rect x={x + 22} y={y + 30} width={84} height={6} fill="#C86B3E" />
          <rect x={x + 70} y={y + h - 74} width={54} height={14} rx={5} fill={LK.ink} />
        </g>
      );
    case "menu_screen":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={6} fill={LK.cobaltDeep} {...LINE} />
          <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={3} fill="#24407F" />
          <Txt x={x + 20} y={y + 32} size={17} fill={LK.white} anchor="start">菜单 MENU</Txt>
          {[
            ["美式咖啡", "americano_hot", "¥24"],
            ["拿铁", "latte", "¥27"],
            ["生椰拿铁", "coconut", "¥29"],
          ].map(([name, , price], i) => {
            const cx = x + 22 + i * ((w - 44) / 3);
            return (
              <g key={name}>
                <rect x={cx} y={y + 44} width={(w - 44) / 3 - 10} height={h - 58} rx={4} fill="#2F4D90" />
                <Cup r={{ x: cx + ((w - 44) / 3 - 10) / 2 - 18, y: y + 52, w: 36, h: 50 }} word={name} />
                <Txt x={cx + ((w - 44) / 3 - 10) / 2} y={y + h - 36} size={14} fill={LK.white}>{name}</Txt>
                <Txt x={cx + ((w - 44) / 3 - 10) / 2} y={y + h - 18} size={13} fill="#BFD0F2" weight={600}>{price}</Txt>
              </g>
            );
          })}
        </g>
      );
    case "milk":
    case "oat":
      return (
        <g>
          <path d={`M${x + w * 0.15} ${y + h * 0.2} L${x + w * 0.5} ${y} L${x + w * 0.85} ${y + h * 0.2}z`} fill={art === "oat" ? "#E7D3A6" : "#EAF0F8"} {...LINE} />
          <rect x={x + w * 0.15} y={y + h * 0.2} width={w * 0.7} height={h * 0.8} fill={art === "oat" ? "#F3E6C6" : "#F7FAFD"} {...LINE} />
          <rect x={x + w * 0.15} y={y + h * 0.48} width={w * 0.7} height={h * 0.22} fill={art === "oat" ? "#B89B5E" : "#7FA2D6"} />
          <Txt x={x + w / 2} y={y + h * 0.64} size={11} fill="#FFFFFF">{art === "oat" ? "燕麦奶" : "牛奶"}</Txt>
        </g>
      );
    case "beans":
      return (
        <g>
          <path d={`M${x + 8} ${y + h * 0.2} L${x + w - 8} ${y + h * 0.2} L${x + w - 14} ${y + h} L${x + 14} ${y + h}z`} fill="#8A6040" {...LINE} />
          <rect x={x + 6} y={y + h * 0.1} width={w - 12} height={h * 0.14} rx={2} fill="#6E4A30" {...LINE} />
          <rect x={x + w * 0.25} y={y + h * 0.42} width={w * 0.5} height={h * 0.3} fill={LK.white} />
          {[0.36, 0.5, 0.64].map((fx) => (
            <ellipse key={fx} cx={x + w * fx} cy={y + h * 0.57} rx={5} ry={7} fill="#5A3A22" />
          ))}
        </g>
      );
    case "machine":
      return (
        <g>
          <rect x={x} y={y + 12} width={w} height={h - 12} rx={8} fill="#D9DDE3" {...LINE} />
          <rect x={x} y={y + 12} width={w} height={30} rx={8} fill="#B9C0CA" {...LINE} />
          <rect x={x + 14} y={y + 52} width={w - 28} height={30} rx={4} fill="#2F3440" />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={x + 34 + i * ((w - 68) / 3)} cy={y + 67} r={6} fill={i === 1 ? "#7CC4FF" : "#5A6070"} />
          ))}
          {[0.3, 0.7].map((fx) => (
            <g key={fx}>
              <rect x={x + w * fx - 16} y={y + 92} width={32} height={14} rx={3} fill="#3C414C" />
              <rect x={x + w * fx - 4} y={y + 106} width={8} height={12} fill="#3C414C" />
            </g>
          ))}
          <rect x={x + 10} y={y + h - 14} width={w - 20} height={10} rx={2} fill="#9AA2AE" />
          <path className="story-wisp" d={`M${x + w * 0.3} ${y + 8} q-8 -18 4 -34 q10 -14 0 -30`} fill="none" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case "grinder":
      return (
        <g>
          <path d={`M${x + 14} ${y} L${x + w - 14} ${y} L${x + w - 26} ${y + h * 0.34} L${x + 26} ${y + h * 0.34}z`} fill="#C9B79C" fillOpacity={0.7} {...LINE} />
          {[0.3, 0.5, 0.7].map((fx, i) => (
            <ellipse key={fx} cx={x + w * fx} cy={y + h * (0.22 - i * 0.04)} rx={6} ry={4} fill="#5A3A22" />
          ))}
          <rect x={x + 18} y={y + h * 0.34} width={w - 36} height={h * 0.56} rx={6} fill="#3E434E" {...LINE} />
          <rect x={x + 30} y={y + h * 0.5} width={w - 60} height={12} rx={3} fill="#7CC4FF" />
          <rect x={x + 8} y={y + h * 0.9} width={w - 16} height={h * 0.1} rx={3} fill="#2F3440" />
        </g>
      );
    case "counter_pad":
      return (
        <g>
          <rect x={x + w * 0.45} y={y + h * 0.7} width={w * 0.1} height={h * 0.24} fill={LK.mute} />
          <rect x={x + w * 0.25} y={y + h * 0.92} width={w * 0.5} height={h * 0.08} rx={2} fill={LK.ink} />
          <rect x={x} y={y} width={w} height={h * 0.72} rx={6} fill="#2F3440" {...LINE} />
          <rect x={x + 6} y={y + 6} width={w - 12} height={h * 0.72 - 12} rx={3} fill={LK.cobaltSoft} />
          <rect x={x + 12} y={y + 12} width={w * 0.4} height={8} fill={LK.cobalt} />
          <rect x={x + 12} y={y + 26} width={w - 24} height={5} fill="#9AA3B5" />
          <rect x={x + 12} y={y + 36} width={w * 0.6} height={5} fill="#9AA3B5" />
          <rect x={x + w - 48} y={y + h * 0.72 - 22} width={36} height={12} rx={3} fill={LK.cobalt} />
        </g>
      );
    case "cup":
      return <Cup r={r} word={word} />;
    case "label":
      return <Cup r={r} word={word === "杯贴" ? "拿铁" : word} label />;
    case "pickup_screen":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={6} fill="#1C2540" {...LINE} />
          <rect x={x + 8} y={y + 8} width={w - 16} height={34} rx={3} fill={LK.cobalt} />
          <Txt x={x + w / 2} y={y + 32} size={18} fill={LK.white}>取餐屏 · 请核对取餐号</Txt>
          <Txt x={x + w * 0.26} y={y + 68} size={16} fill="#F3C56B">准备中</Txt>
          <Txt x={x + w * 0.74} y={y + 68} size={16} fill="#8EE3A8">请取餐</Txt>
          <path d={`M${x + w / 2} ${y + 52} V${y + h - 12}`} stroke="#3C4870" strokeWidth={2} />
          {/* an order the dialogue talks about is on the screen too, still being made */}
          {[...new Set([...orderCodes.filter((c) => !PICKUP_READY.includes(c)), ...PICKUP_PREPARING])].slice(0, 3).map((n, i) => (
            <Txt key={n} x={x + w * 0.26} y={y + 98 + i * 26} size={19} fill="#E7ECF6" weight={600}>{n}</Txt>
          ))}
          {PICKUP_READY.map((n, i) => (
            <Txt key={n} x={x + w * 0.74} y={y + 98 + i * 26} size={19} fill="#FFFFFF" weight={800}>{n}</Txt>
          ))}
        </g>
      );
    case "straws":
      return (
        <g>
          {[0.3, 0.42, 0.55, 0.68].map((fx, i) => (
            <rect key={fx} x={x + w * fx} y={y + i * 4} width={5} height={h * 0.6} rx={2} fill={i % 2 ? LK.cobalt : LK.white} stroke={LK.ink} strokeWidth={1} />
          ))}
          <rect x={x + w * 0.15} y={y + h * 0.4} width={w * 0.7} height={h * 0.6} rx={6} fill="#C8D3E3" fillOpacity={0.85} {...LINE} />
        </g>
      );
    case "whiteboard":
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx={4} fill="#FDFDFB" stroke="#A9AFBA" strokeWidth={6} />
          <Txt x={x + 20} y={y + 36} size={20} fill={LK.cobalt} anchor="start">下午3:00 工作坊</Txt>
          <Txt x={x + 20} y={y + 70} size={17} fill="#3A3F4A" anchor="start" weight={600}>· 8人 + 客户</Txt>
          <Txt x={x + 20} y={y + 100} size={17} fill="#3A3F4A" anchor="start" weight={600}>· 咖啡预算 ¥120</Txt>
          <Txt x={x + 20} y={y + 130} size={17} fill="#C0473C" anchor="start" weight={600}>· 燕麦奶 ×1 / 无咖啡因 ×1</Txt>
          <rect x={x + w * 0.3} y={y + h} width={w * 0.4} height={8} fill="#A9AFBA" />
        </g>
      );
    case "laptop":
      return (
        <g>
          <rect x={x + 14} y={y} width={w - 28} height={h * 0.78} rx={6} fill="#3A3F4A" {...LINE} />
          <rect x={x + 22} y={y + 8} width={w - 44} height={h * 0.78 - 16} rx={2} fill={LK.cobaltSoft} />
          <rect x={x + 32} y={y + 18} width={w * 0.35} height={8} fill={LK.cobalt} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={x + 32} y={y + 34 + i * 14} width={w - 80 - i * 20} height={6} fill="#9AA3B5" />
          ))}
          <path d={`M${x} ${y + h} L${x + 14} ${y + h * 0.78} L${x + w - 14} ${y + h * 0.78} L${x + w} ${y + h}z`} fill="#C9CDD4" {...LINE} />
        </g>
      );
    case "phone":
      return (
        <g>
          <rect x={x + 6} y={y} width={w - 12} height={h} rx={9} fill="#2F3440" {...LINE} />
          <rect x={x + 10} y={y + 8} width={w - 20} height={h - 16} rx={4} fill={LK.white} />
          <rect x={x + 10} y={y + 8} width={w - 20} height={14} rx={4} fill={LK.cobalt} />
          <rect x={x + 16} y={y + 28} width={w - 32} height={10} rx={2} fill="#F3C56B" />
          <rect x={x + 16} y={y + 44} width={w - 32} height={6} fill="#9AA3B5" />
        </g>
      );
    case "clock":
      return (
        <g>
          <circle cx={x + w / 2} cy={y + h / 2} r={w / 2 - 4} fill={LK.white} stroke={LK.ink} strokeWidth={4} />
          {[...Array(12)].map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const R = w / 2 - 12;
            return <circle key={i} cx={x + w / 2 + Math.sin(a) * R} cy={y + h / 2 - Math.cos(a) * R} r={2.2} fill={LK.ink} />;
          })}
          <path d={`M${x + w / 2} ${y + h / 2} L${x + w / 2 - 4} ${y + h / 2 - 26} M${x + w / 2} ${y + h / 2} L${x + w / 2 + 30} ${y + h / 2 + 8}`} stroke={LK.ink} strokeWidth={4} strokeLinecap="round" />
          <circle cx={x + w / 2} cy={y + h / 2} r={4} fill={LK.cobalt} />
        </g>
      );
  }
}

/* ------------------------------------------------------------------ backgrounds */

function AmbientPerson({ x, y, s = 1, coat = "#9CA6B8", hair = "#4A4452", bag }: { x: number; y: number; s?: number; coat?: string; hair?: string; bag?: string }) {
  return (
    <g data-surface="customer" transform={`translate(${x} ${y}) scale(${s})`} opacity={0.5}>
      <circle cx={0} cy={-150} r={20} fill="#D8B9A0" />
      <path d="M-20 -156 q20 -30 40 0 q-4 -14 -20 -14 q-16 0 -20 14z" fill={hair} />
      <path d="M-30 -122 q30 -12 60 0 l8 92 h-76z" fill={coat} />
      <rect x={-22} y={-30} width={16} height={30} fill="#5C6172" />
      <rect x={6} y={-30} width={16} height={30} fill="#5C6172" />
      {bag && <rect x={26} y={-84} width={22} height={30} rx={3} fill={bag} />}
    </g>
  );
}

function Outside({ rush }: { rush?: boolean }) {
  const g = useSvgId("lkout");
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`${g}glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CBD8E6" />
          <stop offset="100%" stopColor="#E9EEF3" />
        </linearGradient>
      </defs>
      <rect data-surface="wall" width={SCENE_W} height={SCENE_H} fill={LK.stone} />
      {/* office tower facade */}
      <g data-surface="officeTower">
      {[820, 900, 980, 1060, 1140].map((x) => (
        <rect key={x} x={x} y={20} width={60} height={110} fill="#D3D9E2" stroke="#C3C9D2" />
      ))}
      <path d="M780 140 H1200" stroke="#C9C4BA" strokeWidth={4} />
      <rect x={860} y={180} width={300} height={290} fill={`url(#${g}glass)`} stroke="#A9B2BF" strokeWidth={3} />
      <path d="M1010 180 V470" stroke="#A9B2BF" strokeWidth={3} />
      </g>
      <g data-surface="shopSign">
      <rect x={880} y={150} width={260} height={24} fill="#5A6070" />
      <text x={1010} y={168} textAnchor="middle" fontSize={14} fill="#F2F2F2" fontFamily={ZH} fontWeight={600}>静安中心 · 写字楼</text>
      </g>
      {/* the shop front */}
      <rect data-surface="storefront" x={40} y={40} width={740} height={430} fill={LK.white} {...LINE} />
      <rect data-surface="shopSign" x={40} y={44} width={740} height={92} fill={LK.cobalt} />
      <rect data-surface="shopWindow" x={48} y={140} width={724} height={322} fill={`url(#${g}glass)`} stroke={LK.ink} strokeWidth={1.5} />
      {/* faint interior through the glass */}
      <g data-surface="shopWindow" opacity={0.35}>
        {[120, 300, 520, 680].map((x) => (
          <path key={x} d={`M${x} 140 v40 m-18 0 h36 l-6 16 h-24z`} fill="#F6E3B8" stroke="#8C8A92" />
        ))}
        <rect x={420} y={330} width={340} height={70} fill="#E8D4B4" />
      </g>
      {/* window sill inside the glass: the QR standee and the takeaway bags stand on it */}
      <rect data-surface="ledge" x={390} y={430} width={260} height={8} fill="#C9B79A" stroke="#9C7A4E" strokeWidth={1.5} />
      {/* planter and pavement */}
      <g data-surface="pavement" data-depth-floor>
      <rect x={0} y={470} width={SCENE_W} height={SCENE_H - 470} fill="#DAD6CE" />
      {[0, 120, 240, 360, 480, 600, 720, 840, 960, 1080].map((x) => (
        <path key={x} d={`M${x} 470 L${x - 60} 675`} stroke="#CBC6BC" strokeWidth={2} />
      ))}
      <path d="M0 560 H1200" stroke="#CBC6BC" strokeWidth={2} />
      </g>
      <g data-surface="planter">
      <rect x={40} y={470} width={740} height={26} fill="#B9AE98" />
      {[60, 150, 240, 330, 420, 510, 600, 690].map((x) => (
        <ellipse key={x} cx={x + 30} cy={470} rx={44} ry={16} fill="#8FA88A" opacity={0.75} />
      ))}
      </g>
      {/* commuters (non-speaking, muted) */}
      <AmbientPerson x={1150} y={470} s={0.9} coat="#8E9AB0" bag="#6B5A4A" />
      {rush && <AmbientPerson x={1080} y={480} s={0.95} coat="#A7A09A" hair="#2E2A30" />}
      {rush && <AmbientPerson x={830} y={490} s={1} coat="#7F8DA6" bag="#3D4A66" />}
    </g>
  );
}

function CafeWall({ g }: { g: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${g}wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4ECDD" />
          <stop offset="100%" stopColor={LK.oakPale} />
        </linearGradient>
        <linearGradient id={`${g}view`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D2DDEA" />
          <stop offset="100%" stopColor="#EEF2F6" />
        </linearGradient>
      </defs>
      <rect data-surface="wall" width={SCENE_W} height={SCENE_H} fill={`url(#${g}wall)`} />
      {/* recessed oak slats, low contrast, right of the HUD band */}
      <g data-surface="slats">
      {[...Array(14)].map((_, i) => (
        <rect key={i} x={420 + i * 28} y={0} width={20} height={380} fill={LK.oak} opacity={0.18} />
      ))}
      </g>
      <rect data-surface="ledge" x={0} y={208} width={410} height={6} fill={LK.cobalt} opacity={0.75} />
      {/* window behind the NPC with a soft city view */}
      <rect data-surface="window" x={820} y={60} width={360} height={300} fill={`url(#${g}view)`} stroke="#B7BFCB" strokeWidth={4} />
      <g data-surface="skyline" opacity={0.45}>
        <rect x={850} y={200} width={60} height={160} fill="#AEBBCC" />
        <rect x={930} y={150} width={70} height={210} fill="#A2B0C4" />
        <rect x={1020} y={230} width={50} height={130} fill="#B5C1D0" />
        <rect x={1090} y={180} width={70} height={180} fill="#9EADC1" />
      </g>
      <path data-surface="window" d="M1000 60 V360" stroke="#B7BFCB" strokeWidth={4} />
      {/* pendant lamps (right side only) */}
      {[900, 1080].map((x) => (
        <g key={x} data-surface="pendant">
          <path d={`M${x} 0 V28`} stroke={LK.ink} strokeWidth={2} />
          <path d={`M${x - 26} 48 Q${x} 18 ${x + 26} 48z`} fill={LK.cobalt} stroke={LK.ink} strokeWidth={2} />
          <ellipse cx={x} cy={50} rx={10} ry={4} fill="#FFE7B0" />
        </g>
      ))}
      <g data-surface="floor" data-plane data-depth-floor>
        <rect x={0} y={478} width={SCENE_W} height={SCENE_H - 478} fill="#E3DED5" />
        {[...Array(8)].map((_, i) => (
          <path key={i} d={`M0 ${500 + i * 24} H1200`} stroke="#D6D0C5" strokeWidth={1.5} />
        ))}
        {Array.from({ length: 13 }, (_, i) => (
          <path key={`p${i}`} d={`M${i * 100 - 40} 675 L${600 + (i * 100 - 640) * 0.6} 478`} stroke="#D6D0C5" strokeWidth={1.5} />
        ))}
        <rect data-decor x={0} y={478} width={SCENE_W} height={16} fill="#2D2730" opacity={0.08} />
      </g>
    </>
  );
}

function Counter({ top }: { top: number }) {
  return (
    <g data-surface="bar">
      <rect x={0} y={top} width={800} height={24} fill={LK.oak} {...LINE} />
      <rect x={0} y={top + 24} width={790} height={478 - top - 24} fill={LK.white} {...LINE} />
      <rect x={0} y={top + 40} width={790} height={8} fill={LK.cobalt} />
      {[120, 320, 520, 700].map((x) => (
        <path key={x} d={`M${x} ${top + 56} V476`} stroke="#E4E1DA" strokeWidth={2} />
      ))}
    </g>
  );
}

function Inside({ rush }: { rush?: boolean }) {
  const g = useSvgId("lkin");
  return (
    <g pointerEvents="none">
      <CafeWall g={g} />
      {/* back shelf for milk and beans */}
      <rect data-surface="shelf" x={410} y={188} width={340} height={10} fill={LK.oakDeep} {...LINE} />
      {/* paper cup stacks */}
      {[60, 110, 160, 210, 260, 310].map((x, i) => (
        <g key={x} data-surface="cupStack">
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M${x} ${290 - k * 16} l4 -16 h28 l4 16z`} fill={i % 2 ? LK.white : LK.cobaltSoft} stroke="#9AA3B5" strokeWidth={1} />
          ))}
        </g>
      ))}
      {/* back counter under the machines */}
      <rect data-surface="counter" x={410} y={380} width={380} height={10} fill={LK.oakDeep} />
      <Counter top={392} />
      {rush && (
        <>
          <AmbientPerson x={1120} y={520} s={1.05} coat="#8E9AB0" />
          <AmbientPerson x={1180} y={530} s={1.08} coat="#A7A09A" hair="#2E2A30" bag="#6B5A4A" />
        </>
      )}
    </g>
  );
}

function Pickup({ rush }: { rush?: boolean }) {
  const g = useSvgId("lkpk");
  return (
    <g pointerEvents="none">
      <CafeWall g={g} />
      {/* order shelf with waiting bags */}
      {[110, 190].map((y) => (
        <rect data-surface="shelf" key={y} x={450} y={y} width={320} height={8} fill={LK.oakDeep} {...LINE} />
      ))}
      {[470, 540, 610, 680].map((x, i) => (
        <g key={x} data-surface="sack">
          <rect x={x} y={110 - 56} width={46} height={56} rx={3} fill="#D9BE90" stroke="#9C7A4E" />
          <rect x={x} y={110 - 34} width={46} height={8} fill={LK.cobalt} />
          {i < 3 && <rect x={x + 6} y={190 - 50} width={40} height={50} rx={3} fill="#D9BE90" stroke="#9C7A4E" />}
        </g>
      ))}
      <g data-surface="shopSign">
      <rect x={450} y={210} width={320} height={34} rx={4} fill={LK.cobalt} />
      <text x={610} y={233} textAnchor="middle" fontSize={18} fontWeight={700} fill={LK.white} fontFamily={ZH}>取餐区 PICK UP</text>
      </g>
      <Counter top={408} />
      <AmbientPerson x={1150} y={520} s={1} coat="#E9895A" hair="#2E2A30" bag="#D9BE90" />
      {rush && <AmbientPerson x={1060} y={530} s={1.04} coat="#7F8DA6" />}
    </g>
  );
}

function Office() {
  const g = useSvgId("lkof");
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`${g}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9D7E8" />
          <stop offset="100%" stopColor="#EDF1F5" />
        </linearGradient>
      </defs>
      <rect data-surface="wall" width={SCENE_W} height={SCENE_H} fill="#ECE9E3" />
      <rect data-surface="window" x={560} y={40} width={640} height={330} fill={`url(#${g}sky)`} stroke="#B7BFCB" strokeWidth={5} />
      <g data-surface="skyline" opacity={0.5}>
        {[
          [590, 200, 60, 170],
          [670, 140, 54, 230],
          [740, 240, 70, 130],
          [830, 110, 46, 260],
          [900, 190, 80, 180],
          [1000, 160, 60, 210],
          [1080, 220, 90, 150],
        ].map(([x, y, w, h]) => (
          <rect key={x} x={x} y={y} width={w} height={h} fill="#A7B6CA" />
        ))}
        <path d="M852 110 V60 M840 110 h24" stroke="#A7B6CA" strokeWidth={6} />
      </g>
      {[760, 960].map((x) => (
        <path data-surface="window" key={x} d={`M${x} 40 V370`} stroke="#B7BFCB" strokeWidth={4} />
      ))}
      {/* desk */}
      <g data-surface="desk">
      <rect x={0} y={420} width={800} height={18} fill={LK.oak} {...LINE} />
      <rect x={20} y={438} width={14} height={42} fill="#9C7A4E" />
      <rect x={760} y={438} width={14} height={42} fill="#9C7A4E" />
      </g>
      {/* chair */}
      <path data-surface="chair" d="M690 380 h100 v60 h-100z" fill="#4A5266" opacity={0.7} />
      <g data-surface="floor" data-plane data-depth-floor>
      <rect x={0} y={480} width={SCENE_W} height={SCENE_H - 480} fill="#D9D4CB" />
      {[...Array(6)].map((_, i) => (
        <path key={i} d={`M${i * 220} 480 L${i * 220 - 80} 675`} stroke="#CCC6BB" strokeWidth={2} />
      ))}
      {[520, 580, 650].map((y) => <path key={y} d={`M0 ${y} H1200`} stroke="#CCC6BB" strokeWidth={1.5} />)}
      <rect data-decor x={0} y={480} width={SCENE_W} height={16} fill="#2D2730" opacity={0.08} />
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------ the scene */

/** The background, every prop of the zone (words from the event's hotspots where given) and nothing else. */
export function LuckinScene({ id, hotspots, rush, hotSlot, orderCodes }: { id: LuckinZoneId; hotspots: SceneHotspot[]; rush?: boolean; hotSlot?: string | null; orderCodes?: string[] }) {
  const words: Record<string, string> = {};
  for (const h of hotspots) {
    if (h.isNpc) continue;
    const slot = h.id.includes("slot:") ? h.id.split("slot:").pop()! : h.id.split("-").pop()!;
    words[slot] = h.word;
  }
  return (
    <g data-luckin-scene={id}>
      {id === "lk_outside" ? <Outside rush={rush} /> : id === "lk_inside" ? <Inside rush={rush} /> : id === "lk_pickup" ? <Pickup rush={rush} /> : <Office />}
      <GroundShadows scene={id} props={LUCKIN_PROPS[id].map((p) => ({ slot: p.slot, r: [p.rect.x, p.rect.y, p.rect.w, p.rect.h] as const }))} />
      {LUCKIN_PROPS[id].map((p) => (
        <g key={p.slot} data-prop-id={p.slot} data-word={words[p.slot] ?? p.word} pointerEvents="none" className={p.slot === hotSlot ? "story-sil story-silhouette" : "story-sil"}>
          <PropDrawing art={p.art} r={p.rect} word={words[p.slot] ?? p.word} orderCodes={orderCodes} />
        </g>
      ))}
    </g>
  );
}

/* ------------------------------------------------------------------ NPCs */

const TORSO = "M66 640 L84 388 Q94 338 150 324 L250 324 Q306 338 316 388 L334 640z";

interface RoleLook {
  skin: string;
  shade: string;
  hair: string;
  lips: string;
  female: boolean;
  sleeve: string;
  outline: string;
  prop?: FigureProp;
  /** Behind the body (long hair). */
  back?: (hair: string) => React.ReactNode;
  front: (hair: string) => React.ReactNode;
  outfit: () => React.ReactNode;
  glasses?: boolean;
}

const hairFemaleFront = (hair: string) => (
  <g>
    <path d="M118 170 Q112 92 200 88 Q288 92 282 170 Q270 128 232 120 Q210 140 160 136 Q130 140 118 170z" fill={hair} />
    <HairShine />
  </g>
);
const hairMaleFront = (hair: string) => (
  <g>
    <path d="M120 168 Q110 84 204 84 Q290 88 282 160 Q272 118 236 112 Q196 132 140 124 Q126 138 120 168z" fill={hair} />
    <HairShine opacity={0.16} />
  </g>
);
const cap = (color: string, text?: string) => (
  <g>
    <path d="M118 140 Q120 76 200 74 Q280 76 282 140z" fill={color} />
    <path d="M200 138 h96 q4 10 -6 14 h-90z" fill={color} opacity={0.85} />
    {text && (
      <text x={200} y={124} textAnchor="middle" fontSize={18} fontWeight={800} fill={LK.white} fontStyle="italic" fontFamily="Arial,sans-serif">
        {text}
      </text>
    )}
  </g>
);

function Apron({ color, text }: { color: string; text?: string }) {
  const d = "M120 640 L126 420 Q130 392 160 392 L240 392 Q270 392 274 420 L280 640z";
  return (
    <g>
      <path d={d} fill={color} />
      <path d="M160 392 L176 330 M240 392 L224 330" stroke={color} strokeWidth={8} />
      <Stitch d="M132 430 H268" color="#FFFFFF" opacity={0.4} />
      <rect x={160} y={470} width={80} height={46} rx={4} fill="none" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={2} />
      {text && (
        <text x={200} y={448} textAnchor="middle" fontSize={20} fontWeight={800} fontStyle="italic" fill={LK.white} fontFamily="Arial,sans-serif">
          {text}
        </text>
      )}
      <BodyShade d={d} />
    </g>
  );
}

function Badge({ text, color = LK.cobalt }: { text: string; color?: string }) {
  return (
    <g>
      <rect x={232} y={410} width={60} height={24} rx={3} fill="#FFFFFF" stroke="#D7D2CB" strokeWidth={1.5} />
      <rect x={232} y={410} width={60} height={6} rx={2} fill={color} />
      <text x={262} y={430} textAnchor="middle" fontSize={11} fontWeight={700} fill="#2E2A33" fontFamily={ZH}>
        {text}
      </text>
    </g>
  );
}

const LOOKS: Record<string, RoleLook> = {
  lk_clerk: {
    skin: "#F6D2B8", shade: "#E4AE8E", hair: "#2A1E1C", lips: "#D45C66", female: true, sleeve: LK.white, outline: "#B8B4AC", prop: "tablet",
    back: (hair) => <path d="M262 150 Q330 190 300 300 Q290 250 262 220z" fill={hair} />,
    front: (hair) => (
      <g>
        {hairFemaleFront(hair)}
        {cap(LK.cobalt, "luckin")}
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill={LK.white} />
        <path d="M166 312 l34 28 l34 -28 l12 24 l-46 16 l-46 -16z" fill={LK.white} stroke="#E2E2DE" strokeWidth={2} />
        <BodyShade d={TORSO} folds={false} />
        <Apron color={LK.cobalt} text="luckin" />
        <Badge text="店员" />
      </g>
    ),
  },
  lk_barista: {
    skin: "#EFC39F", shade: "#D8A27C", hair: "#1F1A1A", lips: "#B86A5E", female: false, sleeve: "#D9DDE3", outline: "#A9AFBA",
    front: (hair) => hairMaleFront(hair),
    outfit: () => (
      <g>
        <path d={TORSO} fill="#D9DDE3" />
        <BodyShade d={TORSO} />
        <Apron color="#2F3440" text="BARISTA" />
        <Badge text="咖啡师" color="#2F3440" />
      </g>
    ),
  },
  lk_coworker: {
    skin: "#F7D6BF", shade: "#E5B497", hair: "#3B2A26", lips: "#CF6070", female: true, sleeve: "#D9C3A3", outline: "#B49C7A", prop: "folder",
    back: (hair) => <path d="M104 170 Q100 80 200 78 Q300 80 296 170 L292 262 Q270 276 250 262 L150 262 Q130 276 108 262z" fill={hair} />,
    front: (hair) => hairFemaleFront(hair),
    outfit: () => (
      <g>
        <path d={TORSO} fill="#D9C3A3" />
        <path d="M166 324 L200 420 L234 324z" fill={LK.white} />
        <path d="M150 324 L200 470 M250 324 L200 470" stroke="#B49C7A" strokeWidth={3} fill="none" />
        <BodyShade d={TORSO} />
        <path d="M176 330 L192 452 M224 330 L208 452" stroke={LK.cobalt} strokeWidth={5} fill="none" />
        <rect x={180} y={450} width={40} height={52} rx={4} fill={LK.white} stroke="#C9CED4" strokeWidth={2} />
        <rect x={186} y={458} width={16} height={16} fill="#F2C2A0" />
        <rect x={186} y={482} width={28} height={4} fill={LK.cobalt} />
      </g>
    ),
  },
  lk_friend: {
    skin: "#EDC09C", shade: "#D49E78", hair: "#241C1A", lips: "#B66A5E", female: false, sleeve: "#9CB59A", outline: "#7A9478",
    front: (hair) => (
      <g>
        <path d="M118 168 Q104 78 206 80 Q298 84 284 164 Q276 110 240 106 Q230 126 196 118 Q170 130 140 120 Q128 136 118 168z" fill={hair} />
        <path d="M150 96 l14 -20 l10 22 l14 -24 l10 22 l16 -20 l6 24" fill={hair} />
        <HairShine opacity={0.14} />
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill="#9CB59A" />
        <path d="M150 324 Q200 380 250 324 L240 360 Q200 392 160 360z" fill="#8AA588" />
        <path d="M184 360 L180 430 M216 360 L220 430" stroke={LK.white} strokeWidth={3} />
        <path d="M130 520 h140 v60 h-140z" fill="#8AA588" />
        <BodyShade d={TORSO} />
      </g>
    ),
  },
  lk_manager: {
    skin: "#F4CDB2", shade: "#DFA98A", hair: "#2B1F22", lips: "#C2505E", female: true, sleeve: LK.cobaltDeep, outline: "#16295A", prop: "tablet",
    front: (hair) => (
      <g>
        {hairFemaleFront(hair)}
        <circle cx={200} cy={78} r={30} fill={hair} />
        <HairShine opacity={0.18} y={-30} />
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill={LK.cobaltDeep} />
        <path d="M166 324 L200 400 L234 324z" fill={LK.white} />
        <path d="M150 324 L196 430 M250 324 L204 430" stroke="#16295A" strokeWidth={4} fill="none" />
        <BodyShade d={TORSO} />
        <Badge text="店长 · 林" />
      </g>
    ),
    glasses: false,
  },
  lk_supervisor: {
    skin: "#EBC1A0", shade: "#D29F7E", hair: "#1C1818", lips: "#AE6A5E", female: false, sleeve: "#3A4258", outline: "#272D3E", prop: "notepad", glasses: true,
    front: (hair) => (
      <g>
        <path d="M122 160 Q114 86 202 84 Q288 88 280 156 Q266 112 200 110 Q150 112 122 160z" fill={hair} />
        <HairShine opacity={0.14} />
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill="#3A4258" />
        <path d="M168 324 L200 430 L232 324z" fill={LK.white} />
        <path d="M194 340 h12 l6 80 l-12 16 l-12 -16z" fill="#7A2E3A" />
        <path d="M150 324 L196 450 M250 324 L204 450" stroke="#272D3E" strokeWidth={4} fill="none" />
        <BodyShade d={TORSO} />
      </g>
    ),
  },
  lk_rider: {
    skin: "#E5B48F", shade: "#C99370", hair: "#1E1A18", lips: "#A8624F", female: false, sleeve: "#E9895A", outline: "#B86640",
    front: () => (
      <g>
        <path d="M112 160 Q112 70 200 68 Q288 70 288 160 L284 172 Q200 150 116 172z" fill="#F2F2F0" stroke={LK.ink} strokeWidth={2} />
        <path d="M120 150 Q200 128 280 150" stroke="#E9895A" strokeWidth={10} fill="none" />
        <path d="M150 84 q50 -14 100 0" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
      </g>
    ),
    outfit: () => (
      <g>
        <path d={TORSO} fill="#E9895A" />
        <path d="M200 330 V640" stroke="#B86640" strokeWidth={4} />
        <path d="M90 470 H310" stroke="#F7E7A6" strokeWidth={10} opacity={0.85} />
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

/** One of the seven roles on the shared rig (400×640, waist at the bottom edge). */
export function LuckinNpc({ id, mood }: { id: NpcId; mood: FigureMood }) {
  const speaking = useNpcVoice((s) => s.speaking);
  const look = LOOKS[id] ?? LOOKS.lk_clerk;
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
