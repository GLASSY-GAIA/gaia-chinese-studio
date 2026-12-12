"use client";
import type { ReactNode } from "react";
import { milestonesBefore, officeSampleAt, STAGE_W, type GuangdongProp } from "@/data/stories/guangdong/world";
import type { GuangdongBackgroundId, NpcId } from "@/types/story";
import type { FigureMood } from "../art/Figure";
import { PerspectiveFloor, WarmLight } from "../SceneDepthLayout";
import { LookPerson, type Look } from "./SichuanFoodScenes";

/*
 * 广东工厂参观记: original 2.5D scenes drawn in SVG (viewBox 0 0 1200 675), the same contract as the
 * other 1200-wide stories.
 *
 *   GuangdongRoom      the backdrop of one scene (walls, floor in perspective, the light)
 *   GuangdongPropArt   one teachable prop drawn exactly inside its rectangle
 *   GuangdongPerson    the speaking NPC on the shared Figure rig (each with a hairstyle of their own)
 *
 * The office's project board shows the sourcing milestones reached before the event being played,
 * and the desk holds the approved fan sample (later the humidifier prototype) once it exists.
 * No real logos, brands or company names; signs carry only generic words.
 */

const INK = "#37343A";
const FONT = "'Noto Sans SC','PingFang SC',sans-serif";

/** Where the floor meets the back wall, per scene (matches scenePhysics.ts). */
export const GD_FLOOR: Record<GuangdongBackgroundId, number> = {
  hcmc_trading_office: 462,
  guangzhou_airport_hsr: 455,
  dongguan_business_hotel: 455,
  dongguan_factory_showroom: 455,
  dongguan_assembly_workshop: 455,
  dongguan_qc_testing_lab: 450,
  dongguan_warehouse_loading: 450,
  dongguan_conference_room: 455,
  foshan_alternative_factory: 455,
  shenzhen_rd_electronics_hub: 455,
  guangzhou_canton_fair: 455,
};

type Box = { x: number; y: number; w: number; h: number };
type Ctx = { eventId?: string | null };
type Draw = (b: Box, ctx: Ctx) => ReactNode;

const text = (x: number, y: number, s: string, size: number, fill = INK, anchor: "start" | "middle" | "end" = "middle", weight = 800) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={fill} fontFamily={FONT}>
    {s}
  </text>
);

const sign = (b: Box, bg: string, label: string, fg = "#FFFDF9", size = 26) => (
  <g>
    <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={bg} stroke={INK} strokeWidth={3} />
    {text(b.x + b.w / 2, b.y + b.h / 2 + size * 0.36, label, size, fg)}
  </g>
);

const frame = (b: Box, bg: string, children: ReactNode) => (
  <g>
    <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={bg} stroke={INK} strokeWidth={3} />
    {children}
  </g>
);

const lines = (b: Box, n: number, inset = 12, color = "#A9A7AE", from = 0.2) =>
  Array.from({ length: n }, (_, i) => {
    const y = b.y + b.h * (from + ((1 - from - 0.1) * i) / Math.max(1, n - 1));
    return <path key={i} d={`M${b.x + inset} ${y} H${b.x + b.w - inset - (i % 2) * 18}`} stroke={color} strokeWidth={3} strokeLinecap="round" />;
  });

const windowArt = (b: Box, sky: string, skyline: string) => (
  <g>
    <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={sky} stroke={INK} strokeWidth={3} />
    {[0.06, 0.22, 0.4, 0.56, 0.74, 0.86].map((t, i) => (
      <rect key={t} x={b.x + b.w * t} y={b.y + b.h * (0.42 + (i % 3) * 0.1)} width={b.w * 0.12} height={b.h * (0.58 - (i % 3) * 0.1)} fill={skyline} />
    ))}
    <path d={`M${b.x + b.w / 2} ${b.y} V${b.y + b.h} M${b.x} ${b.y + b.h * 0.4} H${b.x + b.w}`} stroke="#FFFDF9" strokeWidth={5} />
  </g>
);

const plant = (b: Box) => (
  <g>
    <path d={`M${b.x + 12} ${b.y + b.h - 54} h${b.w - 24} l-6 54 h${-(b.w - 36)}z`} fill="#D98A5F" stroke={INK} strokeWidth={2.5} />
    {[-0.3, -0.1, 0.1, 0.3].map((t, i) => (
      <path key={t} d={`M${b.x + b.w / 2} ${b.y + b.h - 54} Q${b.x + b.w / 2 + t * b.w * 2} ${b.y + b.h * 0.3} ${b.x + b.w / 2 + t * b.w * 1.4} ${b.y + 4 + i * 6}`} stroke="#4E8A55" strokeWidth={10} fill="none" strokeLinecap="round" />
    ))}
  </g>
);

const laptop = (b: Box) => (
  <g>
    <path d={`M${b.x + 14} ${b.y} h${b.w - 28} v${b.h - 14} h${-(b.w - 28)}z`} fill="#4A4550" stroke={INK} strokeWidth={2.5} />
    <rect x={b.x + 20} y={b.y + 6} width={b.w - 40} height={b.h - 26} fill="#9CC9E4" />
    <path d={`M${b.x + 26} ${b.y + 18} h${b.w * 0.4} M${b.x + 26} ${b.y + 28} h${b.w * 0.3}`} stroke="#FFFDF9" strokeWidth={3} />
    <path d={`M${b.x} ${b.y + b.h} l10 -14 h${b.w - 20} l10 14z`} fill="#A9A7AE" stroke={INK} strokeWidth={2.5} />
  </g>
);

const paper = (b: Box, fill = "#FFFDF9", ink = "#FF8383") => (
  <g>
    <path d={`M${b.x + 6} ${b.y} h${b.w - 6} l-6 ${b.h} h${-(b.w - 6)}z`} fill={fill} stroke={INK} strokeWidth={2} />
    <path d={`M${b.x + 12} ${b.y + b.h * 0.4} h${b.w * 0.5} M${b.x + 10} ${b.y + b.h * 0.72} h${b.w * 0.36}`} stroke={ink} strokeWidth={2.5} />
  </g>
);

/** The 12-inch desk fan (the product of the whole story). */
const fan = (b: Box, body = "#FFFDF9", accent = "#FF8383") => {
  const cx = b.x + b.w / 2;
  const r = Math.min(b.w / 2 - 2, b.h * 0.34);
  const cy = b.y + r + 2;
  return (
    <g>
      <path d={`M${cx - b.w * 0.36} ${b.y + b.h} q0 -12 ${b.w * 0.36} -14 q${b.w * 0.36} 2 ${b.w * 0.36} 14z`} fill={body} stroke={INK} strokeWidth={2.5} />
      <rect x={cx - 5} y={cy + r - 2} width={10} height={b.y + b.h - 14 - (cy + r - 2)} fill={body} stroke={INK} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={r} fill="#E3EEF2" stroke={INK} strokeWidth={2.5} />
      {[0, 120, 240].map((a) => (
        <ellipse key={a} cx={cx} cy={cy - r * 0.45} rx={r * 0.22} ry={r * 0.45} fill={accent} stroke={INK} strokeWidth={1.5} transform={`rotate(${a} ${cx} ${cy})`} />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.16} fill={INK} />
      {[0.35, 0.7].map((t) => <circle key={t} cx={cx} cy={cy} r={r * t} fill="none" stroke="#A9A7AE" strokeWidth={1.2} />)}
    </g>
  );
};

/** The compact humidifier of the HSK 7 collection (detachable tank). */
const humidifier = (b: Box, body = "#FFFDF9", tank = "#9CC9E4") => (
  <g>
    <rect x={b.x + 4} y={b.y + b.h * 0.18} width={b.w - 8} height={b.h * 0.5} rx={b.w * 0.25} fill={tank} stroke={INK} strokeWidth={2.5} opacity={0.95} />
    <rect x={b.x + 2} y={b.y + b.h * 0.62} width={b.w - 4} height={b.h * 0.38} rx={8} fill={body} stroke={INK} strokeWidth={2.5} />
    <circle cx={b.x + b.w / 2} cy={b.y + b.h * 0.82} r={4} fill="#FF8383" />
    <path d={`M${b.x + b.w / 2} ${b.y + b.h * 0.16} q-8 -8 0 -14 q8 -6 0 -12`} stroke="#C9DCE6" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

const lamp = (b: Box) => (
  <g>
    <ellipse cx={b.x + b.w / 2} cy={b.y + b.h - 4} rx={b.w / 2 - 4} ry={5} fill="#FFFDF9" stroke={INK} strokeWidth={2} />
    <path d={`M${b.x + b.w / 2} ${b.y + b.h - 6} L${b.x + b.w * 0.35} ${b.y + b.h * 0.4} L${b.x + b.w * 0.6} ${b.y + 16}`} stroke={INK} strokeWidth={4} fill="none" />
    <path d={`M${b.x + b.w * 0.42} ${b.y + 4} l${b.w * 0.5} 10 l-8 18z`} fill="#FFC193" stroke={INK} strokeWidth={2.5} />
  </g>
);

const kettle = (b: Box) => (
  <g>
    <rect x={b.x + 2} y={b.y + b.h - 8} width={b.w - 4} height={8} rx={3} fill="#4A4550" />
    <path d={`M${b.x + 8} ${b.y + b.h - 8} l4 ${-(b.h - 22)} q${b.w * 0.3} -10 ${b.w * 0.6} 0 l4 ${b.h - 22}z`} fill="#E3EEF2" stroke={INK} strokeWidth={2.5} />
    <path d={`M${b.x + b.w - 10} ${b.y + 18} q14 6 0 ${b.h * 0.5}`} stroke={INK} strokeWidth={4} fill="none" />
    <path d={`M${b.x + 10} ${b.y + 20} l-10 -8`} stroke={INK} strokeWidth={4} />
  </g>
);

const purifier = (b: Box) => (
  <g>
    <rect x={b.x + 2} y={b.y + 2} width={b.w - 4} height={b.h - 4} rx={10} fill="#F4F1EA" stroke={INK} strokeWidth={2.5} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${b.x + 12} ${b.y + b.h * (0.35 + i * 0.11)} h${b.w - 24}`} stroke="#A9A7AE" strokeWidth={2} />)}
    <circle cx={b.x + b.w / 2} cy={b.y + b.h * 0.18} r={6} fill="#B9D8A8" stroke={INK} strokeWidth={2} />
  </g>
);

const carton = (b: Box, label = true) => (
  <g>
    <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#D9B48A" stroke={INK} strokeWidth={2.5} />
    <path d={`M${b.x + b.w / 2} ${b.y} V${b.y + b.h * 0.3}`} stroke="#B98E62" strokeWidth={5} />
    {label && <rect x={b.x + b.w * 0.2} y={b.y + b.h * 0.5} width={b.w * 0.6} height={b.h * 0.26} fill="#FFFDF9" stroke={INK} strokeWidth={1.5} />}
  </g>
);

const cartonStack = (b: Box) => {
  const cols = 2;
  const rows = 3;
  const w = b.w / cols;
  const h = b.h / rows;
  return <g>{Array.from({ length: rows * cols }, (_, i) => <g key={i}>{carton({ x: b.x + (i % cols) * w, y: b.y + Math.floor(i / cols) * h, w, h }, i % 2 === 0)}</g>)}</g>;
};

/** A workbench / line / counter seen in 2.5D: top strip, front face and legs. */
const bench = (b: Box, top: string, front: string, legs = "#5B6470", conveyor = false) => (
  <g>
    <path d={`M${b.x + 14} ${b.y} H${b.x + b.w - 14} L${b.x + b.w} ${b.y + 18} H${b.x}z`} fill={top} stroke={INK} strokeWidth={2.5} />
    <rect x={b.x} y={b.y + 18} width={b.w} height={Math.min(34, b.h * 0.3)} fill={front} stroke={INK} strokeWidth={2.5} />
    {conveyor && Array.from({ length: Math.floor(b.w / 40) }, (_, i) => <circle key={i} cx={b.x + 20 + i * 40} cy={b.y + 18 + Math.min(34, b.h * 0.3) / 2} r={6} fill="#A9A7AE" stroke={INK} strokeWidth={1.5} />)}
    {[b.x + 10, b.x + b.w / 2 - 6, b.x + b.w - 22].map((x) => <rect key={x} x={x} y={b.y + 18 + Math.min(34, b.h * 0.3)} width={12} height={b.h - 18 - Math.min(34, b.h * 0.3)} fill={legs} stroke={INK} strokeWidth={2} />)}
  </g>
);

const shelfUnit = (b: Box, frameFill: string, items: (x: number, y: number, w: number, i: number) => ReactNode, rows = 3) => {
  const rowH = b.h / rows;
  return (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={frameFill} stroke={INK} strokeWidth={3} />
      {Array.from({ length: rows }, (_, r) => (
        <g key={r}>
          <rect x={b.x + 6} y={b.y + rowH * (r + 1) - 8} width={b.w - 12} height={8} fill="#FFFDF9" stroke={INK} strokeWidth={1.5} />
          {items(b.x + 10, b.y + rowH * (r + 1) - 8, b.w - 20, r)}
        </g>
      ))}
    </g>
  );
};

const suitcase = (b: Box, fill = "#FF8383") => (
  <g>
    <path d={`M${b.x + b.w * 0.3} ${b.y + 18} V${b.y} H${b.x + b.w * 0.7} V${b.y + 18}`} stroke={INK} strokeWidth={4} fill="none" />
    <rect x={b.x} y={b.y + 18} width={b.w} height={b.h - 28} rx={8} fill={fill} stroke={INK} strokeWidth={2.5} />
    {[0.3, 0.7].map((t) => <path key={t} d={`M${b.x + b.w * t} ${b.y + 26} V${b.y + b.h - 18}`} stroke="#D45C66" strokeWidth={3} />)}
    {[b.x + 10, b.x + b.w - 10].map((x) => <circle key={x} cx={x} cy={b.y + b.h - 5} r={5} fill={INK} />)}
  </g>
);

const machineBox = (b: Box, body: string, label: string) => (
  <g>
    <rect x={b.x} y={b.y} width={b.w} height={b.h - 12} rx={6} fill={body} stroke={INK} strokeWidth={3} />
    <rect x={b.x + 4} y={b.y + b.h - 12} width={b.w - 8} height={12} fill="#4A4550" />
    <rect x={b.x + b.w * 0.12} y={b.y + 16} width={b.w * 0.42} height={b.h * 0.22} fill="#2B3A4A" stroke={INK} strokeWidth={2} />
    <path d={`M${b.x + b.w * 0.16} ${b.y + 30} h${b.w * 0.2} M${b.x + b.w * 0.16} ${b.y + 42} h${b.w * 0.3}`} stroke="#B9D8A8" strokeWidth={3} />
    {[0, 1, 2].map((i) => <circle key={i} cx={b.x + b.w * 0.7 + i * 14} cy={b.y + 30} r={5} fill={["#B9D8A8", "#F2C14E", "#FF3737"][i]} stroke={INK} strokeWidth={1.5} />)}
    {text(b.x + b.w / 2, b.y + b.h * 0.58, label, Math.min(22, b.w / 6), "#FFFDF9")}
  </g>
);

/* ------------------------------------------------------------------ props, by scene */

const OFFICE: Record<string, Draw> = {
  window: (b) => windowArt(b, "#BFE3F2", "#7FA9C9"),
  board: (b, ctx) => {
    const done = milestonesBefore(ctx.eventId);
    return frame(b, "#FFFDF9", (
      <>
        <rect x={b.x} y={b.y} width={b.w} height={26} fill="#FF8383" stroke={INK} strokeWidth={3} />
        {text(b.x + b.w / 2, b.y + 19, "采购项目", 16, "#FFFDF9")}
        {done.length === 0
          ? text(b.x + b.w / 2, b.y + b.h / 2 + 14, "新项目", 18, "#A9A7AE")
          : done.slice(-5).map((m, i) => (
              <g key={m.id} data-milestone={m.id}>
                <rect x={b.x + 10} y={b.y + 34 + i * 22} width={14} height={14} fill="#B9D8A8" stroke={INK} strokeWidth={1.5} />
                <path d={`M${b.x + 12} ${b.y + 41 + i * 22} l4 4 l7 -8`} stroke={INK} strokeWidth={2} fill="none" />
                {text(b.x + 30, b.y + 46 + i * 22, m.zh, 13, INK, "start", 700)}
              </g>
            ))}
      </>
    ));
  },
  map: (b) =>
    frame(b, "#E3EEF2", (
      <>
        <path d={`M${b.x + 20} ${b.y + 30} q30 -10 50 10 q10 30 -10 60`} fill="#B9D8A8" stroke={INK} strokeWidth={2} />
        <path d={`M${b.x + 90} ${b.y + 20} q30 0 40 20 l-14 20 q-20 -6 -30 -10z`} fill="#F2E3C2" stroke={INK} strokeWidth={2} />
        <path d={`M${b.x + 52} ${b.y + 86} Q${b.x + 90} ${b.y + 70} ${b.x + 110} ${b.y + 40}`} stroke="#FF3737" strokeWidth={3} strokeDasharray="6 5" fill="none" />
        <circle cx={b.x + 52} cy={b.y + 86} r={5} fill="#FF3737" />
        <circle cx={b.x + 110} cy={b.y + 40} r={5} fill="#FF3737" />
      </>
    )),
  plant: (b) => plant(b),
  laptop: (b) => laptop(b),
  catalog: (b) => paper(b, "#FFC193", "#FF3737"),
  passport: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={3} fill="#9E2B2B" stroke={INK} strokeWidth={2} />
      <circle cx={b.x + b.w / 2} cy={b.y + b.h / 2} r={5} fill="none" stroke="#F2C14E" strokeWidth={1.5} />
    </g>
  ),
  sample: (b, ctx) => (officeSampleAt(ctx.eventId) === "humidifier" ? humidifier({ ...b, x: b.x + 8, w: b.w - 16, y: b.y + 8, h: b.h - 8 }) : fan(b)),
  desk: (b) => bench(b, "#E3C49A", "#C99A6E", "#8F5229"),
  chair: (b) => (
    <g>
      <rect x={b.x + 16} y={b.y} width={b.w - 32} height={b.h * 0.5} rx={10} fill="#4A4550" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x + 6} y={b.y + b.h * 0.5} width={b.w - 12} height={20} rx={8} fill="#3A3640" stroke={INK} strokeWidth={2.5} />
      <path d={`M${b.x + b.w / 2} ${b.y + b.h * 0.5 + 20} V${b.y + b.h - 16}`} stroke="#A9A7AE" strokeWidth={8} />
      <path d={`M${b.x + 10} ${b.y + b.h - 8} L${b.x + b.w / 2} ${b.y + b.h - 20} L${b.x + b.w - 10} ${b.y + b.h - 8}`} stroke="#5B5766" strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
  ),
  suitcase: (b) => suitcase(b),
};

const AIRPORT: Record<string, Draw> = {
  board: (b) =>
    frame(b, "#2B3A4A", (
      <>
        {text(b.x + 12, b.y + 26, "航班 ✈", 18, "#F2C14E", "start")}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            {text(b.x + 12, b.y + 52 + i * 20, ["CZ 3082", "VN 0506", "CZ 6056"][i], 14, "#FFFDF9", "start", 700)}
            {text(b.x + b.w - 12, b.y + 52 + i * 20, ["到达", "到达", "延误"][i], 14, i === 2 ? "#FF8383" : "#B9D8A8", "end", 700)}
          </g>
        ))}
      </>
    )),
  hsr: (b) => sign(b, "#3B6EA5", "高铁 →", "#FFFDF9", 24),
  taxi: (b) => sign(b, "#F2C14E", "出租车 →", INK, 24),
  window: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#CDE7F4" stroke={INK} strokeWidth={3} />
      <path d={`M${b.x + b.w * 0.25} ${b.y + b.h * 0.6} h${b.w * 0.5} l20 -10 h-40 l-20 -24 h-14 l10 24 h-${b.w * 0.3}z`} fill="#FFFDF9" stroke={INK} strokeWidth={2} />
      {[0.25, 0.5, 0.75].map((t) => <path key={t} d={`M${b.x + b.w * t} ${b.y} V${b.y + b.h}`} stroke="#FFFDF9" strokeWidth={4} />)}
    </g>
  ),
  machine: (b) => machineBox(b, "#3B6EA5", "售票"),
  gate: (b) => (
    <g>
      {[0, 1, 2].map((i) => {
        const x = b.x + i * (b.w / 3);
        return (
          <g key={i}>
            <rect x={x + 6} y={b.y + 20} width={34} height={b.h - 20} rx={4} fill="#A9A7AE" stroke={INK} strokeWidth={2.5} />
            <rect x={x + 12} y={b.y + 30} width={22} height={12} fill="#B9D8A8" stroke={INK} strokeWidth={1.5} />
            <path d={`M${x + 40} ${b.y + 60} h${b.w / 3 - 46}`} stroke="#FF8383" strokeWidth={8} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  ),
  suitcase: (b) => suitcase(b, "#9CC9E4"),
  bench: (b) => (
    <g>
      {[0, 1, 2].map((i) => <rect key={i} x={b.x + i * (b.w / 3) + 4} y={b.y} width={b.w / 3 - 8} height={b.h * 0.55} rx={10} fill="#5B7FA6" stroke={INK} strokeWidth={2.5} />)}
      <rect x={b.x} y={b.y + b.h * 0.55} width={b.w} height={12} fill="#A9A7AE" stroke={INK} strokeWidth={2} />
      {[b.x + 12, b.x + b.w - 22].map((x) => <rect key={x} x={x} y={b.y + b.h * 0.55 + 12} width={10} height={b.h * 0.45 - 12} fill="#5B6470" />)}
    </g>
  ),
};

const HOTEL: Record<string, Draw> = {
  sign: (b) => sign(b, "#7E3F5E", "商务酒店", "#F2C14E"),
  wifi: (b) => frame(b, "#FFFDF9", <>{text(b.x + b.w / 2, b.y + 30, "Wi-Fi", 20, "#3B6EA5")}{text(b.x + b.w / 2, b.y + 58, "无线网络", 16)}</>),
  breakfast: (b) => frame(b, "#FFF0EB", <>{text(b.x + b.w / 2, b.y + 32, "早餐", 24, "#D45C66")}{text(b.x + b.w / 2, b.y + 64, "7:00–10:00", 18)}{text(b.x + b.w / 2, b.y + 92, "二楼餐厅", 16, "#5B5766")}</>),
  monitor: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h - 16} rx={4} fill="#4A4550" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x + 6} y={b.y + 6} width={b.w - 12} height={b.h - 28} fill="#9CC9E4" />
      <path d={`M${b.x + b.w / 2 - 8} ${b.y + b.h - 16} h16 l6 16 h-28z`} fill="#A9A7AE" stroke={INK} strokeWidth={2} />
    </g>
  ),
  card: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={3} fill="#F2C14E" stroke={INK} strokeWidth={2} />
      <rect x={b.x + 6} y={b.y + 5} width={14} height={8} fill="#FFFDF9" />
    </g>
  ),
  counter: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={16} fill="#E9DDE0" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x + 6} y={b.y + 16} width={b.w - 12} height={b.h - 16} fill="#B57C52" stroke={INK} strokeWidth={2.5} />
      {[0.25, 0.5, 0.75].map((t) => <path key={t} d={`M${b.x + b.w * t} ${b.y + 24} V${b.y + b.h - 8}`} stroke="#8F5229" strokeWidth={3} />)}
    </g>
  ),
  sofa: (b) => (
    <g>
      <rect x={b.x + 16} y={b.y} width={b.w - 32} height={b.h * 0.5} rx={14} fill="#FFC193" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x} y={b.y + b.h * 0.3} width={30} height={b.h * 0.55} rx={12} fill="#E9A274" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x + b.w - 30} y={b.y + b.h * 0.3} width={30} height={b.h * 0.55} rx={12} fill="#E9A274" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x + 26} y={b.y + b.h * 0.45} width={b.w - 52} height={b.h * 0.35} rx={8} fill="#FFD7B0" stroke={INK} strokeWidth={2.5} />
      {[b.x + 18, b.x + b.w - 26].map((x) => <rect key={x} x={x} y={b.y + b.h - 14} width={8} height={14} fill="#5B5766" />)}
    </g>
  ),
  suitcase: (b) => suitcase(b, "#5B7FA6"),
};

const SHOWROOM: Record<string, Draw> = {
  sign: (b) => sign(b, "#FF3737", "产品展厅"),
  certs: (b) => (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={b.x + i * (b.w / 3) + 4} y={b.y + (i % 2) * 8} width={b.w / 3 - 8} height={b.h - 12} fill="#FFFDF9" stroke="#C99A3B" strokeWidth={4} />
          <circle cx={b.x + i * (b.w / 3) + b.w / 6} cy={b.y + b.h * 0.62 + (i % 2) * 8} r={9} fill="#FF3737" />
          <path d={`M${b.x + i * (b.w / 3) + 14} ${b.y + 22 + (i % 2) * 8} h${b.w / 3 - 28}`} stroke="#A9A7AE" strokeWidth={3} />
        </g>
      ))}
    </g>
  ),
  shelf: (b) =>
    shelfUnit(b, "#F4E6D6", (x, y, w, r) => (
      <>
        {fan({ x: x + 4, y: y - 64, w: 50, h: 64 }, "#FFFDF9", ["#FF8383", "#9CC9E4", "#B9D8A8"][r])}
        {kettle({ x: x + 70, y: y - 52, w: 44, h: 52 })}
        {r !== 1 && humidifier({ x: x + 134, y: y - 58, w: 40, h: 58 })}
      </>
    )),
  fan: (b) => fan(b),
  lamp: (b) => lamp(b),
  kettle: (b) => kettle(b),
  humidifier: (b) => humidifier(b),
  catalog: (b) => paper(b, "#FFC193", "#FF3737"),
  table: (b) => bench(b, "#FFFDF9", "#FF8383", "#D45C66"),
};

const fanPart = {
  motor: (b: Box) => (
    <g>
      <rect x={b.x + 4} y={b.y + 8} width={b.w - 8} height={b.h - 8} rx={8} fill="#A9A7AE" stroke={INK} strokeWidth={2.5} />
      {[0.3, 0.5, 0.7].map((t) => <path key={t} d={`M${b.x + b.w * t} ${b.y + 12} V${b.y + b.h - 6}`} stroke="#5B6470" strokeWidth={2} />)}
      <rect x={b.x + b.w / 2 - 4} y={b.y} width={8} height={10} fill="#5B6470" stroke={INK} strokeWidth={1.5} />
      <path d={`M${b.x + b.w - 6} ${b.y + b.h - 10} q10 0 10 10`} stroke="#D8332B" strokeWidth={2} fill="none" />
    </g>
  ),
  blades: (b: Box) => {
    const cx = b.x + b.w / 2;
    const cy = b.y + b.h / 2;
    return (
      <g>
        {[0, 120, 240].map((a) => <ellipse key={a} cx={cx} cy={cy - b.h * 0.24} rx={b.w * 0.14} ry={b.h * 0.26} fill="#9CC9E4" stroke={INK} strokeWidth={2} transform={`rotate(${a} ${cx} ${cy})`} />)}
        <circle cx={cx} cy={cy} r={7} fill={INK} />
      </g>
    );
  },
  housing: (b: Box) => (
    <g>
      <circle cx={b.x + b.w / 2} cy={b.y + b.h / 2} r={Math.min(b.w, b.h) / 2 - 2} fill="#FFFDF9" stroke={INK} strokeWidth={2.5} />
      {[0.15, 0.3, 0.45].map((t) => <circle key={t} cx={b.x + b.w / 2} cy={b.y + b.h / 2} r={Math.min(b.w, b.h) * t} fill="none" stroke="#A9A7AE" strokeWidth={2} />)}
      <path d={`M${b.x + b.w / 2} ${b.y + 2} V${b.y + b.h - 2} M${b.x + 2} ${b.y + b.h / 2} H${b.x + b.w - 2}`} stroke="#A9A7AE" strokeWidth={1.5} />
    </g>
  ),
  base: (b: Box) => (
    <g>
      <path d={`M${b.x} ${b.y + b.h} q0 -${b.h * 0.8} ${b.w / 2} -${b.h * 0.8} q${b.w / 2} 0 ${b.w / 2} ${b.h * 0.8}z`} fill="#FFFDF9" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x + b.w / 2 - 6} y={b.y} width={12} height={b.h * 0.3} fill="#FFFDF9" stroke={INK} strokeWidth={2} />
    </g>
  ),
  panel: (b: Box) => (
    <g>
      <rect x={b.x} y={b.y + 4} width={b.w} height={b.h - 4} rx={6} fill="#4A4550" stroke={INK} strokeWidth={2.5} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={b.x + 12 + i * ((b.w - 24) / 3)} cy={b.y + b.h / 2 + 2} r={5} fill={i === 0 ? "#FF3737" : "#FFFDF9"} stroke={INK} strokeWidth={1.5} />)}
    </g>
  ),
};

const WORKSHOP: Record<string, Draw> = {
  banner: (b) => sign(b, "#F2C14E", "安全第一", INK),
  kanban: (b) =>
    frame(b, "#2B3A4A", (
      <>
        {text(b.x + 12, b.y + 24, "生产看板", 16, "#F2C14E", "start")}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            {text(b.x + 12, b.y + 50 + i * 20, ["计划", "完成", "良品率"][i], 13, "#FFFDF9", "start", 700)}
            {text(b.x + b.w - 14, b.y + 50 + i * 20, ["300", "276", "98.5%"][i], 13, "#B9D8A8", "end", 700)}
          </g>
        ))}
      </>
    )),
  motor: (b) => fanPart.motor(b),
  blades: (b) => fanPart.blades(b),
  housing: (b) => fanPart.housing(b),
  base: (b) => fanPart.base(b),
  panel: (b) => fanPart.panel(b),
  line: (b) => bench(b, "#5B6470", "#3A3640", "#2B2438", true),
  machine: (b) => (
    <g>
      {machineBox({ x: b.x, y: b.y + 40, w: b.w, h: b.h - 40 }, "#3B6EA5", "注塑")}
      <rect x={b.x + b.w * 0.6} y={b.y} width={b.w * 0.26} height={48} fill="#5B6470" stroke={INK} strokeWidth={2.5} />
      <path d={`M${b.x + b.w * 0.6} ${b.y} l${b.w * 0.13} -0 l-${b.w * 0.05} 20z`} fill="#F2C14E" />
    </g>
  ),
  aisle: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#7FB07A" opacity={0.55} />
      <path d={`M${b.x} ${b.y + 3} H${b.x + b.w} M${b.x} ${b.y + b.h - 3} H${b.x + b.w}`} stroke="#F2C14E" strokeWidth={6} strokeDasharray="22 12" />
    </g>
  ),
};

const QC: Record<string, Draw> = {
  sign: (b) => sign(b, "#3B6EA5", "检测室"),
  chart: (b) =>
    frame(b, "#FFFDF9", (
      <>
        {text(b.x + b.w / 2, b.y + 24, "检验标准", 16, "#3B6EA5")}
        {[0, 1, 2].map((i) => text(b.x + 14, b.y + 52 + i * 20, ["噪音 ≤ 48 dB", "电源线 1.8 m", "按钮 ≥ 10000次"][i], 13, INK, "start", 700))}
      </>
    )),
  sample: (b) => fan(b, "#FFFDF9", "#9CC9E4"),
  tester: (b) => (
    <g>
      <rect x={b.x} y={b.y + 6} width={b.w} height={b.h - 6} rx={6} fill="#F2C14E" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x + 8} y={b.y + 14} width={b.w * 0.5} height={20} fill="#2B3A4A" stroke={INK} strokeWidth={1.5} />
      {text(b.x + 10 + b.w * 0.25, b.y + 29, "OK", 13, "#B9D8A8")}
      <circle cx={b.x + b.w - 18} cy={b.y + 24} r={8} fill="#FFFDF9" stroke={INK} strokeWidth={2} />
      <path d={`M${b.x + 10} ${b.y + b.h - 6} q-14 -8 -6 -22`} stroke="#D8332B" strokeWidth={2.5} fill="none" />
    </g>
  ),
  report: (b) => paper(b),
  meter: (b) => (
    <g>
      <rect x={b.x + 8} y={b.y + 18} width={b.w - 16} height={b.h - 18} rx={5} fill="#4A4550" stroke={INK} strokeWidth={2} />
      <circle cx={b.x + b.w / 2} cy={b.y + 10} r={10} fill="#A9A7AE" stroke={INK} strokeWidth={2} />
      <rect x={b.x + 12} y={b.y + 24} width={b.w - 24} height={12} fill="#B9D8A8" />
    </g>
  ),
  bench: (b) => bench(b, "#E3EEF2", "#9CC9E4", "#5B6470"),
  bin: (b) => (
    <g>
      <path d={`M${b.x + 4} ${b.y + 10} H${b.x + b.w - 4} L${b.x + b.w - 10} ${b.y + b.h} H${b.x + 10}z`} fill="#FF3737" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x} y={b.y + 4} width={b.w} height={10} rx={3} fill="#D8332B" stroke={INK} strokeWidth={2} />
      {text(b.x + b.w / 2, b.y + b.h * 0.65, "NG", 18, "#FFFDF9")}
    </g>
  ),
  rack: (b) =>
    shelfUnit(b, "#E3EEF2", (x, y, w, r) => (
      <>
        {[0, 1, 2].map((i) => <g key={i}>{fan({ x: x + i * (w / 3) + 4, y: y - 62, w: w / 3 - 8, h: 62 }, "#FFFDF9", r === 1 && i === 2 ? "#FF8383" : "#9CC9E4")}</g>)}
      </>
    ), 4),
};

const WAREHOUSE: Record<string, Draw> = {
  sign: (b) => sign(b, "#5B6470", "成品仓库"),
  list: (b) =>
    frame(b, "#FFFDF9", (
      <>
        <rect x={b.x + b.w / 2 - 14} y={b.y - 6} width={28} height={12} fill="#A9A7AE" stroke={INK} strokeWidth={2} />
        {text(b.x + b.w / 2, b.y + 26, "装箱单", 15, "#3B6EA5")}
        {lines({ x: b.x, y: b.y + 30, w: b.w, h: b.h - 30 }, 4, 12, "#A9A7AE", 0.15)}
      </>
    )),
  racks: (b) => shelfUnit(b, "#3B6EA5", (x, y, w) => <>{[0, 1].map((i) => <g key={i}>{carton({ x: x + i * (w / 2) + 4, y: y - 56, w: w / 2 - 8, h: 56 })}</g>)}</>),
  cartons: (b) => cartonStack(b),
  forklift: (b) => (
    <g>
      <rect x={b.x + 30} y={b.y + 40} width={b.w - 40} height={b.h - 66} rx={8} fill="#F2C14E" stroke={INK} strokeWidth={2.5} />
      <path d={`M${b.x + 40} ${b.y + 40} V${b.y + 4} H${b.x + b.w - 14} V${b.y + 40}`} stroke={INK} strokeWidth={5} fill="none" />
      <path d={`M${b.x + 20} ${b.y + 10} V${b.y + b.h - 22} M${b.x} ${b.y + b.h - 22} H${b.x + 24}`} stroke="#5B6470" strokeWidth={6} />
      {[b.x + 52, b.x + b.w - 28].map((x) => <circle key={x} cx={x} cy={b.y + b.h - 16} r={15} fill={INK} stroke="#5B6470" strokeWidth={4} />)}
    </g>
  ),
  container: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#D45C66" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${b.x + 12 + i * ((b.w - 24) / 8)} ${b.y + 8} V${b.y + b.h - 8}`} stroke="#B54550" strokeWidth={4} />)}
      <path d={`M${b.x + b.w / 2} ${b.y} V${b.y + b.h}`} stroke={INK} strokeWidth={3} />
      {[0.38, 0.62].map((t) => <path key={t} d={`M${b.x + b.w * t} ${b.y + 30} V${b.y + b.h - 30}`} stroke="#A9A7AE" strokeWidth={5} />)}
    </g>
  ),
};

const CONFERENCE: Record<string, Draw> = {
  window: (b) => windowArt(b, "#CDE7F4", "#9DB4C4"),
  screen: (b) =>
    frame(b, "#2B3A4A", (
      <>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={b.x + 30 + i * 50} y={b.y + b.h - 26 - (i + 1) * 20} width={30} height={(i + 1) * 20} fill={["#FFC193", "#FF8383", "#FF3737", "#B9D8A8"][i]} />)}
        <path d={`M${b.x + 20} ${b.y + b.h - 24} H${b.x + b.w - 20}`} stroke="#FFFDF9" strokeWidth={2} />
      </>
    )),
  clock: (b) => (
    <g>
      <circle cx={b.x + b.w / 2} cy={b.y + b.h / 2} r={b.w / 2 - 2} fill="#FFFDF9" stroke={INK} strokeWidth={3} />
      <path d={`M${b.x + b.w / 2} ${b.y + b.h / 2} V${b.y + 14} M${b.x + b.w / 2} ${b.y + b.h / 2} l14 8`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </g>
  ),
  quote: (b) => paper(b, "#FFFDF9", "#FF3737"),
  contract: (b) => paper(b, "#F4F1EA", "#3B6EA5"),
  tea: (b) => (
    <g>
      <path d={`M${b.x + 4} ${b.y + 8} h${b.w - 8} l-4 ${b.h - 12} q0 4 -4 4 h${-(b.w - 16)} q-4 0 -4 -4z`} fill="#FFFDF9" stroke={INK} strokeWidth={2} />
      <path d={`M${b.x + 8} ${b.y + 10} h${b.w - 16}`} stroke="#B9803E" strokeWidth={3} />
    </g>
  ),
  sample: (b) => fan(b),
  laptop: (b) => laptop(b),
  table: (b) => bench(b, "#C98F62", "#8F5229", "#5C2A20"),
  plant: (b) => plant(b),
};

const FOSHAN: Record<string, Draw> = {
  sign: (b) => sign(b, "#3B8A7A", "佛山家电厂"),
  certs: (b) => (
    <g>
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={b.x + i * (b.w / 2) + 6} y={b.y} width={b.w / 2 - 12} height={b.h} fill="#FFFDF9" stroke="#C99A3B" strokeWidth={4} />
          {text(b.x + i * (b.w / 2) + b.w / 4, b.y + 34, ["ISO", "质量"][i], 18, "#3B8A7A")}
          <circle cx={b.x + i * (b.w / 2) + b.w / 4} cy={b.y + b.h * 0.7} r={10} fill="#FF3737" />
        </g>
      ))}
    </g>
  ),
  robot: (b) => (
    <g>
      <rect x={b.x + 20} y={b.y + b.h - 40} width={b.w - 40} height={40} rx={6} fill="#5B6470" stroke={INK} strokeWidth={2.5} />
      <path d={`M${b.x + b.w / 2} ${b.y + b.h - 40} L${b.x + b.w * 0.35} ${b.y + b.h * 0.45} L${b.x + b.w * 0.75} ${b.y + b.h * 0.2}`} stroke="#F2C14E" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M${b.x + b.w / 2} ${b.y + b.h - 40} L${b.x + b.w * 0.35} ${b.y + b.h * 0.45} L${b.x + b.w * 0.75} ${b.y + b.h * 0.2}`} stroke={INK} strokeWidth={2} fill="none" />
      {[[0.35, 0.45], [0.5, 1]].map(([tx, ty]) => <circle key={tx} cx={b.x + b.w * tx} cy={ty === 1 ? b.y + b.h - 40 : b.y + b.h * ty} r={12} fill="#5B6470" stroke={INK} strokeWidth={2} />)}
      <path d={`M${b.x + b.w * 0.75} ${b.y + b.h * 0.2} l18 -6 M${b.x + b.w * 0.75} ${b.y + b.h * 0.2} l14 14`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </g>
  ),
  fan: (b) => fan(b, "#F4F1EA", "#3B8A7A"),
  purifier: (b) => purifier(b),
  cartons: (b) => carton(b),
  line: (b) => bench(b, "#5B6470", "#3B8A7A", "#2B2438", true),
  press: (b) => (
    <g>
      <rect x={b.x + 10} y={b.y} width={b.w - 20} height={50} rx={6} fill="#3B8A7A" stroke={INK} strokeWidth={2.5} />
      {[b.x + 18, b.x + b.w - 38].map((x) => <rect key={x} x={x} y={b.y + 50} width={20} height={b.h - 110} fill="#A9A7AE" stroke={INK} strokeWidth={2} />)}
      <rect x={b.x + 40} y={b.y + 70} width={b.w - 80} height={30} fill="#5B6470" stroke={INK} strokeWidth={2} />
      <rect x={b.x} y={b.y + b.h - 60} width={b.w} height={60} rx={4} fill="#3B8A7A" stroke={INK} strokeWidth={2.5} />
      <path d={`M${b.x + 10} ${b.y + b.h - 50} h${b.w - 20}`} stroke="#F2C14E" strokeWidth={6} strokeDasharray="14 10" />
    </g>
  ),
};

const SHENZHEN: Record<string, Draw> = {
  window: (b) => windowArt(b, "#BFE3F2", "#5B7FA6"),
  drawing: (b) =>
    frame(b, "#1E3350", (
      <>
        <circle cx={b.x + b.w * 0.3} cy={b.y + b.h * 0.5} r={b.h * 0.3} fill="none" stroke="#9CC9E4" strokeWidth={2} />
        <rect x={b.x + b.w * 0.55} y={b.y + b.h * 0.22} width={b.w * 0.3} height={b.h * 0.56} fill="none" stroke="#9CC9E4" strokeWidth={2} />
        <path d={`M${b.x + b.w * 0.3} ${b.y + b.h * 0.15} V${b.y + b.h * 0.85} M${b.x + b.w * 0.55} ${b.y + b.h * 0.86} h${b.w * 0.3}`} stroke="#FFFDF9" strokeWidth={1.5} strokeDasharray="5 4" />
      </>
    )),
  pcb: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={2} fill="#3B8A5A" stroke={INK} strokeWidth={2} />
      {[0.2, 0.45, 0.7].map((t) => <rect key={t} x={b.x + b.w * t} y={b.y + 5} width={12} height={b.h - 10} fill={INK} />)}
      <path d={`M${b.x + 4} ${b.y + b.h / 2} h${b.w - 8}`} stroke="#F2C14E" strokeWidth={1.5} />
    </g>
  ),
  parts: (b) => (
    <g>
      <rect x={b.x} y={b.y + 8} width={b.w} height={b.h - 8} fill="#E3EEF2" stroke={INK} strokeWidth={2} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={b.x + 6 + i * ((b.w - 12) / 6)} y={b.y + 14} width={(b.w - 12) / 6 - 4} height={b.h - 20} fill={["#FF3737", "#F2C14E", INK, "#9CC9E4", "#B9D8A8", "#FF8383"][i]} />)}
    </g>
  ),
  prototype: (b) => humidifier(b, "#F4F1EA", "#CDE7F4"),
  microscope: (b) => (
    <g>
      <rect x={b.x + 4} y={b.y + b.h - 12} width={b.w - 8} height={12} rx={3} fill="#4A4550" stroke={INK} strokeWidth={2} />
      <path d={`M${b.x + b.w * 0.7} ${b.y + b.h - 12} V${b.y + b.h * 0.3}`} stroke="#4A4550" strokeWidth={8} />
      <rect x={b.x + b.w * 0.3} y={b.y + 4} width={14} height={b.h * 0.5} rx={4} fill="#FFFDF9" stroke={INK} strokeWidth={2} transform={`rotate(-18 ${b.x + b.w * 0.35} ${b.y + b.h * 0.3})`} />
      <rect x={b.x + 10} y={b.y + b.h * 0.62} width={b.w - 24} height={6} fill="#A9A7AE" />
    </g>
  ),
  printer: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={6} fill="#F4F1EA" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x + 10} y={b.y + 12} width={b.w - 20} height={b.h - 30} fill="#E3EEF2" stroke={INK} strokeWidth={1.5} />
      <rect x={b.x + b.w / 2 - 12} y={b.y + 16} width={24} height={10} fill="#FF8383" />
      <path d={`M${b.x + b.w / 2} ${b.y + 26} v18`} stroke={INK} strokeWidth={2} />
      <rect x={b.x + b.w / 2 - 14} y={b.y + b.h - 34} width={28} height={16} fill="#9CC9E4" stroke={INK} strokeWidth={1.5} />
    </g>
  ),
  bench: (b) => bench(b, "#F4F1EA", "#5B7FA6", "#3E5C7E"),
  cabinet: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#9CC9E4" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={b.x + 10 + (i % 4) * ((b.w - 20) / 4)} y={b.y + 12 + Math.floor(i / 4) * ((b.h - 24) / 4)} width={(b.w - 20) / 4 - 6} height={(b.h - 24) / 4 - 8} fill="#FFFDF9" stroke={INK} strokeWidth={1.5} />)}
    </g>
  ),
};

const FAIR: Record<string, Draw> = {
  banner: (b) => sign(b, "#FF3737", "进出口商品交易会", "#FFFDF9", 24),
  booth: (b) => sign(b, "#FFFDF9", "展位 9.1 B08", INK, 20),
  poster: (b) =>
    frame(b, "#FFF0EB", (
      <>
        {humidifier({ x: b.x + 20, y: b.y + 24, w: 56, h: 86 })}
        {text(b.x + 130, b.y + 60, "新品", 26, "#FF3737")}
        {text(b.x + 130, b.y + 92, "小巧·安静", 15, INK)}
      </>
    )),
  shelf: (b) =>
    shelfUnit(b, "#FFFDF9", (x, y, w, r) => (
      <>
        {humidifier({ x: x + 6, y: y - 60, w: 40, h: 60 })}
        {fan({ x: x + 60, y: y - 64, w: 50, h: 64 }, "#FFFDF9", ["#FFC193", "#9CC9E4", "#FF8383"][r])}
        {purifier({ x: x + 128, y: y - 62, w: 44, h: 62 })}
      </>
    )),
  brochure: (b) => (
    <g>
      {[0, 1].map((i) => <g key={i}>{paper({ x: b.x + i * 10, y: b.y - i * 4 + 4, w: b.w - 10, h: b.h - 4 }, ["#FFC193", "#FFFDF9"][i], "#FF3737")}</g>)}
    </g>
  ),
  humidifier: (b) => humidifier(b),
  counter: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={16} fill="#FFFDF9" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x + 6} y={b.y + 16} width={b.w - 12} height={b.h - 16} fill="#FF8383" stroke={INK} strokeWidth={2.5} />
      {text(b.x + b.w / 2, b.y + b.h * 0.6, "欢迎洽谈", 22, "#FFFDF9")}
    </g>
  ),
  purifier: (b) => purifier(b),
};

const BY_SCENE: Record<GuangdongBackgroundId, Record<string, Draw>> = {
  hcmc_trading_office: OFFICE,
  guangzhou_airport_hsr: AIRPORT,
  dongguan_business_hotel: HOTEL,
  dongguan_factory_showroom: SHOWROOM,
  dongguan_assembly_workshop: WORKSHOP,
  dongguan_qc_testing_lab: QC,
  dongguan_warehouse_loading: WAREHOUSE,
  dongguan_conference_room: CONFERENCE,
  foshan_alternative_factory: FOSHAN,
  shenzhen_rd_electronics_hub: SHENZHEN,
  guangzhou_canton_fair: FAIR,
};

export function GuangdongPropArt({ scene, prop, eventId }: { scene: GuangdongBackgroundId; prop: GuangdongProp; eventId?: string | null }) {
  const [x, y, w, h] = prop.r;
  const draw = BY_SCENE[scene][prop.slot];
  return (
    <g data-slot={prop.slot} data-variant={scene === "hcmc_trading_office" && prop.slot === "sample" ? officeSampleAt(eventId) : undefined} pointerEvents="none">
      {draw ? draw({ x, y, w, h }, { eventId }) : <rect x={x} y={y} width={w} height={h} fill="#F2E3C2" stroke={INK} strokeWidth={3} />}
    </g>
  );
}

/* ------------------------------------------------------------------ rooms */

function Ceiling({ h = 60, fill, light }: { h?: number; fill: string; light: string }) {
  return (
    <>
      <rect x={0} y={0} width={STAGE_W} height={h} fill={fill} data-surface="ceiling" />
      {[200, 500, 800, 1080].map((x) => <rect key={x} x={x - 60} y={h - 14} width={120} height={10} fill={light} stroke={INK} strokeWidth={2} data-surface="ceilingLight" />)}
    </>
  );
}

function Room({ wall, floorA, floorB, id, floor, ceiling, ceilingLight = "#FFFDF5", children, light }: { wall: string; floorA: string; floorB: string; id: string; floor: number; ceiling: string; ceilingLight?: string; children?: ReactNode; light?: string }) {
  return (
    <>
      <rect x={0} y={0} width={STAGE_W} height={floor} fill={wall} data-surface="wall" />
      <Ceiling fill={ceiling} light={ceilingLight} />
      {children}
      <rect x={0} y={floor - 10} width={STAGE_W} height={10} fill="rgba(55,52,58,0.18)" data-surface="baseboard" />
      <PerspectiveFloor id={`gd-${id}-fl`} y={floor} a={floorA} b={floorB} vx={540} />
      {light && <WarmLight id={`gd-${id}-light`} x={560} y={150} r={460} color={light} o={0.22} />}
    </>
  );
}

/** A door or opening behind where the NPC stands (x 800–1120). */
const backDoor = (floor: number, fill: string, glass = false) => (
  <g data-surface="door">
    <rect x={900} y={floor - 250} width={170} height={250} fill={fill} stroke={INK} strokeWidth={3} />
    {glass ? <rect x={914} y={floor - 236} width={142} height={150} fill="#CDE7F4" stroke={INK} strokeWidth={2} /> : <rect x={916} y={floor - 232} width={138} height={110} rx={4} fill="rgba(0,0,0,0.08)" />}
    <circle cx={1056} cy={floor - 120} r={6} fill="#F2C14E" stroke={INK} strokeWidth={2} />
  </g>
);

function GuangdongRoomInner({ id }: { id: GuangdongBackgroundId }) {
  const f = GD_FLOOR[id];
  switch (id) {
    case "hcmc_trading_office":
      return (
        <Room id={id} floor={f} wall="#FFF0EB" ceiling="#FBF3EA" floorA="#D9C4AE" floorB="#CDB69D" light="#FFE7C2">
          {backDoor(f, "#E9DDE0", true)}
        </Room>
      );
    case "guangzhou_airport_hsr":
      return (
        <Room id={id} floor={f} wall="#EAF2F6" ceiling="#C9D6DE" floorA="#E3E1DC" floorB="#D6D3CC">
          <g data-surface="pillar">
            {[820, 1110].map((x) => <rect key={x} x={x} y={60} width={40} height={f - 60} fill="#DCE6EC" stroke={INK} strokeWidth={2} />)}
          </g>
          <g data-surface="window">
            <rect x={870} y={110} width={230} height={220} fill="#CDE7F4" stroke={INK} strokeWidth={3} />
            <path d="M985 110 V330" stroke="#FFFDF9" strokeWidth={5} />
          </g>
        </Room>
      );
    case "dongguan_business_hotel":
      return (
        <Room id={id} floor={f} wall="#F6E5D6" ceiling="#EBD8C4" floorA="#C99A6E" floorB="#BC8C60" light="#FFE7C2">
          <g data-surface="partition">
            {[800, 900, 1000, 1100].map((x) => <rect key={x} x={x} y={120} width={86} height={f - 150} fill="#EFD6BE" stroke="#D9B48A" strokeWidth={2} />)}
          </g>
        </Room>
      );
    case "dongguan_factory_showroom":
      return (
        <Room id={id} floor={f} wall="#FFFDF9" ceiling="#F4E6D6" floorA="#E9DDE0" floorB="#DCCDD1" light="#FFF1E0">
          {backDoor(f, "#FFC193", true)}
        </Room>
      );
    case "dongguan_assembly_workshop":
      return (
        <Room id={id} floor={f} wall="#E6E9EC" ceiling="#5B6470" ceilingLight="#FFFDF5" floorA="#9DB89A" floorB="#8FAD8C">
          <g data-surface="window">
            {[800, 940, 1080].map((x) => <rect key={x} x={x} y={90} width={110} height={70} fill="#CDE7F4" stroke={INK} strokeWidth={2.5} />)}
          </g>
          <g data-surface="pipe">
            <path d={`M0 72 H${STAGE_W}`} stroke="#A9A7AE" strokeWidth={10} />
            <path d={`M0 72 H${STAGE_W}`} stroke="#F2C14E" strokeWidth={3} strokeDasharray="30 30" />
          </g>
        </Room>
      );
    case "dongguan_qc_testing_lab":
      return (
        <Room id={id} floor={f} wall="#EEF5F8" ceiling="#DCE6EC" floorA="#D6E2E8" floorB="#C8D6DD">
          {backDoor(f, "#9CC9E4", true)}
        </Room>
      );
    case "dongguan_warehouse_loading":
      return (
        <Room id={id} floor={f} wall="#DCD6CE" ceiling="#5B6470" floorA="#B5B0A8" floorB="#A8A39B">
          <g data-surface="door">
            <rect x={800} y={110} width={360} height={f - 110} fill="#A9A7AE" stroke={INK} strokeWidth={3} />
            {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M800 ${130 + i * 32} H1160`} stroke="#8E8C94" strokeWidth={3} />)}
            <rect x={800} y={f - 60} width={360} height={60} fill="#CDE7F4" opacity={0.6} />
          </g>
          <g data-surface="aisle">
            <path d={`M790 ${f + 30} L700 675`} stroke="#F2C14E" strokeWidth={8} />
          </g>
        </Room>
      );
    case "dongguan_conference_room":
      return (
        <Room id={id} floor={f} wall="#F4E6D6" ceiling="#EBD8C4" floorA="#8F6B52" floorB="#83604A" light="#FFE7C2">
          <g data-surface="partition">
            <rect x={790} y={100} width={400} height={f - 130} fill="#E9D3BC" stroke="#D9B48A" strokeWidth={3} />
            <path d={`M990 100 V${f - 30}`} stroke="#D9B48A" strokeWidth={3} />
          </g>
        </Room>
      );
    case "foshan_alternative_factory":
      return (
        <Room id={id} floor={f} wall="#E4EEEA" ceiling="#3B8A7A" floorA="#B9C8C2" floorB="#ABBCB5">
          <g data-surface="window">
            {[820, 980].map((x) => <rect key={x} x={x} y={92} width={140} height={90} fill="#CDE7F4" stroke={INK} strokeWidth={2.5} />)}
          </g>
        </Room>
      );
    case "shenzhen_rd_electronics_hub":
      return (
        <Room id={id} floor={f} wall="#F2F5F8" ceiling="#DCE6EC" floorA="#C8D2DA" floorB="#BAC5CE">
          <g data-surface="glass">
            <rect x={800} y={90} width={380} height={f - 90} fill="#E3EEF2" stroke={INK} strokeWidth={2.5} opacity={0.8} />
            {[895, 990, 1085].map((x) => <path key={x} d={`M${x} 90 V${f}`} stroke="#FFFDF9" strokeWidth={4} />)}
          </g>
        </Room>
      );
    case "guangzhou_canton_fair":
      return (
        <Room id={id} floor={f} wall="#F7EFE8" ceiling="#D8CFC6" floorA="#E3D7CC" floorB="#D6C9BC" light="#FFF1E0">
          <g data-surface="booth">
            <rect x={820} y={160} width={340} height={f - 160} fill="#E3EEF2" stroke={INK} strokeWidth={2.5} />
            <rect x={820} y={160} width={340} height={40} fill="#5B7FA6" />
          </g>
        </Room>
      );
  }
}

export function GuangdongRoom({ id }: { id: GuangdongBackgroundId }) {
  return (
    <g pointerEvents="none" data-testid="guangdong-room">
      <GuangdongRoomInner id={id} />
    </g>
  );
}

/** Which bare surface a stage point (stage units) falls on. */
export function guangdongSurfaceAt(bg: GuangdongBackgroundId, _x: number, y: number): "wall" | "floor" | "ceiling" {
  if (y < 60) return "ceiling";
  return y >= GD_FLOOR[bg] ? "floor" : "wall";
}

/* ------------------------------------------------------------------ people */

/** Original designs for the cast (no real people). Each has a hairstyle of their own. */
const LOOKS: Record<string, Look> = {
  // 陈经理: purchasing manager in Ho Chi Minh City, neat side part, navy blazer, glasses-free, folder
  gd_chen: { skin: "#E8B992", shade: "#CC9A74", hair: "#1E1A1A", hairStyle: "side_part", lips: "#B0604E", sleeve: "#2F4A6E", edge: "#1E3350", top: "#F4F1EA", vest: "#2F4A6E", prop: "folder", garment: { kind: "blazer", color: "#2F4A6E", edge: "#1E3350", inner: "#F4F1EA", neck: "collar", tie: "#C4302B", accent: "#F4F1EA" } },
  // 阿明: freight & customs colleague, textured crop, teal polo, tablet
  gd_aming: { skin: "#DDA97F", shade: "#C08C63", hair: "#141012", hairStyle: "textured_crop", lips: "#A85B4A", sleeve: "#2F8F8A", edge: "#1F6460", top: "#2F8F8A", prop: "tablet", garment: { kind: "streetwear", color: "#2F8F8A", edge: "#1F6460", inner: "#F4F1EA", layer: "#2B3A4A" } },
  // 王总: factory owner, receding hairline, charcoal suit, red tie stripe
  gd_wang: { skin: "#EDBE9A", shade: "#D29E7A", hair: "#3A3236", hairStyle: "receding", lips: "#B0604E", sleeve: "#4A4550", edge: "#2B2438", top: "#FFFDF9", vest: "#4A4550", lines: true, garment: { kind: "tangzhuang", color: "#4A4550", edge: "#2B2438", accent: "#C99A3B" } },
  // 李工: production engineer, swept fringe, glasses, light-blue work shirt
  gd_li: { skin: "#F0C4A0", shade: "#D9A47E", hair: "#221C1C", hairStyle: "swept_fringe", lips: "#B5675A", sleeve: "#9CC9E4", edge: "#5B7FA6", top: "#9CC9E4", glasses: true, prop: "notepad", garment: { kind: "sweater_vest", color: "#5B7FA6", edge: "#3E5C7E", inner: "#9CC9E4", neck: "collar" } },
  // 张主管: production supervisor, sleek low chignon, orange safety vest
  gd_zhang: { skin: "#EDC3A2", shade: "#D3A482", hair: "#2B211F", hairStyle: "low_chignon", lips: "#C9566A", sleeve: "#5B6470", edge: "#3A3640", top: "#F4F1EA", vest: "#FF8A3D", prop: "scanner" },
  // 刘小姐: sales representative, wavy half-up, coral blouse, catalog folder
  gd_liu: { skin: "#F6D5C0", shade: "#E3B49C", hair: "#4A2E24", hairStyle: "wavy_half", hairAccent: "#FF8383", lips: "#D45C66", sleeve: "#FF8383", edge: "#D45C66", top: "#FF8383", prop: "folder", garment: { kind: "cardigan", color: "#FF8383", edge: "#D45C66", inner: "#FFFDF9", motif: "flowers", accent: "#FFC193" } },
  // 赵经理: quality manager, flipped bob, white lab coat over grey
  gd_zhao: { skin: "#F0C9AC", shade: "#D9AC8C", hair: "#1C1719", hairStyle: "flip_bob", lips: "#C0504D", sleeve: "#FFFDF9", edge: "#C9C4BE", top: "#A9A7AE", vest: "#FFFDF9", glasses: true, prop: "notepad" },
  // 黄师傅: veteran technician, grey crew cut, blue work jacket, stubble
  gd_huang: { skin: "#D9A47E", shade: "#BD8862", hair: "#9A948E", hairStyle: "grey_crew", lips: "#A0584A", sleeve: "#3B6EA5", edge: "#2A5080", top: "#3B6EA5", lines: true, stubble: true },
  // 林总: Foshan factory manager, short pixie cut, green blazer
  gd_lin: { skin: "#EDBE9C", shade: "#D29E7C", hair: "#2A2322", hairStyle: "pixie", lips: "#B5475A", sleeve: "#3B8A7A", edge: "#26695C", top: "#FFFDF9", vest: "#3B8A7A", earrings: "#C99A3B", garment: { kind: "blazer", color: "#3B8A7A", edge: "#26695C", inner: "#FFFDF9", neck: "crew", pattern: "pinstripe", accent: "#C99A3B" } },
};

export function GuangdongPerson({ id, mood }: { id: NpcId; mood: FigureMood }) {
  return <LookPerson id={id} look={LOOKS[id] ?? LOOKS.gd_chen} mood={mood} />;
}

/** Head-and-shoulders portrait for cards. */
export function GuangdongPortrait({ id, size = 56, mood = "idle" }: { id: NpcId; size?: number; mood?: FigureMood }) {
  return (
    <svg viewBox="70 60 260 300" width={size} height={size * (300 / 260)} aria-hidden className="shrink-0">
      <rect x={70} y={60} width={260} height={300} rx={40} fill="#FFF0EB" />
      <GuangdongPerson id={id} mood={mood} />
    </svg>
  );
}
