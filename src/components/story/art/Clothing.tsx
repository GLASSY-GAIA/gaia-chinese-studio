import type { ReactNode } from "react";
import { BodyShade, Stitch } from "./Figure";
import { useSvgId } from "./PropArt";

/*
 * Shared garments for the story cast, drawn on the Figure rig's half-body torso (400×640 box,
 * waist at the bottom edge, neck at x 172–228 / y≈310–330, shoulders at y≈324–390).
 *
 * A garment is a plain descriptor ({ kind, color, … }) so each story's look table can dress a
 * character in one line. Original drawings; the shapes take cues from everyday Chinese street
 * and office wear (knit cardigans with embroidery, sweater vests over shirts, tailored blazers,
 * hoodies and layered streetwear, bombers, and the 唐装 jacket with frog buttons).
 *
 * The arms come from Pose: give the look a `sleeve` that matches the garment (the inner shirt
 * for a vest).
 */

export const TORSO = "M66 640 L84 388 Q94 338 150 324 L250 324 Q306 338 316 388 L334 640z";

export type GarmentKind = "cardigan" | "sweater_vest" | "blazer" | "hoodie" | "knit_sweater" | "tangzhuang" | "bomber" | "streetwear" | "trucker";
export type GarmentPattern = "plaid" | "pinstripe" | "check" | "cable";
export type GarmentMotif = "cherries" | "flowers" | "none";

export interface Garment {
  kind: GarmentKind;
  /** Main colour of the garment. */
  color: string;
  /** Darker trim / rib / outline colour. */
  edge: string;
  /** What shows underneath (shirt, tee, blouse, turtleneck). */
  inner?: string;
  /** Turtleneck or collared shirt under a blazer/cardigan/vest. */
  neck?: "collar" | "turtle" | "crew";
  tie?: string;
  /** Pocket square, frog buttons, embroidery or contrast-rib colour. */
  accent?: string;
  pattern?: GarmentPattern;
  motif?: GarmentMotif;
  /** Open layer worn over a hoodie (streetwear) or the jacket over a tee (trucker). */
  layer?: string;
}

/* ------------------------------------------------------------------ helpers */

const DARK = "#000000";

/** Fabric pattern clipped to a shape. */
function Pattern({ d, kind, color }: { d: string; kind: GarmentPattern; color: string }) {
  const id = useSvgId("cloth");
  let lines: ReactNode = null;
  if (kind === "pinstripe") {
    lines = (
      <g stroke={color} strokeOpacity={0.35} strokeWidth={1.5}>
        {Array.from({ length: 20 }, (_, i) => 70 + i * 14).map((x) => <path key={x} d={`M${x} 320 V640`} />)}
      </g>
    );
  } else if (kind === "check") {
    lines = (
      <g stroke={color} strokeOpacity={0.3} strokeWidth={1.5}>
        {Array.from({ length: 10 }, (_, i) => 74 + i * 28).map((x) => <path key={`v${x}`} d={`M${x} 320 V640`} />)}
        {Array.from({ length: 12 }, (_, i) => 330 + i * 28).map((y) => <path key={`h${y}`} d={`M60 ${y} H340`} />)}
      </g>
    );
  } else if (kind === "plaid") {
    lines = (
      <g>
        <g stroke={color} strokeOpacity={0.4} strokeWidth={10}>
          {Array.from({ length: 6 }, (_, i) => 80 + i * 52).map((x) => <path key={`V${x}`} d={`M${x} 320 V640`} />)}
          {Array.from({ length: 7 }, (_, i) => 340 + i * 52).map((y) => <path key={`H${y}`} d={`M60 ${y} H340`} />)}
        </g>
        <g stroke="#FFFFFF" strokeOpacity={0.3} strokeWidth={2}>
          {Array.from({ length: 6 }, (_, i) => 100 + i * 52).map((x) => <path key={`v${x}`} d={`M${x} 320 V640`} />)}
          {Array.from({ length: 7 }, (_, i) => 360 + i * 52).map((y) => <path key={`h${y}`} d={`M60 ${y} H340`} />)}
        </g>
      </g>
    );
  } else {
    // cable knit: twisted columns
    lines = (
      <g stroke={color} strokeOpacity={0.35} strokeWidth={3} fill="none" strokeLinecap="round">
        {[124, 166, 234, 276].map((x) => (
          <path key={x} d={Array.from({ length: 9 }, (_, i) => `M${x - 8} ${352 + i * 32} q8 16 16 0 M${x + 8} ${352 + i * 32} q-8 16 -16 0`).join(" ")} />
        ))}
        {[104, 145, 255, 296].map((x) => <path key={`r${x}`} d={`M${x} 340 V640`} strokeOpacity={0.2} strokeWidth={2} />)}
      </g>
    );
  }
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>{lines}</g>
    </g>
  );
}

/** Ribbed knit band (hem, cuff, neckline). */
function RibHem({ y = 608, color }: { y?: number; color: string }) {
  const id = useSvgId("rib");
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <path d={TORSO} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect x={60} y={y} width={280} height={640 - y} fill={color} />
        <g stroke={DARK} strokeOpacity={0.16} strokeWidth={2}>
          {Array.from({ length: 34 }, (_, i) => 64 + i * 8).map((x) => <path key={x} d={`M${x} ${y + 2} V640`} />)}
        </g>
      </g>
    </g>
  );
}

function Cherry({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-5 0 Q-2 -12 4 -16 M5 2 Q4 -10 4 -16" stroke="#4E7A3A" strokeWidth={1.8} fill="none" strokeLinecap="round" />
      <path d="M4 -16 q8 -2 10 4 q-8 2 -10 -4z" fill="#6E9A4A" />
      <circle cx={-6} cy={4} r={5.5} fill="#D9323E" />
      <circle cx={6} cy={5} r={5.5} fill="#C42734" />
      <circle cx={-8} cy={2} r={1.6} fill="#FFFFFF" opacity={0.7} />
    </g>
  );
}

function Flower({ x, y, s = 1, color = "#D9536A" }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={0} cy={-6} rx={4} ry={6} fill={color} transform={`rotate(${a})`} />
      ))}
      <circle r={3} fill="#F2C14E" />
      <path d="M6 6 q8 4 12 0 M-6 6 q-8 4 -12 0" stroke="#5E8A4E" strokeWidth={2} fill="none" strokeLinecap="round" />
    </g>
  );
}

function Motif({ kind, spots, accent }: { kind: GarmentMotif | undefined; spots: [number, number][]; accent?: string }) {
  if (!kind || kind === "none") return null;
  return (
    <g>
      {spots.map(([x, y], i) =>
        kind === "cherries" ? <Cherry key={`${x}-${y}`} x={x} y={y} s={0.9 + (i % 2) * 0.15} /> : <Flower key={`${x}-${y}`} x={x} y={y} s={0.9 + (i % 2) * 0.2} color={accent} />,
      )}
    </g>
  );
}

/** What shows at the neck under an open garment. */
function Neck({ g, depth = 440 }: { g: Garment; depth?: number }) {
  const inner = g.inner ?? "#FBFBF8";
  if (g.neck === "turtle") {
    // mock-neck band below the chin (the face rig draws the neck itself)
    return (
      <g>
        <path d={`M150 326 L200 ${depth} L250 326z`} fill={inner} />
        <path d="M158 316 Q200 342 242 316 L248 336 Q200 366 152 336z" fill={inner} />
        <g stroke={DARK} strokeOpacity={0.16} strokeWidth={2}>
          {[164, 176, 188, 200, 212, 224, 236].map((x) => <path key={x} d={`M${x} ${322 + Math.abs(x - 200) * -0.2 + 6} v14`} />)}
        </g>
      </g>
    );
  }
  if (g.neck === "collar") {
    return (
      <g>
        <path d={`M150 326 L200 ${depth} L250 326z`} fill={inner} />
        <path d="M166 312 l34 30 l34 -30 l8 22 l-42 16 l-42 -16z" fill={inner} stroke="#00000022" strokeWidth={2} />
        {g.tie && <path d="M192 338 l8 8 l8 -8 l-3 92 l-5 10 l-5 -10z" fill={g.tie} />}
      </g>
    );
  }
  return (
    <g>
      <path d={`M150 326 L200 ${depth} L250 326z`} fill={inner} />
      <path d="M168 324 Q200 346 232 324" stroke={DARK} strokeOpacity={0.12} strokeWidth={4} fill="none" />
    </g>
  );
}

/* ------------------------------------------------------------------ garments */

function Cardigan({ g }: { g: Garment }) {
  const L = "M66 640 L84 388 Q94 338 150 324 L200 436 L200 640z";
  const R = "M334 640 L316 388 Q306 338 250 324 L200 436 L200 640z";
  return (
    <g data-garment="cardigan">
      <path d={TORSO} fill={g.inner ?? "#FBFBF8"} />
      <Neck g={g} depth={436} />
      <path d={L} fill={g.color} />
      <path d={R} fill={g.color} />
      <Pattern d={TORSO} kind={g.pattern ?? "cable"} color={g.edge} />
      <RibHem color={g.color} />
      {/* ribbed button bands */}
      <path d="M150 324 L198 434 L198 640 M250 324 L202 434 L202 640" stroke={g.edge} strokeWidth={9} fill="none" strokeLinejoin="round" />
      {[466, 512, 558, 600].map((y) => (
        <g key={y}>
          <circle cx={200} cy={y} r={6.5} fill={g.accent ?? "#F7F1E3"} stroke={g.edge} strokeWidth={1.5} />
          <circle cx={198} cy={y - 2} r={1.4} fill={g.edge} />
        </g>
      ))}
      <Motif kind={g.motif} accent={g.accent} spots={[[132, 470], [266, 470], [116, 548], [282, 548], [150, 600]]} />
      <BodyShade d={TORSO} />
    </g>
  );
}

function SweaterVest({ g }: { g: Garment }) {
  const V = "M104 640 L108 420 Q112 366 158 336 L200 446 L242 336 Q288 366 292 420 L296 640z";
  return (
    <g data-garment="sweater_vest">
      <path d={TORSO} fill={g.inner ?? "#FBFBF8"} />
      <path d="M200 340 V640" stroke={DARK} strokeOpacity={0.08} strokeWidth={2} />
      <path d={V} fill={g.color} />
      <Pattern d={V} kind={g.pattern ?? "cable"} color={g.edge} />
      <RibHem color={g.color} y={606} />
      <path d="M158 336 L200 446 L242 336" stroke={g.edge} strokeWidth={9} fill="none" strokeLinejoin="round" />
      <path d="M108 420 Q112 366 158 336 M292 420 Q288 366 242 336" stroke={g.edge} strokeWidth={6} fill="none" />
      <path d="M166 312 l34 30 l34 -30 l8 22 l-42 16 l-42 -16z" fill={g.inner ?? "#FBFBF8"} stroke="#00000022" strokeWidth={2} />
      {g.tie && <path d="M193 340 l7 7 l7 -7 l-2 80 l-5 8 l-5 -8z" fill={g.tie} />}
      <Motif kind={g.motif} accent={g.accent} spots={[[150, 500], [250, 500]]} />
      <BodyShade d={TORSO} />
    </g>
  );
}

function Blazer({ g }: { g: Garment }) {
  const body = "M84 390 Q94 338 150 324 L176 330 L196 470 L150 640 H70z M316 390 Q306 338 250 324 L224 330 L204 470 L250 640 H330z";
  return (
    <g data-garment="blazer">
      <path d={TORSO} fill={g.inner ?? "#FBFBF8"} />
      <Neck g={{ ...g, neck: g.neck ?? "collar" }} depth={480} />
      <path d={body} fill={g.color} />
      {g.pattern && <Pattern d={body} kind={g.pattern} color={g.edge} />}
      {/* notch lapels */}
      <path d="M150 324 L176 330 L168 372 L184 384 L196 470 L160 400z" fill={g.color} stroke={g.edge} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M250 324 L224 330 L232 372 L216 384 L204 470 L240 400z" fill={g.color} stroke={g.edge} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M160 400 L196 470 M240 400 L204 470" stroke={DARK} strokeOpacity={0.2} strokeWidth={3} />
      {/* chest pocket with a pocket square, flap pockets, buttons */}
      <path d="M232 430 h40" stroke={g.edge} strokeWidth={3} />
      {g.accent && <path d="M240 430 l6 -12 l6 8 l6 -10 l6 14z" fill={g.accent} />}
      <path d="M108 560 h52 M240 560 h52" stroke={g.edge} strokeWidth={4} />
      <Stitch d="M110 566 h48 M242 566 h48" color={g.edge} opacity={0.5} />
      {[520, 580].map((y) => <circle key={y} cx={212} cy={y} r={5.5} fill={g.edge} />)}
      <BodyShade d={TORSO} />
    </g>
  );
}

function Hoodie({ g, under }: { g: Garment; under?: boolean }) {
  return (
    <g data-garment={under ? undefined : "hoodie"}>
      <path d={TORSO} fill={g.color} />
      <RibHem color={g.color} y={610} />
      {/* kangaroo pocket */}
      <path d="M134 640 L146 540 Q200 528 254 540 L266 640" fill={g.color} stroke={g.edge} strokeWidth={3} />
      <Stitch d="M150 548 Q200 538 250 548" color={g.edge} opacity={0.6} />
      {/* hood bunched behind the neck, drawstrings */}
      <path d="M128 332 Q200 386 272 332 Q262 362 200 380 Q138 362 128 332z" fill={g.color} stroke={g.edge} strokeWidth={3} />
      <path d="M146 336 Q200 368 254 336" stroke={DARK} strokeOpacity={0.15} strokeWidth={3} fill="none" />
      <path d="M184 376 q-2 34 2 62 M216 376 q2 34 -2 62" stroke={g.accent ?? "#FFFFFF"} strokeWidth={4} fill="none" strokeLinecap="round" />
      <rect x={180} y={436} width={8} height={12} rx={2} fill={g.edge} />
      <rect x={212} y={436} width={8} height={12} rx={2} fill={g.edge} />
      {!under && <BodyShade d={TORSO} />}
    </g>
  );
}

function Streetwear({ g }: { g: Garment }) {
  const L = "M66 640 L84 388 Q94 338 150 324 L168 336 L160 640z";
  const R = "M334 640 L316 388 Q306 338 250 324 L232 336 L240 640z";
  const layer = g.layer ?? "#5E6B4A";
  return (
    <g data-garment="streetwear">
      <Hoodie g={g} under />
      {/* open utility jacket over the hoodie */}
      <path d={L} fill={layer} />
      <path d={R} fill={layer} />
      <path d="M150 324 L168 336 L160 640 M250 324 L232 336 L240 640" stroke={DARK} strokeOpacity={0.25} strokeWidth={3} fill="none" />
      {[
        [96, 430],
        [260, 430],
      ].map(([x, y]) => (
        <g key={x}>
          <rect x={x} y={y} width={44} height={40} rx={4} fill={layer} stroke={DARK} strokeOpacity={0.25} strokeWidth={2.5} />
          <path d={`M${x} ${y + 12} h44`} stroke={DARK} strokeOpacity={0.25} strokeWidth={2.5} />
          <circle cx={x + 22} cy={y + 18} r={2.5} fill={g.accent ?? "#E2B33A"} />
        </g>
      ))}
      <path d="M154 360 L158 640 M246 360 L242 640" stroke={g.accent ?? "#E2B33A"} strokeWidth={4} />
      <BodyShade d={TORSO} />
    </g>
  );
}

function KnitSweater({ g }: { g: Garment }) {
  return (
    <g data-garment="knit_sweater">
      <path d={TORSO} fill={g.color} />
      <Pattern d={TORSO} kind={g.pattern ?? "cable"} color={g.edge} />
      <RibHem color={g.color} />
      <path d="M160 322 Q200 352 240 322" stroke={g.edge} strokeWidth={10} fill="none" strokeLinecap="round" />
      {g.neck === "turtle" && <path d="M158 316 Q200 342 242 316 L248 336 Q200 366 152 336z" fill={g.color} stroke={g.edge} strokeWidth={2} />}
      {g.neck === "collar" && <path d="M168 316 l32 22 l32 -22 l8 18 l-40 14 l-40 -14z" fill={g.inner ?? "#FBFBF8"} stroke="#00000022" strokeWidth={2} />}
      <Motif kind={g.motif} accent={g.accent} spots={[[138, 392], [170, 380], [200, 376], [230, 380], [262, 392]]} />
      <BodyShade d={TORSO} />
    </g>
  );
}

function Tangzhuang({ g }: { g: Garment }) {
  const accent = g.accent ?? "#D9A441";
  return (
    <g data-garment="tangzhuang">
      <path d={TORSO} fill={g.color} />
      {g.pattern ? (
        <Pattern d={TORSO} kind={g.pattern} color={g.edge} />
      ) : (
        <g fill="none" stroke={accent} strokeOpacity={0.3} strokeWidth={2}>
          {[
            [126, 450],
            [276, 450],
            [136, 560],
            [266, 560],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r={16} />
              <path d={`M${x - 10} ${y} h20 M${x} ${y - 10} v20`} />
            </g>
          ))}
        </g>
      )}
      {/* stand collar with piping, centre opening, frog buttons */}
      <path d="M166 304 h68 v30 q-34 14 -68 0z" fill={g.color} stroke={accent} strokeWidth={3} />
      <path d="M200 334 V640" stroke={accent} strokeWidth={3} />
      {[372, 420, 468, 516, 564].map((y) => (
        <g key={y} stroke={accent} strokeWidth={3} fill="none" strokeLinecap="round">
          <path d={`M182 ${y} h36`} />
          <circle cx={178} cy={y} r={4} />
          <circle cx={222} cy={y} r={4} />
          <circle cx={200} cy={y} r={3.5} fill={accent} />
        </g>
      ))}
      <path d="M150 640 V600 M250 640 V600" stroke={accent} strokeOpacity={0.6} strokeWidth={2} />
      <BodyShade d={TORSO} />
    </g>
  );
}

function Bomber({ g }: { g: Garment }) {
  const rib = g.accent ?? "#2E2A33";
  return (
    <g data-garment="bomber">
      <path d={TORSO} fill={g.color} />
      <Neck g={{ ...g, neck: "crew" }} depth={400} />
      <path d="M84 390 Q94 338 150 324 L192 400 L192 640 H70z M316 390 Q306 338 250 324 L208 400 L208 640 H330z" fill={g.color} />
      {/* ribbed collar with stripes, zip, ribbed hem */}
      <path d="M150 324 L192 400 M250 324 L208 400" stroke={rib} strokeWidth={12} strokeLinecap="round" />
      <path d="M150 324 L192 400 M250 324 L208 400" stroke="#FFFFFF" strokeOpacity={0.4} strokeWidth={2} />
      <path d="M192 400 V640 M208 400 V640" stroke={DARK} strokeOpacity={0.3} strokeWidth={2.5} />
      <RibHem color={rib} y={604} />
      <path d="M80 612 H320" stroke="#FFFFFF" strokeOpacity={0.4} strokeWidth={3} />
      {/* sleeve pocket hint and patch */}
      <rect x={236} y={430} width={34} height={22} rx={4} fill={rib} opacity={0.8} />
      <path d="M110 470 l30 -4 M114 482 l24 -3" stroke={DARK} strokeOpacity={0.25} strokeWidth={3} strokeLinecap="round" />
      <BodyShade d={TORSO} />
    </g>
  );
}

function Trucker({ g }: { g: Garment }) {
  const L = "M66 640 L84 388 Q94 338 150 324 L176 334 L172 640z";
  const R = "M334 640 L316 388 Q306 338 250 324 L224 334 L228 640z";
  const top = g.layer ?? g.color;
  return (
    <g data-garment="trucker">
      <path d={TORSO} fill={g.inner ?? "#FBFBF8"} />
      <path d="M168 324 Q200 346 232 324" stroke={DARK} strokeOpacity={0.12} strokeWidth={4} fill="none" />
      <path d={L} fill={top} />
      <path d={R} fill={top} />
      {/* pointed collar, chest flap pockets, contrast stitching */}
      <path d="M150 324 L176 334 L166 372 L136 352z M250 324 L224 334 L234 372 L264 352z" fill={top} stroke={g.edge} strokeWidth={2.5} strokeLinejoin="round" />
      {[
        [108, 410],
        [252, 410],
      ].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x} ${y} h40 v18 l-20 8 l-20 -8z`} fill={top} stroke={g.edge} strokeWidth={2} />
          <circle cx={x + 20} cy={y + 14} r={3} fill={g.accent ?? "#C9A24A"} />
        </g>
      ))}
      <Stitch d="M90 470 Q130 460 170 470 M230 470 Q270 460 310 470 M174 340 L170 640 M226 340 L230 640" color={g.accent ?? "#E2B36A"} opacity={0.8} />
      <BodyShade d={TORSO} />
    </g>
  );
}

/** One garment, drawing the whole torso. */
export function GarmentArt({ g }: { g: Garment }) {
  switch (g.kind) {
    case "cardigan":
      return <Cardigan g={g} />;
    case "sweater_vest":
      return <SweaterVest g={g} />;
    case "blazer":
      return <Blazer g={g} />;
    case "hoodie":
      return <Hoodie g={g} />;
    case "streetwear":
      return <Streetwear g={g} />;
    case "knit_sweater":
      return <KnitSweater g={g} />;
    case "tangzhuang":
      return <Tangzhuang g={g} />;
    case "bomber":
      return <Bomber g={g} />;
    case "trucker":
      return <Trucker g={g} />;
  }
}
