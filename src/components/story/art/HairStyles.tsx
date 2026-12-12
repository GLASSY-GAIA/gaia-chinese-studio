import type { ReactNode } from "react";
import { HairShine } from "./Figure";

/*
 * Shared hairstyle library for the story cast, drawn on the Figure rig's 400×640 head
 * (skull x 120–280, crown y≈102, brows y≈170, eyes y≈196, ears x 116/284 y≈206, chin y≈290).
 *
 * Every style has two layers:
 *   <HairBack>  goes inside <BackHair> (behind the torso, trails the head when it turns)
 *   <HairFront> goes into Face's `hair` slot (over the forehead, framing the face)
 *
 * Women's styles follow a reference sheet: long straight with a blunt fringe and high ponytail,
 * a 60s flipped bob with a headband, half-up straight with a wispy fringe, a wavy half ponytail,
 * a curly messy bun with a fringe, and a straight hime cut. Men's styles are short cuts:
 * quiff, side part, textured crop, swept fringe, curtains and a tousled top.
 *
 * Grown-up and elder styles: a side braid, a sleek low chignon, a silver bob, a short pixie,
 * a tight granny perm; a grey crew cut, a receding swept-back cut and a comb-over.
 * Styles also read under caps and visors: the fringe and sides below the brim still show.
 */

export type FemaleHairStyle = "blunt_pony" | "flip_bob" | "half_up" | "wavy_half" | "curly_bun" | "hime" | "side_braid" | "low_chignon" | "silver_bob" | "pixie" | "granny_perm";
export type MaleHairStyle = "quiff" | "side_part" | "textured_crop" | "swept_fringe" | "curtain" | "tousled" | "grey_crew" | "receding" | "comb_over";
export type GaiaHairStyle = FemaleHairStyle | MaleHairStyle;

export const FEMALE_HAIR_STYLES: readonly FemaleHairStyle[] = ["blunt_pony", "flip_bob", "half_up", "wavy_half", "curly_bun", "hime", "side_braid", "low_chignon", "silver_bob", "pixie", "granny_perm"];
export const MALE_HAIR_STYLES: readonly MaleHairStyle[] = ["quiff", "side_part", "textured_crop", "swept_fringe", "curtain", "tousled", "grey_crew", "receding", "comb_over"];
/** Styles with a layer behind the body (long hair, buns, braids). */
export const BACK_HAIR_STYLES: readonly GaiaHairStyle[] = ["blunt_pony", "flip_bob", "half_up", "wavy_half", "curly_bun", "hime", "side_braid", "low_chignon", "silver_bob"];
const ALL = new Set<string>([...FEMALE_HAIR_STYLES, ...MALE_HAIR_STYLES]);

export function isGaiaHairStyle(style: string | undefined): style is GaiaHairStyle {
  return !!style && ALL.has(style);
}

interface HairProps {
  style: GaiaHairStyle;
  color: string;
  /** Headband, scrunchie or hair-tie colour. */
  accent?: string;
}

/** Darker strand lines that give a fill some direction. */
function Strands({ d, opacity = 0.2, width = 2.5 }: { d: string; opacity?: number; width?: number }) {
  return <path d={d} stroke="#000" strokeOpacity={opacity} strokeWidth={width} fill="none" strokeLinecap="round" />;
}

/** Light strand lines (shine along the fall of the hair). */
function Gloss({ d, opacity = 0.16, width = 3 }: { d: string; opacity?: number; width?: number }) {
  return <path d={d} stroke="#FFFFFF" strokeOpacity={opacity} strokeWidth={width} fill="none" strokeLinecap="round" />;
}

/** Hair behind the body. Short men's cuts have none. */
export function HairBack({ style, color: c, accent = "#2E2A33" }: HairProps): ReactNode {
  switch (style) {
    case "blunt_pony":
      return (
        <g data-hair-back={style}>
          <path d="M104 170 Q98 80 200 76 Q302 80 296 170 L304 420 Q280 432 256 418 L144 418 Q120 432 96 420z" fill={c} />
          {/* high ponytail spraying up from the crown */}
          <path d="M178 94 Q164 44 200 28 Q238 16 258 40 Q236 36 228 56 Q262 56 272 84 Q246 70 230 92z" fill={c} />
          <path d="M196 34 q-14 -16 -6 -30 M226 26 q10 -14 26 -12" stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" />
          <Gloss d="M196 80 Q190 56 206 38 M114 200 L118 400 M286 200 L284 400" />
          <rect x={190} y={80} width={34} height={10} rx={5} fill={accent} />
        </g>
      );
    case "flip_bob":
      return (
        <g data-hair-back={style}>
          <path d="M100 180 Q92 84 200 78 Q308 84 300 180 Q302 250 310 284 Q318 306 296 304 Q282 300 276 290 L124 290 Q118 300 104 304 Q82 306 90 284 Q98 250 100 180z" fill={c} />
        </g>
      );
    case "half_up":
      return (
        <g data-hair-back={style}>
          <path d="M106 170 Q100 82 200 78 Q300 82 294 170 L300 430 Q278 440 258 428 L142 428 Q122 440 100 430z" fill={c} />
          <Gloss d="M112 220 L116 410 M288 220 L286 410" />
        </g>
      );
    case "wavy_half":
      return (
        <g data-hair-back={style}>
          <path d="M104 170 Q98 82 200 78 Q302 82 296 170 Q316 210 304 250 Q322 290 306 330 Q318 362 290 374 Q272 362 256 372 L144 372 Q128 362 110 374 Q82 362 94 330 Q78 290 96 250 Q84 210 104 170z" fill={c} />
          {/* half ponytail tossed up behind the crown */}
          <path d="M214 92 Q244 34 300 46 Q286 56 292 72 Q314 78 318 100 Q290 86 270 94 Q256 104 240 104z" fill={c} />
          <Strands d="M250 60 q20 -6 40 -4 M262 84 q20 -4 40 6" opacity={0.18} />
        </g>
      );
    case "curly_bun":
      return (
        <g data-hair-back={style}>
          {/* messy curly bun piled on the crown */}
          <g transform="translate(200 70) scale(1.25) translate(-200 -70)">
          {[
            [200, 70, 30], [168, 64, 22], [232, 62, 22], [184, 40, 22], [216, 36, 22], [154, 44, 16], [246, 40, 16], [200, 20, 16], [176, 18, 12], [228, 16, 12],
          ].map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={c} />
          ))}
          <g stroke="#000" strokeOpacity={0.22} strokeWidth={2.5} fill="none" strokeLinecap="round">
            <path d="M160 52 q8 -10 16 0 M190 30 q8 -10 16 0 M220 46 q8 -10 16 0 M196 62 q8 -10 16 0 M240 34 q6 -8 12 0 M170 22 q6 -8 12 0 M212 14 q6 -8 12 0" />
          </g>
          <g stroke="#FFFFFF" strokeOpacity={0.18} strokeWidth={2.5} fill="none" strokeLinecap="round">
            <path d="M176 70 q8 -8 14 2 M206 44 q8 -8 14 2 M234 66 q6 -6 12 2 M186 8 q6 -6 10 2" />
          </g>
          </g>
          {/* stray curls */}
          <path d="M150 30 q-14 -4 -16 10 q-2 10 8 10 M252 28 q14 -6 18 6 q2 10 -8 12" stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" />
          <rect x={176} y={86} width={48} height={8} rx={4} fill={accent} />
        </g>
      );
    case "hime":
      return (
        <g data-hair-back={style}>
          <path d="M102 170 Q96 80 200 76 Q304 80 298 170 L304 334 L96 334z" fill={c} />
          <Gloss d="M110 200 L110 326 M290 200 L290 326" />
        </g>
      );
    case "side_braid":
      return (
        <g data-hair-back={style}>
          <path d="M106 176 Q100 84 200 80 Q300 84 294 176 L296 250 Q270 262 250 252 L150 252 Q130 262 104 250z" fill={c} />
        </g>
      );
    case "low_chignon":
      return (
        <g data-hair-back={style}>
          <ellipse cx={276} cy={250} rx={32} ry={28} fill={c} />
          <path d="M254 236 q22 -12 44 4 M256 256 q20 -8 40 4" stroke="#000" strokeOpacity={0.2} strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <path d="M252 236 q24 -18 46 0" stroke="#FFFFFF" strokeOpacity={0.18} strokeWidth={3} fill="none" strokeLinecap="round" />
          <rect x={244} y={238} width={8} height={26} rx={3} fill={accent} />
        </g>
      );
    case "silver_bob":
      return (
        <g data-hair-back={style}>
          <path d="M106 176 Q100 84 200 80 Q300 84 294 176 L298 272 Q270 284 250 274 L150 274 Q130 284 102 272z" fill={c} />
        </g>
      );
    default:
      return null;
  }
}

/** Hair over the forehead and around the face. */
export function HairFront({ style, color: c, accent = "#F7F5F0" }: HairProps): ReactNode {
  switch (style) {
    /* ---------------------------------------------------------------- women */
    case "blunt_pony":
      return (
        <g data-hair={style}>
          <path d="M106 384 Q96 250 104 170 Q104 84 200 80 Q296 84 296 170 Q304 250 294 384 L274 384 Q270 300 274 232 Q276 200 270 178 Q200 186 130 178 Q124 200 126 232 Q130 300 126 384z" fill={c} />
          <Strands d="M150 150 L148 180 M174 148 L173 183 M200 146 L200 184 M226 148 L227 183 M250 150 L252 180" opacity={0.22} />
          <Strands d="M116 220 Q112 300 116 380 M284 220 Q288 300 284 380" opacity={0.16} />
          <HairShine />
        </g>
      );
    case "flip_bob":
      return (
        <g data-hair={style}>
          <path d="M100 286 Q92 236 100 180 Q100 86 200 80 Q300 86 300 180 Q308 236 300 286 Q312 298 320 286 Q322 312 298 314 Q272 314 270 290 Q276 240 272 192 Q266 148 236 126 Q204 152 152 152 Q132 168 128 200 Q124 246 130 290 Q128 314 102 314 Q78 312 80 286 Q88 298 100 286z" fill={c} />
          {/* deep side part sweeping across */}
          <Strands d="M236 92 Q232 110 236 126 M160 120 Q196 128 236 108 M130 230 Q124 260 132 288 M270 230 Q276 260 268 288" opacity={0.2} />
          <Gloss d="M150 140 Q190 124 230 104 M108 220 Q104 250 110 280" opacity={0.2} width={4} />
          {/* headband */}
          <path d="M112 172 Q116 98 200 94 Q284 98 288 172" stroke={accent} strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d="M118 176 Q122 108 200 104 Q278 108 282 176" stroke="#000" strokeOpacity={0.12} strokeWidth={3} fill="none" />
        </g>
      );
    case "half_up":
      return (
        <g data-hair={style}>
          {/* small twisted knot at the crown */}
          <ellipse cx={200} cy={80} rx={30} ry={16} fill={c} />
          <Strands d="M180 76 q20 10 40 0 M184 86 q16 6 32 0" opacity={0.22} />
          <path d="M106 404 Q98 260 106 172 Q104 86 200 82 Q296 86 294 172 Q302 260 292 404 L276 404 Q272 300 276 230 Q278 196 268 168 L262 182 L252 160 L240 184 L228 160 L216 182 L204 160 L190 184 L178 160 L164 182 L152 162 L140 180 L132 168 Q122 196 124 230 Q128 300 124 404z" fill={c} />
          <Strands d="M116 220 Q112 310 116 400 M284 220 Q288 310 284 400" opacity={0.16} />
          <rect x={186} y={88} width={28} height={7} rx={3.5} fill={accent} opacity={0.9} />
          <HairShine />
        </g>
      );
    case "wavy_half":
      return (
        <g data-hair={style}>
          <path d="M106 176 Q96 86 200 80 Q298 86 294 176 Q306 218 292 252 Q308 292 292 334 Q296 356 280 364 L270 352 Q284 324 272 290 Q286 252 272 214 Q276 196 268 178 Q252 132 206 120 Q170 146 142 194 Q128 214 128 240 Q116 270 128 302 Q118 330 130 350 L114 362 Q98 340 108 302 Q94 268 108 236 Q96 206 106 176z" fill={c} />
          <Strands d="M206 120 Q176 160 150 196 M118 240 Q108 270 118 300 M282 220 Q292 250 282 280 M284 300 Q292 320 282 344" opacity={0.2} />
          <Gloss d="M150 150 Q176 120 214 108 M112 252 Q106 276 114 296" opacity={0.2} width={4} />
          <circle cx={240} cy={96} r={11} fill={accent} />
          <path d="M232 92 q8 -6 16 0 M232 100 q8 6 16 0" stroke="#000" strokeOpacity={0.15} strokeWidth={2} fill="none" />
        </g>
      );
    case "curly_bun":
      return (
        <g data-hair={style}>
          <path d="M112 192 Q104 88 200 82 Q296 88 288 192 L278 192 Q278 182 270 176 Q200 186 130 176 Q122 182 122 192z" fill={c} />
          <Strands d="M154 150 L152 178 M178 148 L177 182 M202 146 L202 184 M226 148 L227 182 M250 150 L252 178" opacity={0.22} />
          {/* loose tendrils by the ears */}
          <path d="M124 176 Q110 222 122 262 Q130 286 120 306 M276 176 Q290 222 278 262 Q270 286 280 306" stroke={c} strokeWidth={5} fill="none" strokeLinecap="round" />
          <HairShine />
        </g>
      );
    case "hime":
      return (
        <g data-hair={style}>
          <path d="M104 334 L104 172 Q100 84 200 80 Q300 84 296 172 L296 334 L280 334 L280 262 L264 262 Q268 220 268 180 Q200 186 132 180 Q132 220 136 262 L120 262 L120 334z" fill={c} />
          <Strands d="M152 150 L152 182 M176 148 L176 184 M200 146 L200 185 M224 148 L224 184 M248 150 L248 182 M128 200 L128 258 M272 200 L272 258" opacity={0.2} />
          <Gloss d="M112 200 L112 326 M288 200 L288 326" opacity={0.14} />
          <HairShine />
        </g>
      );
    case "side_braid": {
      // braid over the near shoulder: overlapping lobes from the ear down to the chest
      const lobes = Array.from({ length: 10 }, (_, i) => ({ x: 116 + i * 3 + (i % 2 ? 5 : -5), y: 214 + i * 21 }));
      return (
        <g data-hair={style}>
          <path d="M108 206 Q98 88 200 82 Q300 88 292 196 L280 196 Q280 160 262 140 Q230 124 196 128 Q160 142 140 168 Q128 186 128 212 L130 226 L104 230z" fill={c} />
          <Strands d="M196 128 Q166 150 146 178 M224 92 Q218 110 220 126" opacity={0.2} />
          {lobes.map(({ x, y }, i) => (
            <g key={y}>
              <ellipse cx={x} cy={y} rx={17} ry={14} fill={c} transform={`rotate(${i % 2 ? -24 : 24} ${x} ${y})`} />
              <path d={`M${x - 10} ${y - 4} q10 8 20 0`} stroke="#000" strokeOpacity={0.22} strokeWidth={2} fill="none" />
            </g>
          ))}
          <rect x={136} y={420} width={20} height={9} rx={4} fill={accent} transform="rotate(8 146 424)" />
          <path d="M140 428 q-4 18 -2 26 M148 428 q2 16 6 24 M144 428 v26" stroke={c} strokeWidth={5} strokeLinecap="round" />
          <HairShine />
        </g>
      );
    }
    case "low_chignon":
      return (
        <g data-hair={style}>
          <path d="M112 210 Q102 90 200 84 Q298 90 288 210 Q290 232 270 244 L264 236 Q278 220 276 200 Q276 168 262 146 Q236 124 200 118 Q164 124 138 146 Q124 168 124 200 Q124 214 128 226 L118 230 Q110 222 112 210z" fill={c} />
          <path d="M200 86 V118" stroke="#FFFFFF" strokeOpacity={0.3} strokeWidth={3} fill="none" strokeLinecap="round" />
          <Gloss d="M190 96 Q150 110 130 160 M210 96 Q252 110 272 160" opacity={0.2} width={4} />
          <Strands d="M180 104 Q144 130 132 180 M220 104 Q256 130 270 180" opacity={0.16} />
        </g>
      );
    case "silver_bob":
      return (
        <g data-hair={style}>
          <path d="M104 272 L104 176 Q100 86 200 82 Q300 86 296 176 L296 272 Q284 280 272 270 Q278 222 272 180 Q262 136 222 120 Q190 142 150 146 Q130 160 128 190 Q126 232 132 270 Q118 282 104 272z" fill={c} />
          <path d="M222 86 Q218 104 222 120" stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" />
          <Gloss d="M150 132 Q186 124 218 100 M112 200 Q108 236 114 264 M288 200 Q292 236 286 264" opacity={0.28} width={4} />
          <HairShine opacity={0.3} />
        </g>
      );
    case "pixie":
      // soft cropped cut: rounded crown, a long fringe swept over one brow, feathered over the ears
      return (
        <g data-hair={style}>
          <path d="M112 234 Q100 182 110 140 Q120 84 200 80 Q282 84 290 140 Q298 182 288 230 L278 224 Q282 188 272 162 Q252 142 226 150 Q200 168 168 178 Q146 184 134 174 Q128 198 126 228z" fill={c} />
          <path d="M112 234 l4 16 l10 -22z M288 230 l-2 16 l-10 -20z M134 174 q-6 14 -4 24 l8 -22z" fill={c} />
          <Strands d="M262 112 Q222 134 172 168 M244 98 Q208 120 160 150 M118 180 Q114 204 118 226 M282 176 Q286 200 282 222" opacity={0.2} />
          <Gloss d="M230 104 Q196 122 164 146" opacity={0.22} width={4} />
          <HairShine opacity={0.18} />
        </g>
      );
    case "granny_perm": {
      const rim = [[116, 192], [112, 168], [118, 144], [130, 122], [150, 104], [174, 92], [200, 88], [226, 92], [250, 104], [270, 122], [282, 144], [288, 168], [284, 192]];
      const line = [[142, 138], [166, 126], [190, 120], [214, 120], [238, 126], [260, 138]];
      return (
        <g data-hair={style}>
          <path d="M116 200 Q104 94 200 88 Q296 94 284 200 L276 200 Q276 160 260 140 Q200 126 140 140 Q124 160 124 200z" fill={c} />
          {rim.map(([x, y]) => <circle key={`r${x}-${y}`} cx={x} cy={y} r={16} fill={c} />)}
          {line.map(([x, y]) => <circle key={`l${x}`} cx={x} cy={y} r={13} fill={c} />)}
          <g stroke="#000" strokeOpacity={0.18} strokeWidth={2} fill="none" strokeLinecap="round">
            {[...rim, ...line].map(([x, y]) => <path key={`c${x}-${y}`} d={`M${x - 6} ${y + 2} q6 -8 12 0`} />)}
          </g>
          <g stroke="#FFFFFF" strokeOpacity={0.3} strokeWidth={2.5} fill="none" strokeLinecap="round">
            <path d="M160 100 q6 -6 12 0 M196 92 q6 -6 12 0 M232 98 q6 -6 12 0 M130 128 q6 -6 12 0" />
          </g>
        </g>
      );
    }
    /* ------------------------------------------------------------------ men */
    case "quiff":
      return (
        <g data-hair={style}>
          <path d="M120 196 L118 160 Q110 102 140 86 Q150 52 200 44 Q254 40 270 68 Q258 66 250 74 Q288 92 284 160 L282 196 L272 196 Q272 162 264 142 Q230 128 200 132 Q160 130 134 144 Q128 162 128 196z" fill={c} />
          <Strands d="M148 86 Q176 64 214 58 M160 104 Q196 84 240 82 M140 130 Q176 116 220 116" opacity={0.2} />
          <Gloss d="M156 76 Q190 54 232 54" opacity={0.24} width={5} />
        </g>
      );
    case "side_part":
      return (
        <g data-hair={style}>
          <path d="M120 192 L118 160 Q112 90 200 82 Q290 86 284 160 L282 192 L272 192 Q272 156 262 134 Q226 120 168 126 Q150 128 140 136 Q130 152 128 192z" fill={c} />
          <path d="M158 86 Q150 108 152 128" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={3} fill="none" strokeLinecap="round" />
          <Strands d="M166 96 Q214 92 262 116 M164 112 Q214 104 266 130 M136 108 Q128 124 126 150" opacity={0.18} />
          <HairShine opacity={0.16} />
        </g>
      );
    case "textured_crop":
      return (
        <g data-hair={style}>
          <path d="M120 186 L118 158 Q112 94 200 88 Q288 92 282 158 L282 186 L272 186 Q272 162 268 150 L258 160 L250 146 L236 158 L226 144 L212 156 L200 142 L188 156 L176 144 L164 158 L152 146 L142 158 L134 150 Q128 166 128 186z" fill={c} />
          <path d="M140 100 l6 -16 l10 12 l8 -18 l12 14 l8 -16 l12 14 l10 -16 l10 14 l10 -10 l8 16z" fill={c} />
          <Strands d="M160 110 l-4 22 M186 104 l-2 26 M214 104 l2 26 M240 110 l4 22" opacity={0.2} />
          <HairShine opacity={0.14} />
        </g>
      );
    case "swept_fringe":
      return (
        <g data-hair={style}>
          <path d="M120 192 L118 156 Q110 88 200 82 Q290 86 286 156 L284 192 L274 192 Q276 172 270 160 Q250 150 228 158 Q198 170 166 178 Q140 184 126 170 Q128 182 128 192z" fill={c} />
          <Strands d="M250 100 Q210 130 150 168 M268 124 Q230 146 180 172 M230 92 Q190 120 140 150" opacity={0.2} />
          <Gloss d="M236 100 Q200 124 160 150" opacity={0.22} width={4} />
        </g>
      );
    case "curtain":
      return (
        <g data-hair={style}>
          <path d="M116 208 Q104 90 200 84 Q296 90 284 208 L272 208 Q274 172 262 150 Q238 132 206 116 L200 108 L194 116 Q162 132 138 150 Q126 172 128 208z" fill={c} />
          <Strands d="M200 90 L200 106 M150 110 Q132 130 124 170 M250 110 Q268 130 276 170" opacity={0.22} />
          <Gloss d="M180 96 Q150 112 132 140 M220 96 Q250 112 268 140" opacity={0.2} width={4} />
        </g>
      );
    case "tousled":
      return (
        <g data-hair={style}>
          <path d="M120 190 L116 156 Q104 100 130 82 Q138 60 168 62 Q186 42 214 52 Q242 42 258 64 Q292 74 286 128 Q290 156 282 190 L272 190 Q272 162 262 146 L250 156 L240 138 L224 152 L212 134 L196 152 L182 136 L168 154 L154 140 L142 158 Q130 160 128 190z" fill={c} />
          <path d="M150 70 q-10 -12 -2 -22 M216 52 q6 -14 20 -14 M262 68 q14 -6 18 -18" stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />
          <Strands d="M146 96 q16 -10 30 0 M190 80 q16 -10 30 0 M232 92 q16 -10 30 0 M164 118 q18 -8 34 2" opacity={0.2} />
          <HairShine opacity={0.14} />
        </g>
      );
    case "grey_crew":
      return (
        <g data-hair={style}>
          <path d="M120 184 L120 132 Q122 98 150 92 L250 92 Q278 98 280 132 L280 184 L272 184 Q272 152 266 140 L134 140 Q128 152 128 184z" fill={c} />
          <Strands d="M150 98 v14 M170 96 v16 M190 96 v16 M210 96 v16 M230 96 v16 M250 98 v14" opacity={0.18} width={2} />
          <path d="M150 96 H250" stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case "receding":
      return (
        <g data-hair={style}>
          <path d="M118 196 L116 150 Q112 92 200 84 Q288 92 284 150 L282 196 L274 196 Q274 160 264 134 Q246 128 236 114 Q218 122 200 122 Q182 122 164 114 Q154 128 136 134 Q126 160 126 196z" fill={c} />
          <Strands d="M176 112 Q190 96 212 90 M200 118 Q220 100 246 98 M154 120 Q166 104 186 98" opacity={0.2} />
          <Gloss d="M180 100 Q210 88 240 96" opacity={0.24} width={4} />
        </g>
      );
    case "comb_over":
      return (
        <g data-hair={style}>
          <path d="M118 204 Q110 160 126 128 Q132 166 134 204z M282 204 Q290 160 274 128 Q268 166 266 204z" fill={c} />
          <g stroke={c} strokeWidth={4} fill="none" strokeLinecap="round">
            <path d="M126 152 Q186 114 270 140 M128 162 Q190 126 274 152 M134 142 Q182 108 256 124" />
          </g>
          <ellipse cx={180} cy={118} rx={24} ry={7} fill="#FFFFFF" opacity={0.22} />
        </g>
      );
    default:
      return null;
  }
}
