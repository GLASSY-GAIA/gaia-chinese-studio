/*
 * 广州菜市场 art (vector, 1600×900, same frame as the other scenes): market goods in a 100×100 box,
 * with a red 元/斤 price card and a 当季 flag, and the seven stallholders (400×640 local box, waist at
 * the bottom edge) whose mouths follow the live voice. Everything is drawn in code; text is plain SVG.
 * The zone layers (stalls, canopy, aisle, foreground) live in ./GuangzhouMarketScenes.tsx.
 */
import type { ReactNode } from "react";
import { productByIcon, seasonOf, type MarketProduct } from "@/data/stories/guangzhou/zones";
import { useNpcVoice } from "@/lib/story/ttsEngine";
import { BodyShade, Face, HairShine, BackHair, Head, MoodAccent, Pose, RimGlow, Stitch, type FigureProp } from "./Figure";
import { HairBack, HairFront, isGaiaHairStyle, type GaiaHairStyle } from "./HairStyles";
import type { NpcId } from "@/types/story";
import type { NpcMood } from "./NpcCharacter";

const INK = "#4A3428";
const WHITE = "#FFFFFF";
const RED = "#C8442E";
const GOLD = "#F6D57A";
const ZH = "'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif";

/* ------------------------------------------------------------------ helpers (100×100 box) */

const shadow = (rx = 34) => <ellipse cx={50} cy={96} rx={rx} ry={3.5} fill="rgba(55,52,58,0.18)" />;

/** A heap of round things (fruit, dates, garlic…), back to front. */
function Pile({ color, shade, r = 9, n = 9, hi = true, spread = 30 }: { color: string; shade: string; r?: number; n?: number; hi?: boolean; spread?: number }) {
  const pts: Array<[number, number]> = [];
  const rows = Math.max(2, Math.round(Math.sqrt(n)));
  let k = 0;
  for (let row = 0; row < rows && k < n; row++) {
    const count = Math.max(1, Math.round((n / rows) * (1 + (rows - 1 - row) * 0.25)));
    for (let i = 0; i < count && k < n; i++, k++) {
      const w = spread * (1 - row * 0.22);
      const x = 50 - w + (count === 1 ? w : (2 * w * i) / (count - 1));
      pts.push([x, 92 - r - row * r * 1.5 - ((i * 7) % 3)]);
    }
  }
  return (
    <g>
      {shadow(spread + r)}
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={color} />
          <path d={`M${x - r * 0.7} ${y + r * 0.3} a${r} ${r} 0 0 0 ${r * 1.4} 0`} fill={shade} opacity={0.55} />
          {hi && <circle cx={x - r * 0.35} cy={y - r * 0.4} r={r * 0.25} fill={WHITE} opacity={0.45} />}
        </g>
      ))}
    </g>
  );
}

/** A bunch of leafy greens laid in a crate. */
function Greens({ leaf, stem, n = 5, round = false }: { leaf: string; stem: string; n?: number; round?: boolean }) {
  return (
    <g>
      {shadow(40)}
      {Array.from({ length: n }, (_, i) => {
        const x = 18 + (i * 64) / Math.max(1, n - 1);
        return round ? (
          <g key={i}>
            <ellipse cx={x} cy={74} rx={16} ry={18} fill={leaf} />
            <path d={`M${x - 10} 70 q10 -14 20 0`} stroke={stem} strokeWidth={3} fill="none" />
            <ellipse cx={x} cy={80} rx={10} ry={9} fill={stem} opacity={0.6} />
          </g>
        ) : (
          <g key={i}>
            <path d={`M${x - 2} 94 L${x - 4} 58`} stroke={stem} strokeWidth={5} strokeLinecap="round" />
            <path d={`M${x - 4} 60 q-16 -18 -4 -38 q14 12 6 38z`} fill={leaf} />
            <path d={`M${x - 2} 66 q14 -14 10 -34 q-12 12 -10 34z`} fill={leaf} opacity={0.85} />
            {i % 2 === 0 && <circle cx={x - 6} cy={28} r={3} fill="#F2CE3C" />}
          </g>
        );
      })}
    </g>
  );
}

function Fish({ body, belly, spots = false, s = 1, y = 70 }: { body: string; belly: string; spots?: boolean; s?: number; y?: number }) {
  return (
    <g transform={`translate(50 ${y}) scale(${s}) translate(-50 -70)`}>
      <path d="M12 70 q30 -26 62 -4 l16 -12 v32 l-16 -12 q-32 22 -62 -4z" fill={body} />
      <path d="M14 72 q30 16 60 -4 q-30 8 -60 4z" fill={belly} />
      <circle cx={24} cy={66} r={3.4} fill={WHITE} />
      <circle cx={24} cy={66} r={1.8} fill={INK} />
      <path d="M38 58 q6 12 0 24" stroke={belly} strokeWidth={2} fill="none" opacity={0.7} />
      {spots && [44, 54, 62, 50, 58].map((x, i) => <circle key={i} cx={x} cy={62 + (i % 3) * 5} r={2.2} fill="#6B3B2A" opacity={0.7} />)}
    </g>
  );
}

/** A whole fish in flat cartoon style, facing left: two-tone body, fins, gill, a bright eye. */
function SeaFish({ back, side, belly, fin, line, spots, deep = false, round = false, scales = false }: { back: string; side: string; belly: string; fin: string; line: string; spots?: string; deep?: boolean; round?: boolean; scales?: boolean }) {
  return (
    <g>
      {shadow(38)}
      <g transform={`translate(0 ${deep ? -6 : 0}) translate(50 68) scale(1 ${deep ? 1.25 : 1}) translate(-50 -68)`} strokeLinejoin="round">
        {/* tail */}
        {round ? (
          <path d="M76 64 q16 -12 18 4 q-2 16 -18 4z" fill={fin} stroke={line} strokeWidth={1.5} />
        ) : (
          <path d="M76 66 L94 52 q-4 14 0 30 L76 70z" fill={fin} stroke={line} strokeWidth={1.5} />
        )}
        {/* dorsal and belly fins */}
        <path d="M32 55 L36 42 L42 47 L47 40 L52 46 L57 41 L62 49 L68 57z" fill={fin} stroke={line} strokeWidth={1.5} />
        <path d="M52 80 L58 89 L64 79z M66 76 L72 84 L74 74z" fill={fin} stroke={line} strokeWidth={1.2} />
        {/* body: back, side and belly bands */}
        <path d="M8 67 C14 53 38 48 58 52 C68 54 74 58 78 64 L78 70 C72 76 62 80 50 81 C30 82 14 78 8 67z" fill={side} stroke={line} strokeWidth={1.8} />
        <path d="M11 61 C22 51 46 48 62 53 C70 56 75 60 78 64 C62 58 40 56 11 61z" fill={back} />
        <path d="M10 70 C24 80 52 83 76 70 C58 75 30 76 10 70z" fill={belly} />
        <path d="M22 68 C40 70 58 69 76 66" stroke={line} strokeWidth={1} fill="none" opacity={0.45} />
        {scales &&
          [30, 40, 50, 60].map((x) => [62, 70].map((y) => <path key={`${x}-${y}`} d={`M${x} ${y} q4 3 0 6`} stroke={line} strokeWidth={0.9} fill="none" opacity={0.4} />))}
        {spots && [[36, 60], [46, 58], [56, 60], [64, 63], [42, 66], [52, 67], [60, 70], [34, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.8} fill={spots} opacity={0.75} />)}
        {/* gill, pectoral fin, mouth, eye */}
        <path d="M25 57 q-6 10 0 21" stroke={line} strokeWidth={1.6} fill="none" />
        <path d="M31 69 q9 -3 13 5 q-8 3 -13 -5z" fill={fin} stroke={line} strokeWidth={1.1} />
        <path d="M8 67 l5 1" stroke={line} strokeWidth={1.4} />
        <circle cx={17} cy={62} r={4.4} fill={WHITE} stroke={line} strokeWidth={1} />
        <circle cx={17.4} cy={62.4} r={2.6} fill="#1E1A18" />
        <circle cx={16.4} cy={61.2} r={0.9} fill={WHITE} />
      </g>
    </g>
  );
}

/** One live shrimp, curled, head to the right (about 44×30). */
function Shrimp() {
  return (
    <g strokeLinejoin="round">
      <path d="M35 8 q8 -4 12 -12 M35 9 q9 0 14 -6" stroke="#7F98A3" strokeWidth={1} fill="none" />
      <path d="M30 6 C18 0 4 8 4 20 C4 28 10 32 16 32 L18 26 C13 26 10 23 11 19 C12 13 20 11 28 15z" fill="#B7CAD2" stroke="#6F8C98" strokeWidth={1.4} />
      {[[10, 12, 16, 16], [7, 19, 13, 20], [8, 26, 13, 24], [17, 8, 20, 13]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} L${c} ${d}`} stroke="#7F98A3" strokeWidth={1.1} />)}
      <ellipse cx={30} cy={11} rx={7.5} ry={5.6} fill="#C5D6DC" stroke="#6F8C98" strokeWidth={1.4} />
      <path d="M16 32 l-7 4 l3 -9z" fill="#D98C7A" stroke="#B86A58" strokeWidth={1} />
      <circle cx={34} cy={9} r={1.7} fill="#1E1A18" />
    </g>
  );
}

/** A 花甲 clam: a fan-shaped shell with zigzag markings; `open` shows the orange meat. */
function Clam({ x, y, k = 1, color, open = false }: { x: number; y: number; k?: number; color: string; open?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {open && <path d="M-10 -2 q10 -12 20 0z" fill="#F2A65A" stroke="#C97A3A" strokeWidth={1} />}
      <path d="M-11 0 q0 -14 11 -14 q11 0 11 14 q-11 5 -22 0z" fill={color} stroke="#7E6A48" strokeWidth={1.3} />
      <path d="M-7 -4 l3 -3 l3 3 l3 -3 l3 3 l3 -3" stroke="#6B4E32" strokeWidth={1.2} fill="none" opacity={0.75} />
      <path d="M-8 -9 l3 -2 l3 2 l3 -2 l3 2" stroke="#6B4E32" strokeWidth={1} fill="none" opacity={0.6} />
      <path d="M-5 0 q0 -6 5 -10 M5 0 q0 -6 -5 -10" stroke="#FFFFFF" strokeWidth={1} fill="none" opacity={0.35} />
    </g>
  );
}

function Bottle({ body, cap, label, text }: { body: string; cap: string; label: string; text: string }) {
  return (
    <g>
      {shadow(18)}
      <rect x={44} y={14} width={12} height={10} rx={2} fill={cap} />
      <path d="M44 24 q-12 8 -12 22 V92 q0 4 4 4 h28 q4 0 4 -4 V46 q0 -14 -12 -22z" fill={body} />
      <rect x={32} y={54} width={36} height={24} fill={label} />
      <text x={50} y={71} textAnchor="middle" fontSize={11} fontWeight={800} fill={INK} fontFamily={ZH}>
        {text}
      </text>
    </g>
  );
}

function Pack({ color, text, sub = WHITE }: { color: string; text: string; sub?: string }) {
  return (
    <g>
      {shadow(26)}
      <path d="M24 30 h52 l4 64 h-60z" fill={color} />
      <path d="M24 30 h52 l-2 -8 h-48z" fill={sub} opacity={0.7} />
      <text x={50} y={68} textAnchor="middle" fontSize={15} fontWeight={800} fill={WHITE} fontFamily={ZH}>
        {text}
      </text>
    </g>
  );
}

function Board({ title, lines, color = RED, fg = WHITE }: { title: string; lines: string[]; color?: string; fg?: string }) {
  return (
    <g>
      <rect x={6} y={6} width={88} height={86} rx={3} fill="#FFF9EC" stroke="#B9A991" strokeWidth={2} />
      <rect x={6} y={6} width={88} height={22} rx={3} fill={color} />
      <text x={50} y={22} textAnchor="middle" fontSize={13} fontWeight={800} fill={fg} fontFamily={ZH}>
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={i} x={50} y={44 + i * 15} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={INK} fontFamily={ZH}>
          {l}
        </text>
      ))}
    </g>
  );
}

function Slab({ meat, fat, bone = false, stripes = 0 }: { meat: string; fat: string; bone?: boolean; stripes?: number }) {
  return (
    <g>
      {shadow(36)}
      <path d="M14 92 q-4 -30 18 -40 q24 -10 50 2 q12 10 6 38z" fill={meat} />
      <path d="M14 92 q-2 -16 8 -26 q30 10 66 4 q4 10 0 22z" fill={fat} opacity={0.9} />
      {Array.from({ length: stripes }, (_, i) => <path key={i} d={`M18 ${62 + i * 9} q34 6 66 -2`} stroke={fat} strokeWidth={3} fill="none" />)}
      {bone && [30, 48, 66].map((x) => <rect key={x} x={x} y={50} width={7} height={40} rx={3} fill="#F4EBDD" />)}
    </g>
  );
}

function Hanging({ body, glaze, n = 1, kind = "duck" }: { body: string; glaze: string; n?: number; kind?: "duck" | "strip" | "chicken" }) {
  const xs = n === 1 ? [50] : n === 2 ? [32, 68] : [22, 50, 78];
  return (
    <g>
      <rect x={4} y={4} width={92} height={4} fill="#8C939A" />
      {xs.map((x, i) => (
        <g key={i}>
          <path d={`M${x} 8 v10`} stroke="#8C939A" strokeWidth={2} />
          {kind === "duck" ? (
            <g>
              <path d={`M${x - 3} 18 q-3 8 0 14`} stroke={body} strokeWidth={4} fill="none" />
              <path d={`M${x} 30 q-16 6 -14 30 q2 26 14 34 q12 -8 14 -34 q2 -24 -14 -30z`} fill={body} />
              <path d={`M${x - 6} 44 q4 30 6 46`} stroke={glaze} strokeWidth={3} fill="none" opacity={0.7} />
            </g>
          ) : kind === "chicken" ? (
            <path d={`M${x} 22 q-14 8 -12 30 q2 24 12 34 q10 -10 12 -34 q2 -22 -12 -30z`} fill={body} />
          ) : (
            <g>
              <rect x={x - 6} y={18} width={12} height={62} rx={5} fill={body} />
              <path d={`M${x - 6} 26 h12 M${x - 6} 44 h12 M${x - 6} 62 h12`} stroke={glaze} strokeWidth={3} />
            </g>
          )}
        </g>
      ))}
    </g>
  );
}

function Plate({ children, color = WHITE }: { children: ReactNode; color?: string }) {
  return (
    <g>
      {shadow(40)}
      <ellipse cx={50} cy={84} rx={42} ry={10} fill={color} stroke="#D7DCE0" strokeWidth={2} />
      {children}
    </g>
  );
}

/* ------------------------------------------------------------------ the catalogue's drawings */

const PRODUCT: Record<string, () => ReactNode> = {
  // entrance
  sign: () => null,
  hours: () => <Board title="营业时间" lines={["06:00–19:00", "每日营业", "(示例)"]} />,
  map: () => (
    <g>
      <Board title="导览图" lines={[]} color="#3F7F5F" />
      {[
        [14, 34, "#9BC47A", "菜"],
        [38, 34, "#F2A341", "果"],
        [62, 34, "#D9776A", "肉"],
        [14, 58, "#7FB4D6", "鱼"],
        [38, 58, "#F1E6C8", "豆"],
        [62, 58, "#C29B6A", "干"],
        [38, 76, "#E3B04B", "熟"],
      ].map(([x, y, c, t], i) => (
        <g key={i}>
          <rect x={x as number} y={y as number} width={22} height={16} fill={c as string} stroke={INK} strokeWidth={1} />
          <text x={(x as number) + 11} y={(y as number) + 12} textAnchor="middle" fontSize={10} fontWeight={800} fill={INK} fontFamily={ZH}>
            {t}
          </text>
        </g>
      ))}
      <circle cx={24} cy={84} r={4} fill={RED} />
    </g>
  ),
  cheung_fun: () => (
    <Plate>
      {[30, 50, 70].map((x) => <rect key={x} x={x - 9} y={66} width={18} height={16} rx={7} fill="#F7F1E4" stroke="#E2D6C3" strokeWidth={1.5} />)}
      <path d="M22 80 q28 6 56 0" stroke="#8A5A2B" strokeWidth={3} fill="none" opacity={0.7} />
    </Plate>
  ),
  youtiao: () => (
    <Plate>
      {[0, 1].map((i) => <rect key={i} x={20 + i * 6} y={62 + i * 8} width={56} height={11} rx={5.5} fill="#E0A04A" stroke="#B9782E" strokeWidth={1.5} />)}
    </Plate>
  ),
  congee: () => (
    <g>
      {shadow(28)}
      <path d="M22 62 h56 q-2 30 -28 30 q-26 0 -28 -30z" fill="#F4EEE4" stroke="#C7B9A4" strokeWidth={2} />
      <ellipse cx={50} cy={62} rx={28} ry={6} fill="#FBF8F1" />
      <path d="M40 50 q-6 -8 0 -16 M52 48 q-6 -8 0 -16" stroke={WHITE} strokeWidth={3} fill="none" opacity={0.7} />
    </g>
  ),
  trolley: () => (
    <g>
      {shadow(26)}
      <rect x={30} y={30} width={40} height={52} rx={6} fill="#C8442E" />
      <path d="M30 44 h40 M30 58 h40" stroke="#A53624" strokeWidth={2} />
      <path d="M70 30 l8 -18" stroke="#5A6470" strokeWidth={4} strokeLinecap="round" />
      <circle cx={38} cy={88} r={7} fill="#3A3A3A" />
      <circle cx={64} cy={88} r={7} fill="#3A3A3A" />
    </g>
  ),
  // vegetables
  choy_sum: () => <Greens leaf="#4E9A45" stem="#9CCB6A" n={6} />,
  lettuce: () => <Greens leaf="#9ACD5C" stem="#D3EBA5" n={3} round />,
  napa: () => (
    <g>
      {shadow(36)}
      {[30, 54, 74].map((x, i) => (
        <g key={i} transform={`rotate(${-12 + i * 10} ${x} 80)`}>
          <ellipse cx={x} cy={66} rx={13} ry={28} fill="#F2F4DC" />
          <path d={`M${x - 12} 52 q12 -30 24 0 q-6 10 -12 6 q-6 4 -12 -6z`} fill="#A8D26B" />
        </g>
      ))}
    </g>
  ),
  water_spinach: () => <Greens leaf="#3F8C3A" stem="#B8D98C" n={7} />,
  winter_melon: () => (
    <g>
      {shadow(40)}
      <ellipse cx={50} cy={70} rx={40} ry={22} fill="#2F6B43" />
      <ellipse cx={50} cy={66} rx={34} ry={13} fill="#5D9A6B" opacity={0.5} />
      <path d="M86 74 a40 22 0 0 1 -20 16 v-30 a 14 22 0 0 1 20 14z" fill="#F4F1DD" />
      <circle cx={78} cy={74} r={2} fill="#E4DCC0" />
    </g>
  ),
  bitter_melon: () => (
    <g>
      {shadow(34)}
      {[0, 1].map((i) => (
        <g key={i} transform={`rotate(${-8 + i * 14} 50 ${70 + i * 8})`}>
          <ellipse cx={50} cy={64 + i * 14} rx={36} ry={10} fill="#7DBB4F" />
          {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={20 + k * 8} cy={62 + i * 14 + (k % 2) * 3} r={2.4} fill="#A6D774" />)}
        </g>
      ))}
    </g>
  ),
  lotus_root: () => (
    <g>
      {shadow(38)}
      {[0, 1, 2].map((i) => <ellipse key={i} cx={22 + i * 26} cy={74 - (i % 2) * 6} rx={14} ry={16} fill="#D8B98C" stroke="#B9976A" strokeWidth={2} />)}
      <circle cx={74} cy={74} r={12} fill="#F1E3C6" />
      {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={74 + 6 * Math.cos(k)} cy={74 + 6 * Math.sin(k)} r={2.2} fill="#B9976A" />)}
    </g>
  ),
  corn: () => (
    <g>
      {shadow(34)}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`rotate(${-20 + i * 18} 50 90)`}>
          <ellipse cx={50} cy={54} rx={10} ry={30} fill="#F3CF45" />
          <path d="M40 80 q-8 -30 4 -52 M60 80 q8 -30 -4 -52" stroke="#8DBE5A" strokeWidth={6} fill="none" />
        </g>
      ))}
    </g>
  ),
  bamboo: () => (
    <g>
      {shadow(30)}
      {[34, 58].map((x, i) => (
        <g key={i}>
          <path d={`M${x - 12} 94 q-2 -40 ${12} -70 q14 30 12 70z`} fill="#C8A26A" />
          <path d={`M${x - 10} 78 q12 -6 22 0 M${x - 8} 60 q10 -6 18 0 M${x - 4} 42 q6 -4 10 0`} stroke="#8F6B3E" strokeWidth={3} fill="none" />
        </g>
      ))}
    </g>
  ),
  radish: () => (
    <g>
      {shadow(32)}
      {[0, 1].map((i) => (
        <g key={i} transform={`rotate(${-70 + i * 12} 50 ${78 - i * 10})`}>
          <path d={`M50 ${78 - i * 10} q-40 -10 -40 0 q0 10 40 0z`} fill="#F7F5EE" />
          <path d={`M50 ${78 - i * 10} l14 -8 l-4 10 l10 2z`} fill="#6FA84A" />
        </g>
      ))}
    </g>
  ),
  tomato: () => <Pile color="#E0453A" shade="#A82E26" r={10} n={8} />,
  potato: () => <Pile color="#C9A46B" shade="#8F6B3E" r={10} n={7} hi={false} />,
  // fruit
  banana: () => (
    <g>
      {shadow(34)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M20 ${60 + i * 5} q30 ${30 - i * 2} 62 -${10 + i * 4} q-4 -4 -8 -2 q-26 18 -50 2z`} fill={i % 2 ? "#F3D04A" : "#F7DC62"} stroke="#C9A12E" strokeWidth={1.5} />)}
      <rect x={80} y={44} width={8} height={12} rx={2} fill="#6B5A2E" />
    </g>
  ),
  apple: () => <Pile color="#D63A32" shade="#962620" r={10} n={8} />,
  orange: () => <Pile color="#F39A2D" shade="#C8701A" r={10} n={8} />,
  lychee: () => (
    <g>
      <Pile color="#D2453F" shade="#8E2A26" r={7} n={14} spread={28} hi={false} />
      <path d="M50 30 l4 -10 l6 4" stroke="#5E7A3A" strokeWidth={3} fill="none" />
    </g>
  ),
  mango: () => (
    <g>
      {shadow(34)}
      {[24, 50, 76, 37, 63].map((x, i) => (
        <ellipse key={i} cx={x} cy={i < 3 ? 80 : 64} rx={14} ry={10} fill={i % 2 ? "#F2B23C" : "#F7C94C"} transform={`rotate(-18 ${x} ${i < 3 ? 80 : 64})`} />
      ))}
    </g>
  ),
  pomelo: () => (
    <g>
      {shadow(36)}
      {[32, 68].map((x) => (
        <g key={x}>
          <path d={`M${x} 46 q-24 2 -22 26 q2 22 22 22 q20 0 22 -22 q2 -24 -22 -26z`} fill="#DCD35A" />
          <path d={`M${x} 46 l-2 -8 l8 2`} fill="#5E7A3A" />
        </g>
      ))}
      <path d="M8 86 h84" stroke="#C8442E" strokeWidth={4} opacity={0.5} />
    </g>
  ),
  strawberry: () => (
    <g>
      {shadow(30)}
      <rect x={18} y={62} width={64} height={30} fill="#FFFFFF" opacity={0.85} stroke="#D7DCE0" strokeWidth={2} />
      {[26, 40, 54, 68, 33, 47, 61].map((x, i) => (
        <g key={i}>
          <path d={`M${x} ${i < 4 ? 66 : 56} q-8 0 -6 8 q2 8 6 12 q4 -4 6 -12 q2 -8 -6 -8z`} fill="#E0303A" />
          <path d={`M${x - 4} ${i < 4 ? 66 : 56} l4 -4 l4 4`} stroke="#5E9A3A" strokeWidth={2.5} fill="none" />
        </g>
      ))}
    </g>
  ),
  persimmon: () => <Pile color="#EE7D2A" shade="#B8571A" r={11} n={6} />,
  longan: () => <Pile color="#C9A56A" shade="#8F6B3E" r={6.5} n={16} hi={false} spread={28} />,
  grape: () => (
    <g>
      {shadow(26)}
      {Array.from({ length: 15 }, (_, i) => {
        const row = Math.floor(Math.sqrt(i * 2));
        return <circle key={i} cx={50 + ((i % 5) - 2) * 8 * (1 - row * 0.12)} cy={40 + row * 10} r={6} fill={i % 3 ? "#6B3A86" : "#82509D"} />;
      })}
      <path d="M50 34 v-12" stroke="#5E7A3A" strokeWidth={3} />
    </g>
  ),
  watermelon: () => (
    <g>
      {shadow(38)}
      <ellipse cx={36} cy={70} rx={30} ry={22} fill="#2F7A3E" />
      <path d="M14 64 q22 -10 44 0 M12 74 q24 -8 48 2" stroke="#1F5A2C" strokeWidth={4} fill="none" />
      <path d="M58 92 L90 92 L74 58z" fill="#E8453E" stroke="#2F7A3E" strokeWidth={4} />
      <circle cx={72} cy={80} r={1.8} fill={INK} />
      <circle cx={78} cy={86} r={1.8} fill={INK} />
    </g>
  ),
  sample: () => (
    <Plate>
      {[30, 44, 58, 72].map((x, i) => (
        <g key={x}>
          <rect x={x - 5} y={70 - (i % 2) * 3} width={10} height={9} rx={2} fill={i % 2 ? "#F7C94C" : "#E0453A"} />
          <path d={`M${x} ${70 - (i % 2) * 3} v-14`} stroke="#D7B98A" strokeWidth={2} />
        </g>
      ))}
      <text x={50} y={40} textAnchor="middle" fontSize={14} fontWeight={800} fill={RED} fontFamily={ZH}>
        试吃
      </text>
    </Plate>
  ),
  // meat
  pork: () => <Slab meat="#E58D8B" fat="#F8E1D6" />,
  lean_pork: () => <Slab meat="#C9544F" fat="#EBB4A6" />,
  pork_belly: () => <Slab meat="#E9A39A" fat="#FBEDE3" stripes={3} />,
  ribs: () => <Slab meat="#D9706A" fat="#F2C7B8" bone />,
  beef: () => <Slab meat="#A8322E" fat="#D98C80" />,
  chicken: () => (
    <g>
      {shadow(32)}
      <path d="M22 80 q-4 -30 26 -34 q30 2 32 30 q-2 14 -28 16 q-24 0 -30 -12z" fill="#F4D6A8" />
      <path d="M74 66 q14 -4 16 8 q-8 4 -14 0z M26 70 q-14 -2 -16 10 q8 4 14 0z" fill="#EDC48C" />
    </g>
  ),
  wings: () => (
    <g>
      {shadow(32)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${18 + i * 22} 90 q-2 -26 10 -34 q12 4 10 18 q-4 14 -20 16z`} fill="#F1CC98" stroke="#D9A866" strokeWidth={1.5} />)}
    </g>
  ),
  pork_bones: () => (
    <g>
      {shadow(32)}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`rotate(${-20 + i * 20} 50 80)`}>
          <rect x={26} y={74} width={48} height={10} rx={5} fill="#F2E8D8" />
          <circle cx={26} cy={74} r={7} fill="#F2E8D8" />
          <circle cx={74} cy={84} r={7} fill="#F2E8D8" />
          <path d="M34 78 h28" stroke="#D9706A" strokeWidth={3} />
        </g>
      ))}
    </g>
  ),
  block: () => (
    <g>
      {shadow(40)}
      <ellipse cx={50} cy={72} rx={42} ry={14} fill="#B98A55" />
      <rect x={8} y={72} width={84} height={18} fill="#9C7040" />
      <ellipse cx={50} cy={72} rx={30} ry={9} fill="none" stroke="#9C7040" strokeWidth={2} />
      <path d="M58 40 h30 v18 h-30z" fill="#C7CED4" />
      <rect x={52} y={44} width={8} height={10} fill="#3A2A22" />
    </g>
  ),
  prep_meat: () => <Board title="加工服务" lines={["切片 · 切块", "剁成小块", "去皮 · 去骨"]} color="#8F3B2A" />,
  mince: () => (
    <Plate>
      <path d="M24 80 q4 -22 26 -24 q22 2 26 24z" fill="#D9706A" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={30 + (i * 37) % 40} cy={66 + (i * 13) % 12} r={2} fill="#F2C7B8" />)}
    </Plate>
  ),
  trotters: () => (
    <g>
      {shadow(32)}
      {[0, 1].map((i) => <path key={i} d={`M${20 + i * 30} 92 q-4 -40 10 -54 q16 6 16 30 q0 18 -10 24 l2 -8 l-6 8z`} fill="#F2C9B0" stroke="#D9A08A" strokeWidth={1.5} />)}
    </g>
  ),
  // seafood
  bass: () => <SeaFish back="#5F7480" side="#9DB0B8" belly="#EEF2F3" fin="#6E838E" line="#3E4F58" spots="#2F3B42" />,
  crucian: () => <SeaFish back="#7D6A34" side="#B8A060" belly="#EFE4BE" fin="#8F7A3E" line="#5A4A22" deep scales />,
  grouper: () => <SeaFish back="#9E3F2A" side="#C9644A" belly="#F4CDAE" fin="#A84B33" line="#6E2A1C" spots="#6E2A1C" round />,
  shrimp: () => (
    <g>
      {shadow(38)}
      <g transform="translate(2 46) scale(1.05)"><Shrimp /></g>
      <g transform="translate(98 50) scale(-1.05 1.05)"><Shrimp /></g>
      <g transform="translate(28 64) scale(0.95)"><Shrimp /></g>
    </g>
  ),
  crab: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {shadow(38)}
      {[-1, 1].map((d) => (
        <g key={d}>
          {/* three walking legs a side, bent at the knee */}
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M${50 + d * 22} ${70 + k * 5} l${d * 12} ${-3 + k * 2} l${d * 6} ${7 + k * 2}`} fill="none" stroke="#3F5A3A" strokeWidth={4} />
          ))}
          {/* arm, then a pincer: palm and two fingers */}
          <path d={`M${50 + d * 18} 62 q${d * 8} -8 ${d * 14} -10`} fill="none" stroke="#3F5A3A" strokeWidth={5} />
          <ellipse cx={50 + d * 34} cy={48} rx={8} ry={6.5} transform={`rotate(${d * -30} ${50 + d * 34} 48)`} fill="#5E7D55" stroke="#2F4A2C" strokeWidth={1.6} />
          <path d={`M${50 + d * 36} 43 q${d * 4} -9 ${d * -2} -12 q${d * -1} 6 ${d * -5} 9z`} fill="#5E7D55" stroke="#2F4A2C" strokeWidth={1.4} />
          <path d={`M${50 + d * 30} 44 q${d * -2} -8 ${d * -7} -8 q${d * 2} 5 ${d * 2} 9z`} fill="#2F3B2A" />
        </g>
      ))}
      <path d="M24 70 q3 -18 26 -20 q23 2 26 20 q-4 11 -26 12 q-22 -1 -26 -12z" fill="#4F6B4A" stroke="#2F4A2C" strokeWidth={2} />
      <path d="M32 63 q18 -10 36 0" stroke="#7E9C6E" strokeWidth={4} fill="none" opacity={0.8} />
      <path d="M28 74 q22 9 44 0" stroke="#E8D9B8" strokeWidth={3} fill="none" opacity={0.7} />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${50 + d * 6} 52 v-6`} stroke="#2F4A2C" strokeWidth={2} />
          <circle cx={50 + d * 6} cy={45} r={3} fill={WHITE} stroke="#2F4A2C" strokeWidth={1} />
          <circle cx={50 + d * 6} cy={45} r={1.6} fill={INK} />
        </g>
      ))}
    </g>
  ),
  squid: () => (
    <g>
      {shadow(26)}
      {/* tentacles first, flowing down */}
      {[38, 43, 48, 52, 57, 62].map((x, i) => (
        <path key={x} d={`M${x} 70 q${i % 2 ? 6 : -6} 10 ${i % 2 ? -2 : 2} 22`} stroke="#EDA08E" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      ))}
      <path d="M44 72 q-10 14 -16 22 M56 72 q10 14 16 22" stroke="#E58E7B" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      {/* mantle with its fins */}
      <path d="M50 8 l16 14 l-6 4 q2 20 -2 40 h-16 q-4 -20 -2 -40 l-6 -4z" fill="#F4B3A2" stroke="#D9826E" strokeWidth={2} strokeLinejoin="round" />
      <path d="M46 26 q4 18 0 36" stroke="#FAD2C6" strokeWidth={4} fill="none" strokeLinecap="round" />
      {[[54, 30], [52, 42], [56, 52], [47, 48]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.6} fill="#D9705C" opacity={0.7} />)}
      {/* head and eyes */}
      <path d="M41 64 h18 q2 6 -2 9 h-14 q-4 -3 -2 -9z" fill="#F0A794" stroke="#D9826E" strokeWidth={1.5} />
      {[44, 56].map((x) => (
        <g key={x}>
          <circle cx={x} cy={68} r={3.2} fill={WHITE} />
          <circle cx={x} cy={68.5} r={2} fill={INK} />
          <circle cx={x - 0.8} cy={67.4} r={0.7} fill={WHITE} />
        </g>
      ))}
    </g>
  ),
  clams: () => (
    <g>
      {shadow(38)}
      {[
        [26, 74, 0.9, "#D9C49A"], [46, 70, 1, "#C9A97A"], [66, 74, 0.9, "#E2D2AE"],
        [16, 86, 1, "#C9A97A"], [36, 86, 1.05, "#E2D2AE"], [56, 86, 1, "#D9C49A"], [78, 86, 0.95, "#C9A97A"],
      ].map(([x, y, k, c], i) => (
        <Clam key={i} x={x as number} y={y as number} k={k as number} color={c as string} open={i === 4} />
      ))}
    </g>
  ),
  tank: () => (
    <g>
      <rect x={4} y={14} width={92} height={80} rx={3} fill="#9FCFE0" opacity={0.85} stroke="#5A6470" strokeWidth={3} />
      <rect x={4} y={14} width={92} height={12} fill="#7FB4D6" />
      <g transform="translate(-6 -6) scale(0.8)" opacity={0.9}>
        <Fish body="#7E8A93" belly="#DCE3E8" y={78} />
      </g>
      {[20, 30, 74, 80].map((x, i) => <circle key={x} cx={x} cy={40 + i * 9} r={2.5} fill={WHITE} opacity={0.8} />)}
    </g>
  ),
  wet_floor: () => (
    <g>
      {shadow(22)}
      <path d="M30 94 L40 10 h20 L70 94z" fill="#F7C531" stroke="#B88F12" strokeWidth={2} />
      <path d="M50 26 l12 22 h-24z" fill="none" stroke={INK} strokeWidth={3} />
      <text x={50} y={46} textAnchor="middle" fontSize={11} fontWeight={900} fill={INK} fontFamily={ZH}>
        !
      </text>
      <text x={50} y={66} textAnchor="middle" fontSize={10} fontWeight={800} fill={INK} fontFamily={ZH}>
        小心
      </text>
      <text x={50} y={80} textAnchor="middle" fontSize={10} fontWeight={800} fill={INK} fontFamily={ZH}>
        地滑
      </text>
    </g>
  ),
  // The prep bench: a fish on the board under a scaler, a fish opened up next to the knife, the sink.
  descale: () => (
    <g>
      {shadow(42)}
      <rect x={4} y={76} width={92} height={16} rx={3} fill="#E2CFA6" stroke="#A8875A" strokeWidth={2} />
      <g transform="translate(2 12) scale(0.86)">
        <SeaFish back="#5F7480" side="#9DB0B8" belly="#EEF2F3" fin="#6E838E" line="#3E4F58" />
      </g>
      {[[22, 66], [30, 62], [40, 68], [52, 60], [60, 66]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.6} fill="#E8EEF2" stroke="#9AA6AE" strokeWidth={0.8} />)}
      <path d="M62 56 l22 -26" stroke="#3A2A22" strokeWidth={7} strokeLinecap="round" />
      <rect x={52} y={54} width={18} height={9} rx={2} transform="rotate(-50 61 58)" fill="#C7CED4" stroke="#7E8A93" strokeWidth={1.5} />
    </g>
  ),
  gut: () => (
    <g>
      {shadow(42)}
      <rect x={4} y={76} width={92} height={16} rx={3} fill="#E2CFA6" stroke="#A8875A" strokeWidth={2} />
      <g transform="translate(0 12) scale(0.86)">
        <SeaFish back="#7D6A34" side="#B8A060" belly="#EFE4BE" fin="#8F7A3E" line="#5A4A22" />
      </g>
      <path d="M26 74 q16 -6 32 0" stroke="#C0504A" strokeWidth={3} fill="none" />
      <path d="M60 50 h30 l-4 8 h-26z" fill="#C7CED4" stroke="#7E8A93" strokeWidth={1.5} />
      <rect x={44} y={50} width={17} height={8} rx={2} fill="#3A2A22" />
    </g>
  ),
  rinse: () => (
    <g>
      {shadow(44)}
      <rect x={6} y={58} width={88} height={36} fill="#C7CED4" stroke="#7E8A93" strokeWidth={2} />
      <rect x={14} y={58} width={72} height={10} fill="#8FA3AE" />
      <path d="M74 58 V22 q0 -8 -8 -8 H46 v8" stroke="#8C939A" strokeWidth={6} fill="none" strokeLinejoin="round" />
      <rect x={70} y={32} width={14} height={6} rx={2} fill="#2F6FB5" />
      <path d="M46 26 q-2 16 0 32" stroke="#9FD3EA" strokeWidth={5} fill="none" />
      {[36, 46, 56].map((x) => <circle key={x} cx={x} cy={63} r={2} fill={WHITE} opacity={0.8} />)}
    </g>
  ),
  // tofu
  tofu: () => (
    <g>
      {shadow(36)}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path d={`M${14 + i * 24} 62 h22 l6 -8 h-22z`} fill="#FFFDF4" />
          <rect x={14 + i * 24} y={62} width={22} height={28} fill="#F6F0DE" stroke="#E2D6B9" strokeWidth={1.5} />
        </g>
      ))}
    </g>
  ),
  silken: () => (
    <g>
      {shadow(26)}
      <rect x={24} y={44} width={52} height={48} rx={4} fill="#FFFFFF" opacity={0.85} stroke="#D7DCE0" strokeWidth={2} />
      <rect x={28} y={56} width={44} height={32} fill="#FBF6E6" />
      <text x={50} y={53} textAnchor="middle" fontSize={10} fontWeight={800} fill="#3F7F5F" fontFamily={ZH}>
        嫩豆腐
      </text>
    </g>
  ),
  tofu_skin: () => (
    <g>
      {shadow(34)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M14 ${86 - i * 6} q36 -8 72 0 l-4 6 q-32 -6 -64 0z`} fill={i % 2 ? "#EBD39A" : "#E3C885"} />)}
    </g>
  ),
  yuba: () => (
    <g>
      {shadow(34)}
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${16 + i * 4} ${90 - i * 3} q30 -24 ${60} -40`} stroke={i % 2 ? "#E8C878" : "#D9B562"} strokeWidth={6} fill="none" strokeLinecap="round" />)}
    </g>
  ),
  tofu_puff: () => <Pile color="#E9B14C" shade="#B9822E" r={8} n={10} hi={false} />,
  soy_milk: () => <Bottle body="#F6F0DE" cap="#3F7F5F" label="#FFFFFF" text="豆浆" />,
  tray: () => (
    <g>
      {shadow(44)}
      <path d="M6 70 h88 l-6 22 h-76z" fill="#B98A55" />
      <path d="M6 70 h88" stroke="#8F6B3E" strokeWidth={4} />
      <rect x={14} y={58} width={72} height={12} fill="#F6F0DE" opacity={0.9} />
    </g>
  ),
  fried_tofu: () => (
    <g>
      {shadow(34)}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={16 + (i % 2) * 34} y={58 + Math.floor(i / 2) * 16} width={30} height={14} rx={3} fill="#D9963E" stroke="#A86E22" strokeWidth={1.5} />)}
    </g>
  ),
  // dry goods, mushrooms, seasonings
  chenpi: () => (
    <g>
      {shadow(30)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${20 + i * 16} ${84 - (i % 2) * 8} q8 -16 18 -4 q-4 10 -18 4z`} fill="#B8541E" stroke="#7E3412" strokeWidth={1.5} />)}
      <rect x={18} y={88} width={64} height={6} fill="#C9A46B" />
    </g>
  ),
  scallop: () => <Pile color="#D9A64A" shade="#A8762A" r={6} n={14} hi={false} spread={26} />,
  dates: () => <Pile color="#9E2A22" shade="#6A1A14" r={6} n={16} spread={28} />,
  goji: () => <Pile color="#D8402E" shade="#9E2A1E" r={3.6} n={34} hi={false} spread={30} />,
  dried_shiitake: () => (
    <g>
      {shadow(32)}
      {[22, 42, 62, 80, 32, 52, 70].map((x, i) => (
        <g key={i}>
          <path d={`M${x - 10} ${i < 4 ? 86 : 74} q10 -16 20 0z`} fill="#6A4A32" />
          <path d={`M${x - 5} ${i < 4 ? 80 : 68} l4 3 l5 -3`} stroke="#C9A46B" strokeWidth={1.5} fill="none" />
        </g>
      ))}
    </g>
  ),
  rice: () => (
    <g>
      {shadow(32)}
      <path d="M22 36 q28 -10 56 0 l6 56 h-68z" fill="#EFE6CF" stroke="#C9B48A" strokeWidth={2} />
      <path d="M26 36 q24 8 48 0" stroke="#C9B48A" strokeWidth={2} fill="none" />
      <ellipse cx={50} cy={34} rx={20} ry={5} fill="#FFFDF4" />
      <text x={50} y={72} textAnchor="middle" fontSize={16} fontWeight={800} fill="#8F3B2A" fontFamily={ZH}>
        米
      </text>
    </g>
  ),
  shiitake: () => (
    <g>
      {shadow(32)}
      {[24, 44, 64, 34, 56].map((x, i) => (
        <g key={i}>
          <rect x={x - 3} y={i < 3 ? 78 : 66} width={6} height={12} fill="#EFE3CC" />
          <path d={`M${x - 12} ${i < 3 ? 80 : 68} q12 -18 24 0z`} fill="#8A5A36" />
        </g>
      ))}
    </g>
  ),
  enoki: () => (
    <g>
      {shadow(26)}
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i}>
          <path d={`M${38 + i * 3} 92 q${(i - 4) * 2} -30 ${(i - 4) * 3} -54`} stroke="#F7F1E4" strokeWidth={3} fill="none" />
          <circle cx={38 + i * 3 + (i - 4) * 3} cy={38} r={3.2} fill="#F2E8D2" />
        </g>
      ))}
      <rect x={34} y={74} width={32} height={18} fill="#3F7F5F" opacity={0.85} />
    </g>
  ),
  oyster_mush: () => (
    <g>
      {shadow(32)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${20 + i * 22} 90 q-6 -30 16 -36 q16 4 10 24 q-10 12 -26 12z`} fill="#A7A39A" stroke="#7F7B72" strokeWidth={1.5} />)}
    </g>
  ),
  sand_ginger: () => <Pile color="#D9C29A" shade="#A8905F" r={6} n={12} hi={false} />,
  ginger: () => (
    <g>
      {shadow(30)}
      <path d="M20 84 q2 -14 14 -12 q2 -14 14 -10 q6 -12 16 -4 q10 0 10 12 q8 6 0 14 q-28 8 -54 0z" fill="#D9B27A" stroke="#A8824A" strokeWidth={2} />
    </g>
  ),
  scallion: () => (
    <g>
      {shadow(30)}
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${30 + i * 6} 92 L${20 + i * 10} 20`} stroke={i % 2 ? "#5FA84A" : "#7DBF5C"} strokeWidth={5} strokeLinecap="round" />)}
      <rect x={28} y={78} width={38} height={14} fill="#F4F1E4" />
      <rect x={36} y={66} width={22} height={6} fill="#C8442E" />
    </g>
  ),
  soy: () => <Bottle body="#3A2218" cap="#C8442E" label="#F6D57A" text="酱油" />,
  oyster_sauce: () => <Bottle body="#5A3A22" cap="#3F7F5F" label="#F6D57A" text="蚝油" />,
  salt: () => <Pack color="#2F6FB5" text="盐" />,
  sugar: () => <Pack color="#E58D8B" text="糖" />,
  pepper: () => <Bottle body="#E9E0CC" cap="#3A3A3A" label="#FFFFFF" text="胡椒" />,
  garlic: () => (
    <g>
      {shadow(30)}
      {[30, 50, 70].map((x, i) => (
        <g key={x}>
          <path d={`M${x} ${58 + (i % 2) * 6} q-16 6 -14 20 q4 12 14 12 q10 0 14 -12 q2 -14 -14 -20z`} fill="#F7F1E4" stroke="#D9CBB0" strokeWidth={1.5} />
          <path d={`M${x} ${58 + (i % 2) * 6} v-8`} stroke="#C9B48A" strokeWidth={2.5} />
        </g>
      ))}
    </g>
  ),
  // roast & prepared food
  roast_duck: () => <Hanging body="#A8461E" glaze="#E08A3A" n={2} />,
  char_siu: () => <Hanging body="#B8322A" glaze="#6A1A14" n={3} kind="strip" />,
  white_chicken: () => <Hanging body="#F4E2B8" glaze="#E8CC8A" n={2} kind="chicken" />,
  soy_chicken: () => <Hanging body="#8A4A22" glaze="#5A2A12" n={2} kind="chicken" />,
  lou_mei: () => (
    <Plate color="#F4EEE4">
      {[26, 42, 58, 74].map((x, i) => <ellipse key={x} cx={x} cy={74 - (i % 2) * 4} rx={9} ry={7} fill={i % 2 ? "#6A3A1E" : "#8A5A2E"} />)}
      <path d="M30 66 q10 -6 18 0" stroke="#3A2218" strokeWidth={2} fill="none" />
    </Plate>
  ),
  roast_pork: () => (
    <g>
      {shadow(36)}
      <rect x={14} y={58} width={72} height={30} fill="#F4D6B0" />
      <rect x={14} y={50} width={72} height={10} fill="#C8742E" />
      {[24, 36, 48, 60, 72].map((x) => <path key={x} d={`M${x} 50 v38`} stroke="#B86224" strokeWidth={2} />)}
      <path d="M14 72 h72" stroke="#E8B48A" strokeWidth={3} />
    </g>
  ),
  display: () => (
    <g>
      <rect x={4} y={18} width={92} height={74} fill="#DDEFF5" opacity={0.6} stroke="#8C939A" strokeWidth={3} />
      <path d="M14 26 l20 58 M40 26 l20 58" stroke={WHITE} strokeWidth={6} opacity={0.6} />
      <rect x={4} y={86} width={92} height={8} fill="#8C939A" />
    </g>
  ),
  chop: () => (
    <g>
      {shadow(36)}
      <ellipse cx={50} cy={80} rx={40} ry={12} fill="#B98A55" />
      <path d="M30 30 h40 v28 h-40z" fill="#C7CED4" />
      <path d="M30 30 h40" stroke="#E8ECEF" strokeWidth={3} />
      <rect x={66} y={34} width={22} height={9} rx={3} fill="#3A2A22" />
      <path d="M26 72 h14 M46 72 h14 M66 72 h12" stroke="#A8461E" strokeWidth={5} />
    </g>
  ),
  // scale station
  scale: () => (
    <g>
      {shadow(44)}
      <rect x={6} y={56} width={88} height={34} rx={4} fill="#E6E9EC" stroke="#8C939A" strokeWidth={2} />
      <rect x={14} y={42} width={72} height={14} rx={2} fill="#C7CED4" />
      <rect x={12} y={64} width={44} height={18} rx={2} fill="#22303A" />
      <text x={34} y={78} textAnchor="middle" fontSize={11} fontWeight={800} fill="#7CF27C" fontFamily="ui-monospace, monospace">
        0.00
      </text>
      {[62, 70, 78, 86].map((x) => <circle key={x} cx={x} cy={73} r={3} fill="#5A6470" />)}
    </g>
  ),
  scale_display: () => (
    <g>
      <rect x={4} y={20} width={92} height={60} rx={4} fill="#22303A" stroke="#5A6470" strokeWidth={3} />
      <text x={50} y={46} textAnchor="middle" fontSize={20} fontWeight={800} fill="#7CF27C" fontFamily="ui-monospace, monospace">
        0.50
      </text>
      <text x={50} y={68} textAnchor="middle" fontSize={11} fontWeight={700} fill="#B8F2B8" fontFamily={ZH}>
        重量 · 公斤
      </text>
    </g>
  ),
  price_card: () => (
    <g>
      <rect x={10} y={20} width={80} height={56} rx={4} fill="#F7C531" stroke="#B88F12" strokeWidth={2} />
      <text x={50} y={48} textAnchor="middle" fontSize={20} fontWeight={900} fill={RED} fontFamily={ZH}>
        ¥6
      </text>
      <text x={50} y={66} textAnchor="middle" fontSize={11} fontWeight={800} fill={INK} fontFamily={ZH}>
        单价 元/斤
      </text>
    </g>
  ),
  jin_chart: () => <Board title="斤两对照" lines={["1斤 = 500克 = 10两", "半斤 = 250克", "1两 = 50克", "1公斤 = 2斤"]} color="#3F7F5F" />,
  bag: () => (
    <g>
      {shadow(26)}
      {/* kraft paper bag */}
      <path d="M22 40 h56 l-3 54 h-50z" fill="#E6C79C" stroke="#2D2730" strokeWidth={1.75} strokeLinejoin="round" />
      <path d="M22 40 h56 l-1 7 h-54z" fill="#F3DDB8" />
      <path d="M30 60 v28 M70 60 v28" stroke="#C9A472" strokeWidth={1.5} />
      <path d="M36 40 q0 -22 14 -22 q14 0 14 22" stroke="#9E622B" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  ),
  wechat_qr: () => <QrStandee color="#2AAE67" label="微信支付" />,
  alipay_qr: () => <QrStandee color="#1677FF" label="支付宝" />,
  speaker: () => (
    <g>
      {shadow(22)}
      {/* POS terminal + 收款音箱 */}
      <rect x={28} y={22} width={44} height={70} rx={8} fill="#2F3A4A" stroke="#2D2730" strokeWidth={1.75} />
      <rect x={28} y={22} width={44} height={6} rx={3} fill="#4A5A70" />
      <rect x={34} y={30} width={32} height={20} rx={2} fill="#4FD1C5" stroke="#2D2730" strokeWidth={1.2} />
      <text x={50} y={44} textAnchor="middle" fontSize={9} fontWeight={800} fill="#123" fontFamily="ui-monospace, monospace">¥ 0.00</text>
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={36 + c * 10} y={56 + r * 10} width={7} height={6} rx={1.5} fill={r === 2 && c === 2 ? "#2AAE67" : "#E9EDF2"} />))}
      <circle cx={64} cy={27} r={2} fill="#7CF27C" />
    </g>
  ),
  cash: () => (
    <g>
      {shadow(32)}
      {/* 100 元: pink-red note, watermark oval, big 100 */}
      <rect x={14} y={60} width={70} height={30} rx={2} fill="#D85566" stroke="#2D2730" strokeWidth={1.75} />
      <rect x={22} y={50} width={70} height={30} rx={2} fill="#E86A7A" stroke="#2D2730" strokeWidth={1.75} />
      <rect x={22} y={50} width={70} height={4} fill="#F59AA6" />
      <ellipse cx={36} cy={66} rx={8} ry={10} fill="#F7B8C0" stroke="#B9445A" strokeWidth={1} />
      <text x={66} y={71} textAnchor="middle" fontSize={15} fontWeight={900} fill="#FFFFFF" stroke="#9C2E44" strokeWidth={0.6} fontFamily={ZH}>
        100
      </text>
    </g>
  ),
  ecobag: () => (
    <g>
      {shadow(26)}
      <path d="M22 42 h56 l-2 52 h-52z" fill="#8FB996" stroke="#2D2730" strokeWidth={1.75} strokeLinejoin="round" />
      <path d="M22 42 h56 l-0.5 6 h-55z" fill="#B3D6B8" />
      <path d="M36 42 q0 -24 14 -24 q14 0 14 24" stroke="#3F7F5F" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M44 68 q6 -12 12 0 q-6 12 -12 0z" fill="#2F6B47" />
    </g>
  ),
  change: () => (
    <g>
      {shadow(30)}
      {[30, 46, 62, 38, 54].map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy={i < 3 ? 86 : 78} rx={10} ry={4} fill="#F2C23A" stroke="#2D2730" strokeWidth={1.4} />
          <ellipse cx={x - 2} cy={(i < 3 ? 86 : 78) - 1.2} rx={4} ry={1.2} fill="#FFE68A" />
        </g>
      ))}
      <rect x={58} y={54} width={32} height={17} rx={2} fill="#2AAE67" stroke="#2D2730" strokeWidth={1.5} />
      <text x={74} y={66} textAnchor="middle" fontSize={9} fontWeight={900} fill="#FFFFFF" fontFamily={ZH}>10</text>
    </g>
  ),
  separate: () => (
    <g>
      {shadow(40)}
      <path d="M8 44 h38 l-3 50 h-32z" fill="#DDEFF7" stroke="#2D2730" strokeWidth={1.75} strokeLinejoin="round" />
      <path d="M54 44 h38 l-3 50 h-32z" fill="#FBE1E1" stroke="#2D2730" strokeWidth={1.75} strokeLinejoin="round" />
      <path d="M17 60 q9 -12 19 0 v24 h-19z" fill="#4FA34A" stroke="#2D2730" strokeWidth={1.2} />
      <path d="M64 62 q12 -9 20 4 v18 h-20z" fill="#E0505A" stroke="#2D2730" strokeWidth={1.2} />
      <path d="M66 66 h14 M66 72 h12" stroke="#FFFFFF" strokeWidth={1.5} />
    </g>
  ),
};

function QrStandee({ color, label }: { color: string; label: string }) {
  // A real-looking QR: three finder squares and a deterministic module pattern.
  const finder = (x: number, y: number) => (
    <g key={`f${x}${y}`}>
      <rect x={x} y={y} width={12} height={12} fill={INK} />
      <rect x={x + 2} y={y + 2} width={8} height={8} fill={WHITE} />
      <rect x={x + 4} y={y + 4} width={4} height={4} fill={INK} />
    </g>
  );
  return (
    <g>
      <path d="M30 96 l8 -10 h24 l8 10z" fill="#5F6B78" stroke="#2D2730" strokeWidth={1.75} strokeLinejoin="round" />
      <rect x={20} y={6} width={60} height={82} rx={5} fill={color} stroke="#2D2730" strokeWidth={1.75} />
      <rect x={22} y={8} width={56} height={4} rx={2} fill="#FFFFFF" opacity={0.35} />
      <rect x={28} y={20} width={44} height={44} fill={WHITE} stroke="#2D2730" strokeWidth={1} />
      {finder(30, 22)}
      {finder(58, 22)}
      {finder(30, 50)}
      {Array.from({ length: 36 }, (_, k) => {
        const i = k % 6;
        const j = Math.floor(k / 6);
        return (i * 7 + j * 5 + i * j) % 3 === 0 ? <rect key={k} x={44 + (i % 3) * 4 + (j > 2 ? 0 : 0)} y={24 + j * 6 + (i > 2 ? 3 : 0)} width={3} height={3} fill={INK} /> : null;
      })}
      {Array.from({ length: 16 }, (_, k) => ((k * 5) % 3 === 0 ? <rect key={`b${k}`} x={46 + (k % 4) * 6} y={46 + Math.floor(k / 4) * 4} width={3.5} height={3} fill={INK} /> : null))}
      <text x={50} y={80} textAnchor="middle" fontSize={11} fontWeight={900} fill={WHITE} fontFamily={ZH}>
        {label}
      </text>
    </g>
  );
}

/** "¥6/斤" (prices are illustrative; the card says 示例 on the product card, not on the stall). */
export const marketPriceLabel = (p: Pick<MarketProduct, "price" | "unit">) => `¥${Number.isInteger(p.price) ? p.price : p.price.toFixed(1)}/${p.unit}`;

/**
 * A market good on its slot: the drawing (through the watercolor ink filter), a red price card on a
 * stick for things that are sold, and a little 当季 flag when it is in season this month.
 */
export function MarketProduct({ icon, x, y, w, h, priced = true, gift = false }: { icon: string; x: number; y: number; w: number; h: number; priced?: boolean; gift?: boolean }) {
  const draw = PRODUCT[icon];
  if (!draw) return null;
  const s = Math.min(w, h) / 100;
  const p = productByIcon(icon);
  const sold = priced && !gift && p && p.price > 0;
  const inSeason = p && p.season !== "all" && p.season === seasonOf(new Date().getMonth() + 1);
  const label = sold ? marketPriceLabel(p) : "";
  const cw = Math.max(66, label.length * 13);
  return (
    <g data-product={icon}>
      <g transform={`translate(${x + (w - 100 * s) / 2} ${y + (h - 100 * s)}) scale(${s})`}>
        <g filter="url(#myjInk)">{draw()}</g>
      </g>
      {sold && (
        <g transform={`translate(${x + w - cw + 4} ${y + h - 30})`}>
          <rect width={cw} height={26} rx={3} fill={p.availability === "out_of_stock" ? "#8C939A" : RED} stroke="#7E2A1A" strokeWidth={1.5} />
          <text x={cw / 2} y={18.5} textAnchor="middle" fontSize={16} fontWeight={800} fill={p.availability === "out_of_stock" ? WHITE : GOLD} fontFamily={ZH}>
            {p.availability === "out_of_stock" ? "卖完了" : label}
          </text>
        </g>
      )}
      {gift && (
        <g transform={`translate(${x + w - 40} ${y + h - 30})`}>
          <rect width={36} height={26} rx={3} fill="#3F7F5F" />
          <text x={18} y={19} textAnchor="middle" fontSize={17} fontWeight={800} fill={WHITE} fontFamily={ZH}>
            送
          </text>
        </g>
      )}
      {priced && !gift && inSeason && (
        <g transform={`translate(${x + 4} ${y + 2})`}>
          <rect width={46} height={24} rx={3} fill="#3F7F5F" />
          <text x={23} y={17} textAnchor="middle" fontSize={14} fontWeight={800} fill={WHITE} fontFamily={ZH}>
            当季
          </text>
        </g>
      )}
    </g>
  );
}

/** The shopper's own woven basket (菜篮) in front of the stall: the back first, the front over the goods. */
export function ShopperBasket({ x, y, w, h, part }: { x: number; y: number; w: number; h: number; part: "back" | "front" }) {
  const top = y + h * 0.68;
  if (part === "back")
    return <path d={`M${x + w * 0.12} ${top} q${w * 0.38} ${-h * 0.75} ${w * 0.76} 0`} stroke="#8F6B3E" strokeWidth={7} fill="none" />;
  return (
    <g filter="url(#myjInk)">
      <path d={`M${x} ${top} h${w} l${-w * 0.07} ${h * 0.32} h${-w * 0.86}z`} fill="#C8442E" stroke="#8F2E1E" strokeWidth={3} />
      {[0.1, 0.22].map((f) => <path key={f} d={`M${x + w * 0.02} ${top + h * f} h${w * 0.96}`} stroke="#F4EBDD" strokeWidth={4} />)}
      {[1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${x + (w * i) / 6} ${top} v${h * 0.32}`} stroke="#8F2E1E" strokeWidth={1.5} opacity={0.5} />)}
    </g>
  );
}

export function MarketProductIcon({ icon, size = 40 }: { icon: string; size?: number }) {
  const draw = PRODUCT[icon];
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
      {draw ? draw() : null}
    </svg>
  );
}

export const hasMarketDrawing = (icon: string) => Boolean(PRODUCT[icon]);

/* ------------------------------------------------------------------ the seven stallholders */

interface Look {
  skin: string;
  shade: string;
  hair: string;
  /** Hair style. */
  style: "curly" | "ponytail" | "buzz" | "cap" | "bun" | "bald" | "chef" | GaiaHairStyle;
  /** Cap or chef's hat worn over a shared hairstyle. */
  headwear?: "cap" | "chef";
  /** Hair-tie colour for the shared styles. */
  hairAccent?: string;
  stubble?: boolean;
  shirt: string;
  apron: string;
  apronTrim: string;
  /** Sleeve covers (袖套), rubber gloves, glasses, towel on the shoulder… */
  sleeves?: string;
  gloves?: string;
  glasses?: boolean;
  towel?: boolean;
  waistBag?: boolean;
  visor?: string;
  /** Age lines for the elders. */
  lines?: boolean;
  wide?: number;
  apronText?: string;
  /** Rolled shirt sleeves showing the forearm. */
  rolled?: boolean;
  /** Waterproof (glossy) apron. */
  glossy?: boolean;
  prop: FigureProp;
}

const LOOKS: Partial<Record<NpcId, Look>> = {
  gzm_veg: { skin: "#EFC39F", shade: "#D6A07A", hair: "#2A1E1C", style: "pixie", shirt: "#F2E6D0", apron: "#4E8A5B", apronTrim: "#3A6B45", sleeves: "#5B86B8", waistBag: true, prop: "receipt" },
  gzm_fruit: { skin: "#F6D2B8", shade: "#E4AE8E", hair: "#3A2620", style: "side_braid", hairAccent: "#E8557A", shirt: "#FFFFFF", apron: "#F08A3A", apronTrim: "#C8661E", visor: "#E8557A", apronText: "鲜果", rolled: true, prop: "basket" },
  gzm_meat: { skin: "#E2AE84", shade: "#C48A58", hair: "#1F1A1A", style: "quiff", stubble: true, shirt: "#F4F1EA", apron: "#7E2A22", apronTrim: "#5A1A14", towel: true, wide: 1.12, rolled: true, glossy: true, prop: "cleaver" },
  gzm_seafood: { skin: "#D9A47A", shade: "#B8825A", hair: "#3A3A3A", style: "curtain", headwear: "cap", stubble: true, shirt: "#7FA3BF", apron: "#22364F", apronTrim: "#15243A", gloves: "#F2C531", lines: true, rolled: true, glossy: true, towel: true, prop: "net" },
  gzm_tofu: { skin: "#F2CDB0", shade: "#DCAE8E", hair: "#A9A6A2", style: "granny_perm", shirt: "#D9A8B8", apron: "#FFFFFF", apronTrim: "#D7DCE0", lines: true, sleeves: "#9FB7C9", prop: "ladle" },
  gzm_dry: { skin: "#E8BE98", shade: "#CC9C76", hair: "#E8E6E0", style: "receding", shirt: "#F2EEE4", apron: "#8A6A44", apronTrim: "#6A4E30", glasses: true, lines: true, prop: "scoop" },
  gzm_deli: { skin: "#F0C7A4", shade: "#D8A680", hair: "#1F1A1A", style: "side_part", headwear: "chef", shirt: "#FFFFFF", apron: "#FFFFFF", apronTrim: "#C8442E", apronText: "烧味", rolled: true, prop: "tongs" },
};

export const isMarketVendor = (id: NpcId) => Boolean(LOOKS[id]);

/** Hair behind the head (ponytail, bun). */
function MarketBackHair({ look }: { look: Look }) {
  if (isGaiaHairStyle(look.style)) return <HairBack style={look.style} color={look.hair} accent={look.hairAccent} />;
  if (look.style === "ponytail") return <path d="M270 150 q60 10 50 110 q-10 30 -30 20 q20 -60 -20 -110z" fill={look.hair} />;
  if (look.style === "bun") return <circle cx={200} cy={86} r={34} fill={look.hair} />;
  return null;
}

/** Hair, visor, cap or chef's hat in front of the head. */
function FrontHair({ look }: { look: Look }) {
  const hair = look.hair;
  const gaia = isGaiaHairStyle(look.style);
  return (
    <g>
      {gaia && <HairFront style={look.style as GaiaHairStyle} color={hair} accent={look.hairAccent} />}
      {look.style === "curly" && (
        <g fill={hair}>
          <path d="M116 176 Q108 92 200 86 Q292 92 284 176 Q276 128 240 120 Q200 138 160 126 Q126 134 116 176z" />
          {[130, 160, 190, 220, 250, 274].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={110 + (i % 2) * 10} r={20} />
              <path d={`M${x - 10} ${104 + (i % 2) * 10} q8 -8 16 -2`} stroke="#FFFFFF" strokeOpacity={0.2} strokeWidth={3} fill="none" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )}
      {look.style === "ponytail" && (
        <g>
          <path d="M118 172 Q112 92 200 88 Q288 92 282 172 Q262 120 200 124 Q150 122 118 172z" fill={hair} />
          <HairShine />
        </g>
      )}
      {look.visor && (
        <g>
          <path d="M116 132 Q200 96 284 132 v14 Q200 116 116 146z" fill={look.visor} />
          <path d="M120 140 Q200 150 300 132 q8 12 -8 18 Q200 168 116 152z" fill={look.visor} opacity={0.9} />
          <path d="M130 150 Q200 160 290 142" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={3} fill="none" />
        </g>
      )}
      {look.style === "buzz" && (
        <g>
          <path d="M120 168 Q116 96 200 94 Q284 96 280 168 Q270 122 200 118 Q130 122 120 168z" fill={hair} opacity={0.9} />
          <HairShine opacity={0.12} />
        </g>
      )}
      {(look.style === "cap" || look.headwear === "cap") && (
        <g>
          <path d="M118 146 Q120 80 200 78 Q280 80 282 146z" fill="#2F5F8F" />
          <path d="M150 96 q50 -16 100 0" stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M118 146 h176 q6 10 -8 16 h-168z" fill="#1F4570" />
          <path d="M130 160 q-10 10 -8 24 M270 160 q10 10 8 24" stroke={hair} strokeWidth={10} fill="none" />
        </g>
      )}
      {look.style === "bun" && (
        <g>
          <path d="M118 172 Q110 98 200 96 Q290 98 282 172 Q270 132 200 128 Q130 132 118 172z" fill={hair} />
          <path d="M160 108 q-30 20 -36 56 M240 108 q30 20 36 56" stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={3} fill="none" />
        </g>
      )}
      {look.style === "bald" && (
        <g fill={hair}>
          <path d="M118 190 q-6 -40 12 -60 q4 30 6 60z" />
          <path d="M282 190 q6 -40 -12 -60 q-4 30 -6 60z" />
          <ellipse cx={176} cy={122} rx={30} ry={10} fill="#FFFFFF" opacity={0.25} />
        </g>
      )}
      {(look.style === "chef" || look.headwear === "chef") && (
        <g>
          <path d="M126 150 Q124 104 200 102 Q276 104 274 150z" fill={hair} />
          <rect x={132} y={86} width={136} height={58} rx={8} fill={WHITE} stroke="#D7DCE0" strokeWidth={3} />
          {[156, 200, 244].map((x) => <circle key={x} cx={x} cy={70} r={30} fill={WHITE} stroke="#D7DCE0" strokeWidth={3} />)}
          <path d="M140 120 h120" stroke="#D7DCE0" strokeWidth={2} />
        </g>
      )}
    </g>
  );
}

/** One of the seven 广州街市 stallholders, 400×640 (waist at the bottom edge). */
export function MarketVendor({ id, mood }: { id: NpcId; mood: NpcMood }) {
  const look = LOOKS[id] ?? LOOKS.gzm_veg!;
  const speaking = useNpcVoice((s) => s.speaking);
  const k = look.wide ?? 1;
  const torso = "M66 640 L84 388 Q94 338 150 324 L250 324 Q306 338 316 388 L334 640z";
  const apron = "M120 640 L126 400 Q160 380 200 380 Q240 380 274 400 L280 640z";
  return (
    <g data-testid="npc-character" data-npc={id} data-state={speaking ? "speaking" : mood} data-mood={mood} pointerEvents="none">
      <RimGlow on={speaking} />
      <g className="npc-breathe">
        <BackHair mood={mood} speaking={speaking}>
          <MarketBackHair look={look} />
        </BackHair>
        <g transform={`translate(200 0) scale(${k} 1) translate(-200 0)`}>
          {/* shirt, then a long apron with straps, pocket and stitching */}
          <path d={torso} fill={look.shirt} />
          <path d="M168 314 l32 26 l32 -26 l10 20 l-42 14 l-42 -14z" fill={look.shirt} stroke="#000" strokeOpacity={0.12} strokeWidth={2} />
          <BodyShade d={torso} folds={false} />
          <path d={apron} fill={look.apron} />
          <path d="M126 400 Q160 380 200 380 Q240 380 274 400" stroke={look.apronTrim} strokeWidth={8} fill="none" />
          <path d="M150 380 L176 326 M250 380 L224 326" stroke={look.apronTrim} strokeWidth={8} />
          <Stitch d="M132 410 Q200 390 268 410" color={look.apron === WHITE ? "#B8B4AC" : "#FFFFFF"} opacity={0.4} />
          <rect x={150} y={470} width={100} height={60} rx={6} fill={look.apronTrim} opacity={0.45} />
          <Stitch d="M156 476 h88 v48 h-88z" color={look.apron === WHITE ? "#B8B4AC" : "#FFFFFF"} opacity={0.4} />
          {look.apronText && (
            <text x={200} y={448} textAnchor="middle" fontSize={30} fontWeight={800} fill={look.apron === WHITE ? RED : WHITE} fontFamily={ZH}>
              {look.apronText}
            </text>
          )}
          {look.glossy && <path d="M146 410 q-10 100 6 220 M168 400 q-4 60 2 110" stroke="#FFFFFF" strokeOpacity={0.22} strokeWidth={8} fill="none" strokeLinecap="round" />}
          <BodyShade d={apron} />
          {look.waistBag && (
            <g>
              <path d="M96 560 Q200 590 304 560" stroke="#3A2A22" strokeWidth={8} fill="none" />
              <rect x={226} y={560} width={70} height={48} rx={8} fill="#5A4A3A" />
              <path d="M232 574 h58" stroke="#8A7A6A" strokeWidth={4} />
              <Stitch d="M230 566 h62 v38 h-62z" color="#C9B8A6" opacity={0.5} />
            </g>
          )}
          {look.towel && (
            <g>
              <path d="M100 360 Q130 330 170 330 L160 420 Q120 430 104 410z" fill="#FFFFFF" stroke="#D7DCE0" strokeWidth={3} />
              <path d="M112 380 h46 M108 398 h46" stroke="#7FA3BF" strokeWidth={3} opacity={0.6} />
            </g>
          )}
        </g>
        <Head mood={mood} speaking={speaking}>
          <Face
            seed={id}
            skin={look.skin}
            shade={look.shade}
            brow={look.style === "bald" || look.style === "receding" ? "#B8B4AC" : look.style === "bun" || look.style === "granny_perm" ? "#6E6C68" : look.hair}
            lips="#B0545A"
            mood={mood}
            speaking={speaking}
            lines={look.lines}
            stubble={look.stubble || look.style === "buzz" || look.style === "cap"}
            hair={<FrontHair look={look} />}
          >
            {look.glasses && (
              <g stroke="#5A4A3A" strokeWidth={4} fill={WHITE} fillOpacity={0.15}>
                <circle cx={166} cy={195} r={22} />
                <circle cx={234} cy={195} r={22} />
                <path d="M188 195 h24" fill="none" />
                <path d="M152 182 l10 -4" stroke={WHITE} strokeOpacity={0.6} strokeWidth={3} />
              </g>
            )}
          </Face>
        </Head>
        <Pose mood={mood} sleeve={look.sleeves ?? look.shirt} skin={look.skin} shade={look.shade} outline="#5B3B2A" rolled={look.rolled} cuff={look.shirt} hand={look.gloves} prop={look.prop} />
      </g>
      <MoodAccent mood={mood} />
    </g>
  );
}
