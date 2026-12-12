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
