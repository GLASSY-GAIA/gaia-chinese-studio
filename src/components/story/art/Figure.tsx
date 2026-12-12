"use client";
/*
 * Shared character rig for every story NPC (400×640 local box, waist at the bottom edge).
 *
 * Editorial vector style: layered skin and fabric shading, detailed eyes (iris, catchlights,
 * lashes), tapered brows, a shaded nose, lips, hands with fingers and role props. The face keeps
 * the same geometry for every role, so hair and outfits from each story line up on top of it.
 *
 * Men get their own eye set: a narrower, flatter eye with a thin lid line and no lashes or
 * flick, heavier straight brows set lower, a muted mouth and less blush. Gender comes from the
 * NPC registry (`NPC_WORD[seed].gender`, the same field that picks the voice), so every story's
 * cast follows it without per-story changes; pass `gender` to override.
 *
 * Moods: idle · welcoming · pleased · thoughtful · attentive, plus "speaking" (live mouth, a
 * light head/brow cadence and a warm rim glow). Motion stays small: breathing, blinks, one wave.
 */
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { mouthLevel } from "@/lib/story/ttsEngine";
import { NPC_WORD, type NpcInfo } from "@/data/story/scenes";
import { useSvgId } from "./PropArt";

export type FigureMood = "idle" | "welcoming" | "pleased" | "thoughtful" | "attentive";

const INK = "#2B2438";
const SHADOW = "#1C1424";
/**
 * Women whose look carries a bold winged liner (polished front-of-house and senior roles).
 * Everyone else gets the soft default: a thin liner with only a tiny lift at the corner.
 */
const BOLD_LINER = new Set(["greeter_xiaolin", "rjob_lin", "rjob_liu", "airport_staff", "lk_manager"]);

/** Peach eyelid shade (women). */
const LID_SHADE = "#E89A74";

/** Blink every 3.5–5.2 s, different per character so a scene never blinks in sync. */
export function blinkStyle(seed: string): CSSProperties {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return { animationDuration: `${(3.5 + (h % 18) / 10).toFixed(1)}s`, animationDelay: `${-((h >> 5) % 30) / 10}s` };
}

/** Gender for a face: an explicit prop wins, otherwise the NPC registry entry for the seed. */
export function faceGender(seed: string, gender?: NpcInfo["gender"]): NpcInfo["gender"] {
  return gender ?? (NPC_WORD as Partial<Record<string, NpcInfo>>)[seed]?.gender ?? "female";
}

/** Blend two #RRGGBB colours (t = 0 → a, 1 → b). */
function mix(a: string, b: string, t: number) {
  const n = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  if (!/^#[0-9a-f]{6}$/i.test(a) || !/^#[0-9a-f]{6}$/i.test(b)) return a;
  return `#${[0, 1, 2].map((i) => Math.round(n(a, i) * (1 - t) + n(b, i) * t).toString(16).padStart(2, "0")).join("")}`;
}

/** Mouth ellipse that follows the live voice level while speaking. */
export function useLiveMouth(speaking: boolean, base = 3, gain = 14) {
  const ref = useRef<SVGEllipseElement>(null);
  const tongue = useRef<SVGEllipseElement>(null);
  useEffect(() => {
    if (!speaking) return;
    let raf = 0;
    const tick = () => {
      const l = mouthLevel();
      ref.current?.setAttribute("ry", String(base + l * gain));
      tongue.current?.setAttribute("ry", String(Math.max(0, l * gain * 0.45)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speaking, base, gain]);
  return { ref, tongue };
}

export interface FaceProps {
  seed: string;
  skin: string;
  shade: string;
  /** Brow colour (hair, or grey for the elders). */
  brow: string;
  /** Lash / lid line colour. */
  lash?: string;
  lips: string;
  mood: FigureMood;
  speaking: boolean;
  /** Age lines (crow's feet, forehead). */
  lines?: boolean;
  /** Iris colour. */
  iris?: string;
  /** Slight stubble shadow on the jaw. */
  stubble?: boolean;
  /** Women only: "bold" winged liner or the "soft" default. Defaults by role (see BOLD_LINER). */
  liner?: "soft" | "bold";
  /** Face set to draw. Defaults to the NPC registry's gender for `seed`. */
  gender?: NpcInfo["gender"];
  /** Drawn between the face and the front hair (glasses, earpiece…). */
  children?: ReactNode;
  /** Front hair / hat, drawn last. */
  hair?: ReactNode;
}

/**
 * Men, in a flat graphic style: a simple almond under one bold lid line, a clear crease line
 * above it, a solid dark iris with a single small highlight, and a thin lower lid. No lashes.
 */
function MaleEye({ x, mood, lash, iris, flip }: { x: number; mood: FigureMood; lash: string; iris: string; irisId: string; flip: boolean }) {
  const out = flip ? 1 : -1; // outer corner direction
  const ix = x - out * 16; // inner corner
  const ox = x + out * 16; // outer corner
  if (mood === "pleased")
    // closed, smiling: lid line and crease as two stacked arcs
    return (
      <g fill="none" strokeLinecap="round">
        <path d={`M${ix} 198 Q${x} 189 ${ox} 198`} stroke={lash} strokeWidth={4.4} />
        <path d={`M${x - 13} 191 Q${x} 183 ${x + 13} 191`} stroke={lash} strokeOpacity={0.55} strokeWidth={2.2} />
      </g>
    );
  const wide = mood === "attentive" ? 1.15 : 1;
  const dx = mood === "thoughtful" ? -out * 4 - 2 : 0;
  const top = 179.5 - (wide - 1) * 24;
  const bot = 210 + (wide - 1) * 8;
  const cid = `${x}m${flip ? 1 : 0}${mood}`;
  const lid = `M${ix} 197 Q${x - out * 2} ${top} ${ox} 196`;
  const shape = `${lid} Q${x + out * 2} ${bot} ${ix} 197z`;
  const solid = mix(iris, "#140E0C", 0.55);
  return (
    <g>
      <defs>
        <clipPath id={cid}>
          <path d={shape} />
        </clipPath>
      </defs>
      <path d={shape} fill="#FFFDF8" />
      <g clipPath={`url(#${cid})`}>
        <circle cx={x + dx} cy={196} r={9} fill={solid} />
      </g>
      <circle cx={x + dx + 3} cy={192.5} r={2} fill="#FFFFFF" />
      {/* bold upper lid, running a touch past the outer corner */}
      <path d={`${lid} l${out * 2.5} 1`} stroke={lash} strokeWidth={4.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* thin lower lid */}
      <path d={`M${x - 10} ${bot - 6} Q${x} ${bot - 2} ${x + 10} ${bot - 6}`} stroke={lash} strokeOpacity={0.4} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      {/* crease line */}
      <path d={`M${x - out * 11} ${top + 6} Q${x + out * 1} ${top - 1 * wide} ${x + out * 13} ${top + 7}`} stroke={lash} strokeOpacity={0.5} strokeWidth={2} fill="none" strokeLinecap="round" />
    </g>
  );
}

/** Point on a quadratic curve (for placing lashes along the lid). */
function qpt(a: [number, number], c: [number, number], b: [number, number], t: number): [number, number] {
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
}

/**
 * Women: an almond eye with a winged liner, a few lashes toward the outer corner, a soft peach
 * lid shade, and a bright iris with pupil and catchlights.
 */
function Eye({ x, mood, lash, iris, irisId, flip, bold }: { x: number; mood: FigureMood; lash: string; iris: string; irisId: string; flip: boolean; bold: boolean }) {
  const out = flip ? 1 : -1; // outer corner direction
  const ix = x - out * 16; // inner corner
  const ox = x + out * 16; // outer corner
  const lashes = (a: [number, number], c: [number, number], b: [number, number], down: boolean) =>
    [0.5, 0.64, 0.78].map((t, k) => {
      const [px, py] = qpt(a, c, b, t);
      const len = bold ? 5 + k * 1.5 : 3 + k;
      return <path key={t} d={`M${px} ${py} q${out * 1} ${down ? len * 0.6 : -len * 0.7} ${out * len * 0.75} ${down ? len : -len}`} stroke={lash} strokeOpacity={bold ? 1 : 0.8} strokeWidth={bold ? 1.8 : 1.3} fill="none" strokeLinecap="round" />;
    });
  if (mood === "pleased") {
    // closed, smiling: a downward lid arc with lashes, the lid shade above it
    const a: [number, number] = [ix, 196];
    const c: [number, number] = [x, 207];
    const b: [number, number] = [ox, 195];
    return (
      <g>
        <path d={`M${ix} 196 Q${x} 178 ${ox} 194 Q${x} 205 ${ix} 196z`} fill={LID_SHADE} opacity={0.4} />
        <path d={`M${ix} 196 Q${x} 207 ${ox} 195 l${out * (bold ? 4 : 2)} -${bold ? 2 : 1}`} stroke={lash} strokeWidth={bold ? 4 : 3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {lashes(a, c, b, true)}
      </g>
    );
  }
  const wide = mood === "attentive" ? 1.1 : 1;
  const dx = mood === "thoughtful" ? -5 : 0;
  const dy = mood === "thoughtful" ? -3 : 0;
  const cid = `${irisId}c${x}`;
  const top = 179 - (wide - 1) * 24;
  const bot = 211 + (wide - 1) * 10;
  const a: [number, number] = [ix, 198];
  const c: [number, number] = [x - out * 2, top];
  const b: [number, number] = [ox, 194.5];
  const lid = `M${a[0]} ${a[1]} Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`;
  const shape = `${lid} Q${x + out * 3} ${bot} ${ix} 198z`;
  return (
    <g>
      <defs>
        <clipPath id={cid}>
          <path d={shape} />
        </clipPath>
      </defs>
      {/* soft peach lid shade between the lid and the crease */}
      <path d={`M${ix} 197 Q${x - out * 2} ${top - 14} ${ox + out * 2} 192 Q${x} ${top + 4} ${ix} 197z`} fill={LID_SHADE} opacity={0.42} />
      <path d={shape} fill="#FFFDF8" />
      <g clipPath={`url(#${cid})`}>
        <circle cx={x + dx} cy={197 + dy} r={9.6} fill={`url(#${irisId})`} />
        <circle cx={x + dx} cy={197 + dy} r={9.6} fill="none" stroke={iris} strokeOpacity={0.9} strokeWidth={1.5} />
        <circle cx={x + dx} cy={197 + dy} r={4.4} fill="#160F0D" />
        {/* upper-lid shadow on the eyeball */}
        <ellipse cx={x} cy={186} rx={17} ry={5} fill={SHADOW} opacity={0.12} />
      </g>
      <circle cx={x + dx + 3.4} cy={193.5 + dy} r={2.8} fill="#FFFFFF" />
      <circle cx={x + dx - 3} cy={200.5 + dy} r={1.3} fill="#FFFFFF" opacity={0.75} />
      {/* liner along the lid, with a filled wing at the outer corner */}
      <path d={lid} stroke={lash} strokeWidth={bold ? 3.6 : 2.6} fill="none" strokeLinecap="round" />
      {bold ? (
        <path d={`M${ox - out * 12} ${188 - (wide - 1) * 8} Q${ox} ${191} ${ox + out * 12} ${185} Q${ox + out * 3} ${196} ${ox - out * 4} ${197.5} z`} fill={lash} />
      ) : (
        // soft: just a small tapered lift past the outer corner
        <path d={`M${ox - out * 6} ${193 - (wide - 1) * 8} Q${ox} ${194} ${ox + out * 4} ${191.5} Q${ox} ${196.5} ${ox - out * 3} ${196.5} z`} fill={lash} opacity={0.9} />
      )}
      {lashes(a, c, b, false)}
      {/* thin lower lid */}
      <path d={`M${x - 10} ${bot - 6.5} Q${x} ${bot - 2.5} ${x + 11} ${bot - 7.5}`} stroke={lash} strokeOpacity={0.3} strokeWidth={1.8} fill="none" strokeLinecap="round" />
    </g>
  );
}

/** One arched, tapered brow (left side), mirrored for the right: thick at the inner end, peak two thirds out, fine tail. */
const BROW = "M188 174 Q190 165 181 163.5 Q167 159 155.5 160 Q146.5 161.5 140.5 172 Q149 166.5 158 167 Q172 168 188 174z";
/** Men: a thick, nearly straight brow, square at the inner end, set a little lower. */
/** Men: a bold, flat brow with rounded ends, thickest toward the inner end, a slight arch. */
const BROW_M = "M144 177 Q154 166 176 165 Q186 164.5 189 168 Q191.5 173 186 174.5 Q170 172.5 152 179 Q146 181 144 177z";

function Brows({ mood, color, speaking, male }: { mood: FigureMood; color: string; speaking: boolean; male: boolean }) {
  const d = male ? BROW_M : BROW;
  const lift = mood === "attentive" ? -7 : mood === "welcoming" || mood === "pleased" ? -4 : 0;
  // thoughtful: inner ends raised (concern) on one side, the other a touch lower
  let lt = mood === "thoughtful" ? "rotate(-9 184 170)" : mood === "attentive" ? "rotate(-3 184 170)" : "";
  let rt = mood === "thoughtful" ? "translate(0 3)" : mood === "attentive" ? "rotate(-3 184 170)" : "";
  // men: thoughtful knits both brows (inner ends down, with furrow lines); pleased arches them
  if (male && mood === "thoughtful") lt = rt = "rotate(7 150 176)";
  if (male && mood === "pleased") lt = rt = "rotate(-2 186 170)";
  return (
    <g className={speaking ? "npc-brow-talk" : undefined} fill={color}>
      {male && mood === "thoughtful" && (
        <path d="M195 166 l-1.5 -7 M200 165 v-8 M205 166 l1.5 -7" stroke={SHADOW} strokeOpacity={0.35} strokeWidth={2} strokeLinecap="round" fill="none" />
      )}
      <g transform={`translate(0 ${lift})`}>
        <path d={d} transform={lt} />
        <g transform="translate(400 0) scale(-1 1)">
          <path d={d} transform={rt} />
        </g>
      </g>
    </g>
  );
}

function Mouth({ mood, speaking, lips, male }: { mood: FigureMood; speaking: boolean; lips: string; male: boolean }) {
  const { ref, tongue } = useLiveMouth(speaking);
  // men: a thinner closed line, no lower-lip tint
  const w = male ? 3.6 : 5;
  const lower = male ? 0 : 0.35;
  if (speaking)
    return (
      <g data-testid="npc-mouth-speaking">
        <ellipse ref={ref} cx={200} cy={258} rx={16} ry={5} fill="#6A2630" />
        <ellipse ref={tongue} cx={200} cy={263} rx={9} ry={2} fill="#E27A80" />
        <path d="M184 256 q16 -7 32 0" stroke={lips} strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    );
  switch (mood) {
    case "pleased":
      return (
        <g>
          <path d="M166 248 q34 44 68 0z" fill="#6A2630" />
          <path d="M170 249 q30 8 60 0 v7 q-30 7 -60 0z" fill="#FFFBF5" />
          <path d="M184 270 q16 8 32 0" stroke="#E27A80" strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M166 248 q34 44 68 0" stroke={lips} strokeWidth={3} fill="none" />
        </g>
      );
    case "welcoming":
      return (
        <g>
          <path d="M172 250 q28 28 56 0 q-28 8 -56 0z" fill="#6A2630" />
          <path d="M176 252 q24 6 48 0 v4 q-24 6 -48 0z" fill="#FFFBF5" />
          <path d="M172 250 q28 28 56 0" stroke={lips} strokeWidth={3} fill="none" />
          <path d="M168 247 q-3 3 -1 7 M232 247 q3 3 1 7" stroke={SHADOW} strokeOpacity={0.2} strokeWidth={2.5} fill="none" strokeLinecap="round" />
        </g>
      );
    case "thoughtful":
      return (
        <g>
          <path d="M184 262 q14 -7 32 1" stroke={lips} strokeWidth={w} fill="none" strokeLinecap="round" />
          <path d="M218 262 q4 1 6 -2" stroke={SHADOW} strokeOpacity={0.2} strokeWidth={2.5} fill="none" strokeLinecap="round" />
        </g>
      );
    case "attentive":
      return (
        <g>
          <path d="M182 254 q18 13 36 0" stroke={lips} strokeWidth={w} fill="none" strokeLinecap="round" />
          <path d="M190 264 q10 4 20 0" stroke={lips} strokeOpacity={lower} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      );
    default:
      return (
        <g>
          <path d={male ? "M178 256 q22 9 44 0" : "M178 254 q22 15 44 0"} stroke={lips} strokeWidth={w} fill="none" strokeLinecap="round" />
          <path d="M188 265 q12 4 24 0" stroke={male ? SHADOW : lips} strokeOpacity={male ? 0.12 : lower} strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d="M175 252 q-2 3 0 5 M225 252 q2 3 0 5" stroke={SHADOW} strokeOpacity={0.18} strokeWidth={2} fill="none" strokeLinecap="round" />
        </g>
      );
  }
}

/** Neck, ears, shaded head, cheeks, nose, brows, eyes and mouth. Hair goes around it. */
export function Face({ seed, skin, shade, brow, lash = INK, lips, mood, speaking, lines, iris = "#5A3826", stubble, children, hair, gender, liner }: FaceProps) {
  const id = useSvgId("face");
  const male = faceGender(seed, gender) === "male";
  const blush = (mood === "pleased" ? 0.7 : mood === "welcoming" ? 0.5 : 0.36) * (male ? 0.4 : 1);
  // men: lip colour pulled toward the skin shadow so it reads as a mouth, not lipstick
  const mouth = male ? mix(mix(lips, shade, 0.45), "#6E4438", 0.2) : lips;
  const EyeShape = male ? MaleEye : Eye;
  const bold = (liner ?? (BOLD_LINER.has(seed) ? "bold" : "soft")) === "bold";
  return (
    <g>
      <defs>
        <radialGradient id={`${id}s`} cx="40%" cy="34%" r="72%">
          <stop offset="0%" stopColor={skin} />
          <stop offset="62%" stopColor={skin} />
          <stop offset="100%" stopColor={shade} />
        </radialGradient>
        <radialGradient id={`${id}i`} cx="50%" cy="62%" r="60%">
          <stop offset="0%" stopColor="#B07A4E" />
          <stop offset="55%" stopColor={iris} />
          <stop offset="100%" stopColor="#24150F" />
        </radialGradient>
        <radialGradient id={`${id}b`}>
          <stop offset="0%" stopColor="#F2858A" stopOpacity={0.7} />
          <stop offset="100%" stopColor="#F2858A" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${id}n`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SHADOW} stopOpacity={0.32} />
          <stop offset="60%" stopColor={SHADOW} stopOpacity={0.08} />
          <stop offset="100%" stopColor={SHADOW} stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* neck with the chin's shadow */}
      <path d="M172 266 h56 v62 q-28 14 -56 0z" fill={shade} />
      <path d="M172 266 h56 v40 q-28 -6 -56 0z" fill={`url(#${id}n)`} />
      {/* ears */}
      {[116, 284].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={206} rx={14} ry={22} fill={shade} />
          <path d={x < 200 ? "M112 194 q9 10 3 24 q-4 4 -2 8" : "M288 194 q-9 10 -3 24 q4 4 2 8"} stroke={SHADOW} strokeOpacity={0.25} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* head */}
      <path data-ink d="M120 180 Q118 104 200 102 Q282 104 280 180 Q280 280 200 290 Q120 280 120 180z" fill={`url(#${id}s)`} />
      {/* form shadow down the far cheek and under the jaw */}
      <path d="M262 140 Q286 196 270 248 Q252 282 212 290 Q258 262 264 196 Q266 166 262 140z" fill={shade} opacity={0.32} />
      <path d="M150 272 Q200 300 250 272 Q226 292 200 291 Q174 292 150 272z" fill={shade} opacity={0.6} />
      {stubble && <path d="M150 250 Q160 286 200 292 Q240 286 250 250 Q236 276 200 280 Q164 276 150 250z" fill={SHADOW} opacity={0.08} />}
      {/* cheeks */}
      <ellipse cx={146} cy={234} rx={24} ry={13} fill={`url(#${id}b)`} opacity={blush} />
      <ellipse cx={254} cy={234} rx={24} ry={13} fill={`url(#${id}b)`} opacity={blush} />
      {lines && (
        <g stroke={SHADOW} strokeOpacity={0.22} strokeWidth={2.5} fill="none" strokeLinecap="round">
          <path d="M132 206 l-8 4 M133 214 l-8 1 M268 206 l8 4 M267 214 l8 1" />
          <path d="M168 140 q32 -6 64 0 M176 152 q24 -4 48 0" />
          <path d="M172 244 q-6 12 2 22 M228 244 q6 12 -2 22" />
        </g>
      )}
      <Brows mood={mood} color={brow} speaking={speaking} male={male} />
      <g className="npc-blink" style={blinkStyle(seed)}>
        <EyeShape x={166} mood={mood} lash={lash} iris={iris} irisId={`${id}i`} flip={false} bold={bold} />
        <EyeShape x={234} mood={mood} lash={lash} iris={iris} irisId={`${id}i`} flip bold={bold} />
      </g>
      {/* nose: side shadow, nostrils, tip highlight */}
      <path d="M205 206 q-11 20 -4 31" stroke={shade} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M190 239 q5 5 10 2 M210 239 q-4 4 -9 2" stroke={SHADOW} strokeOpacity={0.3} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <ellipse cx={203} cy={229} rx={5} ry={3} fill="#FFFFFF" opacity={0.35} />
      <Mouth mood={mood} speaking={speaking} lips={mouth} male={male} />
      {children}
      {hair}
    </g>
  );
}

/** Soft highlight strands over the crown of the hair. */
export function HairShine({ opacity = 0.22, y = 0 }: { opacity?: number; y?: number }) {
  return (
    <g stroke="#FFFFFF" strokeOpacity={opacity} fill="none" strokeLinecap="round" transform={`translate(0 ${y})`}>
      <path d="M150 124 q34 -28 82 -20" strokeWidth={6} />
      <path d="M160 136 q26 -16 52 -14" strokeWidth={3} />
      <path d="M240 108 q22 6 32 24" strokeWidth={4} />
    </g>
  );
}

/** Volume on a torso: shaded sides, a lit chest, a darker hem, and a few fabric folds. */
export function BodyShade({ d, folds = true }: { d: string; folds?: boolean }) {
  const id = useSvgId("body");
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`${id}x`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={SHADOW} stopOpacity={0.24} />
          <stop offset="24%" stopColor={SHADOW} stopOpacity={0} />
          <stop offset="70%" stopColor={SHADOW} stopOpacity={0} />
          <stop offset="100%" stopColor={SHADOW} stopOpacity={0.3} />
        </linearGradient>
        <linearGradient id={`${id}y`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.14} />
          <stop offset="22%" stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset="70%" stopColor={SHADOW} stopOpacity={0} />
          <stop offset="100%" stopColor={SHADOW} stopOpacity={0.16} />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${id}x)`} />
      <path d={d} fill={`url(#${id}y)`} />
      {folds && (
        <g stroke={SHADOW} strokeOpacity={0.12} strokeWidth={4} fill="none" strokeLinecap="round">
          <path d="M110 420 q18 12 28 44 M290 420 q-18 12 -28 44" />
          <path d="M136 566 q22 -12 44 -4 M222 574 q24 -12 46 -2" />
          <path d="M186 600 q6 -20 2 -36" strokeOpacity={0.08} />
        </g>
      )}
    </g>
  );
}

/** Stitched seam along a path (collars, apron edges, pockets). */
export function Stitch({ d, color = "#FFFFFF", opacity = 0.55 }: { d: string; color?: string; opacity?: number }) {
  return <path d={d} stroke={color} strokeOpacity={opacity} strokeWidth={2} strokeDasharray="5 5" fill="none" />;
}

/** A sleeved arm along `d`. `rolled` shows the forearm below a rolled cuff. */
export function Arm({ d, sleeve, skin, outline, rolled, cuff }: { d: string; sleeve: string; skin: string; outline: string; rolled?: boolean; cuff?: string }) {
  return (
    <g>
      <path d={d} stroke={outline} strokeWidth={56} fill="none" strokeLinecap="round" />
      {rolled && <path d={d} stroke={skin} strokeWidth={44} fill="none" strokeLinecap="round" />}
      <path d={d} pathLength={100} strokeDasharray={rolled ? "58 200" : undefined} stroke={sleeve} strokeWidth={50} fill="none" strokeLinecap="round" />
      {rolled && <path d={d} pathLength={100} strokeDasharray="0 54 8 200" stroke={cuff ?? sleeve} strokeWidth={54} fill="none" strokeLinecap="butt" />}
      {/* fabric sheen + core shadow */}
      <path d={d} pathLength={100} strokeDasharray={rolled ? "52 200" : undefined} stroke="#FFFFFF" strokeOpacity={0.16} strokeWidth={10} fill="none" strokeLinecap="round" transform="translate(-9 -2)" />
      <path d={d} pathLength={100} strokeDasharray={rolled ? "56 200" : undefined} stroke={SHADOW} strokeOpacity={0.14} strokeWidth={12} fill="none" strokeLinecap="round" transform="translate(11 2)" />
    </g>
  );
}

/** A hand: palm, four fingers, thumb and knuckle shading. `open` spreads the fingers (wave). */
export function Hand({ x, y, skin, shade, rot = 0, open, s = 1 }: { x: number; y: number; skin: string; shade: string; rot?: number; open?: boolean; s?: number }) {
  const fingers = open ? [-15, -5, 5, 15] : [-12, -4, 4, 12];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {fingers.map((fx, i) => (
        <rect key={fx} x={fx - 4.5} y={open ? -46 + Math.abs(i - 1.5) * 4 : -34} width={9.5} height={open ? 34 : 24} rx={4.75} fill={skin} stroke={shade} strokeWidth={1.5} transform={open ? `rotate(${(i - 1.5) * 7} ${fx} -14)` : undefined} />
      ))}
      <ellipse cx={0} cy={-4} rx={22} ry={24} fill={skin} />
      <path d="M-20 -6 q-16 -6 -18 -24" stroke={skin} strokeWidth={10} strokeLinecap="round" fill="none" />
      <path d="M-12 -18 q12 4 24 0" stroke={shade} strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M8 4 q6 6 2 14" stroke={shade} strokeOpacity={0.7} strokeWidth={2.5} fill="none" strokeLinecap="round" />
    </g>
  );
}

/* ---------------------------------------------------------------- role props */

const PROP_STROKE = "#2E2A33";

export type FigureProp = "tablet" | "tray" | "folder" | "ladle" | "receipt" | "scanner" | "basket" | "cleaver" | "notepad" | "net" | "scoop" | "tongs";

/** A prop held at about (x, y), drawn behind the holding hand. */
export function Prop({ kind, x, y }: { kind: FigureProp; x: number; y: number }) {
  switch (kind) {
    case "tablet":
      return (
        <g transform={`translate(${x} ${y}) rotate(-10)`}>
          <rect x={-46} y={-62} width={92} height={124} rx={10} fill={PROP_STROKE} />
          <rect x={-39} y={-54} width={78} height={104} rx={4} fill="#F4F1EA" />
          <rect x={-39} y={-54} width={78} height={16} fill="#D7282F" />
          {[-28, -10, 8, 26].map((yy) => (
            <g key={yy}>
              <rect x={-32} y={yy} width={20} height={12} fill="#F2C2A0" />
              <rect x={-6} y={yy + 2} width={38} height={3} fill="#B9AEA4" />
              <rect x={-6} y={yy + 8} width={22} height={3} fill="#D7282F" opacity={0.7} />
            </g>
          ))}
          <path d="M-39 -54 l30 0 l-40 60z" fill="#FFFFFF" opacity={0.18} />
        </g>
      );
    case "tray":
      return (
        <g transform={`translate(${x} ${y})`}>
          <ellipse cx={0} cy={0} rx={70} ry={16} fill="#3A3340" />
          <ellipse cx={0} cy={-4} rx={66} ry={13} fill="#C9CDD2" />
          <ellipse cx={-24} cy={-12} rx={20} ry={8} fill="#FFFFFF" />
          <ellipse cx={22} cy={-12} rx={20} ry={8} fill="#FFFFFF" />
          <ellipse cx={-24} cy={-14} rx={12} ry={4} fill="#E9A39A" />
          <ellipse cx={22} cy={-14} rx={12} ry={4} fill="#7FB069" />
        </g>
      );
    case "folder":
      return (
        <g transform={`translate(${x} ${y}) rotate(-8)`}>
          <rect x={-48} y={-58} width={96} height={118} fill="#8E1B22" />
          <rect x={-44} y={-54} width={88} height={110} fill="#B71F26" />
          <rect x={-30} y={-30} width={60} height={30} fill="none" stroke="#E8B04B" strokeWidth={3} />
          <text x={0} y={-9} textAnchor="middle" fontSize={16} fontWeight={800} fill="#FFE7B0" fontFamily="'Noto Sans SC','PingFang SC',sans-serif">
            排号
          </text>
          <rect x={-30} y={14} width={60} height={4} fill="#E8B04B" opacity={0.7} />
        </g>
      );
    case "ladle":
      return (
        <g transform={`translate(${x} ${y}) rotate(-30)`}>
          <rect x={-5} y={-110} width={10} height={110} rx={5} fill="#B9BEC4" />
          <path d="M-5 -110 h10" stroke="#8A9096" strokeWidth={2} />
          <path d="M-30 0 a30 22 0 0 0 60 0z" fill="#C9CDD2" stroke="#8A9096" strokeWidth={3} />
          <ellipse cx={0} cy={2} rx={24} ry={6} fill="#C0392B" opacity={0.7} />
        </g>
      );
    case "receipt":
      return (
        <g transform={`translate(${x} ${y}) rotate(6)`}>
          <path d="M-26 -50 h52 v92 l-6 6 l-7 -6 l-7 6 l-6 -6 l-6 6 l-7 -6 l-7 6 l-6 -6z" fill="#FFFFFF" stroke="#D7DCE0" strokeWidth={2} />
          {[-38, -26, -14, -2, 10].map((yy, i) => (
            <rect key={yy} x={-18} y={yy} width={i % 2 ? 24 : 36} height={4} fill="#8A8F96" />
          ))}
          <rect x={-18} y={24} width={36} height={6} fill="#2E2A33" />
        </g>
      );
    case "scanner":
      return (
        <g transform={`translate(${x} ${y}) rotate(-18)`}>
          <path d="M-14 0 l-6 56 q0 8 8 8 h10 q8 0 8 -8 l-4 -56z" fill="#2E2A33" />
          <rect x={-34} y={-30} width={68} height={36} rx={10} fill="#3A3340" />
          <rect x={-30} y={-26} width={60} height={10} rx={4} fill="#D7282F" opacity={0.85} />
          <rect x={22} y={-24} width={10} height={6} fill="#FF6B5E" />
        </g>
      );
    case "basket":
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d="M-58 -16 h116 l-12 54 h-92z" fill="#C79A5A" stroke="#8A6630" strokeWidth={3} />
          {[-44, -24, -4, 16, 36].map((xx) => <path key={xx} d={`M${xx} -16 l-4 54`} stroke="#8A6630" strokeOpacity={0.5} strokeWidth={2} />)}
          <path d="M-58 4 h116" stroke="#8A6630" strokeOpacity={0.5} strokeWidth={2} />
          {[-34, -8, 18, 40].map((xx, i) => <circle key={xx} cx={xx} cy={-24 + (i % 2) * 4} r={15} fill={["#F08A3A", "#E8392B", "#F2C531", "#7FB069"][i]} />)}
          <circle cx={-38} cy={-30} r={4} fill="#FFFFFF" opacity={0.5} />
        </g>
      );
    case "cleaver":
      return (
        <g transform={`translate(${x} ${y}) rotate(-20)`}>
          <rect x={-8} y={0} width={16} height={48} rx={4} fill="#5A3A2A" />
          <path d="M-34 -70 h60 q8 0 8 8 v62 h-68z" fill="#C9CDD2" stroke="#8A9096" strokeWidth={3} />
          <path d="M-34 -70 h60" stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={4} />
          <circle cx={14} cy={-56} r={5} fill="#8A9096" />
        </g>
      );
    case "net":
      return (
        <g transform={`translate(${x} ${y}) rotate(-24)`}>
          <rect x={-4} y={0} width={8} height={70} rx={4} fill="#5A6E7E" />
          <ellipse cx={0} cy={-26} rx={32} ry={28} fill="#7FA3BF" fillOpacity={0.25} stroke="#5A6E7E" strokeWidth={4} />
          {[-16, 0, 16].map((xx) => <path key={xx} d={`M${xx} -52 v52`} stroke="#5A6E7E" strokeOpacity={0.45} strokeWidth={2} />)}
          {[-38, -22, -6].map((yy) => <path key={yy} d={`M-30 ${yy} h60`} stroke="#5A6E7E" strokeOpacity={0.45} strokeWidth={2} />)}
        </g>
      );
    case "scoop":
      return (
        <g transform={`translate(${x} ${y}) rotate(-14)`}>
          <rect x={-5} y={0} width={10} height={60} rx={5} fill="#A9783E" />
          <path d="M-34 -6 h68 l-8 -40 h-52z" fill="#D9B26A" stroke="#A9783E" strokeWidth={3} />
          {[-18, -2, 14].map((xx) => <circle key={xx} cx={xx} cy={-48} r={8} fill="#B5542E" />)}
        </g>
      );
    case "tongs":
      return (
        <g transform={`translate(${x} ${y}) rotate(-28)`}>
          <path d="M-6 50 L-14 -60 M6 50 L14 -60" stroke="#B9BEC4" strokeWidth={8} strokeLinecap="round" />
          <rect x={-10} y={34} width={20} height={22} rx={5} fill="#3A3340" />
          <path d="M-22 -66 q8 -10 16 0 M6 -66 q8 -10 16 0" stroke="#8A3A2A" strokeWidth={10} strokeLinecap="round" fill="none" />
        </g>
      );
    default:
      return (
        <g transform={`translate(${x} ${y}) rotate(-8)`}>
          <rect x={-48} y={-58} width={96} height={118} fill="#FFFFFF" stroke="#DCD6CF" strokeWidth={3} />
          {[-34, -14, 6, 26].map((yy) => <path key={yy} d={`M-32 ${yy} h62`} stroke="#C9C0B8" strokeWidth={3} />)}
        </g>
      );
  }
}

/** Arms + hands for a mood. `prop` is held in front at idle and attentive. */
export function Pose({
  mood,
  sleeve,
  skin,
  shade,
  outline,
  rolled,
  cuff,
  hand,
  prop,
}: {
  mood: FigureMood;
  sleeve: string;
  skin: string;
  shade: string;
  outline: string;
  rolled?: boolean;
  cuff?: string;
  /** Glove colour, if any. */
  hand?: string;
  prop?: FigureProp;
}) {
  const h = hand ?? skin;
  const hs = hand ? SHADOW : shade;
  const arm = (d: string) => <Arm d={d} sleeve={sleeve} skin={skin} outline={outline} rolled={rolled} cuff={cuff} />;
  const hangL = arm("M96 392 Q74 500 118 612");
  switch (mood) {
    case "welcoming":
      return (
        <g>
          {hangL}
          <g className="npc-wave">
            {arm("M304 392 Q352 330 346 240")}
            <Hand x={347} y={226} skin={h} shade={hs} open rot={8} />
          </g>
        </g>
      );
    case "pleased":
      return (
        <g>
          {arm("M96 392 Q80 470 168 470")}
          {arm("M304 392 Q320 470 232 470")}
          <ellipse cx={200} cy={466} rx={42} ry={28} fill={h} />
          <path d="M176 452 v26 M190 448 v32 M204 448 v32 M218 452 v26" stroke={hs} strokeOpacity={0.6} strokeWidth={2.5} />
        </g>
      );
    case "thoughtful":
      return (
        <g>
          {hangL}
          {arm("M304 392 Q322 470 282 432 Q254 404 252 336")}
          <Hand x={246} y={304} skin={h} shade={hs} rot={-6} s={0.9} />
        </g>
      );
    case "attentive":
      return (
        <g>
          {arm("M96 392 Q84 486 160 494")}
          {arm("M304 392 Q318 470 250 486")}
          <Prop kind={prop ?? "notepad"} x={200} y={480} />
          <Hand x={160} y={510} skin={h} shade={hs} rot={-70} s={0.85} />
          <Hand x={250} y={502} skin={h} shade={hs} rot={70} s={0.85} />
        </g>
      );
    default:
      if (!prop)
        return (
          <g>
            {hangL}
            {arm("M304 392 Q326 500 282 612")}
          </g>
        );
      return (
        <g>
          {hangL}
          {arm("M304 392 Q336 482 262 514")}
          <Prop kind={prop} x={244} y={470} />
          <Hand x={258} y={524} skin={h} shade={hs} rot={80} s={0.85} />
        </g>
      );
  }
}

/** Warm rim glow while speaking. */
export function RimGlow({ on }: { on: boolean }) {
  const id = useSvgId("rim");
  return (
    <g pointerEvents="none" data-rim-glow>
      <defs>
        <radialGradient id={id} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFC98A" stopOpacity={0.5} />
          <stop offset="70%" stopColor="#FFB070" stopOpacity={0.16} />
          <stop offset="100%" stopColor="#FFB070" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={200} cy={330} rx={240} ry={330} fill={`url(#${id})`} opacity={on ? 1 : 0} className={on ? "npc-glow" : undefined} style={{ transition: "opacity 220ms ease" }} />
    </g>
  );
}

const star = (x: number, y: number, r: number) => `M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3}z`;

/** Golden sparkles (pleased) or a "?" bubble (thoughtful). */
export function MoodAccent({ mood }: { mood: FigureMood }) {
  if (mood === "pleased")
    return (
      <g className="npc-sparkle" fill="#FFD25A" pointerEvents="none">
        <path d={star(70, 120, 16)} />
        <path d={star(336, 96, 12)} />
        <path d={star(320, 190, 9)} />
      </g>
    );
  if (mood === "thoughtful")
    return (
      <g data-testid="npc-confused-bubble" pointerEvents="none">
        <circle cx={318} cy={110} r={8} fill="#FFFFFF" opacity={0.92} />
        <circle cx={336} cy={80} r={12} fill="#FFFFFF" opacity={0.92} />
        <ellipse cx={366} cy={36} rx={34} ry={28} fill="#FFFFFF" />
        <text x={366} y={50} textAnchor="middle" fontSize={40} fontWeight={700} fill="#D7282F" fontFamily="system-ui, sans-serif">
          ?
        </text>
      </g>
    );
  return null;
}

/** Head-group class for a mood (tilt, nod, lean) or the speaking cadence. */
export function headClass(mood: FigureMood, speaking: boolean) {
  if (speaking) return "npc-talk";
  return mood === "thoughtful" ? "npc-tilt" : mood === "welcoming" ? "npc-nod" : mood === "attentive" ? "npc-lean" : undefined;
}

/** The neck pivot every head turns around, in the 400 × 640 figure box. */
const HEAD_PIVOT = "200px 300px";

/**
 * Class and style for a head movement (talk, nod, tilt, lean). Every part of the head uses the
 * same fixed neck pivot, so the face, the front hair and the hair drawn behind the body move as
 * one piece. `follow` makes loose hair trail the head by a few frames (a little secondary sway).
 */
export function headMotion(mood: FigureMood, speaking: boolean, follow = false): { className?: string; style?: CSSProperties } {
  const className = headClass(mood, speaking);
  if (!className) return {};
  const style: CSSProperties = { transformBox: "view-box", transformOrigin: HEAD_PIVOT };
  if (follow) Object.assign(style, { animationDelay: "0.07s", transitionDelay: "0.05s" });
  return { className, style };
}

/** The head: face, features and front hair. */
export function Head({ mood, speaking, children }: { mood: FigureMood; speaking: boolean; children: ReactNode }) {
  return <g {...headMotion(mood, speaking)}>{children}</g>;
}

/**
 * Hair drawn behind the body (ponytails, buns, long hair). It sits behind the torso in the
 * drawing order but still turns with the head, trailing it slightly.
 */
export function BackHair({ mood, speaking, children }: { mood: FigureMood; speaking: boolean; children: ReactNode }) {
  return <g data-part="back-hair" {...headMotion(mood, speaking, true)}>{children}</g>;
}
