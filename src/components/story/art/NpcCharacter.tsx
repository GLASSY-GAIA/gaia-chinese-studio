"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { NPC_WORD } from "@/data/story/scenes";
import { mouthLevel, useNpcVoice } from "@/lib/story/ttsEngine";
import type { NpcExpression, NpcId } from "@/types/story";
import { useSvgId } from "./PropArt";

/*
 * Illustrated half-body NPCs (vector, 400×640 local box, waist at the bottom edge).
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
      return "thoughtful";
    case "explaining":
    case "surprised":
      return "attentive";
    default:
      return intro ? "welcoming" : "idle";
  }
}

interface Look {
  skin: string;
  skinShade: string;
  hair: string;
  hairStyle: "bun" | "short" | "bob" | "long" | "veteran";
  outfit: (mood: NpcMood) => ReactNode;
  sleeve: string;
  extras?: ReactNode;
  glasses?: boolean;
  headset?: boolean;
  headband?: boolean;
  lips: string;
}

const GOLD = "#E8B04B";
const INK = "#2B2438";

/** Restaurant cast (the 美宜佳 clerk is drawn by MeiyijiaArt). */
const LOOKS: Partial<Record<NpcId, Look>> = {
  greeter_xiaolin: {
    skin: "#F6D2B8",
    skinShade: "#E9B898",
    hair: "#2A1E1C",
    hairStyle: "bun",
    sleeve: "#C8232B",
    lips: "#D9535A",
    headset: true,
    outfit: () => (
      <g>
        <path d="M70 640 L86 392 Q96 340 150 326 L250 326 Q304 340 314 392 L330 640z" fill="#C8232B" />
        <path d="M150 326 Q200 352 250 326 L240 360 Q200 376 160 360z" fill="#A81C23" />
        <path d="M168 312 h64 v26 q-32 12 -64 0z" fill="#C8232B" stroke={GOLD} strokeWidth={4} />
        <path d="M232 340 Q214 392 252 430" stroke={GOLD} strokeWidth={5} fill="none" />
        {[372, 404].map((y) => <circle key={y} cx={240} cy={y} r={5} fill={GOLD} />)}
        <rect x={116} y={404} width={52} height={20} fill="#FFFFFF" />
        <rect x={116} y={404} width={52} height={6} fill={GOLD} />
      </g>
    ),
  },
  server_xiaochen: {
    skin: "#F1C7A6",
    skinShade: "#DFAE89",
    hair: "#1F1A1A",
    hairStyle: "short",
    sleeve: "#FBFBF8",
    lips: "#C96B5E",
    outfit: () => (
      <g>
        <path d="M66 640 L84 388 Q94 338 150 324 L250 324 Q306 338 316 388 L334 640z" fill="#FBFBF8" />
        <path d="M168 312 l32 30 l32 -30 l14 26 l-46 34 l-46 -34z" fill="#FFFFFF" stroke="#E2E2DE" strokeWidth={2} />
        <path d="M120 420 Q200 400 280 420 L296 640 H104z" fill="#D7282F" />
        <path d="M150 330 L128 420 M250 330 L272 420" stroke="#D7282F" strokeWidth={12} />
        <rect x={172} y={460} width={56} height={40} fill="#B71F26" />
        <rect x={180} y={452} width={40} height={10} fill={GOLD} />
      </g>
    ),
  },
  noodle_master_wang: {
    skin: "#E9B791",
    skinShade: "#D19C75",
    hair: "#3A3433",
    hairStyle: "veteran",
    sleeve: "#2E2A33",
    lips: "#B5675A",
    headband: true,
    outfit: () => (
      <g>
        <path d="M58 640 L78 384 Q92 334 150 320 L250 320 Q308 334 322 384 L342 640z" fill="#2E2A33" />
        <path d="M168 310 h64 v22 q-32 12 -64 0z" fill="#2E2A33" stroke="#4A4452" strokeWidth={3} />
        <path d="M200 334 V640" stroke="#4A4452" strokeWidth={3} />
        {[372, 412, 452].map((y) => (
          <g key={y}>
            <path d={`M186 ${y} h28`} stroke="#E9E1D2" strokeWidth={5} strokeLinecap="round" />
            <circle cx={214} cy={y} r={5} fill="#E9E1D2" />
          </g>
        ))}
        <path d="M84 520 Q200 548 316 520 L318 566 Q200 592 82 566z" fill="#C8232B" />
        <path d="M276 548 l26 70 l-22 4z" fill="#A81C23" />
      </g>
    ),
  },
  manager_zhou: {
    skin: "#F4CDB2",
    skinShade: "#E2B395",
    hair: "#2B211F",
    hairStyle: "bob",
    sleeve: "#2C3550",
    lips: "#C4515A",
    outfit: () => (
      <g>
        <path d="M66 640 L84 390 Q96 338 150 324 L250 324 Q304 338 316 390 L334 640z" fill="#2C3550" />
        <path d="M160 324 L200 420 L240 324z" fill="#FFFFFF" />
        <path d="M150 324 L200 470 L174 640 M250 324 L200 470 L226 640" stroke="#222A40" strokeWidth={4} fill="none" />
        <path d="M172 326 q28 28 56 0 l-10 26 q-18 10 -36 0z" fill="#D7282F" />
        <rect x={232} y={420} width={58} height={22} fill="#F2EEE9" />
        <rect x={232} y={420} width={58} height={6} fill="#D7282F" />
      </g>
    ),
  },
  cashier_xiaoyu: {
    skin: "#F4CDB0",
    skinShade: "#E2B190",
    hair: "#4A2E24",
    hairStyle: "long",
    sleeve: "#FBFBF8",
    lips: "#D45C66",
    outfit: () => (
      <g>
        <path d="M70 640 L88 392 Q98 340 150 326 L250 326 Q302 340 312 392 L330 640z" fill="#FBFBF8" />
        <path d="M168 314 l32 28 l32 -28 l12 24 l-44 30 l-44 -30z" fill="#FFFFFF" stroke="#E2E2DE" strokeWidth={2} />
        <path d="M96 400 Q100 350 150 334 L176 640 H92z M304 400 Q300 350 250 334 L224 640 H308z" fill="#2E2A33" />
        <path d="M186 352 l14 14 l14 -14 l-6 26 h-16z" fill="#C8232B" />
        <rect x={232} y={410} width={50} height={20} fill="#FFFFFF" />
        <rect x={232} y={410} width={50} height={6} fill="#C8232B" />
      </g>
    ),
  },
  local_friend_anu: {
    skin: "#EFC39F",
    skinShade: "#DCA882",
    hair: "#3B2A24",
    hairStyle: "long",
    sleeve: "#F28FA0",
    lips: "#CF5D6E",
    glasses: true,
    outfit: () => (
      <g>
        <path d="M70 640 L88 392 Q98 340 150 326 L250 326 Q302 340 312 392 L330 640z" fill="#F28FA0" />
        <path d="M152 330 L176 640 H224 L248 330 Q200 356 152 330z" fill="#FFFFFF" />
        <path d="M152 330 L176 640 M248 330 L224 640" stroke="#E07587" strokeWidth={5} />
        {[420, 480, 540].map((y) => <circle key={y} cx={180} cy={y} r={4} fill="#E07587" />)}
        <path d="M184 396 q16 -14 32 0 q-16 14 -32 0z" fill="#F6C945" />
      </g>
    ),
  },
};

function Hair({ look, back }: { look: Look; back?: boolean }) {
  const c = look.hair;
  switch (look.hairStyle) {
    case "bun":
      return back ? (
        <g>
          <circle cx={200} cy={78} r={40} fill={c} />
          <rect x={186} y={50} width={28} height={8} fill="#C8232B" />
        </g>
      ) : (
        <path d="M118 170 Q112 92 200 88 Q288 92 282 170 Q270 128 232 120 Q210 140 160 136 Q130 140 118 170z" fill={c} />
      );
    case "short":
      return back ? null : <path d="M120 168 Q110 84 204 84 Q290 88 282 160 Q272 118 236 112 Q196 132 140 124 Q126 138 120 168z" fill={c} />;
    case "veteran":
      return back ? null : (
        <g>
          <path d="M124 160 Q118 96 202 92 Q284 96 278 156 Q262 120 200 118 Q140 120 124 160z" fill={c} />
          <path d="M124 160 q-4 -26 6 -40 M276 156 q4 -26 -6 -40" stroke="#9A9492" strokeWidth={10} strokeLinecap="round" />
        </g>
      );
    case "bob":
      return back ? <path d="M108 170 Q104 84 200 82 Q296 84 292 170 L296 262 Q284 276 268 266 L132 266 Q116 276 104 262z" fill={c} /> : <path d="M116 176 Q112 96 200 90 Q288 96 284 176 Q266 118 214 116 Q172 150 116 176z" fill={c} />;
    case "long":
      return back ? <path d="M104 170 Q100 80 200 78 Q300 80 296 170 L306 380 Q270 396 246 372 L154 372 Q130 396 94 380z" fill={c} /> : <path d="M114 178 Q110 92 200 88 Q290 92 286 178 Q276 140 250 130 L150 132 Q124 140 114 178z M150 132 Q172 158 200 150 Q228 158 250 130" fill={c} />;
  }
}

function Eyes({ mood, look }: { mood: NpcMood; look: Look }) {
  if (mood === "pleased")
    return (
      <g stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round">
        <path d="M150 196 q16 -16 32 0" />
        <path d="M218 196 q16 -16 32 0" />
      </g>
    );
  const look_ = mood === "thoughtful" ? -6 : 0;
  const lift = mood === "thoughtful" ? -4 : 0;
  const wide = mood === "attentive" ? 1.12 : 1;
  return (
    <g className="npc-blink">
      {[166, 234].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={194} rx={14 * wide} ry={15 * wide} fill="#FFFFFF" />
          <circle cx={x + look_} cy={195 + lift} r={10} fill="#3A2A22" />
          <circle cx={x + look_} cy={195 + lift} r={5} fill={INK} />
          <circle cx={x + look_ + 4} cy={190 + lift} r={3} fill="#FFFFFF" />
          <path d={`M${x - 15} ${182} q15 -9 30 0`} stroke={look.hair} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

function Brows({ mood, look }: { mood: NpcMood; look: Look }) {
  const c = look.hairStyle === "veteran" ? "#5A5250" : look.hair;
  const up = mood === "attentive" ? -6 : mood === "welcoming" || mood === "pleased" ? -3 : 0;
  if (mood === "thoughtful")
    return (
      <g stroke={c} strokeWidth={7} strokeLinecap="round" fill="none">
        <path d="M148 166 q18 -12 36 -2" />
        <path d="M216 158 q18 -6 36 6" />
      </g>
    );
  return (
    <g stroke={c} strokeWidth={7} strokeLinecap="round" fill="none" transform={`translate(0 ${up})`}>
      <path d="M148 166 q18 -10 36 -2" />
      <path d="M216 164 q18 -8 36 2" />
    </g>
  );
}

/** Mouth: a shape per mood, or a live mouth that follows the voice while speaking. */
function Mouth({ mood, speaking, look }: { mood: NpcMood; speaking: boolean; look: Look }) {
  const open = useRef<SVGEllipseElement>(null);
  const tongue = useRef<SVGEllipseElement>(null);
  useEffect(() => {
    if (!speaking) return;
    let raf = 0;
    const tick = () => {
      const l = mouthLevel();
      open.current?.setAttribute("ry", String(3 + l * 15));
      tongue.current?.setAttribute("ry", String(Math.max(0, l * 7)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speaking]);
  if (speaking)
    return (
      <g data-testid="npc-mouth-speaking">
        <ellipse ref={open} cx={200} cy={258} rx={17} ry={6} fill="#7A2E33" />
        <ellipse ref={tongue} cx={200} cy={264} rx={10} ry={2} fill="#E57C80" />
      </g>
    );
  switch (mood) {
    case "pleased":
      return (
        <g>
          <path d="M168 248 q32 40 64 0z" fill="#7A2E33" />
          <path d="M172 249 h56 v6 h-56z" fill="#FFFFFF" />
          <path d="M184 268 q16 8 32 0" stroke="#E57C80" strokeWidth={6} fill="none" />
        </g>
      );
    case "welcoming":
      return <path d="M172 250 q28 26 56 0 q-28 10 -56 0z" fill="#8A3A3E" stroke={look.lips} strokeWidth={3} />;
    case "thoughtful":
      return <path d="M182 262 q14 -6 34 2" stroke={look.lips} strokeWidth={6} fill="none" strokeLinecap="round" />;
    case "attentive":
      return <path d="M180 254 q20 14 40 0" stroke={look.lips} strokeWidth={6} fill="none" strokeLinecap="round" />;
    default:
      return <path d="M178 254 q22 16 44 0" stroke={look.lips} strokeWidth={6} fill="none" strokeLinecap="round" />;
  }
}

function Arms({ mood, look }: { mood: NpcMood; look: Look }) {
  const skin = look.skin;
  const sleeve = look.sleeve;
  switch (mood) {
    case "welcoming":
      return (
        <g>
          <path d="M96 392 Q70 500 120 600" stroke={sleeve} strokeWidth={50} fill="none" strokeLinecap="round" />
          <g className="npc-wave">
            <path d="M304 392 Q352 330 346 236" stroke={sleeve} strokeWidth={48} fill="none" strokeLinecap="round" />
            <ellipse cx={348} cy={212} rx={26} ry={32} fill={skin} />
            {[-14, -4, 6, 16].map((dx) => <rect key={dx} x={340 + dx} y={170} width={9} height={30} fill={skin} />)}
          </g>
        </g>
      );
    case "pleased":
      return (
        <g>
          <path d="M96 392 Q80 470 170 470" stroke={sleeve} strokeWidth={50} fill="none" strokeLinecap="round" />
          <path d="M304 392 Q320 470 230 470" stroke={sleeve} strokeWidth={50} fill="none" strokeLinecap="round" />
          <ellipse cx={200} cy={464} rx={44} ry={28} fill={skin} />
          <path d="M176 452 v24 M190 448 v30 M204 448 v30 M218 452 v24" stroke={look.skinShade} strokeWidth={3} />
        </g>
      );
    case "thoughtful":
      return (
        <g>
          <path d="M96 392 Q74 500 118 600" stroke={sleeve} strokeWidth={50} fill="none" strokeLinecap="round" />
          <path d="M304 392 Q322 470 280 430 Q252 400 252 330" stroke={sleeve} strokeWidth={46} fill="none" strokeLinecap="round" />
          <ellipse cx={246} cy={300} rx={22} ry={26} fill={skin} />
          <rect x={232} y={262} width={10} height={26} fill={skin} />
        </g>
      );
    case "attentive":
      return (
        <g>
          <path d="M96 392 Q84 486 160 492" stroke={sleeve} strokeWidth={50} fill="none" strokeLinecap="round" />
          <path d="M304 392 Q318 470 250 484" stroke={sleeve} strokeWidth={50} fill="none" strokeLinecap="round" />
          <rect x={150} y={430} width={96} height={118} fill="#FFFFFF" stroke="#DCD6CF" strokeWidth={3} transform="rotate(-8 198 489)" />
          {[454, 474, 494, 514].map((y) => <path key={y} d={`M166 ${y} h62`} stroke="#C9C0B8" strokeWidth={3} transform="rotate(-8 198 489)" />)}
          <ellipse cx={162} cy={496} rx={20} ry={24} fill={skin} />
          <ellipse cx={248} cy={486} rx={20} ry={24} fill={skin} />
          <path d="M256 470 l34 -50" stroke="#3A3340" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    default:
      return (
        <g>
          <path d="M96 392 Q74 500 118 610" stroke={sleeve} strokeWidth={50} fill="none" strokeLinecap="round" />
          <path d="M304 392 Q326 500 282 610" stroke={sleeve} strokeWidth={50} fill="none" strokeLinecap="round" />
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
  const glow = useSvgId("glow");
  const state: NpcVisualState = speaking ? "speaking" : mood;
  return (
    <g data-testid="npc-character" data-npc={id} data-state={state} data-mood={mood} data-expression={expression} aria-label={`${NPC_WORD[id].name}`}>
      <defs>
        <radialGradient id={glow} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFC98A" stopOpacity={0.55} />
          <stop offset="70%" stopColor="#FFB070" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#FFB070" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* warm rim glow while speaking */}
      <ellipse cx={200} cy={330} rx={240} ry={330} fill={`url(#${glow})`} opacity={speaking ? 1 : 0} className={speaking ? "npc-glow" : undefined} style={{ transition: "opacity 220ms ease" }} />
      <g className="npc-breathe">
        <Hair look={look} back />
        {look.outfit(mood)}
        <g className={mood === "thoughtful" ? "npc-tilt" : mood === "welcoming" ? "npc-nod" : mood === "attentive" ? "npc-lean" : undefined}>
          {/* neck + head */}
          <path d="M172 270 h56 v56 q-28 14 -56 0z" fill={look.skinShade} />
          <ellipse cx={116} cy={206} rx={14} ry={22} fill={look.skinShade} />
          <ellipse cx={284} cy={206} rx={14} ry={22} fill={look.skinShade} />
          <path d="M120 180 Q118 104 200 102 Q282 104 280 180 Q280 280 200 290 Q120 280 120 180z" fill={look.skin} />
          <ellipse cx={146} cy={234} rx={18} ry={10} fill="#F29C9C" opacity={mood === "pleased" ? 0.6 : 0.35} />
          <ellipse cx={254} cy={234} rx={18} ry={10} fill="#F29C9C" opacity={mood === "pleased" ? 0.6 : 0.35} />
          <path d="M200 206 q-6 22 2 30" stroke={look.skinShade} strokeWidth={4} fill="none" strokeLinecap="round" />
          {look.hairStyle === "veteran" && <path d="M150 262 q50 34 100 0 q-50 18 -100 0z" fill="#8A817E" opacity={0.35} />}
          <Brows mood={mood} look={look} />
          <Eyes mood={mood} look={look} />
          {look.glasses && (
            <g stroke="#4A3B36" strokeWidth={4} fill="rgba(255,255,255,0.12)">
              <circle cx={166} cy={196} r={24} />
              <circle cx={234} cy={196} r={24} />
              <path d="M190 194 h20" fill="none" />
            </g>
          )}
          <Mouth mood={mood} speaking={speaking} look={look} />
          <Hair look={look} />
          {look.headband && (
            <g>
              <path d="M122 150 Q200 118 278 150 L276 168 Q200 138 124 168z" fill="#F4F1EA" />
              <path d="M276 156 l26 18 l-6 10 l-24 -14z" fill="#F4F1EA" />
            </g>
          )}
          {look.headset && (
            <g>
              <path d="M118 196 Q112 96 200 92 Q288 96 282 196" stroke="#2E2A33" strokeWidth={6} fill="none" />
              <rect x={106} y={182} width={18} height={34} fill="#2E2A33" />
              <path d="M116 214 Q130 270 172 266" stroke="#2E2A33" strokeWidth={5} fill="none" />
              <circle cx={174} cy={266} r={6} fill="#2E2A33" />
            </g>
          )}
        </g>
        <Arms mood={mood} look={look} />
      </g>
      {mood === "pleased" && (
        <g className="npc-sparkle" fill="#FFD25A">
          {[
            [70, 120, 16],
            [336, 96, 12],
            [320, 190, 9],
          ].map(([x, y, r], i) => (
            <path key={i} d={`M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3}z`} />
          ))}
        </g>
      )}
      {mood === "thoughtful" && (
        <g data-testid="npc-confused-bubble">
          <circle cx={318} cy={110} r={8} fill="#FFFFFF" opacity={0.9} />
          <circle cx={336} cy={80} r={12} fill="#FFFFFF" opacity={0.9} />
          <ellipse cx={366} cy={36} rx={34} ry={28} fill="#FFFFFF" />
          <text x={366} y={50} textAnchor="middle" fontSize={40} fontWeight={700} fill="#D7282F" fontFamily="system-ui, sans-serif">
            ?
          </text>
        </g>
      )}
    </g>
  );
}
