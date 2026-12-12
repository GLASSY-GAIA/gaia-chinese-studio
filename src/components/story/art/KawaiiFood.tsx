/*
 * Kawaii hot pot food for the Haidilao ordering tablet: chunky rounded shapes, one warm maroon
 * outline, pastel fills, little faces on the round things. Original drawings (no brand marks):
 * every dish draws inside a 100×100 box on its own tray, plate, bowl or glass.
 *
 * <KawaiiDish id="fatty_beef" /> takes a menu id (src/data/story/menu.ts). Unknown ids fall back to a
 * covered plate so a new dish never renders blank.
 */
import type { ReactNode } from "react";

const OL = "#7A3E3E"; // outline
const SW = 2.4; // outline width
const CHEEK = "#FF9AA2";

const o = { stroke: OL, strokeWidth: SW, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ------------------------------------------------------------------ vessels */

function Tray({ y = 34, h = 52, fill = "#FFFFFF", rim = "#E9EEF6" }: { y?: number; h?: number; fill?: string; rim?: string }) {
  return (
    <g>
      <rect x={9} y={y + 4} width={82} height={h} rx={11} fill="rgba(122,62,62,0.16)" />
      <rect x={7} y={y} width={86} height={h} rx={11} fill={fill} {...o} />
      <rect x={12} y={y + 5} width={76} height={h - 10} rx={8} fill={rim} />
    </g>
  );
}

function Plate({ cy = 66, rx = 42, ry = 22 }: { cy?: number; rx?: number; ry?: number }) {
  return (
    <g>
      <ellipse cx={50} cy={cy + 4} rx={rx} ry={ry} fill="rgba(122,62,62,0.16)" />
      <ellipse cx={50} cy={cy} rx={rx} ry={ry} fill="#FFFFFF" {...o} />
      <ellipse cx={50} cy={cy} rx={rx - 9} ry={ry - 6} fill="#EEF2F8" />
    </g>
  );
}

/** A deep bowl seen from the side, its contents drawn by children over the opening. */
function Bowl({ fill = "#FFFFFF", band = "#F4B8B0", children }: { fill?: string; band?: string; children?: ReactNode }) {
  return (
    <g>
      <ellipse cx={50} cy={90} rx={30} ry={5} fill="rgba(122,62,62,0.16)" />
      <path d="M12 50 h76 q-2 34 -38 36 q-36 -2 -38 -36z" fill={fill} {...o} />
      <path d="M17 64 h66" stroke={band} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={50} cy={50} rx={38} ry={11} fill="#FFFFFF" {...o} />
      {children}
    </g>
  );
}

function Face({ x, y, s = 1, cheeks = true }: { x: number; y: number; s?: number; cheeks?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s * 1.25})`}>
      <circle cx={-4.2} cy={0} r={1.5} fill={OL} />
      <circle cx={4.2} cy={0} r={1.5} fill={OL} />
      <path d="M-1.6 2.2 q1.6 1.6 3.2 0" stroke={OL} strokeWidth={1.1} fill="none" strokeLinecap="round" />
      {cheeks && (
        <>
          <ellipse cx={-7} cy={2.6} rx={2} ry={1.2} fill={CHEEK} opacity={0.85} />
          <ellipse cx={7} cy={2.6} rx={2} ry={1.2} fill={CHEEK} opacity={0.85} />
        </>
      )}
    </g>
  );
}

function Sparkle({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -5 q1 4 5 5 q-4 1 -5 5 q-1 -4 -5 -5 q4 -1 5 -5z" fill="#FFD66B" stroke={OL} strokeWidth={1} strokeLinejoin="round" />;
}

/* ------------------------------------------------------------------ food parts */

/** A rolled meat slice seen from the front (as in rolled beef/lamb): stripes of fat. */
function Roll({ x, y, w = 15, h = 30, meat = "#F0717A", fat = "#FFE3E3", face = false }: { x: number; y: number; w?: number; h?: number; meat?: string; fat?: string; face?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={w / 2.4} fill={meat} {...o} />
      {[0.25, 0.5, 0.75].map((t) => (
        <path key={t} d={`M${x + 2.5} ${y + h * t} q${w / 2 - 2} ${-2.5} ${w - 5} ${1.5}`} stroke={fat} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      ))}
      {face && <Face x={x + w / 2} y={y + h * 0.42} s={0.55} />}
    </g>
  );
}

/** A flat marbled slice lying on a tray, overlapped like shingles. */
function Slice({ x, y, w = 30, h = 16, meat = "#E8606A", fat = "#FFE1E1", rot = 0 }: { x: number; y: number; w?: number; h?: number; meat?: string; fat?: string; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
      <rect x={x} y={y} width={w} height={h} rx={5} fill={meat} {...o} />
      <path d={`M${x + 4} ${y + h * 0.35} q${w * 0.3} -3 ${w * 0.55} 1 q${w * 0.15} 2 ${w * 0.3} -1 M${x + 6} ${y + h * 0.7} q${w * 0.35} 3 ${w * 0.75} -2`} stroke={fat} strokeWidth={2} fill="none" strokeLinecap="round" />
    </g>
  );
}

function Ball({ x, y, r = 9, fill = "#F7C59F", face = true, dots }: { x: number; y: number; r?: number; fill?: string; face?: boolean; dots?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} {...o} />
      <ellipse cx={x - r * 0.35} cy={y - r * 0.45} rx={r * 0.28} ry={r * 0.16} fill="#FFFFFF" opacity={0.7} />
      {dots && [[-0.4, 0.2], [0.35, -0.1], [0.1, 0.5], [0.5, 0.45]].map(([dx, dy], i) => <circle key={i} cx={x + dx * r} cy={y + dy * r} r={1.1} fill={dots} />)}
      {face && <Face x={x} y={y + r * 0.1} s={r / 14} />}
    </g>
  );
}

function Shrimp({ x, y, s = 1, face = true }: { x: number; y: number; s?: number; face?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-14 -6 q2 -12 14 -12 q14 0 14 14 q0 12 -12 14 q-6 0 -6 -6 q0 -4 5 -5 q5 -1 5 -5 q0 -6 -7 -6 q-6 0 -7 6z" fill="#FF9F80" {...o} />
      <path d="M-4 -16 q2 5 -1 10 M4 -15 q0 6 -4 9 M10 -9 q-4 4 -8 3" stroke="#FFD2C2" strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M-14 -6 l-7 -5 l2 8z" fill="#FF7F66" {...o} />
      {face && <Face x={6} y={2} s={0.5} cheeks={false} />}
    </g>
  );
}

function Leaf({ x, y, rot = 0, fill = "#6CC57C", vein = "#BFEBC5", s = 1 }: { x: number; y: number; rot?: number; fill?: string; vein?: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 18 q-14 -10 -10 -26 q4 -10 10 -14 q6 4 10 14 q4 16 -10 26z" fill={fill} {...o} />
      <path d="M0 18 v-34 M0 2 l-5 -5 M0 -6 l5 -5 M0 8 l5 -4" stroke={vein} strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <path d="M0 18 v8" stroke="#A9D98A" strokeWidth={3.2} strokeLinecap="round" />
    </g>
  );
}

function Shiitake({ x, y, s = 1, face = true }: { x: number; y: number; s?: number; face?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 0 h8 v10 q-4 3 -8 0z" fill="#F6E9D2" {...o} />
      <path d="M-14 2 q0 -16 14 -16 q14 0 14 16 q-14 4 -28 0z" fill="#8A5A3C" {...o} />
      <path d="M-5 -8 l10 6 M5 -8 l-10 6" stroke="#E9C9A0" strokeWidth={2} strokeLinecap="round" />
      {face && <Face x={0} y={-1} s={0.5} cheeks={false} />}
    </g>
  );
}

function Enoki({ x, y, n = 7, cap = "#FFF4DC", spread = 22 }: { x: number; y: number; n?: number; cap?: string; spread?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const t = n === 1 ? 0.5 : i / (n - 1);
        const tx = x - spread / 2 + t * spread;
        return (
          <g key={i}>
            <path d={`M${x} ${y + 26} Q${tx} ${y + 12} ${tx} ${y}`} stroke={OL} strokeWidth={3.6} fill="none" strokeLinecap="round" />
            <path d={`M${x} ${y + 26} Q${tx} ${y + 12} ${tx} ${y}`} stroke="#FFF8EA" strokeWidth={1.6} fill="none" strokeLinecap="round" />
            <ellipse cx={tx} cy={y - 1} rx={3.2} ry={2.6} fill={cap} {...o} strokeWidth={1.6} />
          </g>
        );
      })}
      <rect x={x - 8} y={y + 22} width={16} height={8} rx={3} fill="#FFD66B" {...o} strokeWidth={1.8} />
    </g>
  );
}

function Cube({ x, y, s = 14, fill = "#FFE9A8", face = true, top = "#FFF5D1", dots }: { x: number; y: number; s?: number; fill?: string; face?: boolean; top?: string; dots?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx={3.5} fill={fill} {...o} />
      <rect x={x + 2.5} y={y + 2.5} width={s - 5} height={s * 0.28} rx={2} fill={top} opacity={0.8} />
      {dots && [[0.25, 0.6], [0.7, 0.75], [0.5, 0.45], [0.8, 0.4]].map(([dx, dy], i) => <circle key={i} cx={x + dx * s} cy={y + dy * s} r={1} fill={dots} />)}
      {face && <Face x={x + s / 2} y={y + s * 0.58} s={s / 26} />}
    </g>
  );
}

function Noodles({ color = "#FFF1C9", line = "#E8C979", n = 5 }: { color?: string; line?: string; n?: number }) {
  return (
    <g>
      <ellipse cx={50} cy={50} rx={33} ry={8.5} fill={color} />
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={`M${22 + i * 3} ${47 + (i % 2) * 3} q7 -5 14 0 t14 0 t14 0`} stroke={line} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      ))}
    </g>
  );
}

/* ------------------------------------------------------------------ pots */

const BROTHS: Record<string, { a: string; b?: string; c?: string; d?: string; bits: "chili" | "tomato" | "mushroom" | "herb" | "bone" | "lime" | "corn" | "none" }> = {
  mala_pot: { a: "#E5452E", bits: "chili" },
  butter_pot: { a: "#C8321F", bits: "chili" },
  milk_mala_pot: { a: "#F4A06B", bits: "chili" },
  tomato_pot: { a: "#F2643F", bits: "tomato" },
  tomyum_pot: { a: "#F59A3D", bits: "lime" },
  mushroom_pot: { a: "#E8C38E", bits: "mushroom" },
  collagen_pot: { a: "#F8E7C2", bits: "corn" },
  beef_bone_pot: { a: "#F4EAD5", bits: "bone" },
  herbal_pot: { a: "#C89B5E", bits: "herb" },
  sour_spicy_pot: { a: "#F5C042", bits: "tomato" },
  clear_pot: { a: "#F6EFD8", bits: "herb" },
  sanxian_pot: { a: "#F6DFA6", bits: "mushroom" },
  yuanyang_pot: { a: "#E5452E", b: "#F6E7C4", bits: "chili" },
  quad_pot: { a: "#E5452E", b: "#F2643F", c: "#F6E7C4", d: "#E8C38E", bits: "none" },
};

function Bits({ kind, cx: x, cy: y }: { kind: string; cx: number; cy: number }) {
  switch (kind) {
    case "chili":
      return (
        <g>
          {[[-14, -4], [6, -9], [12, 6], [-6, 8]].map(([dx, dy], i) => (
            <path key={i} d={`M${x + dx} ${y + dy} q4 -3 8 0 q-4 5 -8 0z`} fill="#A3160F" stroke={OL} strokeWidth={1} />
          ))}
          {[[-4, -2], [16, -2], [-16, 6]].map(([dx, dy], i) => <circle key={i} cx={x + dx} cy={y + dy} r={1.6} fill="#FFD66B" />)}
        </g>
      );
    case "tomato":
      return (
        <g>
          {[[-12, -4], [8, -6], [2, 8]].map(([dx, dy], i) => (
            <g key={i}>
              <path d={`M${x + dx - 6} ${y + dy} a6 6 0 0 1 12 0z`} fill="#FF4B3A" stroke={OL} strokeWidth={1.2} />
              <path d={`M${x + dx - 3} ${y + dy - 1} h6`} stroke="#FFD0C2" strokeWidth={1} />
            </g>
          ))}
          <path d={`M${x + 14} ${y + 2} l4 -2 M${x - 18} ${y + 6} l4 -2`} stroke="#5FBF6A" strokeWidth={2.2} strokeLinecap="round" />
        </g>
      );
    case "mushroom":
      return (
        <g>
          <Shiitake x={x - 10} y={y + 2} s={0.5} face={false} />
          <Shiitake x={x + 10} y={y - 2} s={0.5} face={false} />
          <path d={`M${x - 2} ${y + 8} l4 -2`} stroke="#5FBF6A" strokeWidth={2.2} strokeLinecap="round" />
        </g>
      );
    case "lime":
      return (
        <g>
          <circle cx={x - 10} cy={y} r={5} fill="#C9E86B" stroke={OL} strokeWidth={1.2} />
          <path d={`M${x - 10} ${y - 4} v8 M${x - 14} ${y} h8`} stroke="#F4FFD6" strokeWidth={1} />
          <Shrimp x={x + 10} y={y + 2} s={0.4} face={false} />
          <path d={`M${x} ${y - 8} l4 -2 M${x + 4} ${y + 8} l4 -1`} stroke="#5FBF6A" strokeWidth={2.2} strokeLinecap="round" />
        </g>
      );
    case "corn":
      return (
        <g>
          {[[-10, 0], [8, -4]].map(([dx, dy], i) => (
            <g key={i}>
              <circle cx={x + dx} cy={y + dy} r={5.5} fill="#FFD95A" stroke={OL} strokeWidth={1.2} />
              <circle cx={x + dx} cy={y + dy} r={2} fill="#F3B93C" />
            </g>
          ))}
          <circle cx={x + 2} cy={y + 8} r={2.4} fill="#C0392B" stroke={OL} strokeWidth={0.8} />
          <circle cx={x + 12} cy={y + 6} r={2.4} fill="#C0392B" stroke={OL} strokeWidth={0.8} />
        </g>
      );
    case "bone":
      return (
        <g>
          <path d={`M${x - 12} ${y} h18`} stroke={OL} strokeWidth={7} strokeLinecap="round" />
          <path d={`M${x - 12} ${y} h18`} stroke="#FFFBF2" strokeWidth={4.4} strokeLinecap="round" />
          <circle cx={x + 12} cy={y + 6} r={3} fill="#5FBF6A" stroke={OL} strokeWidth={1} />
          <path d={`M${x - 6} ${y + 9} l4 -2`} stroke="#5FBF6A" strokeWidth={2.2} strokeLinecap="round" />
        </g>
      );
    case "herb":
      return (
        <g>
          {[[-10, -2], [10, 4]].map(([dx, dy], i) => <circle key={i} cx={x + dx} cy={y + dy} r={3.6} fill="#D8473A" stroke={OL} strokeWidth={1} />)}
          <path d={`M${x - 2} ${y - 6} q6 2 4 8`} stroke="#B98A4E" strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d={`M${x - 14} ${y + 6} l4 -2 M${x + 8} ${y - 6} l4 -2`} stroke="#5FBF6A" strokeWidth={2.2} strokeLinecap="round" />
        </g>
      );
    default:
      return null;
  }
}

function HotPot({ id }: { id: string }) {
  const b = BROTHS[id] ?? BROTHS.clear_pot;
  const cx = 50;
  const cy = 56;
  return (
    <g>
      <ellipse cx={50} cy={92} rx={36} ry={5} fill="rgba(122,62,62,0.16)" />
      {/* induction plate */}
      <rect x={18} y={70} width={64} height={18} rx={5} fill="#D9C8C2" {...o} />
      <rect x={60} y={79} width={14} height={5} rx={2.5} fill="#B8F0C8" stroke={OL} strokeWidth={1} />
      {/* handles */}
      <path d="M8 52 q-6 0 -6 6 q0 6 8 5" fill="#B9B8F2" {...o} />
      <path d="M92 52 q6 0 6 6 q0 6 -8 5" fill="#B9B8F2" {...o} />
      {/* pot */}
      <ellipse cx={cx} cy={cy} rx={42} ry={26} fill="#B9B8F2" {...o} />
      <ellipse cx={cx} cy={cy - 1} rx={36} ry={21} fill={b.a} stroke={OL} strokeWidth={1.6} />
      {b.b && !b.c && (
        // 鸳鸯: a yin-yang divider
        <path d={`M${cx} ${cy - 22} C${cx - 22} ${cy - 10} ${cx + 22} ${cy + 10} ${cx} ${cy + 20} A36 21 0 0 0 ${cx} ${cy - 22}z`} fill={b.b} stroke={OL} strokeWidth={1.6} />
      )}
      {b.c && (
        <g>
          <path d={`M${cx} ${cy - 1} L${cx} ${cy - 22} A36 21 0 0 1 ${cx + 36} ${cy - 1}z`} fill={b.b} />
          <path d={`M${cx} ${cy - 1} L${cx + 36} ${cy - 1} A36 21 0 0 1 ${cx} ${cy + 20}z`} fill={b.c} />
          <path d={`M${cx} ${cy - 1} L${cx} ${cy + 20} A36 21 0 0 1 ${cx - 36} ${cy - 1}z`} fill={b.d} />
          <path d={`M${cx} ${cy - 22} v42 M${cx - 36} ${cy - 1} h72`} stroke={OL} strokeWidth={2.4} />
        </g>
      )}
      {!b.c && <Bits kind={b.bits} cx={b.b ? cx - 14 : cx} cy={cy - 2} />}
      {b.b && !b.c && <Shiitake x={cx + 16} y={cy + 2} s={0.5} />}
      {/* steam */}
      <path d="M38 22 q-4 -6 0 -10 q4 -4 0 -9 M52 20 q-4 -6 0 -10 q4 -4 0 -9 M66 22 q-4 -6 0 -10" stroke="#C9D4E6" strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </g>
  );
}

/* ------------------------------------------------------------------ dishes */

const BEEF = { meat: "#EE6B74", fat: "#FFE4E4" };
const LAMB = { meat: "#F09AA0", fat: "#FFF1F1" };
const PORK = { meat: "#F5A3A3", fat: "#FFF4F0" };

function rolls(c: { meat: string; fat: string }, n = 4, face = true) {
  const w = 16;
  const gap = (70 - n * w) / (n - 1);
  return Array.from({ length: n }, (_, i) => <Roll key={i} x={15 + i * (w + gap)} y={44} w={w} h={32} {...c} face={face && i % 2 === 0} />);
}

function dish(id: string): ReactNode {
  if (id.endsWith("_pot")) return <HotPot id={id} />;
  switch (id) {
    /* -------- meat */
    case "fatty_beef":
      return (
        <>
          <Tray />
          {rolls(BEEF)}
        </>
      );
    case "lamb_roll":
      return (
        <>
          <Tray />
          {rolls(LAMB)}
        </>
      );
    case "snowflake_beef":
      return (
        <>
          <Tray />
          <Slice x={14} y={42} w={36} h={18} meat="#E0505C" fat="#FFFFFF" rot={-6} />
          <Slice x={48} y={44} w={36} h={18} meat="#E0505C" fat="#FFFFFF" rot={5} />
          <Slice x={22} y={60} w={36} h={18} meat="#EA6068" fat="#FFFFFF" rot={3} />
          <Slice x={52} y={62} w={32} h={16} meat="#EA6068" fat="#FFFFFF" rot={-4} />
          <Sparkle x={84} y={34} s={0.9} />
        </>
      );
    case "tender_beef":
      return (
        <Bowl band="#FFC98A">
          <ellipse cx={50} cy={50} rx={33} ry={8.5} fill="#B4543C" />
          {[[34, 47], [48, 44], [62, 48], [42, 53], [58, 54]].map(([x, y], i) => (
            <rect key={i} x={x - 6} y={y - 3} width={12} height={7} rx={3} fill="#C96A4C" stroke={OL} strokeWidth={1.4} />
          ))}
          <path d="M30 44 q10 -4 20 0" stroke="#FFC14D" strokeWidth={2} fill="none" strokeLinecap="round" />
          <Face x={50} y={74} s={0.9} />
        </Bowl>
      );
    case "pork_collar":
      return (
        <>
          <Tray />
          <Slice x={12} y={44} w={34} h={18} {...PORK} rot={-8} />
          <Slice x={50} y={42} w={36} h={18} {...PORK} rot={6} />
          <Slice x={20} y={62} w={34} h={16} {...PORK} rot={4} />
          <Slice x={54} y={62} w={30} h={16} {...PORK} rot={-3} />
        </>
      );
    case "pork_belly":
      return (
        <>
          <Tray />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`rotate(-4 50 60)`}>
              <rect x={16 + i * 17} y={42} width={15} height={36} rx={4} fill="#F5A3A3" {...o} />
              <path d={`M${16 + i * 17} ${52} h15 M${16 + i * 17} ${64} h15`} stroke="#FFF4F0" strokeWidth={3.4} />
              <rect x={16 + i * 17} y={42} width={15} height={5} rx={2} fill="#E98080" />
            </g>
          ))}
        </>
      );
    /* -------- offal */
    case "beef_tripe":
      return (
        <>
          <Tray />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <path d={`M${16 + i * 22} 44 h20 v34 h-20z`} fill="#D8D2CC" {...o} />
              {[0, 1, 2, 3, 4, 5].map((j) => (
                <path key={j} d={`M${18 + i * 22} ${48 + j * 5} q4 -2 8 0 t8 0`} stroke="#A49A92" strokeWidth={1.4} fill="none" />
              ))}
            </g>
          ))}
        </>
      );
    case "duck_intestine":
      return (
        <>
          <Plate cy={66} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${22 + i * 6} ${58 + i * 5} q10 -10 18 0 t18 0 t14 -2`} stroke={OL} strokeWidth={7.5} fill="none" strokeLinecap="round" />
          ))}
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${22 + i * 6} ${58 + i * 5} q10 -10 18 0 t18 0 t14 -2`} stroke="#FFB8BE" strokeWidth={4.4} fill="none" strokeLinecap="round" />
          ))}
          <Leaf x={80} y={52} rot={40} s={0.5} />
        </>
      );
    case "pork_kidney":
      return (
        <>
          <Plate cy={66} />
          {[[34, 60], [56, 58], [44, 72], [66, 70]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x - 10} ${y} q0 -9 10 -9 q10 0 10 9 q0 6 -6 6 q-4 0 -4 -3 q0 3 -4 3 q-6 0 -6 -6z`} fill="#C9706A" {...o} strokeWidth={1.8} />
              <path d={`M${x - 6} ${y - 4} l3 3 M${x} ${y - 6} l3 3 M${x + 5} ${y - 4} l3 3 M${x - 3} ${y - 1} l3 3`} stroke="#F1B3A6" strokeWidth={1.4} />
            </g>
          ))}
        </>
      );
    case "duck_blood":
      return (
        <>
          <Plate cy={66} />
          <Cube x={22} y={54} s={16} fill="#8E2B2B" top="#B24A48" face={false} />
          <Cube x={42} y={50} s={18} fill="#8E2B2B" top="#B24A48" face />
          <Cube x={62} y={56} s={16} fill="#8E2B2B" top="#B24A48" face={false} />
          <path d="M30 76 l4 -2 M66 76 l4 -2" stroke="#5FBF6A" strokeWidth={2.4} strokeLinecap="round" />
        </>
      );
    case "beef_aorta":
      return (
        <>
          <Plate cy={66} />
          {[[30, 60], [46, 56], [62, 60], [38, 72], [56, 72]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 7} y={y - 5} width={14} height={10} rx={4} fill="#F9E6C4" {...o} strokeWidth={1.8} />
              <path d={`M${x - 4} ${y - 1} h8 M${x - 4} ${y + 2} h8`} stroke="#E2C691" strokeWidth={1.2} />
            </g>
          ))}
        </>
      );
    /* -------- seafood */
    case "jade_shrimp":
      return (
        <>
          <Tray />
          <Shrimp x={30} y={62} s={0.95} />
          <Shrimp x={68} y={62} s={0.95} />
          <Leaf x={50} y={56} rot={0} s={0.55} fill="#7DDBA5" />
        </>
      );
    case "shrimp_paste":
      return (
        <>
          <Plate cy={66} />
          <Ball x={34} y={62} r={10} fill="#FFB7A3" dots="#FF8A66" />
          <Ball x={56} y={58} r={11} fill="#FFC6B4" dots="#FF8A66" />
          <Ball x={48} y={76} r={9} fill="#FFB7A3" dots="#FF8A66" face={false} />
          <Ball x={70} y={72} r={8} fill="#FFC6B4" dots="#FF8A66" face={false} />
          <Sparkle x={80} y={44} s={0.8} />
        </>
      );
    case "shrimp_platter":
      return (
        <>
          <Tray />
          <path d="M16 46 h28 v28 h-28z" fill="#FFC6B4" {...o} />
          {[0, 1, 2].map((i) => <path key={i} d={`M19 ${52 + i * 8} q6 -3 12 0 t10 0`} stroke="#FF8A66" strokeWidth={1.4} fill="none" />)}
          <Ball x={58} y={56} r={8} fill="#FFB7A3" dots="#FF8A66" />
          <Ball x={76} y={56} r={8} fill="#FFD3A3" dots="#5FBF6A" />
          <Ball x={66} y={72} r={8} fill="#FFC6B4" dots="#FF8A66" face={false} />
        </>
      );
    case "tilapia":
    case "fish_slices": {
      const pink = id === "tilapia";
      return (
        <>
          <Tray />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`rotate(${-8 + i * 5} 50 60)`}>
              <path d={`M${16 + i * 17} 46 q10 -4 16 2 v26 q-8 4 -16 0z`} fill={pink ? "#FFE1DA" : "#FFF7EE"} {...o} strokeWidth={2} />
              <path d={`M${19 + i * 17} 54 q5 -2 10 1 M${19 + i * 17} 62 q5 -2 10 1 M${19 + i * 17} 70 q5 -2 10 1`} stroke={pink ? "#F4A79A" : "#EBD7C0"} strokeWidth={1.4} fill="none" />
            </g>
          ))}
        </>
      );
    }
    case "squid":
      return (
        <>
          <Plate cy={68} />
          {[[34, 60], [62, 58]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x - 8} ${y + 4} q0 -16 8 -16 q8 0 8 16z`} fill="#FFE7D6" {...o} strokeWidth={2} />
              {[-6, -2, 2, 6].map((d) => <path key={d} d={`M${x + d} ${y + 4} q${d / 3} 6 ${d / 2} 10`} stroke={OL} strokeWidth={3.6} fill="none" strokeLinecap="round" />)}
              {[-6, -2, 2, 6].map((d) => <path key={`f${d}`} d={`M${x + d} ${y + 4} q${d / 3} 6 ${d / 2} 10`} stroke="#FFD2BC" strokeWidth={1.8} fill="none" strokeLinecap="round" />)}
              <Face x={x} y={y - 3} s={0.5} />
            </g>
          ))}
          <path d="M48 76 l4 -2" stroke="#5FBF6A" strokeWidth={2.4} strokeLinecap="round" />
        </>
      );
    case "roe_pouch":
      return (
        <>
          <Plate cy={68} />
          {[[34, 62], [62, 62]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x - 10} ${y + 8} q-2 -14 6 -16 l-2 -5 h12 l-2 5 q8 2 6 16 q-10 5 -20 0z`} fill="#FFE39A" {...o} strokeWidth={2} />
              <path d={`M${x - 5} ${y - 9} h10`} stroke="#FF8A66" strokeWidth={2.2} strokeLinecap="round" />
              {[[-4, 2], [3, 0], [0, 6], [5, 6]].map(([dx, dy], j) => <circle key={j} cx={x + dx} cy={y + dy} r={1.4} fill="#FF7A3D" />)}
              <Face x={x} y={y + 1} s={0.45} cheeks={false} />
            </g>
          ))}
          <Sparkle x={50} y={46} s={0.7} />
        </>
      );
    case "roe_fuzhu":
    case "tofu_skin":
    case "fuzhu": {
      const roe = id === "roe_fuzhu";
      return (
        <>
          <Tray />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={16} y={42 + i * 9} width={68} height={8} rx={4} fill={id === "fuzhu" ? "#F3D58E" : "#F8E3A8"} {...o} strokeWidth={1.8} />
              <path d={`M22 ${45 + i * 9} h56`} stroke="#FFF3CF" strokeWidth={1.4} />
              {roe && [0, 1, 2, 3, 4].map((j) => <circle key={j} cx={26 + j * 12} cy={46 + i * 9} r={1.3} fill="#FF7A3D" />)}
            </g>
          ))}
        </>
      );
    }
    case "fish_tofu":
      return (
        <>
          <Plate cy={66} />
          <Cube x={24} y={54} s={16} fill="#F3C277" top="#FFE0A6" />
          <Cube x={44} y={50} s={16} fill="#F3C277" top="#FFE0A6" />
          <Cube x={60} y={58} s={16} fill="#F3C277" top="#FFE0A6" face={false} />
        </>
      );
    case "beef_balls":
      return (
        <>
          <Plate cy={66} />
          <Ball x={34} y={62} r={10} fill="#B98466" />
          <Ball x={56} y={58} r={10} fill="#C59174" />
          <Ball x={48} y={76} r={8} fill="#B98466" face={false} />
          <Ball x={68} y={72} r={8} fill="#C59174" face={false} />
        </>
      );
    case "fish_balls":
      return (
        <>
          <Plate cy={66} />
          <Ball x={34} y={62} r={10} fill="#FFFBF2" />
          <Ball x={56} y={58} r={10} fill="#FFF6E4" />
          <Ball x={48} y={76} r={8} fill="#FFFBF2" face={false} />
          <Ball x={68} y={72} r={8} fill="#FFF6E4" face={false} />
        </>
      );
    /* -------- veg */
    case "veg_platter":
      return (
        <>
          <Tray />
          <Leaf x={22} y={58} rot={-10} s={0.8} />
          <Leaf x={34} y={58} rot={6} s={0.8} fill="#5DB86E" />
          <circle cx={58} cy={52} r={7} fill="#FFF6DE" {...o} strokeWidth={1.8} />
          <circle cx={58} cy={52} r={2} fill="#E9D7A8" />
          <rect x={50} y={62} width={14} height={14} rx={3} fill="#FFE9A8" {...o} strokeWidth={1.8} />
          <Shiitake x={76} y={58} s={0.6} face={false} />
          <path d="M70 72 q6 -6 12 0" stroke="#FF8A3D" strokeWidth={4} strokeLinecap="round" fill="none" />
        </>
      );
    case "spinach":
    case "malabar_spinach":
    case "water_spinach":
    case "lettuce": {
      const fill = { spinach: "#3FA45B", malabar_spinach: "#4DAF63", water_spinach: "#7CCB6D", lettuce: "#A6DE7E" }[id]!;
      const thin = id === "water_spinach";
      return (
        <>
          <Tray />
          {[0, 1, 2, 3].map((i) => (
            <Leaf key={i} x={24 + i * 17} y={56} rot={-10 + i * 7} s={thin ? 0.7 : 0.9} fill={fill} />
          ))}
          {thin && <path d="M18 76 h64" stroke="#A9D98A" strokeWidth={3.4} strokeLinecap="round" />}
        </>
      );
    }
    case "bok_choy":
    case "napa_cabbage":
      return (
        <>
          <Tray />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${28 + i * 22} 60)`}>
              <path d="M-7 18 q-3 -12 0 -20 h14 q3 8 0 20z" fill={id === "napa_cabbage" ? "#FFFBEA" : "#E8F7D8"} {...o} strokeWidth={2} />
              <path d="M-10 -2 q0 -16 10 -18 q10 2 10 18 q-10 4 -20 0z" fill={id === "napa_cabbage" ? "#CFEFA4" : "#5DB86E"} {...o} strokeWidth={2} />
              {i === 1 && <Face x={0} y={6} s={0.5} />}
            </g>
          ))}
        </>
      );
    case "wild_mushrooms":
      return (
        <>
          <Tray />
          <Shiitake x={26} y={58} s={0.75} />
          <Enoki x={50} y={44} n={5} spread={14} />
          <g transform="translate(74 58)">
            <path d="M-3 0 h6 v16 h-6z" fill="#FFF8EA" {...o} strokeWidth={1.8} />
            <ellipse cx={0} cy={0} rx={8} ry={5} fill="#C9A27A" {...o} strokeWidth={1.8} />
          </g>
          <Sparkle x={86} y={40} s={0.7} />
        </>
      );
    case "white_beech":
      return (
        <>
          <Tray />
          <Enoki x={34} y={46} n={5} cap="#FFFFFF" spread={16} />
          <Enoki x={66} y={46} n={5} cap="#FFFFFF" spread={16} />
        </>
      );
    case "shiitake":
      return (
        <>
          <Plate cy={68} />
          <Shiitake x={32} y={64} s={0.85} />
          <Shiitake x={56} y={60} s={0.85} />
          <Shiitake x={72} y={72} s={0.6} face={false} />
          <Shiitake x={44} y={78} s={0.55} face={false} />
        </>
      );
    case "enoki":
      return (
        <>
          <Tray />
          <Enoki x={50} y={42} n={9} spread={44} />
        </>
      );
    case "cheese_tofu":
      return (
        <>
          <Plate cy={66} />
          <Cube x={24} y={54} s={16} fill="#FFE07A" top="#FFF2B8" dots="#F3B93C" />
          <Cube x={44} y={50} s={16} fill="#FFE07A" top="#FFF2B8" dots="#F3B93C" />
          <Cube x={60} y={58} s={16} fill="#FFE07A" top="#FFF2B8" face={false} dots="#F3B93C" />
        </>
      );
    case "tofu":
    case "frozen_tofu": {
      const frozen = id === "frozen_tofu";
      return (
        <>
          <Plate cy={66} />
          {[[22, 54], [40, 50], [58, 54], [32, 66], [52, 66]].map(([x, y], i) => (
            <Cube key={i} x={x} y={y} s={15} fill={frozen ? "#F2E4C6" : "#FFF8E6"} top="#FFFFFF" face={i === 1} dots={frozen ? "#D6BE90" : undefined} />
          ))}
        </>
      );
    }
    case "potato_slices":
      return (
        <>
          <Plate cy={66} />
          {[[30, 62], [44, 58], [58, 62], [70, 68], [40, 74], [56, 76]].map(([x, y], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={9} ry={7} fill="#FFE6A0" {...o} strokeWidth={1.8} />
              <ellipse cx={x - 2} cy={y - 2} rx={3} ry={1.6} fill="#FFF6D2" />
            </g>
          ))}
          <Face x={44} y={59} s={0.45} cheeks={false} />
        </>
      );
    case "corn":
      return (
        <>
          <Plate cy={66} />
          {[[30, 60], [52, 56], [44, 72], [66, 70]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 8} y={y - 7} width={16} height={14} rx={6} fill="#FFD95A" {...o} strokeWidth={1.8} />
              {[-4, 0, 4].map((d) => <path key={d} d={`M${x + d} ${y - 5} v10`} stroke="#F3B93C" strokeWidth={1.2} />)}
              <path d={`M${x - 6} ${y} h12`} stroke="#F3B93C" strokeWidth={1.2} />
            </g>
          ))}
          <Face x={52} y={57} s={0.45} cheeks={false} />
        </>
      );
    case "lotus_root":
      return (
        <>
          <Plate cy={66} />
          {[[32, 62], [52, 58], [68, 66], [44, 74]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={9} fill="#FFF6DE" {...o} strokeWidth={1.8} />
              {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x + 4.5 * Math.cos((a * Math.PI) / 180)} cy={y + 4.5 * Math.sin((a * Math.PI) / 180)} r={1.5} fill="#E9D7A8" />)}
              <circle cx={x} cy={y} r={1.6} fill="#E9D7A8" />
            </g>
          ))}
        </>
      );
    /* -------- noodles & sides */
    case "hand_pulled":
      return (
        <>
          <Tray />
          <path d="M18 60 q8 -14 16 0 t16 0 t16 0 t16 0" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M18 60 q8 -14 16 0 t16 0 t16 0 t16 0" stroke="#FFF1C9" strokeWidth={3.4} fill="none" strokeLinecap="round" />
          <path d="M18 70 q8 -10 16 0 t16 0 t16 0 t16 0" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M18 70 q8 -10 16 0 t16 0 t16 0 t16 0" stroke="#FFF1C9" strokeWidth={3.4} fill="none" strokeLinecap="round" />
          <Sparkle x={24} y={40} s={0.7} />
          <Sparkle x={78} y={42} s={0.9} />
        </>
      );
    case "konjac":
      return <Bowl band="#C9E3F6"><Noodles color="#EFEAF2" line="#BDB2C4" /></Bowl>;
    case "wide_noodles":
      return <Bowl band="#C9E3F6"><Noodles color="#C9A27A" line="#8E6A47" n={4} /></Bowl>;
    case "glass_noodles":
      return <Bowl band="#C9E3F6"><Noodles color="#F4F8FF" line="#BFD2EA" n={6} /></Bowl>;
    case "instant_noodles":
      return (
        <Bowl band="#FFC98A">
          <ellipse cx={50} cy={50} rx={33} ry={8.5} fill="#FFE39A" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${24 + i * 2} ${46 + i * 2} q3 -3 6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0`} stroke="#E8B64C" strokeWidth={1.6} fill="none" />)}
        </Bowl>
      );
    case "fried_mantou":
      return (
        <>
          <Plate cy={66} />
          {[[30, 62], [48, 56], [66, 62], [40, 74], [58, 74]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 8} y={y - 6} width={16} height={12} rx={5} fill="#F7B955" {...o} strokeWidth={1.8} />
              <rect x={x - 5} y={y - 4} width={10} height={3} rx={1.5} fill="#FFE09A" />
            </g>
          ))}
          <circle cx={80} cy={48} r={7} fill="#FFFBEA" {...o} strokeWidth={1.8} />
          <Face x={48} y={58} s={0.45} cheeks={false} />
        </>
      );
    case "mini_youtiao":
      return (
        <>
          <Tray />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={20 + i * 13} y={42} width={10} height={36} rx={5} fill="#F2B04E" {...o} strokeWidth={2} />
              <path d={`M${25 + i * 13} 46 v28`} stroke="#FFDD99" strokeWidth={1.4} />
            </g>
          ))}
        </>
      );
    case "egg_dumplings":
      return (
        <>
          <Plate cy={66} />
          {[[32, 64], [52, 58], [68, 68], [46, 76]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x - 10} ${y + 2} q0 -12 10 -12 q10 0 10 12z`} fill="#FFD45C" {...o} strokeWidth={1.8} />
              <path d={`M${x - 7} ${y - 3} q7 -6 14 0`} stroke="#FFF0B3" strokeWidth={1.4} fill="none" />
              {i === 1 && <Face x={x} y={y - 3} s={0.45} cheeks={false} />}
            </g>
          ))}
        </>
      );
    /* -------- desserts & drinks */
    case "cheese_snowball":
      return (
        <>
          <Plate cy={66} />
          <Ball x={36} y={62} r={10} fill="#FFFFFF" />
          <Ball x={58} y={58} r={10} fill="#FFFDF5" />
          <Ball x={48} y={76} r={9} fill="#FFFFFF" face={false} />
          <path d="M66 62 q8 4 10 14" stroke="#FFD95A" strokeWidth={3} fill="none" strokeLinecap="round" />
          <Sparkle x={80} y={44} s={0.8} />
        </>
      );
    case "brown_sugar_ciba":
      return (
        <>
          <Plate cy={66} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={22 + i * 19} y={52} width={16} height={22} rx={4} fill="#FFF8EA" {...o} strokeWidth={1.8} />
              <path d={`M${22 + i * 19} 56 q8 4 16 0 v6 q-8 3 -16 0z`} fill="#A55A2A" />
            </g>
          ))}
          <path d="M30 78 q20 6 40 0" stroke="#D9A15E" strokeWidth={3} fill="none" strokeLinecap="round" />
          <Face x={49} y={68} s={0.5} />
        </>
      );
    case "herbal_tea":
    case "cola": {
      const tea = id === "herbal_tea";
      return (
        <g>
          <ellipse cx={50} cy={90} rx={20} ry={4} fill="rgba(122,62,62,0.16)" />
          <rect x={34} y={26} width={32} height={62} rx={8} fill={tea ? "#E84A3C" : "#D8262F"} {...o} />
          <rect x={36} y={22} width={28} height={8} rx={3} fill="#D7DBE2" {...o} strokeWidth={1.8} />
          <rect x={34} y={42} width={32} height={26} fill={tea ? "#FFD66B" : "#FFFFFF"} stroke={OL} strokeWidth={1.6} />
          {tea ? <Leaf x={50} y={56} s={0.45} /> : <path d="M38 52 q12 -8 24 2 q-12 8 -24 -2z" fill="#D8262F" />}
          <Face x={50} y={78} s={0.6} />
        </g>
      );
    }
    case "mineral_water":
    case "lemon_water":
    case "sour_plum":
    case "soy_milk":
    case "beer": {
      const liquid = { mineral_water: "#D9EEFF", lemon_water: "#FFF3A8", sour_plum: "#9E3B2C", soy_milk: "#FFF4DC", beer: "#FFC94A" }[id]!;
      return (
        <g>
          <ellipse cx={50} cy={90} rx={22} ry={4} fill="rgba(122,62,62,0.16)" />
          <path d="M28 24 h44 l-5 62 q-17 4 -34 0z" fill="#FFFFFF" fillOpacity={0.6} {...o} />
          <path d="M30.5 40 h39 l-3.6 44 q-16 3.4 -31.8 0z" fill={liquid} />
          {id === "beer" && <path d="M28 24 h44 v10 q-6 6 -11 0 q-6 6 -11 0 q-6 6 -11 0 q-6 6 -11 0z" fill="#FFFFFF" {...o} strokeWidth={1.8} />}
          {id === "lemon_water" && (
            <g>
              <circle cx={64} cy={30} r={9} fill="#FFE45C" {...o} strokeWidth={1.8} />
              <path d="M64 22 v16 M56 30 h16" stroke="#FFF7C2" strokeWidth={1.4} />
              <Leaf x={40} y={34} rot={-30} s={0.4} fill="#5DCB7A" />
            </g>
          )}
          {id === "sour_plum" && [[42, 60], [56, 70]].map(([x, y], i) => <rect key={i} x={x} y={y} width={8} height={8} rx={2} fill="#FFFFFF" fillOpacity={0.6} stroke="#FFFFFF" strokeWidth={1} />)}
          {id === "mineral_water" && [[44, 58], [56, 66], [48, 74]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2} fill="#FFFFFF" />)}
          <Face x={50} y={id === "sour_plum" ? 50 : 62} s={0.6} />
          <path d="M60 18 l6 -10" stroke={OL} strokeWidth={4.4} strokeLinecap="round" />
          <path d="M60 18 l6 -10" stroke="#FF9AA2" strokeWidth={2.2} strokeLinecap="round" />
        </g>
      );
    }
    default:
      return (
        <>
          <Plate cy={68} />
          <path d="M22 64 q0 -26 28 -26 q28 0 28 26z" fill="#E9EEF6" {...o} />
          <circle cx={50} cy={36} r={4} fill="#FFFFFF" {...o} strokeWidth={1.8} />
          <Face x={50} y={54} s={0.8} />
        </>
      );
  }
}

/** A kawaii drawing of one menu dish, in a 100×100 box. */
export function KawaiiDish({ id, size = 64, className, tight = false }: { id: string; size?: number; className?: string; tight?: boolean }) {
  // Tray, plate and bowl dishes sit in the lower part of the box: `tight` crops the empty sky.
  const tall = id.endsWith("_pot") || ["herbal_tea", "cola", "mineral_water", "lemon_water", "sour_plum", "soy_milk", "beer"].includes(id);
  const vb = tight && !tall ? "4 30 92 64" : "0 0 100 100";
  return (
    <svg viewBox={vb} width={size} height={size} className={className} aria-hidden data-kawaii={id}>
      {dish(id)}
    </svg>
  );
}

/** Small tab glyphs for the menu categories. */
export function KawaiiTabIcon({ tab, size = 22 }: { tab: string; size?: number }) {
  const pick: Record<string, string> = {
    broths: "yuanyang_pot",
    meats: "fatty_beef",
    offal: "beef_tripe",
    seafood: "shrimp_paste",
    veggies: "shiitake",
    staples: "hand_pulled",
    drinks: "sour_plum",
  };
  return <KawaiiDish id={pick[tab] ?? tab} size={size} tight />;
}

/** A kawaii condiment bowl for the DIY sauce bar: the sauce colour, a topping and a face. */
export function KawaiiSauce({ color, topping = "none", size = 48 }: { color: string; topping?: "seeds" | "leaves" | "chili" | "garlic" | "nuts" | "oil" | "none"; size?: number }) {
  return (
    <svg viewBox="4 22 92 72" width={size} height={size} aria-hidden>
      <ellipse cx={50} cy={88} rx={30} ry={4.5} fill="rgba(122,62,62,0.16)" />
      <path d="M14 48 h72 q-2 34 -36 36 q-34 -2 -36 -36z" fill="#FFFFFF" {...o} />
      <path d="M20 62 h60" stroke="#C9E3F6" strokeWidth={4.5} strokeLinecap="round" />
      <ellipse cx={50} cy={48} rx={36} ry={10} fill="#FFFFFF" {...o} />
      <ellipse cx={50} cy={48.5} rx={30} ry={7.2} fill={color} />
      <ellipse cx={40} cy={46.5} rx={7} ry={1.8} fill="#FFFFFF" opacity={0.45} />
      {topping === "seeds" && [[38, 49], [46, 47], [56, 50], [62, 47], [50, 51]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={1.4} ry={0.9} fill="#FFF3CF" />)}
      {topping === "leaves" && [[38, 48], [50, 50], [61, 47]].map(([x, y], i) => <path key={i} d={`M${x - 3} ${y} q3 -4 6 0 q-3 3 -6 0z`} fill="#3E9F4E" stroke={OL} strokeWidth={0.8} />)}
      {topping === "chili" && [[38, 48], [47, 50], [56, 47], [63, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2} fill={i % 2 ? "#FF3737" : "#4FAE4F"} stroke={OL} strokeWidth={0.7} />)}
      {topping === "garlic" && [[40, 48], [50, 50], [59, 47]].map(([x, y], i) => <rect key={i} x={x - 2} y={y - 1.5} width={4} height={3} rx={1} fill="#FFFBEA" stroke={OL} strokeWidth={0.7} />)}
      {topping === "nuts" && [[39, 48], [48, 50], [57, 47], [63, 50]].map(([x, y], i) => <path key={i} d={`M${x - 2.4} ${y + 1} l2.4 -3 l2.4 3z`} fill="#F0C27A" stroke={OL} strokeWidth={0.7} />)}
      {topping === "oil" && <circle cx={58} cy={48} r={3} fill="#FFE08A" opacity={0.8} />}
      <Face x={50} y={70} s={0.75} />
    </svg>
  );
}

/* ------------------------------------------------------------------ scene props */

/**
 * The hot pot as it sits on the table in a scene: a three-quarter view with the pot's side, two
 * handles and the broth (split for 鸳鸯, a grid for 四宫格). The table already draws the cooker and
 * the steam.
 */
function ScenePot({ id }: { id: string }) {
  const b = BROTHS[id] ?? BROTHS.clear_pot;
  const cx = 50;
  const cy = 52;
  return (
    // Drawn 14 units low so the pot's base sits on the cooker at the bottom of its slot.
    <g transform="translate(0 14)">
      {/* handles */}
      <path d="M7 54 q-6 -1 -6 5 q0 6 8 5" fill="#C7CCD6" {...o} />
      <path d="M93 54 q6 -1 6 5 q0 6 -8 5" fill="#C7CCD6" {...o} />
      {/* body */}
      <path d={`M6 ${cy} q2 26 44 28 q42 -2 44 -28z`} fill="#C7CCD6" {...o} />
      <path d={`M12 ${cy + 10} q38 18 76 0`} stroke="#E6E9EF" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d={`M18 ${cy + 18} q32 12 64 0`} stroke="#A9AFBB" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      {/* rim + broth */}
      <ellipse cx={cx} cy={cy} rx={44} ry={17} fill="#E6E9EF" {...o} />
      <ellipse cx={cx} cy={cy + 0.5} rx={38.5} ry={13.5} fill={b.a} stroke={OL} strokeWidth={1.6} />
      {b.b && !b.c && <path d={`M${cx} ${cy - 13.5} C${cx - 20} ${cy - 6} ${cx + 20} ${cy + 6} ${cx} ${cy + 14} A38.5 13.5 0 0 0 ${cx} ${cy - 13.5}z`} fill={b.b} stroke={OL} strokeWidth={1.6} />}
      {b.c && (
        <g>
          <path d={`M${cx} ${cy} L${cx} ${cy - 13.5} A38.5 13.5 0 0 1 ${cx + 38.5} ${cy}z`} fill={b.b} />
          <path d={`M${cx} ${cy} L${cx + 38.5} ${cy} A38.5 13.5 0 0 1 ${cx} ${cy + 13.5}z`} fill={b.c} />
          <path d={`M${cx} ${cy} L${cx} ${cy + 13.5} A38.5 13.5 0 0 1 ${cx - 38.5} ${cy}z`} fill={b.d} />
          <path d={`M${cx} ${cy - 13.5} v27 M${cx - 38.5} ${cy} h77`} stroke={OL} strokeWidth={2.2} />
        </g>
      )}
      <g transform={`translate(0 ${cy}) scale(1 0.62) translate(0 ${-cy})`}>
        {!b.c && <Bits kind={b.bits} cx={b.b ? cx - 14 : cx} cy={cy} />}
        {b.b && !b.c && <Shiitake x={cx + 16} y={cy + 4} s={0.5} face={false} />}
      </g>
      {/* bubbles and a glint on the rim */}
      {[[30, cy - 4], [66, cy + 4], [44, cy + 6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.6} fill="#FFFFFF" opacity={0.7} />)}
      <path d={`M18 ${cy - 8} q10 -6 22 -8`} stroke="#FFFFFF" strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.9} />
    </g>
  );
}

/** A dish seen on the table: the top-down drawing, squashed to the table's perspective. */
function OnTable({ children, k = 0.72 }: { children: ReactNode; k?: number }) {
  return <g transform={`translate(0 92) scale(1 ${k}) translate(0 -92)`}>{children}</g>;
}

const SCENE_DISH: Record<string, string> = {
  beef_slices: "fatty_beef",
  wagyu: "snowflake_beef",
  pork_slices: "pork_belly",
  beef_bowl: "tender_beef",
  tripe: "beef_tripe",
  aorta: "beef_aorta",
  duck_intestine: "duck_intestine",
  duck_blood: "duck_blood",
  fish_slices: "fish_slices",
  shrimp_paste: "shrimp_paste",
  tofu: "tofu",
  tofu_roll: "tofu_skin",
  cabbage: "napa_cabbage",
  greens: "spinach",
  potato: "potato_slices",
  enoki: "enoki",
  corn: "corn",
  dumplings: "egg_dumplings",
  ciba: "brown_sugar_ciba",
  gluten_puff: "mini_youtiao",
  squid: "squid",
  lotus: "lotus_root",
  meatballs: "beef_balls",
};
const SCENE_BOWL: Record<string, string> = { noodles: "wide_noodles", rice: "rice", noodle_long: "hand_pulled" };
const SCENE_DRINK: Record<string, string> = { sour_plum: "sour_plum", lemon_water: "lemon_water", soy_milk: "soy_milk", beer: "beer" };
const SCENE_POT: Record<string, string> = {
  pot_twin: "yuanyang_pot",
  pot_mala: "mala_pot",
  pot_clear: "clear_pot",
  pot_tomato: "tomato_pot",
  pot_quad: "quad_pot",
  pot_mushroom: "mushroom_pot",
  pot_chicken: "sanxian_pot",
  pot_butter: "butter_pot",
};
const SCENE_SAUCE: Record<string, [string, Parameters<typeof KawaiiSauce>[0]["topping"]]> = {
  sauce_sesame: ["#C98A4B", "seeds"],
  sauce_garlic: ["#F6E2A6", "garlic"],
  sauce_cilantro: ["#8CC56B", "leaves"],
  sauce_scallion: ["#4E8A3A", "leaves"],
  sauce_chili: ["#E8452E", "chili"],
  sauce_beef: ["#8A4A2A", "oil"],
  sauce_oil: ["#6B3A22", "oil"],
};

function SauceBowlArt({ color, topping }: { color: string; topping: Parameters<typeof KawaiiSauce>[0]["topping"] }) {
  // The same bowl as <KawaiiSauce>, laid out on the 100×100 prop box (base at y≈92).
  return (
    <g transform="translate(14 30) scale(0.72)">
      <path d="M14 48 h72 q-2 34 -36 36 q-34 -2 -36 -36z" fill="#FFFFFF" {...o} />
      <path d="M20 62 h60" stroke="#C9E3F6" strokeWidth={4.5} strokeLinecap="round" />
      <ellipse cx={50} cy={48} rx={36} ry={10} fill="#FFFFFF" {...o} />
      <ellipse cx={50} cy={48.5} rx={30} ry={7.2} fill={color} />
      <ellipse cx={40} cy={46.5} rx={7} ry={1.8} fill="#FFFFFF" opacity={0.45} />
      {topping === "seeds" && [[38, 49], [46, 47], [56, 50], [62, 47], [50, 51]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={1.4} ry={0.9} fill="#FFF3CF" />)}
      {topping === "leaves" && [[38, 48], [50, 50], [61, 47]].map(([x, y], i) => <path key={i} d={`M${x - 3} ${y} q3 -4 6 0 q-3 3 -6 0z`} fill="#3E9F4E" stroke={OL} strokeWidth={0.8} />)}
      {topping === "chili" && [[38, 48], [47, 50], [56, 47], [63, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2} fill={i % 2 ? "#FF3737" : "#4FAE4F"} stroke={OL} strokeWidth={0.7} />)}
      {topping === "garlic" && [[40, 48], [50, 50], [59, 47]].map(([x, y], i) => <rect key={i} x={x - 2} y={y - 1.5} width={4} height={3} rx={1} fill="#FFFBEA" stroke={OL} strokeWidth={0.7} />)}
      {topping === "oil" && <circle cx={58} cy={48} r={3} fill="#FFE08A" opacity={0.8} />}
      <Face x={50} y={70} s={0.75} />
    </g>
  );
}

/** Non-food scene props, drawn in the same kawaii line on a 100×100 box (base near the bottom). */
function thing(icon: string): ReactNode {
  switch (icon) {
    case "rice":
      return (
        <Bowl band="#C9E3F6">
          <ellipse cx={50} cy={50} rx={33} ry={8.5} fill="#FFFFFF" />
          {[[36, 48], [44, 50], [52, 47], [60, 50], [66, 48], [42, 46], [56, 45]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={2.2} ry={1.2} fill="#F1EBDD" />)}
          <Face x={50} y={74} s={0.9} />
        </Bowl>
      );
    case "chopsticks":
      return (
        <g>
          <rect x={30} y={80} width={14} height={7} rx={3} fill="#F2B04E" {...o} strokeWidth={1.8} />
          <path d="M10 76 L92 66 M12 82 L94 74" stroke={OL} strokeWidth={6} strokeLinecap="round" />
          <path d="M10 76 L92 66 M12 82 L94 74" stroke="#C98A4B" strokeWidth={3.2} strokeLinecap="round" />
          <path d="M70 69 L92 66 M72 76.5 L94 74" stroke="#E8312F" strokeWidth={3.2} strokeLinecap="round" />
        </g>
      );
    case "ladle":
      return (
        <g>
          <path d="M20 40 L66 78" stroke={OL} strokeWidth={6} strokeLinecap="round" />
          <path d="M20 40 L66 78" stroke="#C7CCD6" strokeWidth={3.2} strokeLinecap="round" />
          <ellipse cx={74} cy={82} rx={16} ry={8} fill="#C7CCD6" {...o} />
          <ellipse cx={74} cy={80} rx={11} ry={4.5} fill="#E5452E" />
        </g>
      );
    case "towel":
    case "napkin":
    case "apron": {
      const c = icon === "towel" ? "#FFFFFF" : icon === "napkin" ? "#FFF1EE" : "#E8312F";
      return (
        <g>
          <rect x={18} y={56} width={64} height={30} rx={8} fill={c} {...o} />
          <path d="M18 66 h64 M18 76 h64" stroke={icon === "apron" ? "#FFB3A8" : "#E6D6CD"} strokeWidth={2} />
          {icon === "towel" && <rect x={20} y={48} width={60} height={10} rx={5} fill="#FFFFFF" {...o} strokeWidth={1.8} />}
          {icon !== "apron" && <Face x={50} y={70} s={0.7} />}
        </g>
      );
    }
    case "mask":
      return (
        <g>
          <path d="M20 62 q-10 -4 -10 6 q0 8 12 8 M80 62 q10 -4 10 6 q0 8 -12 8" stroke={OL} strokeWidth={2} fill="none" />
          <rect x={20} y={54} width={60} height={32} rx={10} fill="#E9F3FF" {...o} />
          <path d="M24 64 h52 M24 72 h52" stroke="#BFD2EA" strokeWidth={2} />
        </g>
      );
    case "snack":
      return (
        <Bowl band="#FFC98A">
          {[[34, 46], [44, 42], [54, 46], [64, 43], [40, 50], [58, 50], [50, 48]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={5} fill="#FFF6DE" stroke={OL} strokeWidth={1.4} />
          ))}
          <Face x={50} y={74} s={0.9} />
        </Bowl>
      );
    case "fruit":
    case "watermelon":
      return (
        <OnTable>
          <Plate cy={68} />
          {icon === "watermelon" ? (
            [[30, 66], [50, 62], [70, 66]].map(([x, y], i) => (
              <g key={i}>
                <path d={`M${x - 12} ${y} a12 12 0 0 0 24 0z`} fill="#FF6B6B" stroke={OL} strokeWidth={1.8} />
                <path d={`M${x - 12} ${y} a12 12 0 0 0 24 0`} stroke="#5FBF6A" strokeWidth={3} fill="none" />
                {[-4, 0, 4].map((d) => <ellipse key={d} cx={x + d} cy={y + 4} rx={0.9} ry={1.4} fill="#3A2E2A" />)}
              </g>
            ))
          ) : (
            <g>
              <circle cx={36} cy={62} r={9} fill="#FF9A3D" {...o} strokeWidth={1.8} />
              <circle cx={56} cy={58} r={10} fill="#FF5A5A" {...o} strokeWidth={1.8} />
              <path d="M56 48 q2 -4 6 -4" stroke="#5FBF6A" strokeWidth={2.4} strokeLinecap="round" fill="none" />
              <g transform="translate(70 68)">
                {[[0, 0], [5, -3], [5, 3], [10, 0]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.4} fill="#9B6BD6" stroke={OL} strokeWidth={1} />)}
              </g>
              <Face x={56} y={59} s={0.5} />
            </g>
          )}
        </OnTable>
      );
    case "cake":
      return (
        <g>
          <ellipse cx={50} cy={86} rx={34} ry={6} fill="#FFFFFF" {...o} />
          <rect x={22} y={50} width={56} height={34} rx={8} fill="#FFE3EC" {...o} />
          <path d="M22 62 q7 6 14 0 t14 0 t14 0 t14 0" stroke="#FF9AB5" strokeWidth={3} fill="none" />
          <rect x={47} y={34} width={6} height={16} rx={2} fill="#9DD3FF" stroke={OL} strokeWidth={1.4} />
          <path d="M50 26 q4 4 0 8 q-4 -4 0 -8z" fill="#FFD66B" stroke={OL} strokeWidth={1} />
          <Face x={50} y={72} s={0.8} />
        </g>
      );
    case "gift":
    case "box":
      return (
        <g>
          <rect x={22} y={46} width={56} height={40} rx={6} fill={icon === "gift" ? "#E8312F" : "#E9C79A"} {...o} />
          <rect x={18} y={38} width={64} height={12} rx={4} fill={icon === "gift" ? "#FF5A4E" : "#F2D8B2"} {...o} />
          <path d="M50 38 v48" stroke={icon === "gift" ? "#FFD66B" : "#C9A27A"} strokeWidth={6} />
          {icon === "gift" && <path d="M50 38 q-14 -14 -18 -4 q-2 6 18 4 q14 -14 18 -4 q2 6 -18 4" fill="#FFD66B" stroke={OL} strokeWidth={1.6} />}
          <Face x={50} y={70} s={0.7} />
        </g>
      );
    case "receipt":
      return (
        <g>
          <path d="M28 30 h44 v56 l-5.5 -4 l-5.5 4 l-5.5 -4 l-5.5 4 l-5.5 -4 l-5.5 4 l-5.5 -4 l-5.5 4z" fill="#FFFFFF" {...o} />
          {[40, 48, 56, 64].map((y) => <path key={y} d={`M34 ${y} h22 M62 ${y} h4`} stroke="#C9C2BC" strokeWidth={2.4} strokeLinecap="round" />)}
          <path d="M34 74 h32" stroke="#E8312F" strokeWidth={2.6} strokeLinecap="round" />
        </g>
      );
    case "card":
      return (
        <g>
          <rect x={16} y={52} width={68} height={40} rx={7} fill="#4C6FD8" {...o} />
          <rect x={24} y={62} width={14} height={10} rx={2} fill="#FFD66B" stroke={OL} strokeWidth={1.2} />
          <path d="M24 82 h40" stroke="#C9D6FF" strokeWidth={3} strokeLinecap="round" />
        </g>
      );
    case "qr":
      return (
        <g>
          <rect x={28} y={86} width={44} height={6} rx={3} fill="#C9C2BC" {...o} strokeWidth={1.6} />
          <path d="M44 86 l2 -10 h8 l2 10z" fill="#E6E9EF" {...o} strokeWidth={1.6} />
          <rect x={24} y={18} width={52} height={60} rx={8} fill="#FFFFFF" {...o} />
          <rect x={24} y={18} width={52} height={12} rx={6} fill="#2FB36B" {...o} strokeWidth={1.8} />
          {[[32, 36], [56, 36], [32, 58]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x} y={y} width={12} height={12} fill="#2E2A33" />
              <rect x={x + 3} y={y + 3} width={6} height={6} fill="#FFFFFF" />
            </g>
          ))}
          {[[48, 38], [50, 46], [58, 52], [48, 58], [58, 62], [64, 58], [50, 66]].map(([x, y], i) => <rect key={i} x={x} y={y} width={4} height={4} fill="#2E2A33" />)}
        </g>
      );
    case "tablet":
    case "kiosk":
    case "phone": {
      const phone = icon === "phone";
      const [x, y, w, h] = phone ? [34, 24, 32, 62] : icon === "kiosk" ? [26, 14, 48, 64] : [14, 30, 72, 48];
      return (
        <g>
          {!phone && <path d={icon === "kiosk" ? "M44 78 h12 v10 h-12z M34 88 h32" : "M40 78 l-6 10 h32 l-6 -10z"} fill="#5B5560" {...o} strokeWidth={1.8} />}
          <rect x={x} y={y} width={w} height={h} rx={7} fill="#2E2A33" {...o} />
          <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx={4} fill="#FFFAF6" />
          <rect x={x + 4} y={y + 4} width={w - 8} height={7} rx={3} fill="#E8312F" />
          {Array.from({ length: phone ? 3 : 6 }, (_, i) => {
            const cols = phone ? 1 : 3;
            const cw = (w - 8 - (cols + 1) * 3) / cols;
            const cx2 = x + 7 + (i % cols) * (cw + 3);
            const cy2 = y + 14 + Math.floor(i / cols) * ((h - 22) / (phone ? 3 : 2));
            const ch = (h - 26) / (phone ? 3 : 2) - 2;
            return <rect key={i} x={cx2} y={cy2} width={cw} height={ch} rx={2} fill={["#FFD3C9", "#C9EBC4", "#FFE7A8", "#D6E4FF", "#FFD3C9", "#C9EBC4"][i]} />;
          })}
        </g>
      );
    }
    case "kettle":
      return (
        <g>
          <path d="M26 46 q-14 4 -16 -8" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M26 46 q-14 4 -16 -8" stroke="#C7CCD6" strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d="M28 40 h44 q6 46 -22 46 q-28 0 -22 -46z" fill="#C7CCD6" {...o} />
          <path d="M70 48 q14 0 12 18 q-2 12 -12 10" stroke={OL} strokeWidth={3} fill="none" />
          <rect x={36} y={32} width={28} height={10} rx={4} fill="#9DA4B2" {...o} strokeWidth={1.8} />
          <Face x={50} y={64} s={0.8} />
        </g>
      );
    case "nail":
      return (
        <g>
          <rect x={38} y={30} width={24} height={20} rx={4} fill="#2E2A33" {...o} />
          <path d="M34 50 h32 q4 36 -16 36 q-20 0 -16 -36z" fill="#FF7AA8" {...o} />
          <ellipse cx={42} cy={64} rx={3} ry={7} fill="#FFFFFF" opacity={0.6} />
          <Face x={50} y={70} s={0.7} />
        </g>
      );
    case "shoe":
      return (
        <g>
          <path d="M14 82 q0 -22 12 -26 l14 -4 q6 12 22 14 q24 4 26 16z" fill="#FFFFFF" {...o} />
          <path d="M12 82 h78 v6 h-78z" fill="#E8312F" {...o} strokeWidth={1.8} />
          <path d="M36 60 l6 6 M42 58 l6 6" stroke={OL} strokeWidth={1.6} />
        </g>
      );
    case "stove":
      return (
        <g>
          <rect x={12} y={70} width={76} height={16} rx={5} fill="#2E2A33" {...o} />
          <ellipse cx={50} cy={72} rx={30} ry={7} fill="#3B3540" stroke="#FF6A3D" strokeWidth={2} />
          <circle cx={78} cy={80} r={2.4} fill="#7FD1B9" />
        </g>
      );
    default:
      return null;
  }
}

/**
 * The kawaii drawing for a scene prop icon (src/components/story/art/wordIcons.ts), or null when this
 * style has no drawing for it (the caller falls back to the older prop art).
 */
export function kawaiiProp(icon: string): ReactNode | null {
  if (SCENE_POT[icon]) return <ScenePot id={SCENE_POT[icon]} />;
  if (SCENE_SAUCE[icon]) return <SauceBowlArt color={SCENE_SAUCE[icon][0]} topping={SCENE_SAUCE[icon][1]} />;
  if (SCENE_DRINK[icon]) return dish(SCENE_DRINK[icon]);
  if (SCENE_BOWL[icon]) return icon === "noodle_long" ? <OnTable>{dish(SCENE_BOWL[icon])}</OnTable> : SCENE_BOWL[icon] === "rice" ? thing("rice") : dish(SCENE_BOWL[icon]);
  if (SCENE_DISH[icon]) return <OnTable>{dish(SCENE_DISH[icon])}</OnTable>;
  return thing(icon);
}
