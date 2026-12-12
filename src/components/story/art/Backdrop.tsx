/*
 * Set dressing for the back of every story scene (1600×900 SVG space): the small, refined things
 * that make a room feel lived in. Ceilings with beams and pendant lamps, lattice friezes, shelves of
 * tea caddies and bowls, framed ink paintings, couplets, potted bamboo, stocked back aisles, fridges,
 * string lights, crates and baskets.
 *
 * Everything here is original vector art in the stories' muted watercolour palette. It sits in the
 * back layer, behind props and characters, never moves, and is placed clear of the clickable slots
 * (tests/story-backdrop.test.ts checks every placement against src/data/story/scenes.ts and the
 * walk-zone slots).
 */
import type { ReactNode } from "react";
import type { BackgroundId } from "@/types/story";

const ZH = "'Noto Sans SC', 'PingFang SC', sans-serif";
const PAPER = "#F6EBD8";

/* ------------------------------------------------------------------ shared motifs */

/** A warm pendant lamp on a cord (static, with a soft pool of light). */
function Pendant({ x, y, cord = 60, tone = "#B8432F" }: { x: number; y: number; cord?: number; tone?: string }) {
  return (
    <g data-surface="pendant">
      <path d={`M${x} ${y} V${y + cord}`} stroke="#3A2A24" strokeWidth={2} />
      <ellipse cx={x} cy={y + cord + 30} rx={46} ry={20} fill="#FFE7B0" opacity={0.18} />
      <path d={`M${x - 24} ${y + cord + 22} Q${x} ${y + cord - 6} ${x + 24} ${y + cord + 22} Z`} fill={tone} />
      <path d={`M${x - 24} ${y + cord + 22} H${x + 24}`} stroke="#3A2A24" strokeWidth={2} />
      <ellipse cx={x} cy={y + cord + 24} rx={10} ry={4} fill="#FFE7B0" />
    </g>
  );
}

/** A band of 回纹 (meander) lattice along the top of a wall. */
function Frieze({ x, y, w, color = "#8C5838", bg = "#E9D3B0" }: { x: number; y: number; w: number; color?: string; bg?: string }) {
  const n = Math.floor(w / 40);
  return (
    <g data-surface="beam">
      <rect x={x} y={y} width={w} height={30} fill={bg} />
      <rect x={x} y={y} width={w} height={3} fill={color} />
      <rect x={x} y={y + 27} width={w} height={3} fill={color} />
      {Array.from({ length: n }, (_, i) => (
        <path
          key={i}
          d={`M${x + i * 40 + 6} ${y + 22} V${y + 8} H${x + i * 40 + 30} V${y + 20} H${x + i * 40 + 16} V${y + 14} H${x + i * 40 + 24}`}
          stroke={color}
          strokeWidth={2.5}
          fill="none"
        />
      ))}
    </g>
  );
}

/** Wall shelf with tea caddies, stacked bowls, a teapot and a small plant. 260×150. */
function TeaShelf({ x, y }: { x: number; y: number }) {
  return (
    <g data-surface="teaShelf" transform={`translate(${x} ${y})`}>
      <rect x={0} y={118} width={260} height={12} fill="#6A3E28" />
      <path d="M20 130 l12 20 M240 130 l-12 20" stroke="#4A2E22" strokeWidth={5} />
      {/* caddies */}
      {[["#2F5D50", 0], ["#B8432F", 38], ["#C9A24B", 76]].map(([c, dx]) => (
        <g key={dx as number}>
          <rect x={10 + (dx as number)} y={64} width={30} height={54} rx={3} fill={c as string} />
          <rect x={8 + (dx as number)} y={58} width={34} height={9} rx={2} fill="#3A2A24" />
          <rect x={14 + (dx as number)} y={80} width={22} height={18} fill={PAPER} opacity={0.85} />
        </g>
      ))}
      {/* stacked bowls */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M128 ${116 - i * 12} q22 14 44 0 z`} fill={i % 2 ? "#E9E1D2" : "#F6F1E7"} stroke="#9AA9B8" strokeWidth={2} />
      ))}
      {/* teapot */}
      <ellipse cx={206} cy={98} rx={24} ry={20} fill="#7A3E2A" />
      <path d="M228 92 q14 -2 16 -14" stroke="#7A3E2A" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M184 92 q-12 6 -6 18" stroke="#7A3E2A" strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={206} cy={78} rx={10} ry={4} fill="#5A2E1E" />
      {/* small plant */}
      <rect x={236} y={22} width={18} height={18} fill="#C99A6E" />
      <path d="M245 24 q-10 -18 -4 -26 M245 24 q8 -16 14 -20 M245 24 q0 -20 2 -24" stroke="#4E7A3A" strokeWidth={4} fill="none" strokeLinecap="round" />
      <rect x={180} y={40} width={80} height={6} fill="#6A3E28" />
    </g>
  );
}

/** A framed ink-and-wash landscape: misty mountains, a pine, a red seal. */
function InkPainting({ x, y, w = 200, h = 130 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g data-surface="painting" transform={`translate(${x} ${y})`}>
      <rect x={-8} y={-8} width={w + 16} height={h + 16} fill="#4A2E22" />
      <rect x={0} y={0} width={w} height={h} fill={PAPER} />
      <path d={`M0 ${h * 0.7} L${w * 0.22} ${h * 0.32} L${w * 0.38} ${h * 0.55} L${w * 0.58} ${h * 0.2} L${w * 0.8} ${h * 0.58} L${w} ${h * 0.42} V${h} H0 Z`} fill="#9AA39A" opacity={0.55} />
      <path d={`M0 ${h * 0.84} Q${w * 0.3} ${h * 0.6} ${w * 0.55} ${h * 0.8} T${w} ${h * 0.72} V${h} H0 Z`} fill="#5E6B63" opacity={0.55} />
      <circle cx={w * 0.78} cy={h * 0.22} r={h * 0.1} fill="#D98C6A" opacity={0.65} />
      <path d={`M${w * 0.16} ${h} V${h * 0.62} M${w * 0.16} ${h * 0.7} l-16 -4 M${w * 0.16} ${h * 0.66} l14 -6`} stroke="#3A2A24" strokeWidth={3} fill="none" />
      <rect x={w - 22} y={h - 26} width={12} height={14} fill="#B8432F" />
    </g>
  );
}

/** A pair of red couplet panels with gold characters. */
function Couplet({ x, y, gap = 150, left, right }: { x: number; y: number; gap?: number; left: string; right?: string }) {
  const panels: Array<[number, string]> = right ? [[x, left], [x + gap, right]] : [[x, left]];
  return (
    <g data-surface="couplet">
      {panels.map(([px, text]) => (
        <g key={px as number}>
          <rect x={px as number} y={y} width={44} height={46 * (text as string).length + 16} fill="#A8322B" />
          <rect x={(px as number) + 4} y={y + 4} width={36} height={46 * (text as string).length + 8} fill="none" stroke="#E2B65A" strokeWidth={1.5} />
          {[...(text as string)].map((ch, i) => (
            <text key={i} x={(px as number) + 22} y={y + 44 + i * 46} textAnchor="middle" fontSize={30} fontWeight={700} fill="#E9C46A" fontFamily={ZH}>
              {ch}
            </text>
          ))}
        </g>
      ))}
    </g>
  );
}

/** Potted bamboo in a glazed pot. ~90×220 at s=1, anchored at the pot's base. */
function Bamboo({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g data-surface="bamboo" transform={`translate(${x} ${y}) scale(${s})`}>
      {[-18, 0, 16].map((dx, i) => (
        <g key={dx}>
          <rect x={dx - 4} y={-210 + i * 24} width={8} height={170 - i * 24} fill="#6E8F4E" />
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={dx - 5} y={-190 + i * 24 + k * 38} width={10} height={3} fill="#4E6B36" />
          ))}
          <path d={`M${dx} ${-200 + i * 24} q22 -10 34 -2 M${dx} ${-160 + i * 24} q-22 -8 -32 2`} stroke="#5C7F42" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d="M-40 -44 H40 L32 0 H-32 Z" fill="#2F5D50" />
      <rect x={-44} y={-50} width={88} height={10} fill="#244A40" />
      <path d="M-26 -30 q26 10 52 0" stroke="#E9D3B0" strokeWidth={2} fill="none" opacity={0.6} />
    </g>
  );
}

/** Wall sconce: a little lantern-shaped lamp on a bracket. */
function Sconce({ x, y }: { x: number; y: number }) {
  return (
    <g data-surface="sconce">
      <ellipse cx={x} cy={y + 20} rx={40} ry={46} fill="#FFE7B0" opacity={0.14} />
      <path d={`M${x - 14} ${y - 6} h28`} stroke="#3A2A24" strokeWidth={4} />
      <rect x={x - 12} y={y} width={24} height={34} rx={6} fill="#E8B04B" />
      <rect x={x - 12} y={y} width={24} height={34} rx={6} fill="none" stroke="#7A4A30" strokeWidth={2} />
      <path d={`M${x} ${y} v34`} stroke="#7A4A30" strokeWidth={1.5} />
    </g>
  );
}

/** Planked floor seams and a soft runner rug, for scenes whose floor reads as one flat colour. */
function FloorDetail({ y, rug, tone = "rgba(74,46,34,0.12)" }: { y: number; rug?: { x: number; w: number; color: string }; tone?: string }) {
  return (
    <g data-surface="floor" data-plane>
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M${i * 110 + 40} ${y + 30} l-30 ${900 - y}`} stroke={tone} strokeWidth={2} />
      ))}
      {rug && (
        <g data-surface="rug" opacity={0.55}>
          <rect x={rug.x} y={y + 120} width={rug.w} height={900 - y - 120} fill={rug.color} />
          <rect x={rug.x + 12} y={y + 132} width={rug.w - 24} height={900 - y - 132} fill="none" stroke="#E9C46A" strokeWidth={3} />
        </g>
      )}
    </g>
  );
}

/** A small framed photo or certificate. */
function Frame({ x, y, w = 70, h = 54, fill = "#E9D3B0" }: { x: number; y: number; w?: number; h?: number; fill?: string }) {
  return (
    <g data-surface="frame">
      <rect x={x} y={y} width={w} height={h} fill="#4A2E22" />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} fill={fill} />
      <path d={`M${x + 10} ${y + h - 12} l${w * 0.3} -${h * 0.35} l${w * 0.2} ${h * 0.2} l${w * 0.18} -${h * 0.12} l${w * 0.16} ${h * 0.27}`} stroke="#8C9A8A" strokeWidth={2} fill="none" />
    </g>
  );
}

/* ------------------------------------------------------------------ 美宜佳 store motifs */

const PRODUCT_TONES = ["#D9534F", "#F2C14E", "#4E8AC4", "#5FA36A", "#E98AA8", "#F08A3C", "#8E6BB8", "#E9E1D2"];

/** A far back aisle: two shelf units stocked with small colourful packs. */
function BackAisle({ x, y, w = 300, rows = 4 }: { x: number; y: number; w?: number; rows?: number }) {
  return (
    <g data-surface="goodsShelf">
      <rect x={x} y={y} width={w} height={rows * 52 + 14} fill="#EDE7DC" />
      {Array.from({ length: rows }, (_, r) => (
        <g key={r}>
          <rect x={x} y={y + 50 + r * 52} width={w} height={6} fill="#BFB6A8" />
          <rect x={x} y={y + 56 + r * 52} width={w} height={4} fill="#E2B04B" opacity={0.7} />
          {Array.from({ length: Math.floor(w / 22) }, (_, i) => (
            <rect key={i} x={x + 4 + i * 22} y={y + 18 + r * 52 + ((i * 7 + r * 3) % 9)} width={16} height={32 - ((i * 7 + r * 3) % 9)} fill={PRODUCT_TONES[(i + r * 3) % PRODUCT_TONES.length]} opacity={0.78} />
          ))}
        </g>
      ))}
      <rect x={x} y={y} width={w} height={rows * 52 + 14} fill="none" stroke="#BFB6A8" strokeWidth={3} />
    </g>
  );
}

/** Glass-door drinks fridges, three doors. ~270×300. */
function Fridges({ x, y, doors = 3 }: { x: number; y: number; doors?: number }) {
  return (
    <g data-surface="fridge">
      <rect x={x} y={y} width={doors * 90} height={300} fill="#D8DEE2" />
      <rect x={x} y={y} width={doors * 90} height={22} fill="#2F6FA8" />
      <text x={x + (doors * 90) / 2} y={y + 17} textAnchor="middle" fontSize={15} fontWeight={700} fill="#FFFFFF" fontFamily={ZH}>冷藏饮品</text>
      {Array.from({ length: doors }, (_, d) => (
        <g key={d}>
          <rect x={x + 6 + d * 90} y={y + 28} width={78} height={264} fill="#BFD8E6" opacity={0.85} />
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <rect x={x + 6 + d * 90} y={y + 90 + r * 64} width={78} height={3} fill="#9AAAB4" />
              {[0, 1, 2, 3].map((b) => (
                <rect key={b} x={x + 12 + d * 90 + b * 18} y={y + 58 + r * 64} width={12} height={32} rx={3} fill={PRODUCT_TONES[(d * 5 + r * 2 + b) % PRODUCT_TONES.length]} opacity={0.75} />
              ))}
            </g>
          ))}
          <rect x={x + 76 + d * 90} y={y + 130} width={4} height={60} fill="#7E8C96" />
          <path d={`M${x + 14 + d * 90} ${y + 40} l30 120`} stroke="#FFFFFF" strokeWidth={6} opacity={0.35} />
        </g>
      ))}
    </g>
  );
}

/** A hanging promo board on two wires (still). */
function PromoBoard({ x, y, text, sub, w = 200, tone = "#E2553A" }: { x: number; y: number; text: string; sub?: string; w?: number; tone?: string }) {
  return (
    <g data-surface="poster">
      <path d={`M${x + 20} 0 V${y} M${x + w - 20} 0 V${y}`} stroke="#9A948A" strokeWidth={2} />
      <rect x={x} y={y} width={w} height={sub ? 70 : 50} fill={tone} />
      <rect x={x + 5} y={y + 5} width={w - 10} height={(sub ? 70 : 50) - 10} fill="none" stroke="#FFF3D6" strokeWidth={2} />
      <text x={x + w / 2} y={y + 33} textAnchor="middle" fontSize={24} fontWeight={800} fill="#FFFFFF" fontFamily={ZH}>{text}</text>
      {sub && <text x={x + w / 2} y={y + 58} textAnchor="middle" fontSize={15} fill="#FFF3D6" fontFamily={ZH}>{sub}</text>}
    </g>
  );
}

/** A coffee machine and a cup stack on a little counter. ~150×200. */
function CoffeeCorner({ x, y }: { x: number; y: number }) {
  return (
    <g data-surface="counter" transform={`translate(${x} ${y})`}>
      <rect x={0} y={140} width={150} height={60} fill="#C9B9A0" />
      <rect x={0} y={136} width={150} height={8} fill="#8C7A62" />
      <rect x={14} y={30} width={70} height={106} rx={6} fill="#3A3A40" />
      <rect x={24} y={44} width={50} height={26} fill="#7FB6D6" opacity={0.8} />
      <rect x={38} y={96} width={22} height={14} fill="#1E1E22" />
      <rect x={40} y={112} width={18} height={20} fill="#F6F1E7" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={104} y={124 - i * 10} width={26} height={10} fill={i % 2 ? "#E9E1D2" : "#F6F1E7"} stroke="#BFB6A8" strokeWidth={1} />
      ))}
      <text x={75} y={20} textAnchor="middle" fontSize={16} fontWeight={700} fill="#6A3E28" fontFamily={ZH}>现磨咖啡</text>
    </g>
  );
}

/** Pale checked floor tiles. */
function StoreFloor({ y }: { y: number }) {
  return (
    <g data-surface="floor" data-plane opacity={0.5}>
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${i * 150 - 100} 900 L${800 + (i * 150 - 900) * 0.45} ${y}`} stroke="#CFC7BA" strokeWidth={2} />
      ))}
      {[0.2, 0.45, 0.75].map((k) => (
        <path key={k} d={`M0 ${y + (900 - y) * k} H1600`} stroke="#CFC7BA" strokeWidth={2} />
      ))}
    </g>
  );
}

/* ------------------------------------------------------------------ 广州菜市场 motifs */

/** Festoon string lights between two points (still). */
function StringLights({ x1, x2, y, sag = 40 }: { x1: number; x2: number; y: number; sag?: number }) {
  const n = Math.floor((x2 - x1) / 70);
  return (
    <g data-surface="stringLights">
      <path d={`M${x1} ${y} Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`} stroke="#3A2A24" strokeWidth={2} fill="none" />
      {Array.from({ length: n + 1 }, (_, i) => {
        const t = i / n;
        const bx = x1 + (x2 - x1) * t;
        const by = y + sag * 2 * 2 * t * (1 - t);
        return (
          <g key={i}>
            <circle cx={bx} cy={by + 12} r={14} fill="#FFE7B0" opacity={0.16} />
            <circle cx={bx} cy={by + 10} r={6} fill="#FFD27A" />
          </g>
        );
      })}
    </g>
  );
}

/** Stacked wooden produce crates. ~180×120. */
function Crates({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const crate = (cx: number, cy: number, fill: string) => (
    <g key={`${cx}-${cy}`}>
      <rect x={cx} y={cy} width={86} height={56} fill="#B98A5E" />
      {[10, 26, 42].map((dy) => (
        <rect key={dy} x={cx} y={cy + dy} width={86} height={6} fill="#8C6038" />
      ))}
      <ellipse cx={cx + 43} cy={cy + 2} rx={38} ry={10} fill={fill} />
    </g>
  );
  return (
    <g data-surface="crate" transform={`translate(${x} ${y}) scale(${s})`}>
      {crate(0, 60, "#E98A3C")}
      {crate(90, 60, "#5FA36A")}
      {crate(45, 0, "#D9534F")}
    </g>
  );
}

/** Woven baskets on the floor. ~200×60. */
function Baskets({ x, y }: { x: number; y: number }) {
  return (
    <g data-surface="basket" transform={`translate(${x} ${y})`}>
      {[0, 70, 140].map((dx, i) => (
        <g key={dx}>
          <path d={`M${dx} 10 h60 l-8 46 h-44 z`} fill="#C99A6E" />
          {[18, 30, 42].map((dy) => (
            <path key={dy} d={`M${dx + 3 + dy * 0.1} ${dy} h${54 - dy * 0.2}`} stroke="#8C6038" strokeWidth={2} />
          ))}
          <ellipse cx={dx + 30} cy={10} rx={30} ry={8} fill={["#5FA36A", "#F2C14E", "#B8432F"][i]} />
        </g>
      ))}
    </g>
  );
}

/** Scalloped awning valance. */
function Valance({ x, y, w, a = "#C0392B", b = "#F6EBD8" }: { x: number; y: number; w: number; a?: string; b?: string }) {
  const n = Math.floor(w / 50);
  return (
    <g data-surface="awning">
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={`M${x + i * 50} ${y} h50 v20 q-25 22 -50 0 z`} fill={i % 2 ? b : a} />
      ))}
    </g>
  );
}

/** A vertical shop banner hanging from the beam (still). */
function HangingBanner({ x, y, text, tone = "#B8432F" }: { x: number; y: number; text: string; tone?: string }) {
  return (
    <g data-surface="banner">
      <path d={`M${x + 22} 0 V${y}`} stroke="#3A2A24" strokeWidth={2} />
      <rect x={x} y={y} width={44} height={text.length * 40 + 16} fill={tone} />
      {[...text].map((ch, i) => (
        <text key={i} x={x + 22} y={y + 38 + i * 40} textAnchor="middle" fontSize={26} fontWeight={800} fill="#FFF3D6" fontFamily={ZH}>{ch}</text>
      ))}
    </g>
  );
}

/** A wall fan in a cage (still). */
function WallFan({ x, y }: { x: number; y: number }) {
  return (
    <g data-surface="fan">
      <rect x={x - 6} y={y + 30} width={12} height={40} fill="#6E6A64" />
      <circle cx={x} cy={y} r={34} fill="#E4E1DA" stroke="#8E8A84" strokeWidth={3} />
      {[0, 120, 240].map((a) => (
        <ellipse key={a} cx={x} cy={y - 16} rx={8} ry={16} fill="#BFD8E6" transform={`rotate(${a} ${x} ${y})`} />
      ))}
      <circle cx={x} cy={y} r={6} fill="#6E6A64" />
    </g>
  );
}

/* ------------------------------------------------------------------ placements */

/** Bounding boxes (SVG units) of each placed motif, for the clear-of-slots check. */
export interface BackdropItem {
  box: { x: number; y: number; w: number; h: number };
  node: ReactNode;
}

const item = (x: number, y: number, w: number, h: number, node: ReactNode): BackdropItem => ({ box: { x, y, w, h }, node });

// Placements sit in the wall space the props leave free: around the NPC's head (x ≈ 1000–1130 and
// 1340–1600) and in the gaps between signs. The scene is cropped top and bottom on wide screens, so
// nothing important goes above y ≈ 60.
const BACKDROPS: Partial<Record<BackgroundId, BackdropItem[]>> = {
  /* ── 海底捞 ── */
  entrance_facade: [
    item(1340, 150, 260, 150, <TeaShelf x={1340} y={150} />),
    item(1490, 380, 90, 230, <Bamboo x={1535} y={610} />),
    item(985, 330, 50, 70, <Sconce x={1010} y={340} />),
  ],
  reception_desk: [
    item(630, 160, 44, 200, <Couplet x={630} y={160} left="宾至如归" />),
    item(1362, 112, 216, 146, <InkPainting x={1370} y={120} w={200} h={130} />),
    item(1340, 300, 260, 150, <TeaShelf x={1340} y={300} />),
  ],
  waiting_area: [
    item(880, 150, 44, 200, <Couplet x={880} y={150} left="欢迎光临" />),
    item(1362, 142, 216, 146, <InkPainting x={1370} y={150} w={200} h={130} />),
    item(1420, 340, 70, 54, <Frame x={1420} y={340} />),
    item(1490, 400, 90, 230, <Bamboo x={1535} y={630} />),
  ],
  dining_booth: [
    item(1340, 130, 260, 150, <TeaShelf x={1340} y={130} />),
    item(965, 150, 50, 70, <Sconce x={990} y={160} />),
    item(620, 70, 100, 110, <Pendant x={670} y={60} cord={60} />),
  ],
  sauce_bar: [
    item(932, 142, 216, 146, <InkPainting x={940} y={150} w={200} h={130} />),
    item(1340, 130, 260, 150, <TeaShelf x={1340} y={130} />),
  ],
  noodle_stage: [
    item(900, 150, 154, 110, <Couplet x={900} y={150} gap={110} left="面香" right="味浓" />),
    item(1490, 380, 90, 230, <Bamboo x={1535} y={610} />),
    item(1362, 142, 216, 146, <InkPainting x={1370} y={150} w={200} h={130} />),
  ],
  checkout_counter: [
    item(760, 263, 216, 130, <InkPainting x={768} y={268} w={200} h={120} />),
    item(1490, 400, 90, 230, <Bamboo x={1535} y={630} />),
    item(990, 170, 50, 70, <Sconce x={1015} y={180} />),
  ],

  /* ── 美宜佳 ── */
  myj_storefront: [
    item(1180, 120, 200, 70, <PromoBoard x={1180} y={120} text="早餐组合" sub="包子 + 豆浆" />),
    item(1490, 400, 90, 230, <Bamboo x={1535} y={630} />),
  ],
  myj_drinks: [
    item(1330, 150, 270, 300, <Fridges x={1330} y={150} />),
    item(1090, 100, 200, 70, <PromoBoard x={1090} y={100} text="第二件半价" sub="指定饮品" />),
  ],
  myj_snacks: [
    item(1090, 100, 200, 70, <PromoBoard x={1090} y={100} text="新品上架" sub="休闲零食" tone="#4E8AC4" />),
    item(1330, 200, 260, 222, <BackAisle x={1330} y={200} w={260} />),
  ],
  myj_instant: [
    item(1340, 110, 150, 200, <CoffeeCorner x={1340} y={110} />),
    item(1330, 330, 260, 222, <BackAisle x={1330} y={330} w={260} rows={3} />),
  ],
  myj_daily: [
    item(1330, 200, 260, 222, <BackAisle x={1330} y={200} w={260} />),
    item(1090, 100, 200, 50, <PromoBoard x={1090} y={100} text="生活好物" tone="#5FA36A" />),
  ],
  myj_promo: [
    item(1330, 200, 260, 222, <BackAisle x={1330} y={200} w={260} />),
    item(1090, 100, 200, 70, <PromoBoard x={1090} y={100} text="会员日" sub="积分翻倍" tone="#8E6BB8" />),
  ],
  myj_cashier: [
    item(1090, 100, 200, 70, <PromoBoard x={1090} y={100} text="会员积分" sub="扫码入会" tone="#4E8AC4" />),
    item(1330, 200, 260, 222, <BackAisle x={1330} y={200} w={260} />),
  ],
  myj_parcel: [
    item(1330, 200, 260, 222, <BackAisle x={1330} y={200} w={260} />),
    item(1090, 100, 200, 50, <PromoBoard x={1090} y={100} text="快递代收" tone="#F08A3C" />),
  ],

  /* ── 广州菜市场 ── */
  gzm_entrance: [
    item(1020, 50, 560, 100, <StringLights x1={1020} x2={1580} y={50} />),
    item(1420, 560, 180, 120, <Crates x={1420} y={560} />),
  ],
  gzm_veg: [
    item(1020, 50, 560, 100, <StringLights x1={1020} x2={1580} y={50} />),
    item(1010, 210, 44, 200, <HangingBanner x={1010} y={210} text="新鲜蔬菜" tone="#4E7A3A" />),
    item(1420, 560, 180, 120, <Crates x={1420} y={560} />),
    item(1460, 90, 70, 110, <WallFan x={1495} y={130} />),
  ],
  gzm_fruit: [
    item(1020, 50, 560, 100, <StringLights x1={1020} x2={1580} y={50} />),
    item(1010, 210, 44, 200, <HangingBanner x={1010} y={210} text="当季水果" tone="#E98A3C" />),
    item(1420, 560, 180, 120, <Crates x={1420} y={560} />),
  ],
  gzm_meat: [
    item(1020, 50, 560, 100, <StringLights x1={1020} x2={1580} y={50} />),
    item(1010, 210, 44, 200, <HangingBanner x={1010} y={210} text="新鲜猪肉" />),
    item(1460, 90, 70, 110, <WallFan x={1495} y={130} />),
  ],
  gzm_seafood: [
    item(1020, 50, 560, 100, <StringLights x1={1020} x2={1580} y={50} />),
    item(1010, 210, 44, 200, <HangingBanner x={1010} y={210} text="生猛海鲜" tone="#2F6FA8" />),
    item(1460, 90, 70, 110, <WallFan x={1495} y={130} />),
  ],
  gzm_tofu: [
    item(1020, 50, 560, 100, <StringLights x1={1020} x2={1580} y={50} />),
    item(1010, 210, 44, 200, <HangingBanner x={1010} y={210} text="手工豆腐" tone="#8C6038" />),
    item(1400, 620, 200, 60, <Baskets x={1400} y={620} />),
  ],
  gzm_dry: [
    item(1020, 50, 560, 100, <StringLights x1={1020} x2={1580} y={50} />),
    item(1010, 210, 44, 200, <HangingBanner x={1010} y={210} text="南北干货" tone="#8C6038" />),
    item(1400, 620, 200, 60, <Baskets x={1400} y={620} />),
  ],
  gzm_deli: [
    item(1020, 50, 560, 100, <StringLights x1={1020} x2={1580} y={50} />),
    item(1010, 210, 44, 200, <HangingBanner x={1010} y={210} text="广式烧腊" />),
    item(1460, 90, 70, 110, <WallFan x={1495} y={130} />),
  ],
  gzm_scale: [
    item(1020, 50, 560, 100, <StringLights x1={1020} x2={1580} y={50} />),
    item(1010, 210, 44, 200, <HangingBanner x={1010} y={210} text="公平秤" tone="#2F6FA8" />),
  ],
  gzm_pay: [
    item(1020, 50, 560, 100, <StringLights x1={1020} x2={1580} y={50} />),
    item(1010, 210, 44, 200, <HangingBanner x={1010} y={210} text="扫码付款" tone="#4E7A3A" />),
    item(1400, 620, 200, 60, <Baskets x={1400} y={620} />),
  ],
};

/** Placements for one background (exported for the clear-of-slots test). */
export function backdropItems(id: BackgroundId): BackdropItem[] {
  return BACKDROPS[id] ?? [];
}

/** The set dressing for one background, drawn in the back layer. */
export function Backdrop({ id }: { id: BackgroundId }) {
  const items = BACKDROPS[id];
  if (!items) return null;
  return (
    <g aria-hidden pointerEvents="none" data-layer="backdrop">
      {items.map((it, i) => (
        <g key={i}>{it.node}</g>
      ))}
    </g>
  );
}

/* Exported for scenes that want a single motif. */
export { Bamboo, Couplet, Crates, FloorDetail, Frieze, InkPainting, Pendant, StoreFloor, TeaShelf, Valance };
