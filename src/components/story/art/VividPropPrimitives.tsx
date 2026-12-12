/*
 * Vivid scene props: the cozy 2.5D cel-shaded vector look the story backgrounds are filled with.
 *
 *   ink       one confident #37343A outline, 2 for contours and 1.25 for interior food / material detail,
 *             round caps and joins.
 *   3 tones   a warm base fill, a soft shadow crescent 12–18 % darker on the lower / right side, and a
 *             cream glaze arc (#FFFDF8 at 70 %) on ceramic, glass, oil, tea, screens and lacquer.
 *   labels    short readable 中文 micro-labels (红油, 陈醋, 租房合同, 报价单…), never clutter.
 *   no border There is no white die-cut sticker outline: each prop is seated on its table, shelf,
 *             counter or floor with a perspective contact shadow (GroundedProp). The luminous contour
 *             is the hover state only (.story-silhouette: drop-shadow, +0.8 stroke, scale 1.035).
 *
 * Every drawing has its own natural size and is drawn around its base: x from -w/2 to w/2, y from -h
 * up to 0, where 0 is the surface it stands on (or the nail it hangs from, for wall pieces, which are
 * drawn from -h to 0 as well). VividPropLayer translates and scales it onto the stage.
 */
import type { ReactNode } from "react";

export const INK = "#37343A";
export const GLAZE = "#FFFDF8";
const FONT = "'Noto Sans SC','PingFang SC',sans-serif";

/** Primary contour (2) and interior detail (1.25) strokes. Hover bumps both by 0.8 (globals.css). */
const O = { stroke: INK, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const D = { stroke: INK, strokeWidth: 1.25, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** A colour `amt` darker (0.15 = 15 %): the cel shadow tone. */
export function darker(hex: string, amt = 0.15): string {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.min(255, Math.max(0, Math.round(v * (1 - amt))));
  const r = f((n >> 16) & 255);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

/** The cream specular arc. */
function Glaze({ d, w = 2.4 }: { d: string; w?: number }) {
  return <path d={d} stroke={GLAZE} strokeOpacity={0.7} strokeWidth={w} strokeLinecap="round" fill="none" data-glaze />;
}

/** A shadow crescent: the same shape, filled 15 % darker, on the lower / right side. */
function Shade({ d, of, amt = 0.15 }: { d: string; of: string; amt?: number }) {
  return <path d={d} fill={darker(of, amt)} data-shade />;
}

function Lbl({ x = 0, y, t, s = 9, fill = INK, w = 800, ls = 0 }: { x?: number; y: number; t: string; s?: number; fill?: string; w?: number; ls?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight={w} fill={fill} fontFamily={FONT} letterSpacing={ls}>
      {t}
    </text>
  );
}

/** Rising steam wisps (the scenes' shared gentle story-steam drift). */
function Steam({ x = 0, y, n = 3, h = 26 }: { x?: number; y: number; n?: number; h?: number }) {
  return (
    <g pointerEvents="none" data-decor>
      {Array.from({ length: n }, (_, i) => {
        const sx = x + (i - (n - 1) / 2) * 9;
        return <path key={i} className="story-steam" d={`M${sx} ${y} q-5 ${-h * 0.3} 0 ${-h * 0.55} q5 ${-h * 0.25} 0 ${-h * 0.45}`} stroke="#FFFFFF" strokeOpacity={0.75} strokeWidth={2.6} strokeLinecap="round" fill="none" />;
      })}
    </g>
  );
}

/* ------------------------------------------------------------------ vessels */

/**
 * A deep ceramic bowl seen slightly from above: foot ring, belly with a painted band, a shadow
 * crescent on the right, the glaze arc on the left, and its contents drawn in the opening.
 */
function Bowl({ rx, h, fill = "#FBF6EC", band = "#2F6DB0", soup = "#C8471F", children }: { rx: number; h: number; fill?: string; band?: string | null; soup?: string | null; children?: ReactNode }) {
  const ry = rx * 0.3;
  const top = -h;
  return (
    <g>
      <path d={`M${-rx} ${top} Q${-rx * 0.98} ${-h * 0.18} ${-rx * 0.42} ${-h * 0.1} V0 H${rx * 0.42} V${-h * 0.1} Q${rx * 0.98} ${-h * 0.18} ${rx} ${top}Z`} fill={fill} {...O} />
      <Shade of={fill} amt={0.16} d={`M${rx * 0.45} ${top + ry} Q${rx * 0.92} ${-h * 0.35} ${rx * 0.36} ${-h * 0.12} Q${rx * 0.7} ${-h * 0.4} ${rx * 0.45} ${top + ry}Z`} />
      {band && <path d={`M${-rx * 0.9} ${-h * 0.62} Q0 ${-h * 0.5} ${rx * 0.9} ${-h * 0.62}`} stroke={band} strokeWidth={Math.max(2, h * 0.08)} fill="none" />}
      <Glaze d={`M${-rx * 0.78} ${-h * 0.75} Q${-rx * 0.7} ${-h * 0.4} ${-rx * 0.45} ${-h * 0.28}`} />
      <ellipse cx={0} cy={top} rx={rx} ry={ry} fill={GLAZE} {...O} />
      {soup && <ellipse cx={0} cy={top + 1} rx={rx * 0.84} ry={ry * 0.72} fill={soup} {...D} />}
      {soup && <path d={`M${-rx * 0.5} ${top - ry * 0.25} q${rx * 0.2} ${-ry * 0.25} ${rx * 0.45} ${-ry * 0.2}`} stroke={GLAZE} strokeOpacity={0.6} strokeWidth={1.6} fill="none" />}
      {children}
    </g>
  );
}

/** A shallow plate in perspective. */
function Plate({ rx, fill = "#FBF6EC", rim = "#E8DCC6", children }: { rx: number; fill?: string; rim?: string; children?: ReactNode }) {
  const ry = rx * 0.3;
  return (
    <g>
      <path d={`M${-rx} ${-ry - 2} Q${-rx} 0 0 0 Q${rx} 0 ${rx} ${-ry - 2}`} fill={darker(fill, 0.14)} {...O} />
      <ellipse cx={0} cy={-ry - 3} rx={rx} ry={ry} fill={fill} {...O} />
      <ellipse cx={0} cy={-ry - 3} rx={rx * 0.7} ry={ry * 0.62} fill={rim} />
      <Glaze d={`M${-rx * 0.85} ${-ry - 5} q${rx * 0.2} ${-ry * 0.7} ${rx * 0.6} ${-ry * 0.85}`} w={1.8} />
      {children}
    </g>
  );
}

/** A glass / ceramic jar with a lid and a paper label. */
function Jar({ w, h, fill, lid = "#C8A25C", label, labelFill = "#F6E7C4", labelInk = "#8E2A1E", s = 9 }: { w: number; h: number; fill: string; lid?: string; label?: string; labelFill?: string; labelInk?: string; s?: number }) {
  const r = w / 2;
  return (
    <g>
      <path d={`M${-r} ${-h + 10} Q${-r} 0 ${-r + 5} 0 H${r - 5} Q${r} 0 ${r} ${-h + 10}Z`} fill={fill} {...O} />
      <Shade of={fill} d={`M${r * 0.45} ${-h + 12} Q${r * 0.95} ${-h * 0.5} ${r * 0.6} -2 H${r - 5} Q${r} 0 ${r} ${-h + 12}Z`} />
      <rect x={-r + 2} y={-h + 2} width={w - 4} height={9} rx={2.5} fill={lid} {...O} />
      {label && (
        <g>
          <rect x={-r + 4} y={-h * 0.62} width={w - 8} height={s + 6} rx={1.5} fill={labelFill} {...D} />
          <Lbl y={-h * 0.62 + s + 1.5} t={label} s={s} fill={labelInk} />
        </g>
      )}
      <Glaze d={`M${-r + 5} ${-h + 16} V${-6}`} />
    </g>
  );
}

/** A tall slender bottle with a neck, a cap and a label. */
function Bottle({ w, h, fill, cap = "#C0392B", label, labelFill = "#F6E7C4", labelInk = INK, s = 8 }: { w: number; h: number; fill: string; cap?: string; label?: string; labelFill?: string; labelInk?: string; s?: number }) {
  const r = w / 2;
  const neck = h * 0.32;
  return (
    <g>
      <path d={`M${-r * 0.36} ${-h + 7} V${-h + neck} Q${-r} ${-h + neck + 8} ${-r} ${-h + neck + 16} V-2 Q${-r} 0 ${-r + 3} 0 H${r - 3} Q${r} 0 ${r} -2 V${-h + neck + 16} Q${r} ${-h + neck + 8} ${r * 0.36} ${-h + neck} V${-h + 7}Z`} fill={fill} {...O} />
      <Shade of={fill} amt={0.18} d={`M${r * 0.4} ${-h + neck + 14} Q${r * 0.95} ${-h + neck + 16} ${r * 0.95} -3 H${r * 0.45}Z`} />
      <rect x={-r * 0.46} y={-h} width={r * 0.92} height={8} rx={2} fill={cap} {...O} />
      {label && (
        <g>
          <rect x={-r + 1.5} y={-h * 0.5} width={w - 3} height={s + 8} fill={labelFill} {...D} />
          <Lbl y={-h * 0.5 + s + 2.5} t={label} s={s} fill={labelInk} />
        </g>
      )}
      <Glaze d={`M${-r + 3.5} ${-h + neck + 18} V${-h * 0.55}`} w={2} />
    </g>
  );
}

/** A flat paper sheet lying on a surface, seen in perspective, with a title and ruled lines. */
function Paper({ w, h, title, seal = false, tone = "#FFFDF4", ink = INK, s = 8, rot = -4 }: { w: number; h: number; title: string; seal?: boolean; tone?: string; ink?: string; s?: number; rot?: number }) {
  const sk = h * 0.35;
  return (
    <g transform={`rotate(${rot})`}>
      <path d={`M${-w / 2 + sk} ${-h} H${w / 2 + sk * 0.2} L${w / 2} 0 H${-w / 2}Z`} fill={tone} {...O} />
      <path d={`M${-w / 2 + 2} -1.5 H${w / 2 - 1}`} stroke={darker(tone, 0.14)} strokeWidth={2} />
      <Lbl x={sk * 0.35} y={-h * 0.62} t={title} s={s} fill={ink} />
      {[0.45, 0.28].map((t) => <path key={t} d={`M${-w * 0.36 + sk * t} ${-h * t} H${w * 0.3}`} {...D} strokeOpacity={0.45} />)}
      {seal && <circle cx={w * 0.3} cy={-h * 0.3} r={Math.min(7, h * 0.26)} fill="none" stroke="#D9342B" strokeWidth={1.8} />}
      {seal && <circle cx={w * 0.3} cy={-h * 0.3} r={1.6} fill="#D9342B" />}
    </g>
  );
}

/** A framed wall sign or poster (hangs from y 0 at its top centre… drawn from -h to 0). */
function Board({ w, h, fill, frame = "#7A4A2A", children }: { w: number; h: number; fill: string; frame?: string; children?: ReactNode }) {
  return (
    <g>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={3} fill={frame} {...O} />
      <rect x={-w / 2 + 4} y={-h + 4} width={w - 8} height={h - 8} rx={1.5} fill={fill} {...D} />
      <Shade of={fill} amt={0.08} d={`M${-w / 2 + 4} -4 H${w / 2 - 4} V${-h * 0.3}Z`} />
      {children}
    </g>
  );
}

/** A phone lying or standing, its screen showing a tiny app view. */
function Phone({ w = 24, h = 42, screen = "#FFFFFF", title, accent = "#FF3737", children }: { w?: number; h?: number; screen?: string; title?: string; accent?: string; children?: ReactNode }) {
  return (
    <g>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={4.5} fill="#2E2B33" {...O} />
      <rect x={-w / 2 + 2.5} y={-h + 4} width={w - 5} height={h - 8} rx={2} fill={screen} />
      {title && <rect x={-w / 2 + 2.5} y={-h + 4} width={w - 5} height={7} fill={accent} />}
      {title && <Lbl y={-h + 9.5} t={title} s={4.6} fill="#FFFFFF" />}
      {children}
      <Glaze d={`M${-w / 2 + 4} ${-h + 13} l${w * 0.35} ${-6}`} w={1.6} />
    </g>
  );
}

/** A cardboard carton in 2.5D (front face + top + side), taped, with an optional label. */
function Carton({ w, h, d = 12, fill = "#D6A464", label, s = 7 }: { w: number; h: number; d?: number; fill?: string; label?: string; s?: number }) {
  return (
    <g>
      <path d={`M${-w / 2} ${-h} l${d} ${-d * 0.6} H${w / 2 + d} l${-d} ${d * 0.6}Z`} fill={darker(fill, -0.1)} {...O} />
      <path d={`M${w / 2} ${-h} l${d} ${-d * 0.6} V${-d * 0.6} L${w / 2} 0Z`} fill={darker(fill, 0.16)} {...O} />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={fill} {...O} />
      <path d={`M${-w * 0.08} ${-h} h${w * 0.16} M${-w * 0.08 + d * 0.5} ${-h - d * 0.3} h${w * 0.16}`} stroke="#B98A4C" strokeWidth={3} />
      {label && (
        <g>
          <rect x={-w * 0.36} y={-h * 0.55} width={w * 0.72} height={s + 6} fill="#FFFDF4" {...D} />
          <Lbl y={-h * 0.55 + s + 2} t={label} s={s} />
        </g>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ the art catalogue */

export interface VividArt {
  /** natural size, stage units at scale 1 */
  w: number;
  h: number;
  draw(): ReactNode;
}

const art = (w: number, h: number, draw: () => ReactNode): VividArt => ({ w, h, draw });

export const VIVID_ART = {
  /* ---- Sichuan kitchen & table ---- */
  plaque_snacks: art(176, 42, () => (
    <g>
      <path d="M-70 -42 V-52 M70 -42 V-52" stroke={INK} strokeWidth={2} />
      <Board w={176} h={42} fill="#3B2418" frame="#8A5A2E">
        <Lbl y={-13} t="招牌小吃" s={22} fill="#F6D26B" ls={6} w={900} />
      </Board>
      <Glaze d="M-80 -36 h40" w={2} />
    </g>
  )),
  steamer_stack: art(78, 66, () => (
    <g>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(0 ${-i * 22})`}>
          <path d="M-38 -22 H38 V-3 Q38 0 35 0 H-35 Q-38 0 -38 -3Z" fill="#D9B276" {...O} />
          <Shade of="#D9B276" d="M18 -22 H38 V-3 Q38 0 35 0 H18Z" />
          {[-24, -8, 8, 24].map((x) => <path key={x} d={`M${x} -19 V-4`} {...D} strokeOpacity={0.45} />)}
        </g>
      ))}
      <path d="M-38 -44 Q0 -66 38 -44Z" fill="#C99C58" {...O} />
      <path d="M-24 -50 Q0 -58 24 -50" {...D} fill="none" strokeOpacity={0.5} />
      <circle cx={0} cy={-59} r={3.5} fill="#A87C3E" {...D} />
      <Steam x={2} y={-62} n={2} h={22} />
    </g>
  )),
  bowl_stack: art(58, 38, () => (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${-i * 10})`}>
          <path d="M-28 -12 Q-26 0 -12 0 H12 Q26 0 28 -12Z" fill="#FBF6EC" {...O} />
          <path d="M-25 -7 Q0 -2 25 -7" stroke="#2F6DB0" strokeWidth={1.8} fill="none" />
          <Shade of="#FBF6EC" d="M14 -11 H27 Q25 -1 12 -1Z" />
        </g>
      ))}
      <ellipse cx={0} cy={-32} rx={28} ry={6} fill={GLAZE} {...O} />
      <ellipse cx={0} cy={-31.5} rx={20} ry={3.5} fill="#EFE6D4" />
    </g>
  )),
  colander: art(66, 40, () => (
    <g>
      <path d="M22 -30 L33 -38" stroke="#8F5A2E" strokeWidth={4} strokeLinecap="round" />
      <path d="M22 -30 L33 -38" {...D} fill="none" />
      <path d="M-24 -30 Q-22 -4 0 -2 Q22 -4 24 -30Z" fill="#C9CED6" {...O} />
      <Shade of="#C9CED6" amt={0.18} d="M8 -28 H24 Q22 -5 2 -3 Q16 -10 8 -28Z" />
      {[-12, -4, 4, 12].flatMap((x) => [-20, -12].map((y) => <circle key={`${x}${y}`} cx={x + (y === -12 ? 2 : 0)} cy={y} r={1.6} fill={INK} opacity={0.6} />))}
      <ellipse cx={0} cy={-30} rx={24} ry={6} fill="#E7EAEF" {...O} />
      <Glaze d="M-18 -24 Q-15 -12 -8 -7" w={2} />
    </g>
  )),
  spice_jars: art(120, 44, () => (
    <g>
      {[
        { x: -40, fill: "#9E2C22", lab: "花椒" },
        { x: 0, fill: "#7A4A2A", lab: "八角" },
        { x: 40, fill: "#C2321E", lab: "干辣椒" },
      ].map((j) => (
        <g key={j.lab} transform={`translate(${j.x} 0)`}>
          <Jar w={34} h={42} fill={j.fill} lid="#3B2A22" label={j.lab} s={j.lab.length > 2 ? 7 : 8.5} />
        </g>
      ))}
    </g>
  )),
  tissue_box: art(50, 26, () => (
    <g>
      <path d="M-25 -18 l6 -5 H27 l-2 5Z" fill="#FFD7DE" {...O} />
      <path d="M25 -18 l2 -5 V-4 L25 0Z" fill="#E7A9B5" {...O} />
      <rect x={-25} y={-18} width={50} height={18} rx={2} fill="#FFC1CC" {...O} />
      <Shade of="#FFC1CC" d="M8 -18 H25 V0 H8Z" amt={0.1} />
      <path d="M-4 -21 q4 -10 10 -3 q3 -6 5 2" fill="#FFFFFF" {...D} />
      <Lbl y={-6} t="纸巾" s={8} fill="#B03A52" />
    </g>
  )),
  bingfen: art(62, 48, () => (
    <g>
      <Bowl rx={28} h={30} fill="#FBF6EC" band="#5FA34A" soup="#E8F1F2">
        <path d="M-18 -31 q18 -8 36 0" stroke="#7B4A1E" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.85} />
        {[-12, -4, 5, 13].map((x, i) => <path key={x} d={`M${x} ${-33 + (i % 2)} l2.5 -2.5 l2.5 2.5z`} fill="#E3B677" {...D} />)}
        <circle cx={-2} cy={-36} r={3.2} fill="#E0453A" {...D} />
      </Bowl>
    </g>
  )),
  chili_oil_jar: art(38, 50, () => (
    <g>
      <Jar w={36} h={48} fill="#C0301E" lid="#E6C36A" label="红油" s={9} labelFill="#FFF3D6" />
      <path d="M-12 -30 q6 -3 12 0 t12 0" stroke="#7A1A10" strokeWidth={1.25} fill="none" opacity={0.6} />
    </g>
  )),
  vinegar_bottle: art(24, 66, () => <Bottle w={22} h={64} fill="#4A2A1C" cap="#C0392B" label="陈醋" s={6.5} labelFill="#F4E6C4" labelInk="#4A2A1C" />),
  chopstick_holder: art(26, 48, () => (
    <g>
      {[-6, -2, 2, 6].map((x, i) => <path key={x} d={`M${x} -20 L${x + (i - 1.5) * 1.6} -48`} stroke={i % 2 ? "#E3C38A" : "#D2A86A"} strokeWidth={2.6} strokeLinecap="round" />)}
      <path d="M-11 -26 L-10 0 H10 L11 -26Z" fill="#9CBF6E" {...O} />
      <Shade of="#9CBF6E" d="M3 -26 H11 L10 0 H3Z" />
      <path d="M-11 -18 H11 M-11 -9 H11" {...D} strokeOpacity={0.5} />
      <Glaze d="M-7 -22 V-4" w={1.8} />
    </g>
  )),
  stool: art(70, 58, () => (
    <g>
      <path d="M-24 -46 V-6 M24 -46 V-6" stroke="#8F5229" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
      <path d="M-27 -22 H27" stroke="#8F5229" strokeWidth={4} />
      <path d="M-30 -42 L-33 0 M30 -42 L33 0" stroke="#8F5229" strokeWidth={7} strokeLinecap="round" />
      <path d="M-33 0 L-30 -42 M33 0 L30 -42" {...D} fill="none" />
      <path d="M-27 -58 H27 L35 -48 H-35Z" fill="#C9733E" {...O} />
      <rect x={-35} y={-48} width={70} height={7} fill="#A85A2E" {...O} />
      <Glaze d="M-22 -55 H4" w={2} />
    </g>
  )),

  /* ---- Haidilao ---- */
  tripe_platter: art(84, 30, () => (
    <g>
      <Plate rx={40} fill="#E9F3F7" rim="#CFE5EE">
        <g transform="translate(0 -15)">
          {[-20, -4, 12].map((x, i) => (
            <path key={x} d={`M${x - 10} 0 q2 -10 10 -9 q9 -1 12 8 q-10 5 -22 1z`} fill={i === 1 ? "#E7DFC6" : "#DCD3B6"} {...D} />
          ))}
          {[-20, -4, 12].map((x) => <path key={`f${x}`} d={`M${x - 6} -3 l2 -3 M${x - 1} -4 l2 -3 M${x + 4} -3 l2 -3`} {...D} strokeOpacity={0.55} />)}
          <path d="M22 -2 q6 -6 12 -2" stroke="#9FCB7A" strokeWidth={3} strokeLinecap="round" fill="none" />
          <circle cx={20} cy={-6} r={2.6} fill="#BFE3F0" {...D} />
        </g>
      </Plate>
    </g>
  )),
  shrimp_paste: art(56, 36, () => (
    <g>
      <Plate rx={26} fill="#FBF6EC" rim="#F2E6D6">
        <path d="M-16 -12 q16 -22 32 0 q-16 6 -32 0z" fill="#F7B2A3" {...D} />
        <path d="M-10 -14 q10 -10 20 0" stroke={GLAZE} strokeOpacity={0.7} strokeWidth={1.6} fill="none" />
        <path d="M-3 -21 l4 -7 l4 7" stroke="#6FAE5A" strokeWidth={2} fill="none" strokeLinecap="round" />
      </Plate>
      <path d="M10 -8 L26 -22" stroke="#8F5A2E" strokeWidth={3} strokeLinecap="round" />
    </g>
  )),
  plum_pitcher: art(46, 64, () => (
    <g>
      <path d="M15 -48 q14 2 12 16 q-2 12 -12 12" stroke={INK} strokeWidth={2} fill="none" />
      <path d="M15 -48 q14 2 12 16 q-2 12 -12 12" stroke="#DDE8EE" strokeWidth={0.1} fill="none" />
      <path d="M-17 -58 L-22 -62 H16 V-4 Q16 0 12 0 H-13 Q-17 0 -17 -4Z" fill="#E6F1F6" fillOpacity={0.9} {...O} />
      <path d="M-15 -36 H14 V-4 Q14 -2 12 -2 H-13 Q-15 -2 -15 -4Z" fill="#6E1E2A" />
      <path d="M-15 -36 Q0 -32 14 -36" stroke="#8E3240" strokeWidth={2} fill="none" />
      <rect x={-8} y={-28} width={7} height={7} rx={1} fill="#CFE6F2" opacity={0.75} transform="rotate(12 -4 -24)" />
      <rect x={3} y={-20} width={6} height={6} rx={1} fill="#CFE6F2" opacity={0.75} transform="rotate(-10 6 -17)" />
      <Glaze d="M-11 -54 V-10" w={2.6} />
      <rect x={-10} y={-46} width={20} height={9} rx={1} fill="#FFF3D6" {...D} />
      <Lbl y={-39} t="酸梅汤" s={6} fill="#8E2A1E" />
    </g>
  )),
  apron_basket: art(76, 40, () => (
    <g>
      <path d="M-34 -24 L-28 0 H28 L34 -24Z" fill="#C99C58" {...O} />
      {[-18, -6, 6, 18].map((x) => <path key={x} d={`M${x * 1.1} -24 L${x} 0`} {...D} strokeOpacity={0.5} />)}
      <path d="M-31 -12 H31" {...D} strokeOpacity={0.5} />
      <Shade of="#C99C58" d="M18 -24 H34 L28 0 H16Z" />
      <path d="M-26 -24 q6 -14 22 -12 q10 2 6 12z" fill="#E03C31" {...O} />
      <path d="M-12 -32 q4 6 0 10" stroke="#FFFFFF" strokeWidth={1.4} fill="none" />
      <path d="M4 -24 q10 -12 22 -6 l2 6z" fill="#F5E6CF" {...O} />
      <circle cx={16} cy={-30} r={4} fill="none" stroke="#2F6DB0" strokeWidth={2.4} />
      <Lbl y={-7} t="围裙" s={8} fill="#5C3A1A" />
    </g>
  )),
  sauce_tub: art(40, 26, () => null),
  /* ---- PKU rental ---- */
  subway_map: art(132, 92, () => (
    <g>
      <Board w={132} h={92} fill="#FFFDF4" frame="#4A4F5C">
        <Lbl y={-76} t="北京地铁图" s={9.5} fill="#37343A" />
        <path d="M-52 -40 H50" stroke="#D9342B" strokeWidth={3} />
        <path d="M-40 -66 L-6 -40 L30 -14" stroke="#2F6DB0" strokeWidth={3} fill="none" />
        <path d="M-50 -18 Q-10 -60 48 -62" stroke="#3E9C5A" strokeWidth={3} fill="none" />
        <path d="M14 -68 V-12" stroke="#C77A1E" strokeWidth={3} />
        {[[-40, -40], [-6, -40], [14, -40], [30, -14], [14, -58], [-28, -38]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={3.2} fill="#FFFFFF" {...D} />)}
        <Lbl x={-2} y={-46} t="五道口" s={5.5} />
        <Lbl x={30} y={-20} t="北大东门" s={5.5} />
      </Board>
    </g>
  )),
  wall_clock: art(46, 46, () => (
    <g>
      <circle cx={0} cy={-23} r={22} fill="#FFFDF4" {...O} />
      <circle cx={0} cy={-23} r={18} fill="none" stroke="#C99C58" strokeWidth={3} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <path key={i} d={`M${Math.sin(a) * 13} ${-23 - Math.cos(a) * 13} L${Math.sin(a) * 15.5} ${-23 - Math.cos(a) * 15.5}`} {...D} />;
      })}
      <path d="M0 -23 V-34 M0 -23 L8 -19" {...O} />
      <circle cx={0} cy={-23} r={1.8} fill="#D9342B" />
      <Glaze d="M-14 -30 q2 -7 8 -10" w={2} />
    </g>
  )),
  rice_cooker: art(56, 46, () => (
    <g>
      <path d="M-26 -30 Q-28 0 -18 0 H18 Q28 0 26 -30Z" fill="#FFFDF4" {...O} />
      <Shade of="#FFFDF4" amt={0.12} d="M10 -30 H26 Q28 0 18 0 H8 Q18 -12 10 -30Z" />
      <path d="M-27 -30 Q0 -48 27 -30Z" fill="#F7C3C0" {...O} />
      <rect x={-6} y={-46} width={12} height={5} rx={2} fill="#E7A9B5" {...D} />
      <rect x={-10} y={-21} width={20} height={11} rx={2} fill="#37343A" />
      <circle cx={-4} cy={-15.5} r={2} fill="#7BE07B" />
      <circle cx={4} cy={-15.5} r={2} fill="#FF8383" />
      <Glaze d="M-21 -26 Q-22 -12 -16 -5" />
    </g>
  )),
  kettle: art(44, 50, () => (
    <g>
      <rect x={-18} y={-4} width={36} height={4} rx={1.5} fill="#37343A" />
      <path d="M-15 -4 L-13 -38 Q0 -44 13 -38 L15 -4Z" fill="#9FD3C7" {...O} />
      <Shade of="#9FD3C7" d="M6 -40 Q13 -38 13 -38 L15 -4 H5Z" />
      <path d="M13 -34 q12 2 10 14 q-1 8 -8 10" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      <path d="M-13 -34 L-22 -40 L-14 -28" fill="#9FD3C7" {...O} />
      <ellipse cx={0} cy={-40} rx={12} ry={3.5} fill="#E9F6F2" {...O} />
      <Glaze d="M-9 -32 V-10" />
    </g>
  )),
  dish_rack: art(70, 44, () => (
    <g>
      <path d="M-34 0 V-14 H34 V0" stroke="#9AA3AE" strokeWidth={3} fill="none" />
      <path d="M-34 0 V-14 H34 V0" {...D} fill="none" />
      {[-22, -12, -2].map((x) => <ellipse key={x} cx={x} cy={-24} rx={5} ry={18} fill="#FBF6EC" {...O} />)}
      {[-22, -12, -2].map((x) => <ellipse key={`b${x}`} cx={x} cy={-24} rx={2} ry={12} fill="none" stroke="#2F6DB0" strokeWidth={1.2} />)}
      {[12, 22].map((x) => <path key={x} d={`M${x - 6} -32 h12 l-2 22 h-8z`} fill="#BFE3F0" fillOpacity={0.9} {...O} />)}
      <path d="M-34 -14 V-38 M34 -14 V-38" stroke="#9AA3AE" strokeWidth={2.5} />
    </g>
  )),
  coffee_table: art(250, 58, () => (
    <g>
      <path d="M-104 -46 V0 M104 -46 V0" stroke="#8F5A2E" strokeWidth={8} strokeLinecap="round" />
      <path d="M-104 -46 V0 M104 -46 V0" {...D} fill="none" />
      <path d="M-100 -58 H100 L125 -40 H-125Z" fill="#D9A46A" {...O} />
      <path d="M-90 -52 q60 -3 120 0 t70 0" {...D} strokeOpacity={0.35} fill="none" />
      <rect x={-125} y={-40} width={250} height={10} fill="#A86A3A" {...O} />
      <Glaze d="M-96 -55 H-40" w={2} />
    </g>
  )),
  lease_contract: art(76, 22, () => <Paper w={66} h={20} title="房屋租赁合同" seal s={6.8} />),
  deposit_receipt: art(52, 18, () => <Paper w={44} h={16} title="押金收据" tone="#FFF1F1" ink="#B03A3A" s={6.5} rot={5} />),
  utility_bill: art(52, 18, () => <Paper w={44} h={16} title="水电费账单" tone="#EEF6FF" ink="#2F5E8E" s={6} rot={-6} />),
  key_ring: art(40, 16, () => (
    <g>
      <circle cx={-10} cy={-8} r={6} fill="none" stroke="#C9A13C" strokeWidth={2.4} />
      <circle cx={-10} cy={-8} r={6} fill="none" {...D} strokeOpacity={0.5} />
      {[[-2, -4, 18], [-4, -10, 14]].map(([x, y, l], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i ? -18 : 8})`}>
          <circle cx={0} cy={0} r={4} fill="#E3C35A" {...D} />
          <path d={`M3 -1 H${l} V2 H${l - 3} V4 H${l - 6} V1 H3Z`} fill="#E3C35A" {...D} />
        </g>
      ))}
      <rect x={-22} y={-14} width={8} height={10} rx={2} fill="#FF8383" {...D} />
    </g>
  )),
  phone_beike: art(30, 48, () => (
    <g transform="rotate(-6)">
      <Phone w={26} h={46} title="贝壳找房" accent="#2E8B57">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={-9} y={-33 + i * 10} width={7} height={7} fill="#CFE6D8" />
            <path d={`M0 ${-31 + i * 10} h8 M0 ${-28 + i * 10} h5`} stroke={INK} strokeWidth={1} strokeOpacity={0.5} />
          </g>
        ))}
      </Phone>
    </g>
  )),
  succulent: art(34, 40, () => (
    <g>
      <path d="M-12 -16 L-9 0 H9 L12 -16Z" fill="#E3825C" {...O} />
      <Shade of="#E3825C" d="M4 -16 H12 L9 0 H3Z" />
      <path d="M-13 -18 H13 V-14 H-13Z" fill="#C86A46" {...O} />
      {[[-8, -22, -30], [8, -22, 30], [0, -26, 0], [-4, -21, -60], [4, -21, 60]].map(([x, y, r], i) => (
        <path key={i} d="M0 0 q-5 -8 0 -16 q5 8 0 16z" transform={`translate(${x} ${y}) rotate(${r})`} fill={i % 2 ? "#7CC48A" : "#5FAE74"} {...D} />
      ))}
    </g>
  )),

  /* ---- Livestream ---- */
  fairy_lights: art(240, 34, () => (
    <g>
      <path d="M-118 -30 Q-60 -4 0 -22 Q60 -40 118 -16" stroke={INK} strokeWidth={1.25} fill="none" />
      {Array.from({ length: 11 }, (_, i) => {
        const t = i / 10;
        const x = -110 + t * 220;
        const y = i < 5 ? -28 + Math.sin(t * Math.PI * 2.2) * 8 + 12 : -20 + Math.cos(t * 6) * 6;
        return (
          <g key={i}>
            <circle cx={x} cy={y + 5} r={7} fill="#FFE7A8" opacity={0.45} />
            <path d={`M${x - 3} ${y + 1} q3 10 6 0z`} fill={["#FFD36E", "#FFC193", "#FF8383"][i % 3]} {...D} />
          </g>
        );
      })}
    </g>
  )),
  parcel_stack: art(86, 66, () => (
    <g>
      <g transform="translate(-10 0)"><Carton w={60} h={36} label="快递包裹" s={7} /></g>
      <g transform="translate(6 -40)"><Carton w={44} h={24} d={9} fill="#C99358" /></g>
      <rect x={-2} y={-34} width={16} height={8} fill="#FFFDF4" {...D} transform="rotate(-4)" />
      <path d="M1 -30 h10" stroke={INK} strokeWidth={1} />
    </g>
  )),
  sample_rack: art(96, 118, () => (
    <g>
      <path d="M-44 0 V-112 M44 0 V-112" stroke="#9AA3AE" strokeWidth={4} />
      <path d="M-44 0 V-112 M44 0 V-112" {...D} fill="none" />
      {[-80, -44, -8].map((y) => <rect key={y} x={-46} y={y} width={92} height={5} rx={1.5} fill="#E9EDF2" {...O} />)}
      <rect x={-34} y={-100} width={20} height={20} rx={2} fill="#FFC193" {...D} />
      <rect x={-8} y={-96} width={16} height={16} rx={2} fill="#FF8383" {...D} />
      <circle cx={24} cy={-89} r={9} fill="#BFD9EA" {...D} />
      <path d="M-34 -44 v-20 h12 v20z M-16 -44 v-26 h10 v26z" fill="#FFF0EB" {...D} />
      <path d="M2 -44 q10 -22 26 -14 l4 14z" fill="#F7C3C0" {...D} />
      <rect x={-36} y={-30} width={24} height={22} rx={2} fill="#D6A464" {...D} />
      <rect x={-6} y={-26} width={34} height={18} rx={2} fill="#FFFDF4" {...D} />
      <Lbl x={11} y={-14} t="样品" s={7} fill="#B03A3A" />
      <rect x={-30} y={-118} width={60} height={12} rx={2} fill="#FF3737" {...O} />
      <Lbl y={-109} t="样品架" s={8} fill="#FFFFFF" />
    </g>
  )),
  /* ---- Metro & DiDi ---- */
  exit_sign: art(220, 48, () => (
    <g>
      <path d="M-80 -48 V-60 M80 -48 V-60" stroke="#6A707A" strokeWidth={3} />
      <rect x={-110} y={-48} width={220} height={48} rx={5} fill="#1F3E6B" {...O} />
      <rect x={-104} y={-42} width={64} height={36} rx={3} fill="#2E8B57" {...D} />
      <Lbl x={-72} y={-27} t="出口" s={11} fill="#FFFFFF" />
      <Lbl x={-72} y={-12} t="A · B" s={9} fill="#FFFFFF" />
      <Lbl x={20} y={-26} t="换乘站 ⇄" s={13} fill="#FFFFFF" />
      <Lbl x={20} y={-10} t="Line 2 · Line 10" s={7.5} fill="#BFD9EA" w={600} />
      <Glaze d="M-104 -44 H100" w={1.6} />
    </g>
  )),
  security_scanner: art(170, 92, () => (
    <g>
      <rect x={-86} y={-28} width={172} height={14} rx={3} fill="#4A4F5C" {...O} />
      {[-70, -50, -30, 30, 50, 70].map((x) => <circle key={x} cx={x} cy={-21} r={3} fill="#9AA3AE" {...D} />)}
      <path d="M-40 -14 V0 M40 -14 V0" stroke="#4A4F5C" strokeWidth={6} />
      <path d="M-46 -28 V-86 Q-46 -92 -40 -92 H40 Q46 -92 46 -86 V-28Z" fill="#D9DDE3" {...O} />
      <Shade of="#D9DDE3" d="M26 -92 H40 Q46 -92 46 -86 V-28 H26Z" />
      <path d="M-34 -28 V-70 Q-34 -76 -28 -76 H28 Q34 -76 34 -70 V-28Z" fill="#37343A" />
      {[-24, -14, -4, 6, 16, 26].map((x) => <path key={x} d={`M${x} -74 V-30`} stroke="#5C6370" strokeWidth={2} />)}
      <rect x={-20} y={-89} width={40} height={10} rx={2} fill="#FF3737" {...D} />
      <Lbl y={-81} t="安检仪" s={7.5} fill="#FFFFFF" />
      <rect x={-64} y={-44} width={26} height={16} rx={3} fill="#6E8FB3" {...D} />
      <Glaze d="M-40 -86 H-8" w={2} />
    </g>
  )),
  suitcase: art(48, 82, () => (
    <g>
      <path d="M-8 -64 V-80 H8 V-64" stroke="#6A707A" strokeWidth={3} fill="none" />
      <path d="M-8 -64 V-80 H8 V-64" {...D} fill="none" />
      <rect x={-20} y={-64} width={40} height={58} rx={6} fill="#FF8383" {...O} />
      <Shade of="#FF8383" d="M8 -64 H14 Q20 -64 20 -58 V-12 Q20 -6 14 -6 H8Z" />
      {[-8, 0, 8].map((x) => <path key={x} d={`M${x} -60 V-10`} {...D} strokeOpacity={0.4} />)}
      <circle cx={-12} cy={-3} r={3.5} fill={INK} />
      <circle cx={12} cy={-3} r={3.5} fill={INK} />
      <rect x={-14} y={-44} width={12} height={9} rx={1.5} fill="#FFFDF4" {...D} />
      <Glaze d="M-15 -58 V-18" />
    </g>
  )),
  coffee_cup: art(28, 40, () => (
    <g>
      <path d="M-11 -32 L-8 0 H8 L11 -32Z" fill="#FFFDF4" {...O} />
      <rect x={-10} y={-22} width={20} height={11} fill="#C99C58" {...D} />
      <Lbl y={-14} t="咖啡" s={6} fill="#FFFFFF" />
      <path d="M-13 -32 H13 L12 -38 H-12Z" fill="#5C3A1A" {...O} />
      <Shade of="#FFFDF4" d="M4 -32 H11 L8 0 H4Z" amt={0.12} />
      <Steam x={0} y={-40} n={1} h={14} />
    </g>
  )),
  transit_card: art(40, 16, () => (
    <g transform="rotate(-5)">
      <path d="M-16 -14 H20 L18 0 H-18Z" fill="#3E9C5A" {...O} />
      <path d="M-14 -10 H6" stroke="#FFFFFF" strokeWidth={1.4} />
      <circle cx={11} cy={-7} r={3.5} fill="#F2C14E" {...D} />
      <Lbl x={-4} y={-3} t="交通卡" s={5.5} fill="#FFFFFF" />
    </g>
  )),
  phone_route: art(30, 48, () => (
    <g transform="rotate(5)">
      <Phone w={26} h={46} title="行程路线" accent="#F07A1E" screen="#F2F6F9">
        <path d="M-7 -12 Q-2 -24 4 -22 T6 -34" stroke="#2F6DB0" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <circle cx={-7} cy={-12} r={2.4} fill="#3E9C5A" />
        <circle cx={6} cy={-34} r={2.4} fill="#FF3737" />
      </Phone>
    </g>
  )),
  bench_console: art(190, 52, () => (
    <g>
      <path d="M-80 -30 V0 M80 -30 V0" stroke="#6A707A" strokeWidth={7} strokeLinecap="round" />
      <path d="M-80 -30 V0 M80 -30 V0" {...D} fill="none" />
      <path d="M-84 -52 H84 L95 -38 H-95Z" fill="#9FB8D0" {...O} />
      <rect x={-95} y={-38} width={190} height={9} rx={2} fill="#6E8FB3" {...O} />
      <Glaze d="M-80 -48 H-20" w={2} />
    </g>
  )),

  /* ---- Guangdong factory ---- */
  safety_banner: art(300, 40, () => (
    <g>
      <rect x={-150} y={-40} width={300} height={40} fill="#D9342B" {...O} />
      <Shade of="#D9342B" amt={0.12} d="M-150 -8 H150 V0 H-150Z" />
      <Lbl y={-13} t="安全生产 · 质量第一" s={19} fill="#FFE9A8" ls={3} w={900} />
      {[-146, 146].map((x) => <circle key={x} cx={x} cy={-36} r={2.4} fill="#FFE9A8" {...D} />)}
    </g>
  )),
  iso_plaque: art(58, 70, () => (
    <g>
      <Board w={58} h={70} fill="#FFF8E6" frame="#B88A2E">
        <circle cx={0} cy={-46} r={11} fill="#2F6DB0" {...D} />
        <Lbl y={-43} t="ISO" s={7.5} fill="#FFFFFF" />
        <Lbl y={-24} t="9001" s={9} />
        <Lbl y={-13} t="认证证书" s={6.5} fill="#8E2A1E" />
      </Board>
    </g>
  )),
  pallet_cartons: art(124, 98, () => (
    <g>
      <rect x={-58} y={-12} width={116} height={12} fill="#C99C58" {...O} />
      {[-46, 0, 46].map((x) => <rect key={x} x={x - 7} y={-12} width={14} height={12} fill="#A87C3E" {...D} />)}
      <g transform="translate(-28 -12)"><Carton w={52} h={38} d={8} label="出口" s={8} /></g>
      <g transform="translate(26 -12)"><Carton w={52} h={38} d={8} label="出口" s={8} /></g>
      <g transform="translate(-2 -50)"><Carton w={56} h={36} d={8} fill="#D9AD6E" label="出口纸箱" s={7} /></g>
      <path d="M38 -44 l5 -6 l3 3 l-5 6z M42 -40 v8" fill="#FFFFFF" stroke={INK} strokeWidth={1} />
    </g>
  )),
  inspection_table: art(300, 66, () => (
    <g>
      <path d="M-128 -50 V0 M128 -50 V0" stroke="#6A707A" strokeWidth={7} strokeLinecap="round" />
      <path d="M-128 -50 V0 M128 -50 V0" {...D} fill="none" />
      <path d="M-128 -66 H128 L150 -50 H-150Z" fill="#E9EDF2" {...O} />
      <rect x={-150} y={-50} width={300} height={10} fill="#3E78B2" {...O} />
      <path d="M-120 -60 H-60" stroke={GLAZE} strokeOpacity={0.7} strokeWidth={2} />
    </g>
  )),
  fan_motor: art(48, 40, () => (
    <g>
      <rect x={-16} y={-4} width={32} height={4} rx={1} fill="#6A707A" {...D} />
      <path d="M-18 -4 V-28 Q-18 -36 -10 -36 H10 Q18 -36 18 -28 V-4Z" fill="#B9C0C9" {...O} />
      <Shade of="#B9C0C9" amt={0.18} d="M6 -36 H10 Q18 -36 18 -28 V-4 H6Z" />
      {[-12, -6, 0, 6, 12].map((x) => <path key={x} d={`M${x} -32 V-8`} {...D} strokeOpacity={0.45} />)}
      <rect x={18} y={-22} width={8} height={4} fill="#9AA3AE" {...D} />
      <path d="M-18 -10 q-6 2 -4 8" stroke="#D9342B" strokeWidth={1.8} fill="none" />
      <Glaze d="M-14 -30 V-10" w={2} />
    </g>
  )),
  fan_blades: art(60, 40, () => (
    <g transform="translate(0 -14) scale(1 0.42)">
      {[0, 120, 240].map((r) => <path key={r} d="M0 0 C-10 -14 -6 -30 6 -30 C14 -26 10 -10 0 0Z" transform={`rotate(${r})`} fill="#8FC3E6" {...O} />)}
      <circle cx={0} cy={0} r={7} fill="#5C6370" {...O} />
    </g>
  )),
  control_panel: art(48, 24, () => (
    <g>
      <path d="M-20 -20 H22 L20 0 H-22Z" fill="#FFFDF4" {...O} />
      {[-12, -4, 4].map((x) => <circle key={x} cx={x} cy={-9} r={3.2} fill={x === -12 ? "#3E9C5A" : "#E9EDF2"} {...D} />)}
      <rect x={9} y={-15} width={8} height={9} rx={1} fill="#37343A" />
      <circle cx={13} cy={-12} r={1.4} fill="#7BE07B" />
    </g>
  )),
  tester: art(44, 26, () => (
    <g>
      <rect x={-12} y={-26} width={24} height={26} rx={4} fill="#F2C14E" {...O} />
      <Shade of="#F2C14E" d="M4 -26 H8 Q12 -26 12 -22 V-4 Q12 0 8 0 H4Z" />
      <rect x={-8} y={-22} width={16} height={9} rx={1.5} fill="#2E3A2E" />
      <Lbl y={-15} t="48dB" s={5.5} fill="#7BE07B" />
      <circle cx={0} cy={-7} r={3} fill="#37343A" />
      <path d="M12 -6 q8 2 10 -4" stroke="#D9342B" strokeWidth={1.6} fill="none" />
    </g>
  )),
  quote_sheet: art(60, 22, () => <Paper w={52} h={20} title="报价单" s={7.5} rot={-5} />),
  packing_list: art(60, 22, () => <Paper w={52} h={20} title="装箱单" tone="#EEF6FF" ink="#2F5E8E" s={7.5} rot={4} />),
  safety_helmet: art(54, 30, () => (
    <g>
      <path d="M-26 -4 Q-26 0 -20 0 H22 Q28 0 26 -4Z" fill="#E7B323" {...O} />
      <path d="M-20 -4 Q-20 -30 0 -30 Q20 -30 20 -4Z" fill="#F7C83A" {...O} />
      <Shade of="#F7C83A" d="M6 -29 Q20 -26 20 -4 H8 Q14 -18 6 -29Z" />
      <path d="M-4 -30 V-5 M4 -30 V-5" {...D} strokeOpacity={0.5} />
      <Glaze d="M-14 -16 Q-12 -24 -5 -27" />
    </g>
  )),
  visitor_badge: art(30, 40, () => (
    <g transform="rotate(-8)">
      <path d="M-4 -40 L0 -30 L4 -40" stroke="#2F6DB0" strokeWidth={2.4} fill="none" />
      <rect x={-12} y={-30} width={24} height={30} rx={3} fill="#FFFDF4" {...O} />
      <rect x={-12} y={-30} width={24} height={8} rx={2} fill="#2F6DB0" />
      <Lbl y={-24} t="访客证" s={5.5} fill="#FFFFFF" />
      <circle cx={0} cy={-14} r={4} fill="#BFD9EA" {...D} />
      <path d="M-6 -5 h12" {...D} />
    </g>
  )),
  target_board: art(120, 70, () => (
    <g>
      <Board w={120} h={70} fill="#24313F" frame="#4A4F5C">
        <Lbl y={-52} t="生产进度看板" s={8.5} fill="#F2C14E" />
        {["A线", "B线", "C线"].map((t, i) => (
          <g key={t}>
            <Lbl x={-42} y={-36 + i * 12} t={t} s={6.5} fill="#E9EDF2" w={600} />
            <rect x={-30} y={-42 + i * 12} width={70} height={6} rx={2} fill="#3A4756" />
            <rect x={-30} y={-42 + i * 12} width={[60, 44, 66][i]} height={6} rx={2} fill={["#7BE07B", "#F2C14E", "#7BE07B"][i]} />
          </g>
        ))}
      </Board>
    </g>
  )),
} satisfies Record<string, VividArt>;

export type VividArtId = keyof typeof VIVID_ART;

/** A small labelled dipping-sauce tub (麻酱, 香油, 蒜泥, 香菜, 牛肉粒). */
export function SauceTub({ fill, label, topping }: { fill: string; label: string; topping: "seeds" | "garlic" | "leaves" | "beef" | "oil" }) {
  return (
    <g>
      <path d="M-18 -20 L-14 0 H14 L18 -20Z" fill="#E9F3F7" {...O} />
      <Shade of="#E9F3F7" d="M6 -20 H18 L14 0 H5Z" amt={0.12} />
      <ellipse cx={0} cy={-20} rx={18} ry={4.5} fill={fill} {...O} />
      {topping === "seeds" && [-8, -2, 5, 10].map((x) => <ellipse key={x} cx={x} cy={-20 + (x % 3) * 0.6} rx={1.2} ry={0.7} fill="#FFF3D6" />)}
      {topping === "garlic" && [-8, -1, 6].map((x) => <circle key={x} cx={x} cy={-21} r={2} fill="#FFFDF4" {...D} />)}
      {topping === "leaves" && [-7, 1, 8].map((x) => <path key={x} d={`M${x} -20 q2 -4 5 -1 q-2 3 -5 1z`} fill="#3E9C5A" />)}
      {topping === "beef" && [-8, -2, 4, 9].map((x) => <rect key={x} x={x - 1.6} y={-22} width={3.2} height={3} rx={0.6} fill="#7A3A22" />)}
      {topping === "oil" && <ellipse cx={-3} cy={-21} rx={6} ry={1.5} fill={GLAZE} opacity={0.7} />}
      <rect x={-11} y={-14} width={22} height={9} rx={1} fill="#FFFDF4" {...D} />
      <Lbl y={-7.2} t={label} s={label.length > 2 ? 5.6 : 6.6} fill="#8E2A1E" />
    </g>
  );
}

/** Draws a vivid prop by its catalogue id (sauce tubs take their tone and label from the hotspot). */
export function VividPropArt({ art: id, tub }: { art: VividArtId; tub?: { fill: string; label: string; topping: "seeds" | "garlic" | "leaves" | "beef" | "oil" } }) {
  if (id === "sauce_tub" && tub) return <SauceTub {...tub} />;
  return <>{VIVID_ART[id].draw()}</>;
}
