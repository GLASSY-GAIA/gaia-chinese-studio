/*
 * Extra life for the Haidilao scenes, drawn in the same flat, warm vector style as SceneArt:
 *   details     background objects (posters, scrolls, diners as silhouettes, a doorway into the
 *               busy hall…). They sit in the muted far layer, so they add richness without
 *               competing with the NPC and the clickable props.
 *   foreground  one or two dark, simple shapes low in the corners for depth (near layer). The top
 *               edge stays clear for the HUD and the middle for the dialogue.
 */
import type { ReactNode } from "react";
import type { BackgroundId } from "@/types/story";
import { Lantern, PropArt } from "./PropArt";
import { Plant, Silhouette, Steam } from "./SceneArt";

const ZH = "'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif";

function Poster({ x, y, w, h, title, lines, tone = "#B71F26" }: { x: number; y: number; w: number; h: number; title: string; lines: string[]; tone?: string }) {
  return (
    <g data-surface="poster">
      <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} fill="#6A3E28" />
      <rect x={x} y={y} width={w} height={h} fill="#FFF4E2" />
      <rect x={x} y={y} width={w} height={h * 0.26} fill={tone} />
      <text x={x + w / 2} y={y + h * 0.18} textAnchor="middle" fontSize={h * 0.13} fontWeight={800} fill="#FFE7B0" fontFamily={ZH}>
        {title}
      </text>
      {lines.map((t, i) => (
        <text key={t} x={x + w / 2} y={y + h * (0.42 + i * 0.17)} textAnchor="middle" fontSize={h * 0.1} fill="#6A3E28" fontFamily={ZH}>
          {t}
        </text>
      ))}
    </g>
  );
}

/** A small hotpot table far away: steaming pot, two diners. */
function FarTable({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g data-surface="table" transform={`translate(${x} ${y}) scale(${s})`}>
      <Silhouette x={-70} y={0} s={0.7} tone="#6A4A3E" />
      <Silhouette x={70} y={0} s={0.7} tone="#5A3E34" />
      <rect x={-120} y={-20} width={240} height={20} fill="#7A4A30" />
      <ellipse cx={0} cy={-30} rx={46} ry={14} fill="#C8232B" />
      <Steam x={0} y={-36} w={90} />
    </g>
  );
}

function Clock({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g data-surface="clock">
      <circle cx={cx} cy={cy} r={r + 6} fill="#6A3E28" />
      <circle cx={cx} cy={cy} r={r} fill="#FFF8EC" />
      <path d={`M${cx} ${cy} v${-r * 0.6} M${cx} ${cy} l${r * 0.45} ${r * 0.2}`} stroke="#3A2A24" strokeWidth={5} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={4} fill="#B71F26" />
    </g>
  );
}

function Scroll({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <g data-surface="scroll">
      <rect x={x - 6} y={y - 8} width={92} height={10} fill="#6A3E28" />
      <rect x={x} y={y} width={80} height={180} fill="#F6EBD6" />
      <rect x={x + 6} y={y + 6} width={68} height={168} fill="none" stroke="#C9A877" strokeWidth={2} />
      {[...text].map((c, i) => (
        <text key={i} x={x + 40} y={y + 50 + i * 52} textAnchor="middle" fontSize={40} fontWeight={700} fill="#3A2A24" fontFamily={ZH}>
          {c}
        </text>
      ))}
      <rect x={x - 6} y={y + 178} width={92} height={10} fill="#6A3E28" />
    </g>
  );
}

/** Wooden menu tags hanging from a rail: 毛肚 · 肥牛 · 虾滑 · 鸭肠. */
function MenuTags({ x, y, items }: { x: number; y: number; items: string[] }) {
  return (
    <g data-surface="menuTags">
      <rect x={x - 10} y={y - 6} width={items.length * 64 + 12} height={8} fill="#5A3624" />
      {items.map((t, i) => (
        <g key={t} className="story-sway" style={{ animationDelay: `${-i * 1.3}s` }}>
          <path d={`M${x + i * 64 + 26} ${y} v12`} stroke="#5A3624" strokeWidth={3} />
          <rect x={x + i * 64 + 4} y={y + 12} width={46} height={98} fill={i % 2 ? "#E8C79A" : "#F2D7AE"} stroke="#8C5838" strokeWidth={3} />
          {[...t].map((c, k) => (
            <text key={k} x={x + i * 64 + 27} y={y + 50 + k * 36} textAnchor="middle" fontSize={28} fontWeight={700} fill="#7A1C1F" fontFamily={ZH}>
              {c}
            </text>
          ))}
        </g>
      ))}
    </g>
  );
}

/** A doorway into the busy dining hall: warm light, lanterns, diners. */
function HallDoorway({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g data-surface="door">
      <rect x={x - 14} y={y - 14} width={w + 28} height={h + 14} fill="#5A3624" />
      <rect x={x} y={y} width={w} height={h} fill="#E9B98A" />
      <rect x={x} y={y + h * 0.62} width={w} height={h * 0.38} fill="#C99A6E" />
      <rect x={x} y={y} width={w} height={h} fill="#FFE7B0" opacity={0.25} className="story-glow" />
      <FarTable x={x + w * 0.3} y={y + h * 0.78} s={0.8} />
      <FarTable x={x + w * 0.78} y={y + h * 0.8} s={0.7} />
      <Lantern cx={x + w * 0.5} cy={y + 40} r={22} />
    </g>
  );
}

const DETAILS: Partial<Record<BackgroundId, () => ReactNode>> = {
  entrance_facade: () => (
    <g>
      <Poster x={60} y={240} w={160} h={210} title="新品上市" lines={["番茄锅", "牛油锅", "模拟海报"]} />
      <Poster x={250} y={270} w={140} h={170} title="今日等位" lines={["小桌 A", "大桌 C"]} tone="#8C5838" />
      {/* diners inside, seen through the glass */}
      <g opacity={0.5}>
        <Silhouette x={560} y={520} s={0.7} tone="#B98A5E" />
        <Silhouette x={740} y={510} s={0.75} tone="#B98A5E" />
      </g>
      {/* queue posts and rope in front of the door */}
      {[470, 840].map((x) => (
        <g key={x} data-surface="stanchion">
          <rect x={x} y={560} width={12} height={80} fill="#C9A877" />
          <ellipse cx={x + 6} cy={640} rx={22} ry={6} fill="#8C5838" />
          <circle cx={x + 6} cy={558} r={9} fill="#E8B04B" />
        </g>
      ))}
      <path data-surface="rope" d="M482 568 Q660 620 846 568" stroke="#B71F26" strokeWidth={8} fill="none" />
      <g className="story-bob">
        <Silhouette x={1000} y={640} s={0.95} tone="#6A4A3E" />
      </g>
    </g>
  ),
  reception_desk: () => (
    <g>
      <HallDoorway x={1080} y={170} w={360} h={430} />
      <Clock cx={1060} cy={250} r={34} />
      {/* framed photos and a vase on the desk */}
      <g data-surface="photo">
        <rect x={630} y={372} width={70} height={56} fill="#6A3E28" />
        <rect x={638} y={380} width={54} height={40} fill="#E9C9A0" />
      </g>
      <g data-surface="vase">
        <rect x={980} y={380} width={56} height={84} fill="#E9E1D2" />
        {[-14, 0, 14].map((d) => (
          <circle key={d} cx={1008 + d} cy={364 - Math.abs(d)} r={12} fill={d ? "#E2553A" : "#F2C14E"} />
        ))}
      </g>
    </g>
  ),
  waiting_area: () => (
    <g>
      <Poster x={600} y={176} w={200} h={200} title="免费小吃" lines={["爆米花 · 水果", "柠檬水"]} />
      {/* water dispenser */}
      <g data-surface="dispenser">
        <rect x={1250} y={360} width={90} height={200} fill="#E9EEF2" />
        <rect x={1262} y={300} width={66} height={64} fill="#9CD3EA" opacity={0.8} />
        <rect x={1274} y={430} width={18} height={14} fill="#3A7FC4" />
        <rect x={1298} y={430} width={18} height={14} fill="#D7282F" />
      </g>
      {/* board-game shelf */}
      <rect data-surface="shelf" x={900} y={300} width={320} height={12} fill="#6A3E28" />
      <g data-surface="boardGame">
        {["#D7282F", "#F2C14E", "#4E8A3A", "#3A7FC4", "#E2553A"].map((c, i) => (
          <rect key={c} x={1040 + i * 36} y={262} width={34} height={38} fill={c} />
        ))}
      </g>
      <g className="story-bob">
        <Silhouette x={1080} y={540} s={0.8} tone="#6A4A3E" />
      </g>
    </g>
  ),
  dining_booth: () => (
    <g>
      {/* diners in the next booth, over the partition */}
      <g opacity={0.75}>
        <g className="story-bob">
          <Silhouette x={560} y={300} s={0.55} tone="#6A3E28" />
        </g>
        <g className="story-bob">
          <Silhouette x={640} y={306} s={0.5} tone="#5A3624" />
        </g>
        <Steam x={600} y={250} w={80} />
      </g>
      <Scroll x={440} y={60} text="福满" />
      <MenuTags x={700} y={70} items={["毛肚", "肥牛", "虾滑", "鸭肠"]} />
    </g>
  ),
  sauce_bar: () => (
    <g>
      {/* little price-free labels above each tray and a notice */}
      <g data-surface="priceTag">
        {Array.from({ length: 5 }, (_, i) => (
          <rect key={i} x={70 + i * 200} y={378} width={84} height={18} fill="#FFF8EC" stroke="#C9A877" strokeWidth={2} />
        ))}
      </g>
      <g data-surface="noticeBoard">
        <rect x={560} y={170} width={210} height={100} fill="#FFF8EC" stroke="#B71F26" strokeWidth={5} />
        <text x={665} y={210} textAnchor="middle" fontSize={28} fontWeight={800} fill="#B71F26" fontFamily={ZH}>温馨提示</text>
        <text x={665} y={248} textAnchor="middle" fontSize={20} fill="#6A3E28" fontFamily={ZH}>适量取用 · 请用公勺</text>
      </g>
      {/* bottles on a high shelf */}
      <rect data-surface="shelf" x={60} y={240} width={470} height={10} fill="#8C5838" />
      {["#7A4A2E", "#F2B544", "#4A2A1E", "#C0392B", "#8A5A3C"].map((c, i) => (
        <g key={i} data-surface="bottles">
          <rect x={86 + i * 88} y={188} width={34} height={52} fill={c} />
          <rect x={95 + i * 88} y={172} width={16} height={18} fill="#3A2A24" />
        </g>
      ))}
      <g opacity={0.8} className="story-bob">
        <Silhouette x={1180} y={646} s={0.9} tone="#6A4A3E" />
      </g>
    </g>
  ),
  noodle_stage: () => (
    <g>
      {/* speakers and an audience between the stage and our table */}
      {[340, 1070].map((x) => (
        <g key={x} data-surface="speaker">
          <rect x={x} y={140} width={60} height={110} fill="#2E2836" />
          <circle cx={x + 30} cy={175} r={16} fill="#4A4453" />
          <circle cx={x + 30} cy={224} r={20} fill="#4A4453" />
        </g>
      ))}
      <g opacity={0.8}>
        {[480, 600, 860, 980].map((x, i) => (
          <g key={x} className="story-bob" style={{ animationDelay: `${-i * 1.4}s` }}>
            <Silhouette x={x} y={600} s={0.62} tone={i % 2 ? "#5A3624" : "#6A4A3E"} />
          </g>
        ))}
      </g>
    </g>
  ),
  checkout_counter: () => (
    <g>
      <Clock cx={640} cy={240} r={34} />
      {/* exit door with the street outside */}
      <g data-surface="door">
        <rect x={1150} y={90} width={330} height={430} fill="#4A3B36" />
        <rect x={1166} y={106} width={298} height={414} fill="#2E3A55" />
        <rect x={1166} y={380} width={298} height={140} fill="#3D4A66" />
      </g>
      <circle data-surface="streetLamp" cx={1400} cy={170} r={22} fill="#FFE7B0" opacity={0.8} className="story-glow" />
      <g opacity={0.6}>
        <Silhouette x={1250} y={520} s={0.7} tone="#1E2433" />
        <Silhouette x={1360} y={520} s={0.65} tone="#1E2433" />
      </g>
      <g data-surface="exitSign">
        <rect x={1180} y={122} width={110} height={40} fill="#2F7D4A" />
        <text x={1235} y={151} textAnchor="middle" fontSize={22} fontWeight={700} fill="#FFFFFF" fontFamily={ZH}>出口 EXIT</text>
      </g>
    </g>
  ),
};

const FOREGROUND: Partial<Record<BackgroundId, () => ReactNode>> = {
  entrance_facade: () => <Plant x={70} y={900} s={1.5} />,
  reception_desk: () => <Plant x={40} y={930} s={1.6} />,
  waiting_area: () => <Plant x={50} y={940} s={1.5} />,
  dining_booth: () => (
    <g data-surface="booth">
      <path d="M-30 760 Q90 720 190 760 V940 H-30z" fill="#4A1216" />
      <path d="M-30 760 Q90 720 190 760" stroke="#6E1A1F" strokeWidth={10} fill="none" />
    </g>
  ),
  sauce_bar: () => (
    <g data-surface="bowl">
      <ellipse cx={90} cy={900} rx={150} ry={46} fill="#3A2A24" opacity={0.85} />
      <ellipse cx={90} cy={880} rx={120} ry={30} fill="#5A3624" />
    </g>
  ),
  noodle_stage: () => (
    <g opacity={0.9}>
      <Silhouette x={80} y={960} s={1.5} tone="#2B1A12" />
    </g>
  ),
  checkout_counter: () => <Plant x={60} y={930} s={1.5} />,
};

/**
 * Extra food and table-top things in full colour (midground, watercolour like the props), placed
 * clear of the clickable prop slots so the table looks laid for a real hotpot dinner.
 */
const DRESSING: Partial<Record<BackgroundId, Array<[icon: string, x: number, y: number, size: number]>>> = {
  dining_booth: [
    ["tofu", 138, 376, 104],
    ["enoki", 704, 368, 104],
    ["sauce_sesame", 383, 529, 85],
    ["sauce_chili", 607, 529, 85],
    ["chopsticks", 968, 496, 104],
  ],
  noodle_stage: [
    ["sauce_garlic", 491, 581, 85],
    ["greens", 609, 574, 98],
    ["sauce_sesame", 791, 581, 85],
  ],
  sauce_bar: [
    ["sauce_scallion", 100, 539, 91],
    ["sauce_cilantro", 630, 539, 91],
    ["sauce_oil", 760, 539, 91],
    ["sauce_beef", 890, 539, 91],
  ],
  checkout_counter: [
    ["snack", 306, 385, 109],
    ["fruit", 1001, 418, 78],
  ],
};

/** The word a dressing dish answers to when clicked (sauce dishes are all 蘸料). */
const DRESSING_WORD: Record<string, string> = { tofu: "tofu", enoki: "enoki", chopsticks: "chopsticks", greens: "greens", snack: "snack", fruit: "fruit" };

export function SceneDressing({ id }: { id: BackgroundId }) {
  return (
    <g pointerEvents="none" aria-hidden>
      {(DRESSING[id] ?? []).map(([icon, x, y, size], i) => (
        <g key={i} data-surface={DRESSING_WORD[icon] ?? "dip"}>
          <PropArt icon={icon} x={x} y={y} w={size} h={size} />
        </g>
      ))}
    </g>
  );
}

export function SceneDetails({ id }: { id: BackgroundId }) {
  const D = DETAILS[id];
  return D ? <D /> : null;
}

export function SceneForeground({ id }: { id: BackgroundId }) {
  const F = FOREGROUND[id];
  return F ? <F /> : null;
}
