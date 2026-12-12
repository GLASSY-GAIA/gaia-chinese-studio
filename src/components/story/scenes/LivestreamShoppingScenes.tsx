"use client";
import type { ReactNode } from "react";
import { STAGE_W, type ApartmentLook, type LivestreamProp } from "@/data/stories/livestream/world";
import type { LivestreamBackgroundId, NpcId } from "@/types/story";
import type { FigureMood } from "../art/Figure";
import { PerspectiveFloor, WarmLight } from "../SceneDepthLayout";
import { LookPerson, type Look } from "./SichuanFoodScenes";

/*
 * 中国直播间购物记: original 2.5D scenes drawn in SVG (viewBox 0 0 1200 675), the same contract as the
 * other 1200-wide stories.
 *
 *   LivestreamRoom      the backdrop of one scene (walls, floor in perspective, the light)
 *   LivestreamPropArt   one teachable prop drawn exactly inside its rectangle
 *   LivestreamPerson    the speaking NPC on the shared Figure rig (eyes, hair, moods, speaking glow)
 *
 * The flat is drawn from what 小林 owns at that point of the story (apartmentAt): the old lamp and fan
 * give way to the new ones, and a plain bedside cabinet stands where the storage shelf will go.
 * No real logos or shop names; signs carry only generic words and no prices (the widgets show those).
 */

const INK = "#37343A";
const FONT = "'Noto Sans SC','PingFang SC',sans-serif";

/** Where the floor meets the back wall, per scene (matches scenePhysics.ts). */
export const LS_FLOOR: Record<LivestreamBackgroundId, number> = {
  chengdu_apartment_bare: 400,
  chengdu_apartment_furnished: 400,
  douyin_livestream_studio: 440,
  neighborhood_courier_station: 450,
  offline_home_goods_store: 450,
  university_campus_cafe: 440,
  neighbor_hallway: 450,
};

function Glow({ x, y, r, color = "#FFD9A0", o = 0.5 }: { x: number; y: number; r: number; color?: string; o?: number }) {
  return <circle cx={x} cy={y} r={r} fill={color} opacity={o} style={{ filter: "blur(16px)" }} data-decor />;
}

function CeilingLamp({ x, y, w = 120 }: { x: number; y: number; w?: number }) {
  return (
    <g data-surface="ceilingLight">
      <rect x={x - w / 2} y={y} width={w} height={12} rx={6} fill="#FFFDF5" stroke={INK} strokeWidth={2.5} />
    </g>
  );
}

function Pendant({ x, y, color = "#FF8383" }: { x: number; y: number; color?: string }) {
  return (
    <g data-surface="pendant">
      <path d={`M${x} 0 V${y}`} stroke={INK} strokeWidth={2} />
      <path d={`M${x - 26} ${y + 26} Q${x} ${y - 8} ${x + 26} ${y + 26}z`} fill={color} stroke={INK} strokeWidth={2.5} />
    </g>
  );
}

/* ------------------------------------------------------------------ rooms */

function ApartmentRoom({ look }: { look: ApartmentLook }) {
  const floor = 400;
  return (
    <>
      <rect x={0} y={0} width={STAGE_W} height={floor} fill="#F6E5D6" data-surface="wall" />
      <rect x={0} y={0} width={STAGE_W} height={54} fill="#FBF3EA" data-surface="ceiling" />
      <CeilingLamp x={640} y={42} w={140} />
      {/* the door to the hallway, behind where the speaker stands */}
      <g data-surface="door">
        <rect x={900} y={150} width={150} height={250} fill="#C98F62" stroke={INK} strokeWidth={3} />
        <rect x={916} y={168} width={118} height={92} rx={4} fill="#B57C52" />
        <rect x={916} y={276} width={118} height={108} rx={4} fill="#B57C52" />
        <circle cx={1032} cy={282} r={6} fill="#F2C14E" stroke={INK} strokeWidth={2} />
      </g>
      <g data-surface="socket">
        <rect x={772} y={334} width={22} height={28} rx={3} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
      </g>
      <rect x={0} y={floor - 10} width={STAGE_W} height={10} fill="#D8B898" data-surface="baseboard" />
      <PerspectiveFloor id="ls-apt-fl" y={floor} a="#C99A6E" b="#BC8C60" vx={560} grout="rgba(90,60,40,0.18)" />
      {/* the plain bedside cabinet that came with the flat, until the storage shelf replaces it */}
      {!look.slots.has("shelf") && (
        <g data-surface="cabinet">
          <rect x={266} y={286} width={78} height={188} fill="#D9B48A" stroke={INK} strokeWidth={3} />
          <rect x={274} y={300} width={62} height={70} rx={3} fill="#CFA67B" stroke={INK} strokeWidth={2} />
          <rect x={274} y={384} width={62} height={76} rx={3} fill="#CFA67B" stroke={INK} strokeWidth={2} />
          <circle cx={305} cy={336} r={3.5} fill={INK} />
          <circle cx={305} cy={422} r={3.5} fill={INK} />
        </g>
      )}
      <WarmLight id="ls-apt-light" x={640} y={140} r={420} color="#FFE7C2" o={0.25} />
      {look.lamp === "new" ? <WarmLight id="ls-apt-lamp" x={590} y={280} r={150} color="#FFF8E0" o={0.45} /> : <WarmLight id="ls-apt-lamp" x={590} y={280} r={90} color="#FFC46B" o={0.25} />}
    </>
  );
}

function StudioRoom() {
  const floor = 440;
  return (
    <>
      <rect x={0} y={0} width={STAGE_W} height={floor} fill="#FFE3DC" data-surface="wall" />
      <g data-surface="curtain">
        <rect x={760} y={60} width={440} height={floor - 60} fill="#FFC193" />
        {[790, 840, 890, 940, 990, 1040, 1090, 1140].map((x) => <path key={x} d={`M${x} 60 V${floor}`} stroke="#E9A274" strokeWidth={6} />)}
      </g>
      <rect x={0} y={0} width={STAGE_W} height={60} fill="#3A3640" data-surface="ceiling" />
      {[180, 420, 660, 900].map((x) => (
        <g key={x} data-surface="spotlight">
          <rect x={x - 14} y={56} width={28} height={22} rx={4} fill="#2B2438" />
          <path d={`M${x - 10} 78 h20 l6 12 h-32z`} fill="#55505E" />
        </g>
      ))}
      <g data-surface="display">
        <rect x={250} y={170} width={330} height={14} fill="#FFFDF9" stroke={INK} strokeWidth={2.5} />
        <rect x={250} y={250} width={330} height={14} fill="#FFFDF9" stroke={INK} strokeWidth={2.5} />
        {[270, 330, 400, 470, 530].map((x, i) => <rect key={x} x={x} y={130 + (i % 2) * 8} width={36} height={40 - (i % 2) * 8} rx={4} fill={["#FF8383", "#9CC9E4", "#F2C14E", "#B9D8A8", "#FFFDF9"][i]} stroke={INK} strokeWidth={2} />)}
        {[280, 360, 440, 520].map((x, i) => <rect key={x} x={x} y={214 + (i % 2) * 6} width={46} height={36 - (i % 2) * 6} rx={4} fill={["#FFC193", "#FFFDF9", "#FF8383", "#A9A7AE"][i]} stroke={INK} strokeWidth={2} />)}
      </g>
      <g data-surface="cable">
        <path d="M160 480 Q300 520 420 500 T660 486" stroke="#2B2438" strokeWidth={4} fill="none" />
      </g>
      <PerspectiveFloor id="ls-st-fl" y={floor} a="#E9DDE0" b="#DCCDD1" vx={480} />
      <Glow x={680} y={240} r={140} color="#FFFFFF" o={0.35} />
      <WarmLight id="ls-st-light" x={420} y={260} r={420} color="#FFF0EB" o={0.35} />
    </>
  );
}

function CourierRoom() {
  const floor = 450;
  return (
    <>
      <rect x={0} y={0} width={STAGE_W} height={floor} fill="#E4EDE6" data-surface="wall" />
      <rect x={0} y={0} width={STAGE_W} height={64} fill="#F7F9F6" data-surface="ceiling" />
      <CeilingLamp x={260} y={50} w={180} />
      <CeilingLamp x={620} y={50} w={180} />
      <CeilingLamp x={980} y={50} w={180} />
      {/* the roller shutter at the entrance, and boxes waiting to go out */}
      <g data-surface="door">
        <rect x={840} y={130} width={300} height={floor - 130} fill="#C9D2CF" stroke={INK} strokeWidth={3} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M840 ${150 + i * 25} H1140`} stroke="#A9B4B0" strokeWidth={3} />)}
      </g>
      <g data-surface="boxes">
        <rect x={1060} y={380} width={90} height={70} fill="#D9B07A" stroke={INK} strokeWidth={2.5} />
        <rect x={1080} y={330} width={60} height={50} fill="#E3C08E" stroke={INK} strokeWidth={2.5} />
      </g>
      <PerspectiveFloor id="ls-cs-fl" y={floor} a="#BFC7C3" b="#B2BBB7" vx={520} />
      <WarmLight id="ls-cs-light" x={500} y={160} r={460} color="#FFFFFF" o={0.25} />
    </>
  );
}

function StoreRoom() {
  const floor = 450;
  return (
    <>
      <rect x={0} y={0} width={STAGE_W} height={floor} fill="#FFF6EC" data-surface="wall" />
      <rect x={0} y={0} width={STAGE_W} height={60} fill="#F1E4D4" data-surface="ceiling" />
      <Pendant x={460} y={66} color="#FF8383" />
      <Pendant x={640} y={66} color="#FFC193" />
      <g data-surface="goodsShelf">
        <rect x={820} y={150} width={340} height={floor - 150} fill="#E9D7C2" stroke={INK} strokeWidth={3} />
        {[220, 290, 360].map((y) => <rect key={y} x={820} y={y} width={340} height={10} fill="#CDB394" />)}
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={836 + (i % 3) * 108} y={170 + Math.floor(i / 3) * 70} width={80} height={46} rx={4} fill={["#FF8383", "#9CC9E4", "#FFFDF9"][i % 3]} stroke={INK} strokeWidth={2} />)}
      </g>
      <PerspectiveFloor id="ls-hs-fl" y={floor} a="#E6D9C8" b="#DBCCB8" vx={480} />
      <WarmLight id="ls-hs-light" x={540} y={200} r={460} color="#FFE7C2" o={0.3} />
    </>
  );
}

function CafeRoom() {
  const floor = 440;
  return (
    <>
      <rect x={0} y={0} width={STAGE_W} height={floor} fill="#F3E3CF" data-surface="wall" />
      <rect x={0} y={300} width={STAGE_W} height={floor - 300} fill="#C9A27A" data-surface="wall" />
      <rect x={0} y={0} width={STAGE_W} height={56} fill="#6E4C36" data-surface="ceiling" />
      <Pendant x={300} y={70} color="#F2C14E" />
      <Pendant x={520} y={60} color="#F2C14E" />
      <g data-surface="bar">
        <rect x={820} y={300} width={360} height={floor - 300} fill="#8C5E3E" stroke={INK} strokeWidth={3} />
        <rect x={810} y={290} width={380} height={16} fill="#B07F58" stroke={INK} strokeWidth={2.5} />
      </g>
      <g data-surface="cupStack">
        {[860, 900, 940].map((x) => <rect key={x} x={x} y={262} width={26} height={28} rx={3} fill="#FFFDF9" stroke={INK} strokeWidth={2} />)}
      </g>
      <PerspectiveFloor id="ls-cf-fl" y={floor} a="#A9805C" b="#9C7452" vx={420} />
      <WarmLight id="ls-cf-light" x={400} y={220} r={400} color="#FFD9A0" o={0.3} />
    </>
  );
}

function HallwayRoom() {
  const floor = 450;
  return (
    <>
      <rect x={0} y={0} width={STAGE_W} height={floor} fill="#F4F1EA" data-surface="wall" />
      <rect x={0} y={300} width={STAGE_W} height={floor - 300} fill="#9DBFA8" data-surface="wall" />
      <rect x={0} y={0} width={STAGE_W} height={56} fill="#FFFFFF" data-surface="ceiling" />
      <CeilingLamp x={420} y={44} w={90} />
      <g data-surface="door">
        <rect x={880} y={140} width={170} height={floor - 140} fill="#7E5B45" stroke={INK} strokeWidth={3} />
        <rect x={896} y={158} width={138} height={130} rx={4} fill="#6E4C38" />
        <circle cx={1032} cy={310} r={6} fill="#D9C27A" stroke={INK} strokeWidth={2} />
      </g>
      <g data-surface="window">
        <rect x={1080} y={110} width={100} height={130} fill="#BFE0EE" stroke={INK} strokeWidth={4} />
        <path d="M1130 110 V240" stroke={INK} strokeWidth={3} />
      </g>
      <PerspectiveFloor id="ls-hw-fl" y={floor} a="#C8C2B6" b="#BDB6A9" vx={600} />
      <WarmLight id="ls-hw-light" x={420} y={140} r={360} color="#FFF3D6" o={0.25} />
    </>
  );
}

export function LivestreamRoom({ id, look }: { id: LivestreamBackgroundId; look: ApartmentLook }) {
  return (
    <g pointerEvents="none" data-testid="livestream-room">
      {id === "chengdu_apartment_bare" || id === "chengdu_apartment_furnished" ? <ApartmentRoom look={look} /> : id === "douyin_livestream_studio" ? <StudioRoom /> : id === "neighborhood_courier_station" ? <CourierRoom /> : id === "offline_home_goods_store" ? <StoreRoom /> : id === "university_campus_cafe" ? <CafeRoom /> : <HallwayRoom />}
    </g>
  );
}

/** Which bare surface a stage point (stage units) falls on. */
export function livestreamSurfaceAt(bg: LivestreamBackgroundId, _x: number, y: number): "wall" | "floor" | "ceiling" {
  if (y < 56) return "ceiling";
  return y >= LS_FLOOR[bg] ? "floor" : "wall";
}

/* ------------------------------------------------------------------ props */

type Box = { x: number; y: number; w: number; h: number };
type Draw = (b: Box, look: ApartmentLook) => ReactNode;

const text = (x: number, y: number, s: string, size: number, fill = INK, anchor: "start" | "middle" = "middle", weight = 800) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={fill} fontFamily={FONT}>
    {s}
  </text>
);

const board = (b: Box, bg: string, children: ReactNode, frame = INK) => (
  <g>
    <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={8} fill={bg} stroke={frame} strokeWidth={3} />
    {children}
  </g>
);

const cups = (b: Box, color = "#F6A6B8") => (
  <g>
    {[0, 1].map((i) => {
      const x = b.x + 4 + i * (b.w / 2);
      const w = b.w / 2 - 8;
      return (
        <g key={i}>
          <path d={`M${x} ${b.y + 8} h${w} l-3 ${b.h - 12} q-1 3 -4 3 h${-(w - 14)} q-3 0 -4 -3z`} fill={color} stroke={INK} strokeWidth={2} />
          <ellipse cx={x + w / 2} cy={b.y + 8} rx={w / 2} ry={3} fill="#FFFDF9" stroke={INK} strokeWidth={1.5} />
          <path d={`M${x + w - 1} ${b.y + 12} q8 2 2 10`} stroke={INK} strokeWidth={2} fill="none" />
        </g>
      );
    })}
  </g>
);

const basket = (b: Box) => (
  <g>
    <path d={`M${b.x + 2} ${b.y + 12} H${b.x + b.w - 2} L${b.x + b.w - 7} ${b.y + b.h - 2} H${b.x + 7}z`} fill="#FBFAF6" stroke={INK} strokeWidth={2.5} />
    {[0.3, 0.5, 0.7].map((t) => <path key={t} d={`M${b.x + 6} ${b.y + b.h * t} H${b.x + b.w - 6}`} stroke="#D8D2C8" strokeWidth={2} />)}
    <path d={`M${b.x + 8} ${b.y + 12} q${b.w / 2 - 8} -14 ${b.w - 16} 0`} stroke="#F6A6B8" strokeWidth={4} fill="none" />
  </g>
);

const parcelBox = (b: Box, tape = "#C9A06A") => (
  <g>
    <rect x={b.x + 2} y={b.y + b.h * 0.25} width={b.w - 4} height={b.h * 0.75 - 2} fill="#D9B07A" stroke={INK} strokeWidth={2.5} />
    <path d={`M${b.x + 2} ${b.y + b.h * 0.25} L${b.x + 12} ${b.y + 2} H${b.x + b.w - 12} L${b.x + b.w - 2} ${b.y + b.h * 0.25}z`} fill="#E6C28F" stroke={INK} strokeWidth={2.5} />
    <path d={`M${b.x + b.w / 2} ${b.y + 2} V${b.y + b.h - 2}`} stroke={tape} strokeWidth={6} />
    <rect x={b.x + 8} y={b.y + b.h * 0.5} width={b.w * 0.3} height={b.h * 0.22} fill="#FFFDF9" stroke={INK} strokeWidth={1.5} />
  </g>
);

const lampArt = (b: Box, kind: "old" | "new") =>
  kind === "new" ? (
    <g>
      <ellipse cx={b.x + b.w / 2} cy={b.y + b.h - 4} rx={b.w * 0.36} ry={4} fill="#FFFDF9" stroke={INK} strokeWidth={2} />
      <path d={`M${b.x + b.w / 2} ${b.y + b.h - 6} L${b.x + b.w * 0.4} ${b.y + 26} L${b.x + b.w - 4} ${b.y + 10}`} stroke="#FFFDF9" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={`M${b.x + b.w / 2} ${b.y + b.h - 6} L${b.x + b.w * 0.4} ${b.y + 26} L${b.x + b.w - 4} ${b.y + 10}`} stroke={INK} strokeWidth={1.5} fill="none" />
      <rect x={b.x + b.w * 0.3} y={b.y + 4} width={b.w * 0.7 - 2} height={10} rx={5} fill="#FFFDF9" stroke={INK} strokeWidth={2} />
      <rect x={b.x + b.w * 0.34} y={b.y + 12} width={b.w * 0.6} height={4} fill="#FFF3B0" />
      <circle cx={b.x + b.w / 2 - 6} cy={b.y + b.h - 6} r={2.5} fill="#7FD1B9" />
    </g>
  ) : (
    <g>
      <rect x={b.x + b.w * 0.25} y={b.y + b.h - 10} width={b.w * 0.5} height={8} rx={3} fill="#8A7A66" stroke={INK} strokeWidth={2} />
      <path d={`M${b.x + b.w / 2} ${b.y + b.h - 10} V${b.y + 34}`} stroke="#8A7A66" strokeWidth={5} />
      <path d={`M${b.x + 6} ${b.y + 36} L${b.x + 14} ${b.y + 6} H${b.x + b.w - 14} L${b.x + b.w - 6} ${b.y + 36}z`} fill="#E9D7A8" stroke={INK} strokeWidth={2.5} />
    </g>
  );

const fanArt = (b: Box, kind: "old" | "new") => {
  const cx = b.x + b.w / 2;
  const r = Math.min(b.w, b.h * 0.7) / 2 - 2;
  const cy = b.y + r + 2;
  const body = kind === "new" ? "#FFFDF9" : "#E8DDB8";
  return (
    <g>
      <rect x={cx - b.w * 0.3} y={b.y + b.h - 8} width={b.w * 0.6} height={7} rx={3} fill={body} stroke={INK} strokeWidth={2} />
      <path d={`M${cx} ${cy + r} V${b.y + b.h - 8}`} stroke={kind === "new" ? "#D8D2C8" : "#B8A878"} strokeWidth={6} />
      <circle cx={cx} cy={cy} r={r} fill={kind === "new" ? "#F2F6F8" : "#F4ECD2"} stroke={INK} strokeWidth={2.5} />
      {[0, 120, 240].map((a) => <ellipse key={a} cx={cx} cy={cy - r * 0.45} rx={r * 0.22} ry={r * 0.45} fill={kind === "new" ? "#9CC9E4" : "#C9B98A"} transform={`rotate(${a} ${cx} ${cy})`} />)}
      <circle cx={cx} cy={cy} r={r * 0.14} fill={INK} />
      {[0.35, 0.7].map((t) => <circle key={t} cx={cx} cy={cy} r={r * t} fill="none" stroke={INK} strokeOpacity={0.3} strokeWidth={1} />)}
    </g>
  );
};

const phone = (b: Box) => (
  <g>
    <path d={`M${b.x + 4} ${b.y + b.h} L${b.x + 8} ${b.y + 2} H${b.x + b.w - 4} L${b.x + b.w} ${b.y + b.h}z`} fill="#2B2438" stroke={INK} strokeWidth={2} />
    <path d={`M${b.x + 8} ${b.y + b.h - 3} L${b.x + 10} ${b.y + 5} H${b.x + b.w - 6} L${b.x + b.w - 4} ${b.y + b.h - 3}z`} fill="#FF8383" />
  </g>
);

const vacuum = (b: Box) => (
  <g>
    <rect x={b.x + b.w / 2 - 3} y={b.y + 24} width={6} height={b.h - 40} fill="#A9A7AE" stroke={INK} strokeWidth={1.5} />
    <rect x={b.x + 2} y={b.y + 4} width={b.w - 4} height={34} rx={8} fill="#7B4B9A" stroke={INK} strokeWidth={2} />
    <path d={`M${b.x + b.w / 2} ${b.y + 6} q10 -4 10 10`} stroke={INK} strokeWidth={3} fill="none" />
    <rect x={b.x - 4} y={b.y + b.h - 14} width={b.w + 8} height={12} rx={5} fill="#3A3640" stroke={INK} strokeWidth={2} />
  </g>
);

const shelfArt = (b: Box, items = true) => (
  <g>
    {[b.x + 4, b.x + b.w - 8].map((x) => <rect key={x} x={x} y={b.y} width={4} height={b.h} fill="#5B6470" />)}
    {[0, 0.27, 0.54, 0.81].map((t) => <rect key={t} x={b.x} y={b.y + b.h * t} width={b.w} height={6} fill="#FFFDF9" stroke={INK} strokeWidth={2} />)}
    {items && (
      <g>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={b.x + 8 + i * 9} y={b.y + b.h * 0.27 - 34} width={7} height={34} fill={["#FF8383", "#9CC9E4", "#F2C14E", "#B9D8A8"][i]} stroke={INK} strokeWidth={1} />)}
        <rect x={b.x + 10} y={b.y + b.h * 0.54 - 22} width={b.w - 24} height={22} rx={3} fill="#E9D7C2" stroke={INK} strokeWidth={1.5} />
        <circle cx={b.x + b.w / 2} cy={b.y + b.h * 0.81 - 12} r={12} fill="#B9D8A8" stroke={INK} strokeWidth={1.5} />
      </g>
    )}
  </g>
);

const plant = (b: Box) => (
  <g>
    <path d={`M${b.x + b.w * 0.22} ${b.y + b.h * 0.62} H${b.x + b.w * 0.78} L${b.x + b.w * 0.7} ${b.y + b.h - 2} H${b.x + b.w * 0.3}z`} fill="#C9733E" stroke={INK} strokeWidth={2.5} />
    {[-0.3, -0.1, 0.1, 0.3].map((t) => <ellipse key={t} cx={b.x + b.w / 2 + t * b.w} cy={b.y + b.h * 0.36} rx={b.w * 0.2} ry={b.h * 0.28} fill="#5FA34A" stroke={INK} strokeWidth={2} transform={`rotate(${t * 60} ${b.x + b.w / 2 + t * b.w} ${b.y + b.h * 0.5})`} />)}
  </g>
);

const trolley = (b: Box, color = "#5B6470") => (
  <g>
    <path d={`M${b.x + 4} ${b.y + 10} H${b.x + 16} L${b.x + 26} ${b.y + b.h * 0.7} H${b.x + b.w - 6} L${b.x + b.w - 2} ${b.y + b.h * 0.3} H${b.x + 20}`} stroke={color} strokeWidth={4} fill="none" strokeLinejoin="round" />
    {[0.42, 0.56].map((t) => <path key={t} d={`M${b.x + 22} ${b.y + b.h * t} H${b.x + b.w - 4}`} stroke={color} strokeWidth={2} />)}
    {[b.x + 30, b.x + b.w - 14].map((x) => <circle key={x} cx={x} cy={b.y + b.h - 8} r={7} fill="#2B2438" />)}
  </g>
);

const tableTop = (b: Box, fill: string, leg: string) => (
  <g>
    <path d={`M${b.x + 14} ${b.y} H${b.x + b.w - 14} L${b.x + b.w} ${b.y + 26} H${b.x}z`} fill={fill} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <rect x={b.x} y={b.y + 26} width={b.w} height={14} fill={leg} stroke={INK} strokeWidth={2.5} />
    {[b.x + 8, b.x + b.w - 22].map((x) => <rect key={x} x={x} y={b.y + 40} width={14} height={b.h - 42} fill={leg} stroke={INK} strokeWidth={2} />)}
    {[b.x + 34, b.x + b.w - 46].map((x) => <rect key={x} x={x} y={b.y + 24} width={12} height={b.h - 34} fill={leg} opacity={0.7} />)}
  </g>
);

const APARTMENT_DRAW: Record<string, Draw> = {
  hangers: (b) => (
    <g>
      <path d={`M${b.x} ${b.y + 8} H${b.x + b.w}`} stroke="#8A7A66" strokeWidth={5} strokeLinecap="round" />
      {[0.15, 0.38, 0.62, 0.85].map((t, i) => {
        const x = b.x + b.w * t;
        const c = ["#FF8383", "#9CC9E4", "#FFFDF9", "#F2C14E"][i];
        return (
          <g key={t}>
            <path d={`M${x} ${b.y + 8} q6 -6 0 -6 M${x} ${b.y + 8} L${x - 16} ${b.y + 22} H${x + 16}z`} stroke={INK} strokeWidth={2} fill="none" />
            <path d={`M${x - 16} ${b.y + 22} H${x + 16} L${x + 14} ${b.y + b.h - 4} H${x - 14}z`} fill={c} stroke={INK} strokeWidth={2} />
          </g>
        );
      })}
    </g>
  ),
  curtain: (b) => (
    <g>
      <path d={`M${b.x} ${b.y} H${b.x + b.w} V${b.y + b.h} Q${b.x + b.w / 2} ${b.y + b.h - 10} ${b.x} ${b.y + b.h}z`} fill="#FFC193" stroke={INK} strokeWidth={2.5} />
      {[0.3, 0.6].map((t) => <path key={t} d={`M${b.x + b.w * t} ${b.y + 4} V${b.y + b.h - 8}`} stroke="#E9A274" strokeWidth={3} />)}
    </g>
  ),
  window: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#3A3A6A" stroke="#FFFDF9" strokeWidth={8} />
      <rect x={b.x + 4} y={b.y + b.h * 0.55} width={b.w - 8} height={b.h * 0.45 - 4} fill="#F7A766" opacity={0.6} />
      {[0.12, 0.34, 0.6, 0.8].map((t, i) => (
        <g key={t}>
          <rect x={b.x + b.w * t} y={b.y + b.h * (0.35 + (i % 2) * 0.12)} width={b.w * 0.16} height={b.h * (0.65 - (i % 2) * 0.12) - 4} fill="#2B2540" />
          <rect x={b.x + b.w * t + 6} y={b.y + b.h * (0.42 + (i % 2) * 0.12)} width={5} height={6} fill="#FFD166" />
        </g>
      ))}
      <path d={`M${b.x + b.w / 2} ${b.y} V${b.y + b.h} M${b.x} ${b.y + b.h / 2} H${b.x + b.w}`} stroke="#FFFDF9" strokeWidth={5} />
    </g>
  ),
  bedding: (b) => (
    <g>
      <path d={`M${b.x + 2} ${b.y + 20} Q${b.x + b.w * 0.4} ${b.y + 6} ${b.x + b.w - 2} ${b.y + 18} V${b.y + b.h - 2} H${b.x + 2}z`} fill="#9CC9E4" stroke={INK} strokeWidth={2.5} />
      {[0.25, 0.5, 0.75].map((t) => <path key={t} d={`M${b.x + b.w * t} ${b.y + 14} V${b.y + b.h - 4}`} stroke="#7FA9C9" strokeWidth={2} />)}
      <rect x={b.x + 8} y={b.y + 2} width={56} height={24} rx={10} fill="#FFFDF9" stroke={INK} strokeWidth={2} />
    </g>
  ),
  bed: (b) => (
    <g>
      <rect x={b.x} y={b.y - 40} width={20} height={b.h + 40} rx={4} fill="#B57C52" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x + 6} y={b.y} width={b.w - 6} height={22} rx={6} fill="#F4F1EA" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x + 6} y={b.y + 22} width={b.w - 6} height={b.h - 52} fill="#C98F62" stroke={INK} strokeWidth={2.5} />
      {[b.x + 10, b.x + b.w - 18].map((x) => <rect key={x} x={x} y={b.y + b.h - 30} width={12} height={28} fill="#8F5229" stroke={INK} strokeWidth={2} />)}
    </g>
  ),
  storage: (b) => (
    <g>
      <rect x={b.x + 2} y={b.y + 8} width={b.w - 4} height={b.h - 10} rx={3} fill="#E3EEF2" stroke={INK} strokeWidth={2} opacity={0.95} />
      <rect x={b.x} y={b.y + 2} width={b.w} height={8} rx={3} fill="#9CC9E4" stroke={INK} strokeWidth={2} />
    </g>
  ),
  shelf: (b) => shelfArt(b),
  basket: (b) => basket(b),
  chair: (b) => (
    <g>
      <path d={`M${b.x + 22} ${b.y + 4} H${b.x + b.w - 22} Q${b.x + b.w - 14} ${b.y + 60} ${b.x + b.w - 20} ${b.y + 106} H${b.x + 20} Q${b.x + 14} ${b.y + 60} ${b.x + 22} ${b.y + 4}z`} fill="#4A4550" stroke={INK} strokeWidth={2.5} />
      {[0.25, 0.45, 0.65].map((t) => <path key={t} d={`M${b.x + 22} ${b.y + 106 * t} H${b.x + b.w - 22}`} stroke="#6E6878" strokeWidth={2} />)}
      <rect x={b.x + 8} y={b.y + 108} width={b.w - 16} height={22} rx={8} fill="#3A3640" stroke={INK} strokeWidth={2.5} />
      <path d={`M${b.x + b.w / 2} ${b.y + 130} V${b.y + b.h - 24}`} stroke="#A9A7AE" strokeWidth={8} />
      <path d={`M${b.x + 8} ${b.y + b.h - 12} L${b.x + b.w / 2} ${b.y + b.h - 26} L${b.x + b.w - 8} ${b.y + b.h - 12}`} stroke="#5B5766" strokeWidth={7} fill="none" strokeLinecap="round" />
      {[b.x + 8, b.x + b.w / 2, b.x + b.w - 8].map((x) => <circle key={x} cx={x} cy={b.y + b.h - 6} r={5} fill="#2B2438" />)}
    </g>
  ),
  vacuum: (b) => vacuum(b),
  lamp: (b, look) => lampArt(b, look.lamp),
  phone: (b) => phone(b),
  fan: (b, look) => fanArt(b, look.fan),
  cups: (b) => cups(b),
  desk: (b) => tableTop(b, "#E3C49A", "#B98E62"),
  mat: (b) => (
    <g>
      <path d={`M${b.x + 20} ${b.y + 2} H${b.x + b.w - 20} L${b.x + b.w} ${b.y + b.h - 2} H${b.x}z`} fill="#A9A7AE" stroke={INK} strokeWidth={2.5} />
      <path d={`M${b.x + 28} ${b.y + 10} H${b.x + b.w - 28}`} stroke="#8E8C94" strokeWidth={3} strokeDasharray="8 6" />
    </g>
  ),
  trash: (b) => (
    <g>
      <path d={`M${b.x + 2} ${b.y + 6} H${b.x + b.w - 2} L${b.x + b.w - 6} ${b.y + b.h - 2} H${b.x + 6}z`} fill="#B9D8A8" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x} y={b.y + 2} width={b.w} height={6} rx={3} fill="#8DBA7A" stroke={INK} strokeWidth={2} />
    </g>
  ),
};

const STUDIO_DRAW: Record<string, Draw> = {
  live: (b) => board(b, "#FF3737", <>{text(b.x + b.w / 2, b.y + b.h / 2 + 9, "● 直播中", 24, "#FFFFFF")}</>),
  screen: (b) =>
    board(
      b,
      "#2B2226",
      <>
        {["这个颜色好好看！", "主播，包邮吗？", "已拍，期待！", "有保修吗？"].map((t, i) => <g key={t}>{text(b.x + 12, b.y + 28 + i * 26, t, 15, i % 2 ? "#FFC193" : "#FFFFFF", "start", 600)}</g>)}
      </>,
    ),
  cart: (b) => board(b, "#FFFDF9", <>{text(b.x + b.w / 2, b.y + b.h / 2 + 9, "🛒 购物车", 22, "#FF3737")}</>),
  timer: (b) =>
    board(
      b,
      "#FFFDF9",
      <>
        <circle cx={b.x + 34} cy={b.y + b.h / 2} r={20} fill="#FFF0EB" stroke={INK} strokeWidth={2.5} />
        <path d={`M${b.x + 34} ${b.y + b.h / 2} V${b.y + b.h / 2 - 13} M${b.x + 34} ${b.y + b.h / 2} L${b.x + 44} ${b.y + b.h / 2 + 6}`} stroke="#FF3737" strokeWidth={3} strokeLinecap="round" />
        {text(b.x + 96, b.y + b.h / 2 + 8, "倒计时", 22, "#B3261E")}
      </>,
    ),
  tripod: (b) => (
    <g>
      <rect x={b.x + b.w / 2 - 16} y={b.y} width={32} height={52} rx={5} fill="#2B2438" stroke={INK} strokeWidth={2} />
      <rect x={b.x + b.w / 2 - 12} y={b.y + 4} width={24} height={44} rx={3} fill="#FF8383" />
      <path d={`M${b.x + b.w / 2} ${b.y + 52} V${b.y + b.h * 0.55} L${b.x + 4} ${b.y + b.h - 2} M${b.x + b.w / 2} ${b.y + b.h * 0.55} L${b.x + b.w - 4} ${b.y + b.h - 2} M${b.x + b.w / 2} ${b.y + b.h * 0.55} V${b.y + b.h - 2}`} stroke="#3A3640" strokeWidth={4} fill="none" />
    </g>
  ),
  cups: (b) => cups(b),
  basket: (b) => basket(b),
  lamp: (b) => lampArt(b, "new"),
  box: (b) => parcelBox(b, "#FF8383"),
  mic: (b) => (
    <g>
      <ellipse cx={b.x + b.w / 2} cy={b.y + b.h - 4} rx={b.w * 0.45} ry={4} fill="#3A3640" />
      <path d={`M${b.x + b.w / 2} ${b.y + b.h - 6} V${b.y + 26}`} stroke="#3A3640" strokeWidth={4} />
      <rect x={b.x + b.w / 2 - 9} y={b.y + 2} width={18} height={28} rx={9} fill="#55505E" stroke={INK} strokeWidth={2} />
    </g>
  ),
  table: (b) => tableTop(b, "#FFFDF9", "#E9D7C2"),
  ringlight: (b) => {
    const cx = b.x + b.w / 2;
    const r = b.w / 2 - 6;
    return (
      <g>
        <circle cx={cx} cy={b.y + r + 4} r={r} fill="none" stroke="#FFFDF9" strokeWidth={14} />
        <circle cx={cx} cy={b.y + r + 4} r={r} fill="none" stroke={INK} strokeWidth={1.5} />
        <path d={`M${cx} ${b.y + 2 * r + 10} V${b.y + b.h * 0.8} L${b.x + 10} ${b.y + b.h - 2} M${cx} ${b.y + b.h * 0.8} L${b.x + b.w - 10} ${b.y + b.h - 2} M${cx} ${b.y + b.h * 0.8} V${b.y + b.h - 2}`} stroke="#3A3640" strokeWidth={5} fill="none" />
      </g>
    );
  },
};

const COURIER_DRAW: Record<string, Draw> = {
  sign: (b) => board(b, "#2F7F7A", <>{text(b.x + b.w / 2, b.y + b.h / 2 + 12, "快递驿站", 32, "#FFFDF9")}</>),
  notice: (b) =>
    board(
      b,
      "#FFFDF9",
      <>
        {text(b.x + b.w / 2, b.y + 28, "凭取件码取件", 17, "#2F7F7A")}
        {[0, 1, 2].map((i) => <rect key={i} x={b.x + 16} y={b.y + 42 + i * 14} width={b.w - 32 - i * 20} height={6} rx={3} fill="#C9D2CF" />)}
      </>,
    ),
  shelves: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#5B6470" stroke={INK} strokeWidth={3} />
      {[0.25, 0.5, 0.75].map((t) => <rect key={t} x={b.x} y={b.y + b.h * t - 4} width={b.w} height={8} fill="#8A939E" />)}
      {Array.from({ length: 12 }, (_, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        const w = b.w / 3 - 18;
        return <rect key={i} x={b.x + 10 + col * (b.w / 3)} y={b.y + b.h * (row * 0.25) + 18 + (i % 2) * 8} width={w} height={b.h * 0.25 - 26 - (i % 2) * 8} fill={i % 4 === 1 ? "#FFFDF9" : "#D9B07A"} stroke={INK} strokeWidth={1.5} />;
      })}
    </g>
  ),
  scanner: (b) => (
    <g>
      <path d={`M${b.x + 4} ${b.y + 6} H${b.x + b.w - 8} Q${b.x + b.w} ${b.y + 6} ${b.x + b.w} ${b.y + 14} V${b.y + 18} H${b.x + 22} L${b.x + 18} ${b.y + b.h - 2} H${b.x + 8} L${b.x + 10} ${b.y + 18} H${b.x + 4}z`} fill="#F2C14E" stroke={INK} strokeWidth={2} />
      <rect x={b.x + b.w - 6} y={b.y + 8} width={4} height={8} fill="#FF3737" />
    </g>
  ),
  parcel: (b) => parcelBox(b),
  monitor: (b) => (
    <g>
      <rect x={b.x + 2} y={b.y + 2} width={b.w - 4} height={b.h - 22} rx={4} fill="#2B2438" stroke={INK} strokeWidth={2} />
      <rect x={b.x + 8} y={b.y + 8} width={b.w - 16} height={b.h - 34} fill="#8FD0E8" />
      <path d={`M${b.x + b.w / 2} ${b.y + b.h - 20} V${b.y + b.h - 6}`} stroke="#3A3640" strokeWidth={6} />
      <rect x={b.x + b.w / 2 - 18} y={b.y + b.h - 6} width={36} height={5} rx={2} fill="#3A3640" />
    </g>
  ),
  counter: (b) => (
    <g>
      <path d={`M${b.x + 14} ${b.y} H${b.x + b.w - 14} L${b.x + b.w} ${b.y + 26} H${b.x}z`} fill="#FFFDF9" stroke={INK} strokeWidth={3} />
      <rect x={b.x} y={b.y + 26} width={b.w} height={b.h - 26} fill="#2F7F7A" stroke={INK} strokeWidth={3} />
      <rect x={b.x + 20} y={b.y + 44} width={b.w - 40} height={b.h - 66} rx={4} fill="#000" opacity={0.12} />
    </g>
  ),
  trolley: (b) => (
    <g>
      <path d={`M${b.x + 20} ${b.y + 4} V${b.y + b.h - 14} H${b.x + b.w - 6}`} stroke="#5B6470" strokeWidth={6} fill="none" />
      {parcelBox({ x: b.x + 26, y: b.y + 30, w: b.w - 34, h: b.h - 46 })}
      <circle cx={b.x + 22} cy={b.y + b.h - 8} r={7} fill="#2B2438" />
    </g>
  ),
};

const STORE_DRAW: Record<string, Draw> = {
  sign: (b) => board(b, "#FF8383", <>{text(b.x + b.w / 2, b.y + b.h / 2 + 12, "家居生活馆", 30, "#FFFDF9")}</>),
  shelf: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#F1E4D4" stroke={INK} strokeWidth={3} />
      {[0.25, 0.5, 0.75].map((t) => <rect key={t} x={b.x} y={b.y + b.h * t - 4} width={b.w} height={8} fill="#CDB394" />)}
      {Array.from({ length: 12 }, (_, i) => {
        const row = Math.floor(i / 4);
        const col = i % 4;
        return <rect key={i} x={b.x + 10 + col * (b.w / 4)} y={b.y + b.h * (row * 0.25) + 22} width={b.w / 4 - 18} height={b.h * 0.25 - 30} rx={4} fill={["#FF8383", "#9CC9E4", "#FFFDF9", "#F2C14E"][(i + row) % 4]} stroke={INK} strokeWidth={1.5} />;
      })}
      <g>
        {[0, 1, 2].map((i) => <rect key={i} x={b.x + 14 + i * 34} y={b.y + b.h * 0.75 + 14} width={26} height={b.h * 0.25 - 22} rx={3} fill="#E3EEF2" stroke={INK} strokeWidth={1.5} />)}
      </g>
    </g>
  ),
  lamp: (b) => lampArt(b, "new"),
  cups: (b) => cups(b, "#9CC9E4"),
  storage: (b) => (
    <g>
      <rect x={b.x + 2} y={b.y + 10} width={b.w - 4} height={b.h - 12} rx={4} fill="#E3EEF2" stroke={INK} strokeWidth={2} />
      <rect x={b.x} y={b.y + 4} width={b.w} height={10} rx={3} fill="#9CC9E4" stroke={INK} strokeWidth={2} />
    </g>
  ),
  tag: (b) => (
    <g>
      <path d={`M${b.x + 2} ${b.y + b.h - 2} V${b.y + 10} L${b.x + 12} ${b.y + 2} H${b.x + b.w - 2} V${b.y + b.h - 2}z`} fill="#FFF3B0" stroke={INK} strokeWidth={2} />
      <circle cx={b.x + 12} cy={b.y + 12} r={3} fill={INK} />
      <rect x={b.x + 10} y={b.y + 20} width={b.w - 18} height={4} fill="#FF3737" />
      <rect x={b.x + 10} y={b.y + 28} width={b.w - 24} height={3} fill="#A9A7AE" />
    </g>
  ),
  table: (b) => tableTop(b, "#FFFDF9", "#D9C2A4"),
  vacuum: (b) => vacuum(b),
  trolley: (b) => trolley(b, "#FF3737"),
};

const CAFE_DRAW: Record<string, Draw> = {
  window: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#BFE0EE" stroke="#6E4C36" strokeWidth={8} />
      <ellipse cx={b.x + b.w * 0.3} cy={b.y + b.h * 0.75} rx={60} ry={40} fill="#9FCB8E" />
      <ellipse cx={b.x + b.w * 0.75} cy={b.y + b.h * 0.8} rx={70} ry={36} fill="#8DBA7A" />
      <path d={`M${b.x + b.w / 2} ${b.y} V${b.y + b.h}`} stroke="#6E4C36" strokeWidth={6} />
    </g>
  ),
  menu: (b) =>
    board(
      b,
      "#2F3B32",
      <>
        {text(b.x + b.w / 2, b.y + 30, "咖啡 · 茶", 20, "#FFF3D6")}
        {[0, 1, 2].map((i) => <rect key={i} x={b.x + 18} y={b.y + 48 + i * 20} width={b.w - 36 - (i % 2) * 24} height={6} rx={3} fill="#FFF3D6" opacity={0.6} />)}
      </>,
      "#8C6A44",
    ),
  poster: (b) =>
    board(
      b,
      "#FFF0EB",
      <>
        {text(b.x + b.w / 2, b.y + 34, "读书会", 22, "#FF3737")}
        <circle cx={b.x + b.w / 2} cy={b.y + b.h * 0.6} r={26} fill="#FFC193" stroke={INK} strokeWidth={2} />
      </>,
    ),
  plant: (b) => plant(b),
  laptop: (b) => (
    <g>
      <path d={`M${b.x + 14} ${b.y + 2} H${b.x + b.w - 14} L${b.x + b.w - 18} ${b.y + b.h - 18} H${b.x + 18}z`} fill="#A9A7AE" stroke={INK} strokeWidth={2.5} />
      <path d={`M${b.x + 20} ${b.y + 8} H${b.x + b.w - 20} L${b.x + b.w - 23} ${b.y + b.h - 22} H${b.x + 23}z`} fill="#FFF0EB" />
      <path d={`M${b.x} ${b.y + b.h - 2} L${b.x + 14} ${b.y + b.h - 18} H${b.x + b.w - 14} L${b.x + b.w} ${b.y + b.h - 2}z`} fill="#C9C7CE" stroke={INK} strokeWidth={2.5} />
    </g>
  ),
  coffee: (b) => (
    <g>
      <path d={`M${b.x + 6} ${b.y + 10} H${b.x + b.w - 6} L${b.x + b.w - 10} ${b.y + b.h - 2} H${b.x + 10}z`} fill="#FFFDF9" stroke={INK} strokeWidth={2} />
      <rect x={b.x + 4} y={b.y + 4} width={b.w - 8} height={8} rx={3} fill="#6E4C36" stroke={INK} strokeWidth={1.5} />
      <rect x={b.x + 9} y={b.y + 22} width={b.w - 18} height={10} fill="#C9A27A" />
    </g>
  ),
  notebook: (b) => (
    <g>
      <path d={`M${b.x + 8} ${b.y + 2} H${b.x + b.w - 4} L${b.x + b.w} ${b.y + b.h - 2} H${b.x + 2}z`} fill="#FF8383" stroke={INK} strokeWidth={2} />
      <path d={`M${b.x + 14} ${b.y + 4} L${b.x + 10} ${b.y + b.h - 4}`} stroke="#FFFDF9" strokeWidth={2} />
    </g>
  ),
  phone: (b) => phone(b),
  table: (b) => tableTop(b, "#D1945A", "#8F5229"),
  chair: (b) => (
    <g>
      <rect x={b.x + 14} y={b.y} width={b.w - 28} height={70} rx={8} fill="#C9733E" stroke={INK} strokeWidth={2.5} />
      <path d={`M${b.x + 6} ${b.y + 72} H${b.x + b.w - 6} L${b.x + b.w} ${b.y + 90} H${b.x}z`} fill="#D88A52" stroke={INK} strokeWidth={2.5} />
      {[b.x + 8, b.x + b.w - 18].map((x) => <rect key={x} x={x} y={b.y + 90} width={10} height={b.h - 92} fill="#8F5229" stroke={INK} strokeWidth={2} />)}
    </g>
  ),
};

const HALLWAY_DRAW: Record<string, Draw> = {
  door: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#A45A3A" stroke={INK} strokeWidth={3} />
      <rect x={b.x + 16} y={b.y + 20} width={b.w - 32} height={b.h * 0.4} rx={4} fill="#8E4A2E" />
      <rect x={b.x + 16} y={b.y + b.h * 0.5} width={b.w - 32} height={b.h * 0.44} rx={4} fill="#8E4A2E" />
      <rect x={b.x + b.w / 2 - 22} y={b.y + 40} width={44} height={54} fill="#E2453C" stroke="#F2C14E" strokeWidth={3} transform={`rotate(45 ${b.x + b.w / 2} ${b.y + 67})`} />
      {text(b.x + b.w / 2, b.y + 78, "福", 30, "#F2C14E")}
      <circle cx={b.x + b.w - 22} cy={b.y + b.h * 0.52} r={6} fill="#D9C27A" stroke={INK} strokeWidth={2} />
    </g>
  ),
  notice: (b) =>
    board(
      b,
      "#FFFDF9",
      <>
        {text(b.x + b.w / 2, b.y + 30, "公告栏", 20, "#2F7F5A")}
        <rect x={b.x + 14} y={b.y + 44} width={b.w * 0.45} height={b.h - 60} fill="#FFF3B0" stroke={INK} strokeWidth={1.5} />
        <rect x={b.x + b.w * 0.55} y={b.y + 50} width={b.w * 0.38} height={b.h - 70} fill="#FFF0EB" stroke={INK} strokeWidth={1.5} />
      </>,
      "#5B6470",
    ),
  meter: (b) => (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={4} fill="#C9D2CF" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x + 14} y={b.y + 16} width={b.w - 28} height={b.h * 0.4} fill="#E4EDE6" stroke={INK} strokeWidth={1.5} />
      <path d={`M${b.x + b.w / 2} ${b.y + b.h} V${b.y + b.h - 18}`} stroke={INK} strokeWidth={3} />
    </g>
  ),
  shoerack: (b) => (
    <g>
      <rect x={b.x} y={b.y + 10} width={b.w} height={b.h - 12} fill="#D9B48A" stroke={INK} strokeWidth={2.5} />
      <rect x={b.x} y={b.y + b.h / 2} width={b.w} height={6} fill="#B98E62" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${b.x + 12 + i * 52} ${b.y + b.h / 2 - 2} q10 -24 34 -6 v6z`} fill={["#FF8383", "#3A3640", "#9CC9E4"][i]} stroke={INK} strokeWidth={1.5} />)}
      {[0, 1].map((i) => <path key={i} d={`M${b.x + 30 + i * 70} ${b.y + b.h - 6} q10 -22 34 -6 v6z`} fill={["#FFFDF9", "#C9733E"][i]} stroke={INK} strokeWidth={1.5} />)}
    </g>
  ),
  plant: (b) => plant(b),
  parcel: (b) => parcelBox(b),
  stairs: (b) => (
    <g>
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={b.x + i * (b.w / 7)} y={b.y + b.h - (i + 1) * (b.h / 7)} width={b.w - i * (b.w / 7)} height={b.h / 7} fill={i % 2 ? "#BDB6A9" : "#C8C2B6"} stroke={INK} strokeWidth={1.5} />)}
      <path d={`M${b.x + 4} ${b.y + b.h - 40} L${b.x + b.w - 4} ${b.y + 4}`} stroke="#5B6470" strokeWidth={5} />
    </g>
  ),
};

const BY_SCENE: Record<LivestreamBackgroundId, Record<string, Draw>> = {
  chengdu_apartment_bare: APARTMENT_DRAW,
  chengdu_apartment_furnished: APARTMENT_DRAW,
  douyin_livestream_studio: STUDIO_DRAW,
  neighborhood_courier_station: COURIER_DRAW,
  offline_home_goods_store: STORE_DRAW,
  university_campus_cafe: CAFE_DRAW,
  neighbor_hallway: HALLWAY_DRAW,
};

export function LivestreamPropArt({ scene, prop, look }: { scene: LivestreamBackgroundId; prop: LivestreamProp; look: ApartmentLook }) {
  const [x, y, w, h] = prop.r;
  const draw = BY_SCENE[scene][prop.slot];
  return (
    <g data-slot={prop.slot} data-variant={prop.slot === "lamp" ? look.lamp : prop.slot === "fan" ? look.fan : undefined} pointerEvents="none">
      {draw ? draw({ x, y, w, h }, look) : <rect x={x} y={y} width={w} height={h} rx={8} fill="#F2E3C2" stroke={INK} strokeWidth={3} />}
    </g>
  );
}

/* ------------------------------------------------------------------ people */

/** Original designs for the cast (no real people). */
const LOOKS: Record<string, Look> = {
  // 小王: roommate, wavy half ponytail, coral hoodie
  ls_wang: { skin: "#F0C4A0", shade: "#D9A47E", hair: "#2A2322", hairStyle: "wavy_half", hairAccent: "#FF8383", lips: "#C9566A", sleeve: "#FF8383", edge: "#D45C66", top: "#FF8383", garment: { kind: "hoodie", color: "#FF8383", edge: "#D45C66" } },
  // 阿杰: classmate and seasoned online shopper, quiff, denim jacket, tablet
  ls_jie: { skin: "#EDBE9A", shade: "#D49E78", hair: "#1E1A1A", hairStyle: "quiff", lips: "#B0604E", sleeve: "#5B7FA6", edge: "#3E5C7E", top: "#F4F1EA", vest: "#5B7FA6", glasses: true, prop: "tablet", garment: { kind: "trucker", color: "#5B7FA6", edge: "#3E5C7E", inner: "#F4F1EA", accent: "#E2B36A" } },
  // 婷婷: friend, long hair half-up, peach cardigan, phone-in-hand energy
  ls_tingting: { skin: "#F6D5C0", shade: "#E3B49C", hair: "#5A3A2A", hairStyle: "half_up", hairAccent: "#FFC193", lips: "#D45C66", sleeve: "#FFC193", edge: "#E9A274", top: "#FFFDF9", vest: "#FFC193", prop: "notepad", garment: { kind: "cardigan", color: "#FFC193", edge: "#E9A274", inner: "#FFFDF9", motif: "cherries" } },
  // 主播小美: livestream host, straight bangs and a long braid, red tassel earrings,
  // cream qipao with a gold-trimmed mandarin collar and red cloud-and-dragon embroidery
  ls_host: { skin: "#F8DDCB", shade: "#E7BDA4", hair: "#1C1719", hairStyle: "braid", lips: "#D9473A", sleeve: "#F6EBDA", edge: "#D8C3A2", top: "#F6EBDA", iris: "#8A5A30", liner: "bold", earrings: "#D8332B", beautyMark: true, qipao: { trim: "#C99A3B", motif: "#C4302B" } },
  // 客服小陈: customer service, sleek low chignon, navy uniform, headset
  ls_cs: { skin: "#EDC3A2", shade: "#D3A482", hair: "#2B211F", hairStyle: "low_chignon", lips: "#C9566A", sleeve: "#2F4A6E", edge: "#1E3350", top: "#F4F1EA", vest: "#2F4A6E", headset: true },
  // 王阿姨: neighbour, grey perm, plum cardigan
  ls_ayi: { skin: "#EDBE9C", shade: "#D29E7C", hair: "#BDB6B2", hairStyle: "granny_perm", lips: "#B5675A", sleeve: "#7E3F5E", edge: "#5A2C43", top: "#F4D9C8", vest: "#7E3F5E", lines: true, prop: "basket", garment: { kind: "cardigan", color: "#7E3F5E", edge: "#5A2C43", inner: "#F4D9C8", motif: "flowers", accent: "#F4C2D0" } },
};

export function LivestreamPerson({ id, mood }: { id: NpcId; mood: FigureMood }) {
  return <LookPerson id={id} look={LOOKS[id] ?? LOOKS.ls_wang} mood={mood} />;
}

/** Head-and-shoulders portrait for cards. */
export function LivestreamPortrait({ id, size = 56, mood = "idle" }: { id: NpcId; size?: number; mood?: FigureMood }) {
  return (
    <svg viewBox="70 60 260 300" width={size} height={size * (300 / 260)} aria-hidden className="shrink-0">
      <rect x={70} y={60} width={260} height={300} rx={40} fill="#FFF0EB" />
      <LivestreamPerson id={id} mood={mood} />
    </svg>
  );
}


