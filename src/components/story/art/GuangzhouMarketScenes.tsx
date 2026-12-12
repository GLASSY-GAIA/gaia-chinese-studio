/*
 * 广州菜市场 zones, drawn in depth layers (1600×900, the shared scene frame):
 *
 *   back   the market hall: corrugated canopy with skylights, concrete pillars, the aisle running off
 *          to the right with far stalls and non-speaking shoppers as soft silhouettes. Muted and
 *          hazed so the stallholder and the goods read first. Drawn past each edge for parallax.
 *   mid    the stall: a tiled counter, tiered display (crates, bamboo baskets, steel trays, fish
 *          tanks, wooden trays, sacks, a glass case) under the product slots, the red zone sign and
 *          a hanging price board. Static, through the watercolor ink filter.
 *   fx     slow, small motion: swaying bulbs, mist over the greens, bubbles in the tanks, steam.
 *   fore   the counter lip in front of the stallholder and a few dark shapes in the bottom corners
 *          (a crate, a stool, a bucket) that move faster than the scene.
 *
 * Top ~8% and the edges stay calm for the HUD; motion switches off under prefers-reduced-motion
 * (the .myj-* classes from SceneMotionStyle).
 */
import type { ReactNode } from "react";
import { CONTAINER_SLOTS, MARKET_SLOTS, marketZoneById, productsInZone } from "@/data/stories/guangzhou/zones";
import type { MarketZoneId } from "@/types/story";

const VW = 1600;
const VH = 900;
const BLEED = 80;
const RED = "#C8442E";
const RED_D = "#9A2F1E";
const GOLD = "#F6D57A";
const WHITE = "#FFFFFF";
const ZH = "'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif";
const pct = (x: number) => (x / 100) * VW;
const pcty = (y: number) => (y / 100) * VH;

type Tier = "crate" | "basket" | "steel" | "tank" | "tray" | "sack" | "glass" | "table" | "none";

interface ZoneStyle {
  sign: string;
  tier: Tier;
  wall: string;
  /** Warm light colour (the meat stalls' red lamps, the deli's amber). */
  light: string;
  counter: string;
}

const STYLE: Record<MarketZoneId, ZoneStyle> = {
  gzm_entrance: { sign: "东山街市", tier: "table", wall: "#E9E1CF", light: "#FFE7B0", counter: "#D9C7A4" },
  gzm_veg: { sign: "蔬菜区", tier: "crate", wall: "#E4E6D6", light: "#FFF3D6", counter: "#E7EEE6" },
  gzm_fruit: { sign: "水果区", tier: "basket", wall: "#EDE3CF", light: "#FFE8B8", counter: "#F1E6D2" },
  gzm_meat: { sign: "肉类区", tier: "steel", wall: "#E9DCD4", light: "#FF9A8A", counter: "#EDEFF0" },
  gzm_seafood: { sign: "海鲜区", tier: "tank", wall: "#DDE5E6", light: "#D6F0FF", counter: "#E3ECEF" },
  gzm_tofu: { sign: "豆制品区", tier: "tray", wall: "#EAE6DA", light: "#FFF6E0", counter: "#EFEBE0" },
  gzm_dry: { sign: "干货·菌菇·调料", tier: "sack", wall: "#E8DECB", light: "#FFE2B0", counter: "#E6D8BE" },
  gzm_deli: { sign: "熟食区 · 烧味", tier: "glass", wall: "#ECDCC8", light: "#FFC77A", counter: "#F2E8DA" },
  gzm_scale: { sign: "公平秤 · 过秤区", tier: "none", wall: "#E2E4DC", light: "#FFF3D6", counter: "#E7EBE8" },
  gzm_pay: { sign: "扫码付款 · 打包", tier: "none", wall: "#E6E2D8", light: "#FFF3D6", counter: "#EEE8DC" },
};

/* ------------------------------------------------------------------ back (muted hall) */

function Canopy() {
  return (
    <g data-surface="awning">
      <rect x={-BLEED} y={0} width={VW + 2 * BLEED} height={64} fill="#C9C6B8" />
      {/* corrugated roof: low-contrast ribs instead of hard stripes */}
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${i * 60 - BLEED} 0 v64`} stroke="#B5B2A4" strokeOpacity={0.4} strokeWidth={10} />)}
      <rect x={-BLEED} y={40} width={VW + 2 * BLEED} height={24} fill="#A9A597" opacity={0.25} />
      {[260, 900, 1400].map((x) => <rect key={x} x={x - 90} y={6} width={180} height={30} fill="#F4F2E8" opacity={0.8} />)}
      <rect x={-BLEED} y={60} width={VW + 2 * BLEED} height={8} fill="#8F8C80" />
    </g>
  );
}

/** Light beams from the skylights onto the floor. */
function Beams() {
  return (
    <g data-decor opacity={0.16}>
      {[260, 900, 1400].map((x) => <path key={x} d={`M${x - 90} 36 h180 l120 760 h-420z`} fill="#FFF8E0" />)}
    </g>
  );
}

/** A shopper far down the aisle, feet on the aisle floor behind the stall top (FEET), smaller with distance. */
const FEET = 712;
function Shopper({ x, s, color, bag }: { x: number; s: number; color: string; bag?: string }) {
  return (
    <g data-surface="customer" data-full-body data-ground={FEET} transform={`translate(${x} ${FEET - 190 * s}) scale(${s})`}>
      <circle cx={0} cy={0} r={30} fill={color} />
      <path d="M-50 190 q0 -140 50 -140 q50 0 50 140z" fill={color} />
      {bag && <path d="M38 110 h34 l-4 46 h-26z" fill={bag} />}
    </g>
  );
}

/** The aisle on the right: far stalls under the canopy, shoppers, a pillar. */
function Aisle({ wall }: { wall: string }) {
  return (
    <g>
      <rect data-surface="wall" x={-BLEED} y={68} width={VW + 2 * BLEED} height={VH} fill={wall} />
      <path data-surface="aisle" d={`M${pct(62)} ${pcty(14)} L${VW + BLEED} ${pcty(8)} L${VW + BLEED} ${pcty(86)} L${pct(62)} ${pcty(80)}z`} fill="#D8D3C3" />
      {[0, 1, 2, 3].map((i) => {
        const x = pct(66) + i * 150;
        const sc = 1 - i * 0.12;
        return (
          <g key={i} data-surface="stall" opacity={0.6}>
            <rect x={x} y={pcty(44) - i * 8} width={130 * sc} height={pcty(30) * sc} fill={["#C9B48A", "#B8C9A4", "#D9A89A", "#A8C2CC"][i]} />
            <rect x={x - 6} y={pcty(38) - i * 8} width={142 * sc} height={22} fill={[RED, "#3F7F5F", RED, "#2F6FB5"][i]} opacity={0.7} />
          </g>
        );
      })}
      <g opacity={0.32}>
        <Shopper x={pct(72)} s={0.95} color="#5A6470" bag="#C8442E" />
        <Shopper x={pct(86)} s={0.8} color="#6A5A50" />
        <Shopper x={pct(98)} s={0.7} color="#5A6470" bag="#9BC47A" />
      </g>
      <g data-surface="pillar">
        <rect x={pct(63.5)} y={64} width={34} height={pcty(80)} fill="#CFC9B8" />
        <rect x={pct(63.5)} y={pcty(40)} width={34} height={50} fill="#B9B2A0" />
      </g>
    </g>
  );
}

/** Warm terracotta market tiles, a little wet: perspective grout lines and soft puddle sheen. */
function Floor({ y = 780 }: { y?: number }) {
  const rows = [0.22, 0.5, 0.82];
  return (
    <g data-surface="floor" data-plane data-depth-floor>
      <rect x={-BLEED} y={y} width={VW + 2 * BLEED} height={VH - y} fill="#C99478" />
      <rect x={-BLEED} y={y} width={VW + 2 * BLEED} height={18} fill="#A8765C" opacity={0.35} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${i * 130 - 100} ${y} L${(i * 130 - 100 - 800) * 1.35 + 800} ${VH}`} stroke="#A06A50" strokeOpacity={0.35} strokeWidth={2} />)}
      {rows.map((k) => <path key={k} d={`M${-BLEED} ${y + (VH - y) * k} H${VW + BLEED}`} stroke="#A06A50" strokeOpacity={0.3} strokeWidth={2} />)}
      {/* wet sheen: puddles catch the morning light */}
      <g data-surface="puddle">
        <ellipse cx={pct(78)} cy={y + 50} rx={180} ry={14} fill="#FFF3DC" opacity={0.35} />
        <ellipse cx={pct(30)} cy={y + 80} rx={120} ry={8} fill="#FFF3DC" opacity={0.25} />
      </g>
    </g>
  );
}

function Haze() {
  return <rect data-decor x={-BLEED} y={0} width={VW + 2 * BLEED} height={VH} fill="#F7F1E3" opacity={0.16} />;
}

/** The entrance: a Guangzhou arcade street (骑楼) beyond the market gate. */
function Street() {
  return (
    <g>
      <rect data-surface="sky" x={-BLEED} y={0} width={VW + 2 * BLEED} height={VH} fill="#D9E4E6" />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = -BLEED + i * 360;
        return (
          <g key={i} data-surface="building" opacity={0.55}>
            <rect x={x} y={120} width={340} height={480} fill={["#E8D2B0", "#D9C2A0", "#E3CDB8", "#D2C7A8", "#E6D6BE"][i]} />
            {[0, 1, 2].map((k) => <rect key={k} x={x + 30 + k * 104} y={170} width={70} height={90} fill="#B8A88A" />)}
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M${x + k * 85} 600 v-170 q42 -50 85 0 v170`} fill="#C9B896" />)}
          </g>
        );
      })}
      <g data-surface="tree" data-ground={780} className="myj-sway" opacity={0.6}>
        <path d={`M${pct(92)} 780 q-10 -300 20 -500`} stroke="#6A5A44" strokeWidth={26} fill="none" />
        <ellipse cx={pct(93)} cy={pcty(22)} rx={170} ry={110} fill="#7FA36A" />
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------ mid (the stall, crisp) */

function ZoneSign({ text }: { text: string }) {
  const x = pct(14);
  const w = pct(36);
  return (
    <g data-surface="shopSign">
      <path d={`M${x + 40} 40 v28 M${x + w - 40} 40 v28`} stroke="#5A5048" strokeWidth={3} />
      <rect x={x} y={68} width={w} height={46} rx={5} fill={RED} stroke={RED_D} strokeWidth={4} />
      <text x={x + w / 2} y={102} textAnchor="middle" fontSize={30} fontWeight={800} fill={GOLD} fontFamily={ZH} letterSpacing={3}>
        {text}
      </text>
    </g>
  );
}

/** The hanging 今日价 board on the right, with three of the zone's illustrative prices. */
function PriceBoard({ zone }: { zone: MarketZoneId }) {
  const items = productsInZone(zone).filter((p) => p.price > 0).slice(0, 3);
  if (!items.length) return null;
  return (
    <g data-surface="board">
      <path d="M1080 68 v28 M1220 68 v28" stroke="#5A5048" strokeWidth={3} />
      <rect x={1040} y={96} width={220} height={120} rx={4} fill="#2F3B34" stroke="#5A5048" strokeWidth={4} />
      <text x={1150} y={124} textAnchor="middle" fontSize={20} fontWeight={800} fill={GOLD} fontFamily={ZH}>
        今日价
      </text>
      {items.map((p, i) => (
        <text key={p.id} x={1150} y={152 + i * 24} textAnchor="middle" fontSize={17} fontWeight={600} fill={WHITE} fontFamily={ZH}>
          {p.productName} {p.price}元/{p.unit}
        </text>
      ))}
    </g>
  );
}

/** One container under a product slot. */
function Container({ tier, x, y, w, h }: { tier: Tier; x: number; y: number; w: number; h: number }) {
  const base = y + h;
  switch (tier) {
    case "crate":
      return (
        <g data-surface="showcase">
          <rect x={x - 4} y={base - h * 0.32} width={w + 8} height={h * 0.32 + 10} fill="#3F8A55" />
          {[0.2, 0.45, 0.7].map((t) => <rect key={t} x={x + w * t} y={base - h * 0.28} width={w * 0.14} height={h * 0.2} fill="#2F6B43" />)}
        </g>
      );
    case "basket":
      return (
        <g>
          <path d={`M${x - 6} ${base - h * 0.3} h${w + 12} l-10 ${h * 0.3 + 10} h${-w + 8}z`} fill="#C99A5A" />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${x - 4} ${base - h * 0.3 + i * 8} h${w + 8}`} stroke="#A87A3E" strokeWidth={2.5} />)}
        </g>
      );
    case "steel":
      return <rect x={x - 6} y={base - 12} width={w + 12} height={20} rx={4} fill="#C7CED4" stroke="#8C939A" strokeWidth={2} />;
    case "tank":
      return (
        <g>
          <rect x={x - 6} y={y + 6} width={w + 12} height={h} fill="#A9D6E6" opacity={0.75} />
          <rect x={x - 6} y={y + 6} width={w + 12} height={h} fill="none" stroke="#5A6470" strokeWidth={5} />
          <rect x={x - 6} y={y + 6} width={w + 12} height={16} fill="#7FB4D6" opacity={0.8} />
        </g>
      );
    case "tray":
      return <path d={`M${x - 6} ${base - 10} h${w + 12} l-6 18 h${-w}z`} fill="#B98A55" stroke="#8F6B3E" strokeWidth={2} />;
    case "sack":
      return (
        <g>
          <path d={`M${x} ${base - h * 0.42} q${w / 2} -14 ${w} 0 l6 ${h * 0.42 + 8} h${-w - 12}z`} fill="#D9C29A" stroke="#A8905F" strokeWidth={2} />
          <path d={`M${x} ${base - h * 0.42} q${w / 2} 12 ${w} 0`} stroke="#A8905F" strokeWidth={3} fill="none" />
        </g>
      );
    case "glass":
      return y < pcty(30) ? (
        <rect x={x - 6} y={y - 4} width={w + 12} height={8} fill="#8C939A" />
      ) : (
        <g>
          <rect x={x - 6} y={base - 10} width={w + 12} height={14} fill="#F4F1EA" stroke="#C7CED4" strokeWidth={2} />
        </g>
      );
    case "table":
      return <rect x={x - 8} y={base - 6} width={w + 16} height={14} fill="#B98A55" />;
    default:
      return null;
  }
}

/** The tiered stand behind the slots, and its containers. */
function Stand({ zone, tier }: { zone: MarketZoneId; tier: Tier }) {
  // Containers only under goods (g1, g2, …) and the stall's own empty tank / tray / glass case.
  const slots = Object.entries(MARKET_SLOTS[zone]).filter(([k]) => /^g\d+$/.test(k) || CONTAINER_SLOTS.has(k));
  if (!slots.length || tier === "none") return null;
  const rows = [...new Set(slots.map(([, b]) => b.y))].sort((a, b) => a - b);
  const x0 = pct(1.8);
  const x1 = pct(64);
  const top = pcty(rows[0]) - 16;
  const bottom = pcty(rows[rows.length - 1] + 19) + 22;
  return (
    <g data-surface="stall">
      {tier !== "table" && <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={tier === "glass" ? "#F6EEE0" : tier === "tank" ? "#C9D8DC" : "#E9DFC9"} />}
      {tier === "glass" && <rect x={x0} y={pcty(34)} width={x1 - x0} height={bottom - pcty(34)} fill="#DDEFF5" opacity={0.5} stroke="#8C939A" strokeWidth={6} />}
      {tier !== "table" &&
        rows.map((r) => (
          <g key={r}>
            <rect x={x0} y={pcty(r + 19)} width={x1 - x0} height={12} fill={tier === "steel" ? "#AEB6BD" : "#A8875A"} />
          </g>
        ))}
      {slots.map(([k, b]) => (
        <Container key={k} tier={tier} x={pct(b.x)} y={pcty(b.y)} w={pct(b.w)} h={pcty(b.h)} />
      ))}
      {slots.filter(([k]) => k === "tank").map(([k, b]) => <Aerator key={k} x={pct(b.x)} y={pcty(b.y)} w={pct(b.w)} h={pcty(b.h)} />)}
    </g>
  );
}

/** The air pump on the empty tank (鱼缸): a hose and a column of bubbles. */
function Aerator({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const cx = x + w * 0.7;
  return (
    <g data-surface="tank">
      <rect x={x + w - 34} y={y - 8} width={34} height={20} rx={4} fill="#5A6470" />
      <path d={`M${x + w - 20} ${y + 12} V${y + h - 8} H${cx}`} stroke="#2F3B34" strokeWidth={3} fill="none" />
      <rect x={cx - 10} y={y + h - 12} width={20} height={8} rx={3} fill="#8C939A" />
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={cx + (i % 2 ? 6 : -4)} cy={y + h - 24 - i * 22} r={4 + (i % 3)} fill="#FFFFFF" opacity={0.75} />)}
    </g>
  );
}

/** The stainless fish-prep bench under the tanks (sink, scaling and gutting sit on it). */
function PrepBench() {
  const x0 = pct(1.8);
  const x1 = pct(46);
  return (
    <g data-surface="chopping">
      <rect x={x0} y={pcty(60)} width={x1 - x0} height={pcty(19)} fill="#D5DBDF" />
      <path d={`M${x0} ${pcty(60)} h${x1 - x0}`} stroke="#8C939A" strokeWidth={6} />
      {[0.33, 0.66].map((f) => <path key={f} d={`M${x0 + (x1 - x0) * f} ${pcty(60)} v${pcty(19)}`} stroke="#B8C0C6" strokeWidth={2} />)}
    </g>
  );
}

/** The tiled stall counter along the bottom left (under the dialogue). */
function Counter({ color }: { color: string }) {
  return (
    <g data-surface="counter">
      <rect x={-BLEED} y={716} width={1110 + BLEED} height={VH - 716} fill={color} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 92} 716 v184`} stroke="#C9CFC8" strokeWidth={2} />)}
      {[760, 820].map((y) => <path key={y} d={`M${-BLEED} ${y} h${1110 + BLEED}`} stroke="#C9CFC8" strokeWidth={2} />)}
      <rect x={-BLEED} y={708} width={1110 + BLEED} height={14} fill="#7FA48A" />
    </g>
  );
}

function Archway() {
  return (
    <g data-surface="archway">
      <rect x={pct(2)} y={pcty(4)} width={34} height={pcty(82)} fill="#8F3B2A" />
      <rect x={pct(61)} y={pcty(4)} width={34} height={pcty(82)} fill="#8F3B2A" />
      <path d={`M${pct(0)} ${pcty(3)} h${pct(66)} l-30 -24 h${-pct(66) + 60}z`} fill="#5A6E5A" />
      <rect x={pct(6)} y={pcty(2.5)} width={pct(54)} height={pcty(12.5)} rx={6} fill={RED} stroke={GOLD} strokeWidth={6} />
      <text x={pct(33)} y={pcty(11.6)} textAnchor="middle" fontSize={64} fontWeight={900} fill={GOLD} fontFamily={ZH} letterSpacing={18}>
        东山街市
      </text>
      <text x={pct(33)} y={pcty(18.5)} textAnchor="middle" fontSize={20} fontWeight={700} fill="#5A5048" fontFamily={ZH}>
        (示例街市 · Illustrative market)
      </text>
    </g>
  );
}

function Scale() {
  return (
    <g data-surface="scale">
      {/* the weighing table */}
      <rect x={pct(20)} y={pcty(60)} width={pct(46)} height={pcty(20)} fill="#B98A55" />
      <rect x={pct(20)} y={pcty(58)} width={pct(46)} height={pcty(3)} fill="#8F6B3E" />
      <rect x={pct(1.8)} y={pcty(77)} width={pct(62)} height={12} fill="#A8875A" />
    </g>
  );
}

function PayCounter() {
  return (
    <g data-surface="checkout">
      <rect x={pct(1.8)} y={pcty(52)} width={pct(56)} height={10} fill="#A8875A" />
      <rect x={pct(1.8)} y={pcty(77)} width={pct(62)} height={12} fill="#A8875A" />
      {/* bags hanging on a rail */}
      <path d={`M${pct(40)} ${pcty(14)} h${pct(22)}`} stroke="#8C939A" strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${pct(41) + i * 80} ${pcty(14)} l-14 70 h44 z`} fill={["#E8F0F4", "#F4E4E4", "#E8F0F4", "#9BC47A"][i]} opacity={0.9} stroke="#B8C6CE" strokeWidth={2} />)}
      <text x={pct(51)} y={pcty(30)} textAnchor="middle" fontSize={22} fontWeight={800} fill="#3F7F5F" fontFamily={ZH}>
        生熟分开装
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------ fx */

function Bulbs() {
  return (
    <g data-surface="bulb">
      {[pct(12), pct(36), pct(58), pct(80)].map((x, i) => (
        <g key={i} className="myj-swing" style={{ animationDelay: `${i * 0.7}s` }}>
          <path d={`M${x} 64 v${38 + (i % 2) * 14}`} stroke="#3A3A3A" strokeWidth={3} />
          <path d={`M${x - 26} ${102 + (i % 2) * 14} q26 -20 52 0z`} fill="#3F6B55" />
          <circle cx={x} cy={110 + (i % 2) * 14} r={10} fill="#FFE7A8" />
        </g>
      ))}
    </g>
  );
}

function Bubbles() {
  return (
    <g data-decor fill={WHITE} opacity={0.75}>
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} className="myj-rise" style={{ animationDelay: `${(i * 0.37) % 3.6}s` }} cx={pct(5 + (i % 4) * 15.5)} cy={pcty([30, 53, 76][i % 3])} r={4 + (i % 3)} />
      ))}
    </g>
  );
}

function Mist() {
  return <rect data-decor className="myj-mist" x={pct(2)} y={pcty(12)} width={pct(62)} height={pcty(64)} fill={WHITE} opacity={0.12} />;
}

function Steam({ x, y }: { x: number; y: number }) {
  return (
    <g data-decor fill="none" stroke={WHITE} strokeWidth={6} strokeLinecap="round" opacity={0.8}>
      {[0, 1.2, 2.4].map((d, i) => (
        <path key={i} className="myj-rise" style={{ animationDelay: `${d}s` }} d={`M${x + i * 16 - 16} ${y} q-10 -18 0 -36 q10 -18 0 -36`} />
      ))}
    </g>
  );
}

/* ------------------------------------------------------------------ fore */

function ForeCounter() {
  // The stall top in front of the stallholder (hides below the waist).
  return (
    <g data-surface="counter">
      <rect x={pct(63)} y={pcty(78)} width={VW - pct(63) + BLEED} height={pcty(24)} fill="#6A5A48" />
      <rect x={pct(63)} y={pcty(76.5)} width={VW - pct(63) + BLEED} height={pcty(2.5)} fill="#8C7A62" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={pct(64) + i * 100} y={pcty(82)} width={84} height={pcty(16)} fill="#5A4A3A" opacity={0.6} />)}
    </g>
  );
}

function Bucket({ x }: { x: number }) {
  return (
    <g data-surface="bucket" transform={`translate(${x} ${pcty(88)})`}>
      <path d="M0 0 h120 l-12 90 h-96z" fill="#3F6B8F" />
      <ellipse cx={60} cy={0} rx={60} ry={12} fill="#2F5070" />
    </g>
  );
}

/* ------------------------------------------------------------------ public layers */

export function MarketBack({ id }: { id: MarketZoneId }) {
  const st = STYLE[id];
  return (
    <g data-layer="back">
      {id === "gzm_entrance" ? <Street /> : <Aisle wall={st.wall} />}
      <Canopy />
      <Beams />
      <Floor />
      <Haze />
    </g>
  );
}

export function MarketMid({ id }: { id: MarketZoneId }) {
  const st = STYLE[id];
  return (
    <g data-layer="mid" filter="url(#myjInkSoft)">
      {id === "gzm_entrance" && <Archway />}
      {id !== "gzm_entrance" && <PriceBoard zone={id} />}
      <Stand zone={id} tier={st.tier} />
      {id !== "gzm_entrance" && <ZoneSign text={st.sign} />}
      {id === "gzm_seafood" && <PrepBench />}
      {id === "gzm_scale" && <Scale />}
      {id === "gzm_pay" && <PayCounter />}
      <Counter color={st.counter} />
    </g>
  );
}

export function MarketFx({ id }: { id: MarketZoneId }): ReactNode {
  return (
    <g data-layer="fx">
      <Bulbs />
      {id === "gzm_veg" && <Mist />}
      {id === "gzm_seafood" && <Bubbles />}
      {(id === "gzm_deli" || id === "gzm_entrance") && <Steam x={pct(id === "gzm_deli" ? 46 : 26)} y={pcty(id === "gzm_deli" ? 56 : 60)} />}
    </g>
  );
}

export function MarketFore({ id }: { id: MarketZoneId }) {
  return (
    <g data-layer="fore">
      <ForeCounter />
      {id === "gzm_seafood" && <Bucket x={pct(-2)} />}
      {id === "gzm_veg" && (
        <g data-surface="crate" transform={`translate(${pct(-2)} ${pcty(86)})`}>
          <rect width={190} height={90} fill="#2F6B43" />
          {[20, 70, 120].map((x) => <rect key={x} x={x} y={16} width={30} height={50} fill="#245536" />)}
          <path d="M10 0 q30 -40 60 -8 q30 -36 60 0 q30 -30 50 4z" fill="#4E9A45" />
        </g>
      )}
    </g>
  );
}

/** Warm market light + soft vignette; the meat stalls glow red, the deli amber. */
export function MarketLighting({ id }: { id: MarketZoneId }) {
  const st = STYLE[id];
  return (
    <g data-warm-light pointerEvents="none">
      <defs>
        <radialGradient id={`gzmLight-${id}`} cx="35%" cy="18%" r="80%">
          <stop offset="0%" stopColor={st.light} stopOpacity={0.3} />
          <stop offset="100%" stopColor={st.light} stopOpacity={0} />
        </radialGradient>
        <radialGradient id="gzmVignette" cx="50%" cy="50%" r="75%">
          <stop offset="62%" stopColor="#2A2018" stopOpacity={0} />
          <stop offset="100%" stopColor="#2A2018" stopOpacity={0.24} />
        </radialGradient>
      </defs>
      <rect width={VW} height={VH} fill={`url(#gzmLight-${id})`} />
      <rect width={VW} height={VH} fill="url(#gzmVignette)" />
    </g>
  );
}

/** The zone's Chinese name (for thumbnails and labels). */
export const marketSignText = (id: MarketZoneId) => (id === "gzm_entrance" ? marketZoneById(id).zh : STYLE[id].sign);
