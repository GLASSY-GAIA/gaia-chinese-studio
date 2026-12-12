"use client";
import type { ReactNode } from "react";
import { NPC_WORD } from "@/data/story/scenes";
import { useNpcVoice } from "@/lib/story/ttsEngine";
import type { NpcExpression, NpcId } from "@/types/story";
import { BodyShade, Face, HairShine, BackHair, Head, MoodAccent, Pose, RimGlow, Stitch, type FigureProp } from "./Figure";
import { HairBack, HairFront, isGaiaHairStyle, type GaiaHairStyle } from "./HairStyles";

/*
 * Illustrated half-body restaurant NPCs (vector, 400×640 local box, waist at the bottom edge),
 * drawn on the shared editorial rig in ./Figure (shaded face, detailed eyes, fabric folds, hands).
 *
 * Six visible states:
 *   idle       breathing + natural blink
 *   speaking   mouth follows the live voice (or a syllable rhythm) + warm rim glow
 *   welcoming  a warm nod and a wave
 *   pleased    eyes smile, big grin, sparkles (right answer)
 *   thoughtful head tilt, hand to chin, a small "?" (wrong answer / unclear take)
 *   attentive  leaning in with a notepad, brows up (waiting for the learner)
 */

export type NpcMood = "idle" | "welcoming" | "pleased" | "thoughtful" | "attentive";
export type NpcVisualState = NpcMood | "speaking";

/** Story engine expression → artwork mood. */
export function moodFor(expression: NpcExpression, intro: boolean): NpcMood {
  switch (expression) {
    case "happy_delighted":
      return "pleased";
    case "confused":
    case "concerned":
      return "thoughtful";
    case "explaining":
    case "surprised":
    case "technical":
    case "negotiating":
    case "analytical":
      return "attentive";
    default:
      return intro ? "welcoming" : "idle";
  }
}

interface Look {
  skin: string;
  skinShade: string;
  hair: string;
  hairStyle: "bun" | "short" | "bob" | "long" | "veteran" | GaiaHairStyle;
  /** Headband / hair-tie colour for the shared styles. */
  hairAccent?: string;
  /** Older face: grey brows, age lines and stubble. */
  elder?: boolean;
  outfit: (mood: NpcMood) => ReactNode;
  sleeve: string;
  /** Darker edge of the sleeve. */
  sleeveEdge: string;
  glasses?: boolean;
  headset?: boolean;
  earpiece?: boolean;
  cap?: boolean;
  lips: string;
  prop?: FigureProp;
}

const GOLD = "#E8B04B";
const RED = "#C8232B";
const RED_D = "#9E1B22";
const WHITE = "#FBFBF8";

/** The torso silhouette every outfit starts from. */
const TORSO = "M66 640 L84 388 Q94 338 150 324 L250 324 Q306 338 316 388 L334 640z";

/** Mandarin (stand) collar with a stitched edge. */
function MandarinCollar({ fill = WHITE, edge = "#E2E2DE", trim }: { fill?: string; edge?: string; trim?: string }) {
  return (
    <g>
      <path d="M166 306 h68 v28 q-34 14 -68 0z" fill={fill} stroke={edge} strokeWidth={2} />
      <path d="M200 330 V360" stroke={edge} strokeWidth={2} />
      <Stitch d="M170 314 h60" color={trim ?? "#B8B4AC"} opacity={0.7} />
    </g>
  );
}

function NameBadge({ x, y, color = RED, text }: { x: number; y: number; color?: string; text: string }) {
  return (
    <g>
      <rect x={x} y={y} width={58} height={24} rx={3} fill="#FFFFFF" stroke="#D7D2CB" strokeWidth={1.5} />
      <rect x={x} y={y} width={58} height={6} rx={2} fill={color} />
      <text x={x + 29} y={y + 20} textAnchor="middle" fontSize={11} fontWeight={700} fill="#2E2A33" fontFamily="'Noto Sans SC','PingFang SC',sans-serif">
        {text}
      </text>
    </g>
  );
}

/** Restaurant cast (the 美宜佳 clerk and the market vendors use the same rig in their own files). */
const LOOKS: Partial<Record<NpcId, Look>> = {
  // 前台接待员: tailored red blazer over a white blouse, gold name badge, queue folder
  greeter_xiaolin: {
    skin: "#F6D2B8",
    skinShade: "#E4AE8E",
    hair: "#2A1E1C",
    hairStyle: "blunt_pony", hairAccent: "#C8232B",
    sleeve: RED,
    sleeveEdge: "#6E1218",
    lips: "#D9535A",
    headset: true,
    prop: "folder",
    outfit: () => (
      <g>
        <path d={TORSO} fill={RED} />
        <path d="M150 326 L200 430 L250 326z" fill={WHITE} />
        <path d="M166 326 q34 26 68 0" stroke="#E2E2DE" strokeWidth={3} fill="none" />
        {/* lapels */}
        <path d="M150 324 L120 360 L176 440 L200 430z" fill={RED_D} />
        <path d="M250 324 L280 360 L224 440 L200 430z" fill={RED_D} />
        <path d="M150 324 L120 360 L176 440 M250 324 L280 360 L224 440" stroke="#7E151B" strokeWidth={3} fill="none" />
        <path d="M200 430 V640" stroke="#7E151B" strokeWidth={3} />
        {[470, 530].map((y) => <circle key={y} cx={214} cy={y} r={6} fill={GOLD} />)}
        <Stitch d="M110 520 h60" color={GOLD} />
        <NameBadge x={238} y={404} color={GOLD} text="小林 · 前台" />
        <BodyShade d={TORSO} />
      </g>
    ),
  },
  // 服务员: white mandarin-collar shirt, tailored red apron with a stitched pocket and gold emblem
  server_xiaochen: {
    skin: "#F1C7A6",
    skinShade: "#DCA986",
    hair: "#1F1A1A",
    hairStyle: "textured_crop",
    sleeve: WHITE,
    sleeveEdge: "#B8B4AC",
    lips: "#C96B5E",
    earpiece: true,
    prop: "tablet",
    outfit: () => (
      <g>
        <path d={TORSO} fill={WHITE} />
        <path d="M200 334 V640" stroke="#E2E2DE" strokeWidth={2} />
        {[372, 412].map((y) => <circle key={y} cx={200} cy={y} r={3.5} fill="#D9D5CE" />)}
        <BodyShade d={TORSO} folds={false} />
        <path d="M124 420 Q200 402 276 420 L294 640 H106z" fill="#D7282F" />
        <path d="M124 420 Q200 402 276 420" stroke={RED_D} strokeWidth={4} fill="none" />
        <path d="M150 330 L128 420 M250 330 L272 420" stroke="#D7282F" strokeWidth={12} />
        <rect x={164} y={470} width={72} height={52} rx={4} fill={RED_D} />
        <Stitch d="M168 474 h64 v44 h-64z" color="#FFD9A0" opacity={0.6} />
        <circle cx={200} cy={448} r={12} fill={GOLD} />
        <text x={200} y={453} textAnchor="middle" fontSize={13} fontWeight={800} fill={RED_D} fontFamily="'Noto Sans SC',sans-serif">
          捞
        </text>
        <BodyShade d="M124 420 Q200 402 276 420 L294 640 H106z" />
        <MandarinCollar />
      </g>
    ),
  },
  // 蘸料台工作人员: dark tunic, clean white attendant apron and cap, ladle
  noodle_master_wang: {
    skin: "#E9B791",
    skinShade: "#CF9870",
    hair: "#5A5452",
    hairStyle: "comb_over",
    elder: true,
    sleeve: "#2E2A33",
    sleeveEdge: "#15121A",
    lips: "#B5675A",
    cap: true,
    prop: "ladle",
    outfit: () => (
      <g>
        <path d="M58 640 L78 384 Q92 334 150 320 L250 320 Q308 334 322 384 L342 640z" fill="#2E2A33" />
        {[372, 412].map((y) => (
          <g key={y}>
            <path d={`M186 ${y} h28`} stroke="#E9E1D2" strokeWidth={5} strokeLinecap="round" />
            <circle cx={214} cy={y} r={5} fill="#E9E1D2" />
          </g>
        ))}
        <BodyShade d="M58 640 L78 384 Q92 334 150 320 L250 320 Q308 334 322 384 L342 640z" folds={false} />
        <path d="M112 640 L120 436 Q200 418 280 436 L288 640z" fill="#F7F5F0" />
        <path d="M120 436 L176 334 M280 436 L224 334" stroke="#F7F5F0" strokeWidth={9} />
        <Stitch d="M124 446 Q200 430 276 446" color="#B8B4AC" />
        <rect x={150} y={500} width={100} height={60} fill="#ECE8E0" />
        <Stitch d="M154 504 h92 v52 h-92z" color="#B8B4AC" />
        <BodyShade d="M112 640 L120 436 Q200 418 280 436 L288 640z" />
        <MandarinCollar fill="#2E2A33" edge="#4A4452" trim="#8A8490" />
      </g>
    ),
  },
  // 值班经理: dark tailored vest over a collared white shirt, red tie, name badge
  manager_zhou: {
    skin: "#F4CDB2",
    skinShade: "#E0AE8E",
    hair: "#2B211F",
    hairStyle: "flip_bob", hairAccent: "#2C3550",
    sleeve: WHITE,
    sleeveEdge: "#B8B4AC",
    lips: "#C4515A",
    earpiece: true,
    outfit: () => (
      <g>
        <path d={TORSO} fill={WHITE} />
        <path d="M84 390 Q94 338 150 324 L178 330 L200 440 L222 330 L250 324 Q306 338 316 390 L326 640 H74z" fill="#2C3550" />
        <path d="M178 330 L200 440 L222 330" stroke="#1E2438" strokeWidth={3} fill="none" />
        <path d="M200 440 V640" stroke="#1E2438" strokeWidth={3} />
        {[480, 530, 580].map((y) => <circle key={y} cx={212} cy={y} r={5} fill="#8A92A8" />)}
        <path d="M120 500 h50 M230 500 h50" stroke="#1E2438" strokeWidth={4} />
        <path d="M192 334 l8 8 l8 -8 l-3 70 l-5 8 l-5 -8z" fill="#C8232B" />
        <path d="M166 312 l34 26 l34 -26 l8 22 l-42 14 l-42 -14z" fill={WHITE} stroke="#E2E2DE" strokeWidth={2} />
        <NameBadge x={232} y={414} color="#C8232B" text="周 · 值班经理" />
        <BodyShade d={TORSO} />
      </g>
    ),
  },
  // 收银员: crisp white shirt, black waistcoat, red neck bow, receipt in hand
  cashier_xiaoyu: {
    skin: "#F4CDB0",
    skinShade: "#E0AE8C",
    hair: "#4A2E24",
    hairStyle: "half_up", hairAccent: "#C8232B",
    sleeve: WHITE,
    sleeveEdge: "#B8B4AC",
    lips: "#D45C66",
    prop: "receipt",
    outfit: () => (
      <g>
        <path d={TORSO} fill={WHITE} />
        <path d="M168 314 l32 28 l32 -28 l12 24 l-44 30 l-44 -30z" fill="#FFFFFF" stroke="#E2E2DE" strokeWidth={2} />
        <path d="M96 400 Q100 350 150 334 L182 640 H92z M304 400 Q300 350 250 334 L218 640 H308z" fill="#2E2A33" />
        <Stitch d="M150 340 L178 636 M250 340 L222 636" color="#8A8490" />
        <path d="M184 352 l16 12 l16 -12 l-4 22 l-12 -6 l-12 6z" fill="#C8232B" />
        <NameBadge x={232} y={410} text="小雨 · 收银" />
        <BodyShade d={TORSO} />
      </g>
    ),
  },
  local_friend_anu: {
    skin: "#EFC39F",
    skinShade: "#D9A47E",
    hair: "#3B2A24",
    hairStyle: "wavy_half", hairAccent: "#F6C945",
    sleeve: "#F28FA0",
    sleeveEdge: "#B4586A",
    lips: "#CF5D6E",
    glasses: true,
    outfit: () => (
      <g>
        <path d={TORSO} fill="#F28FA0" />
        <path d="M152 330 L176 640 H224 L248 330 Q200 356 152 330z" fill="#FFFFFF" />
        <path d="M152 330 L176 640 M248 330 L224 640" stroke="#E07587" strokeWidth={5} />
        {[420, 480, 540].map((y) => <circle key={y} cx={180} cy={y} r={4} fill="#E07587" />)}
        <path d="M184 396 q16 -14 32 0 q-16 14 -32 0z" fill="#F6C945" />
        <BodyShade d={TORSO} />
      </g>
    ),
  },
};

function Hair({ look, back }: { look: Look; back?: boolean }) {
  const c = look.hair;
  if (isGaiaHairStyle(look.hairStyle)) {
    return back ? <HairBack style={look.hairStyle} color={c} accent={look.hairAccent} /> : <HairFront style={look.hairStyle} color={c} accent={look.hairAccent} />;
  }
  switch (look.hairStyle) {
    case "bun":
      return back ? (
        <g>
          <circle cx={200} cy={78} r={40} fill={c} />
          <path d="M172 66 q28 -24 56 0" stroke="#FFFFFF" strokeOpacity={0.18} strokeWidth={5} fill="none" strokeLinecap="round" />
          <rect x={186} y={50} width={28} height={8} fill="#C8232B" />
        </g>
      ) : (
        <g>
          <path d="M118 170 Q112 92 200 88 Q288 92 282 170 Q270 128 232 120 Q210 140 160 136 Q130 140 118 170z" fill={c} />
          <path d="M160 136 q-20 16 -30 40 M232 120 q24 14 36 42" stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" />
          <HairShine />
        </g>
      );
    case "short":
      return back ? null : (
        <g>
          <path d="M120 168 Q110 84 204 84 Q290 88 282 160 Q272 118 236 112 Q196 132 140 124 Q126 138 120 168z" fill={c} />
          <path d="M140 124 q30 -2 56 8 M236 112 q20 6 36 30" stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" />
          <HairShine opacity={0.18} />
        </g>
      );
    case "veteran":
      return back ? null : (
        <g>
          <path d="M124 160 Q118 96 202 92 Q284 96 278 156 Q262 120 200 118 Q140 120 124 160z" fill={c} />
          <path d="M124 160 q-4 -26 6 -40 M276 156 q4 -26 -6 -40" stroke="#9A9492" strokeWidth={10} strokeLinecap="round" />
          <HairShine opacity={0.14} />
        </g>
      );
    case "bob":
      return back ? (
        <path d="M108 170 Q104 84 200 82 Q296 84 292 170 L296 262 Q284 276 268 266 L132 266 Q116 276 104 262z" fill={c} />
      ) : (
        <g>
          <path d="M116 176 Q112 96 200 90 Q288 96 284 176 Q266 118 214 116 Q172 150 116 176z" fill={c} />
          <path d="M214 116 q-30 30 -80 52" stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" />
          <HairShine />
        </g>
      );
    case "long":
      return back ? (
        <path d="M104 170 Q100 80 200 78 Q300 80 296 170 L306 380 Q270 396 246 372 L154 372 Q130 396 94 380z" fill={c} />
      ) : (
        <g>
          <path d="M114 178 Q110 92 200 88 Q290 92 286 178 Q276 140 250 130 L150 132 Q124 140 114 178z M150 132 Q172 158 200 150 Q228 158 250 130" fill={c} />
          <HairShine />
        </g>
      );
  }
}

export interface NpcCharacterProps {
  id: NpcId;
  mood: NpcMood;
  /** Engine expression (kept on the DOM for tests). */
  expression?: NpcExpression;
}

/** One illustrated NPC, drawn in a 400×640 box (embed with a transform). */
export function NpcCharacter({ id, mood, expression }: NpcCharacterProps) {
  const look = (LOOKS[id] ?? LOOKS.server_xiaochen)!;
  const speaking = useNpcVoice((s) => s.speaking && (s.npcId === id || s.npcId === null));
  const state: NpcVisualState = speaking ? "speaking" : mood;
  return (
    <g data-testid="npc-character" data-npc={id} data-state={state} data-mood={mood} data-expression={expression} aria-label={`${NPC_WORD[id].name}`} pointerEvents="none">
      <RimGlow on={speaking} />
      <g className="npc-breathe">
        <BackHair mood={mood} speaking={speaking}>
          <Hair look={look} back />
        </BackHair>
        {look.outfit(mood)}
        <Head mood={mood} speaking={speaking}>
          <Face
            seed={id}
            skin={look.skin}
            shade={look.skinShade}
            brow={look.elder || look.hairStyle === "veteran" ? "#5A5250" : look.hair}
            lips={look.lips}
            mood={mood}
            speaking={speaking}
            lines={look.elder || look.hairStyle === "veteran"}
            stubble={look.elder || look.hairStyle === "veteran"}
            hair={
              <>
                <Hair look={look} />
                {look.cap && (
                  <g>
                    <path d="M122 150 Q120 96 200 94 Q280 96 278 150z" fill="#F7F5F0" />
                    <path d="M118 150 h164 v14 h-164z" fill="#E6E1D8" />
                    <Stitch d="M124 156 h152" color="#B8B4AC" opacity={0.8} />
                    <path d="M150 112 q50 -18 100 0" stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" />
                  </g>
                )}
                {look.headset && (
                  <g>
                    <path d="M118 196 Q112 96 200 92 Q288 96 282 196" stroke="#2E2A33" strokeWidth={6} fill="none" />
                    <rect x={106} y={182} width={18} height={34} rx={4} fill="#2E2A33" />
                    <path d="M116 214 Q130 270 172 266" stroke="#2E2A33" strokeWidth={5} fill="none" />
                    <circle cx={174} cy={266} r={6} fill="#2E2A33" />
                  </g>
                )}
                {look.earpiece && (
                  <g>
                    <ellipse cx={287} cy={204} rx={6} ry={8} fill="#2E2A33" />
                    <path d="M289 212 q8 40 -4 80" stroke="#D9D5CE" strokeWidth={2.5} fill="none" />
                  </g>
                )}
              </>
            }
          >
            {look.glasses && (
              <g stroke="#4A3B36" strokeWidth={4} fill="rgba(255,255,255,0.12)">
                <circle cx={166} cy={196} r={24} />
                <circle cx={234} cy={196} r={24} />
                <path d="M190 194 h20" fill="none" />
                <path d="M150 182 l10 -4" stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={3} />
              </g>
            )}
          </Face>
        </Head>
        <Pose mood={mood} sleeve={look.sleeve} skin={look.skin} shade={look.skinShade} outline={look.sleeveEdge} prop={look.prop} />
      </g>
      <MoodAccent mood={mood} />
    </g>
  );
}
