/*
 * The whole vivid prop catalogue: the first set (VividPropPrimitives.tsx) plus the everyday things
 * that fill the remaining story scenes (signs, bins, cones, posters, gadgets, kitchenware…), drawn in
 * the same language: one #37343A ink contour (2) with 1.25 interior detail, a warm base fill, a
 * shadow crescent on the lower / right side, a cream glaze arc on glossy surfaces, short 中文 labels,
 * no white sticker border. Each is drawn around its base (x -w/2…w/2, y -h…0).
 */
import type { ReactNode } from "react";
import { BASE_ART, Board, Bottle, Carton, D, darker, Glaze, INK, Jar, Lbl, O, Paper, SauceTub, Shade, art, type VividArt } from "./VividPropPrimitives";

const CREAM = "#FFFDF4";
const RED = "#D9473A";
const STEEL = "#C9CED6";
/** A soft highlight on dough and pastry. */
const GLAZE_SOFT = "#FFFFFF";

/** A hanging calligraphy scroll with one or two big characters. */
const scroll = (t: string, w = 64, h = 120) =>
  art(w + 8, h + 10, () => (
    <g>
      <path d={`M0 ${-h - 10} L${-w * 0.3} ${-h} M0 ${-h - 10} L${w * 0.3} ${-h}`} {...D} fill="none" />
      <rect x={-w / 2 - 4} y={-h} width={w + 8} height={7} rx={3} fill="#8A5A2E" {...O} />
      <rect x={-w / 2} y={-h + 6} width={w} height={h - 14} fill="#F6EBD2" {...O} />
      <Shade of="#F6EBD2" amt={0.08} d={`M${w / 2 - 8} ${-h + 7} H${w / 2 - 1} V-9 H${w / 2 - 8}Z`} />
      {[...t].map((c, i) => (
        <Lbl key={i} y={-h + 46 + i * 40} t={c} s={34} fill="#2B2125" w={900} />
      ))}
      <rect x={w * 0.12} y={-30} width={11} height={11} fill="none" stroke={RED} strokeWidth={1.6} />
      <rect x={-w / 2 - 4} y={-9} width={w + 8} height={9} rx={4} fill="#8A5A2E" {...O} />
    </g>
  ));

/** A framed poster / notice on a wall: title band and a simple picture. */
const poster = (w: number, h: number, title: string, band: string, pic: (w: number, h: number) => ReactNode, s = 13) =>
  art(w, h, () => (
    <g>
      <Board w={w} h={h} fill={CREAM} frame={darker(band, 0.25)}>
        <rect x={-w / 2 + 4} y={-h + 4} width={w - 8} height={s + 8} fill={band} />
        <Lbl y={-h + s + 7} t={title} s={s} fill="#FFFFFF" />
        {pic(w, h)}
      </Board>
    </g>
  ));

/** A swing-lid bin, recyclable blue or kitchen green, with its label. */
const bin = (fill: string, label: string) =>
  art(42, 62, () => (
    <g>
      <path d="M-17 -52 L-14 0 H14 L17 -52Z" fill={fill} {...O} />
      <Shade of={fill} d="M6 -52 H17 L14 0 H5Z" />
      <rect x={-20} y={-62} width={40} height={11} rx={3} fill={darker(fill, 0.2)} {...O} />
      <rect x={-8} y={-59} width={16} height={4} rx={2} fill={INK} opacity={0.7} />
      <rect x={-11} y={-36} width={22} height={13} rx={2} fill={CREAM} {...D} />
      <Lbl y={-26.5} t={label} s={label.length > 3 ? 4.8 : 6} fill={darker(fill, 0.35)} />
      <Glaze d="M-12 -46 V-12" w={2} />
    </g>
  ));

export const MORE_ART = {
  /* ---- signs, walls, posters ---- */
  open_sign: art(92, 62, () => (
    <g>
      <path d="M-28 -62 L0 -74 L28 -62" {...D} fill="none" />
      <rect x={-46} y={-62} width={92} height={62} rx={8} fill="#2F6DB0" {...O} />
      <rect x={-40} y={-56} width={80} height={50} rx={5} fill="#3F86CF" {...D} />
      <Lbl y={-24} t="营业中" s={20} fill="#FFF3B0" w={900} ls={2} />
      <Lbl y={-11} t="OPEN" s={8} fill="#FFFFFF" ls={2} />
      <Glaze d="M-36 -50 h22" />
    </g>
  )),
  calendar: art(70, 86, () => (
    <g>
      <circle cx={0} cy={-90} r={2.5} fill={INK} />
      <rect x={-35} y={-86} width={70} height={86} rx={3} fill={CREAM} {...O} />
      <rect x={-35} y={-86} width={70} height={22} rx={3} fill={RED} {...O} />
      <Lbl y={-70} t="2026 · 9月" s={9} fill="#FFFFFF" />
      {Array.from({ length: 20 }, (_, i) => (
        <rect key={i} x={-28 + (i % 5) * 12} y={-58 + Math.floor(i / 5) * 13} width={8} height={8} rx={1} fill={i === 7 ? RED : "#E7DDCB"} />
      ))}
      <Shade of={CREAM} amt={0.06} d="M22 -64 H35 V0 H22Z" />
    </g>
  )),
  license: poster(100, 80, "营业执照", "#B8392E", (w, h) => (
    <g>
      {[0.42, 0.56, 0.7].map((t) => <path key={t} d={`M${-w * 0.32} ${-h + h * t} H${w * 0.12}`} {...D} strokeOpacity={0.5} />)}
      <circle cx={w * 0.26} cy={-h * 0.32} r={10} fill="none" stroke={RED} strokeWidth={1.8} />
      <path d={`M${w * 0.26 - 4} ${-h * 0.32} l3 3 l6 -6`} stroke={RED} strokeWidth={1.6} fill="none" />
    </g>
  ), 11),
  scroll_justice: scroll("公正"),
  scroll_tea: scroll("品茶"),
  buddha_poster: poster(110, 120, "乐山大佛", "#4E7F5A", (w, h) => (
    <g>
      <path d={`M${-w * 0.36} -10 V${-h * 0.62} Q${-w * 0.36} ${-h * 0.8} ${-w * 0.18} ${-h * 0.8} H${w * 0.2} Q${w * 0.36} ${-h * 0.8} ${w * 0.36} ${-h * 0.62} V-10Z`} fill="#B7A48A" {...D} />
      <circle cx={0} cy={-h * 0.56} r={16} fill="#D9C3A0" {...D} />
      <path d={`M-10 ${-h * 0.66} q10 -10 20 0`} fill="#5C4A3A" />
      <path d={`M-6 ${-h * 0.55} h4 M2 ${-h * 0.55} h4 M-3 ${-h * 0.49} q3 2 6 0`} {...D} fill="none" />
      <path d={`M${-w * 0.2} -10 Q0 ${-h * 0.38} ${w * 0.2} -10`} fill="#C9B593" {...D} />
      <path d={`M${-w * 0.44} -10 H${w * 0.44}`} stroke="#4E9BB0" strokeWidth={6} />
    </g>
  )),
  dino_poster: poster(110, 96, "自贡恐龙", "#3E7A4E", (w, h) => (
    <g>
      <path d={`M${-w * 0.36} -14 Q${-w * 0.22} ${-h * 0.4} 0 ${-h * 0.36} Q${w * 0.12} ${-h * 0.66} ${w * 0.26} ${-h * 0.62} Q${w * 0.34} ${-h * 0.6} ${w * 0.28} ${-h * 0.5} Q${w * 0.14} ${-h * 0.46} ${w * 0.12} ${-h * 0.34} L${w * 0.16} -14 H${w * 0.06} L0 ${-h * 0.24} L${-w * 0.12} -14 H${-w * 0.2} L${-w * 0.2} ${-h * 0.3}Z`} fill="#6FB07A" {...D} />
      <circle cx={w * 0.25} cy={-h * 0.57} r={1.8} fill={INK} />
    </g>
  )),
  old_map: poster(130, 104, "老成都地图", "#8A5A2E", (w, h) => (
    <g>
      <rect x={-w * 0.4} y={-h + 28} width={w * 0.8} height={h - 40} fill="#EEDDB5" {...D} />
      <path d={`M${-w * 0.36} ${-h * 0.32} Q${-w * 0.1} ${-h * 0.5} ${w * 0.1} ${-h * 0.36} T${w * 0.38} ${-h * 0.44}`} stroke="#4E9BB0" strokeWidth={3} fill="none" />
      <rect x={-w * 0.14} y={-h * 0.66} width={w * 0.26} height={h * 0.22} fill="none" stroke="#8E2A1E" strokeWidth={1.6} />
      {[-0.26, 0.24].map((t) => <circle key={t} cx={w * t} cy={-h * 0.24} r={3} fill={RED} />)}
    </g>
  ), 11),
  storyboard: art(100, 110, () => (
    <g>
      <rect x={-50} y={-110} width={100} height={110} rx={4} fill="#C99C68" {...O} />
      <rect x={-45} y={-105} width={90} height={100} rx={2} fill="#D9B07E" {...D} />
      <Lbl y={-92} t="分镜" s={10} fill="#5A3A1E" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = -38 + (i % 3) * 26;
        const y = -82 + Math.floor(i / 3) * 38;
        const c = ["#FFE680", "#FFB8C2", "#BDE3F0"][i % 3];
        return (
          <g key={i} transform={`rotate(${(i % 2 ? 3 : -3)} ${x + 11} ${y + 14})`}>
            <rect x={x} y={y} width={22} height={28} fill={c} {...D} />
            <path d={`M${x + 4} ${y + 8} h14 M${x + 4} ${y + 14} h10`} {...D} strokeOpacity={0.5} />
            <circle cx={x + 11} cy={y + 1} r={2} fill={RED} />
          </g>
        );
      })}
    </g>
  )),
  sale_poster: poster(140, 92, "限时促销", RED, (w, h) => (
    <g>
      <Lbl y={-h * 0.44} t="满100减20" s={17} fill={RED} w={900} />
      <Lbl y={-h * 0.18} t="家居好物 · 本周特价" s={8} fill={INK} />
    </g>
  ), 12),
  cork_board: art(124, 86, () => (
    <g>
      <rect x={-62} y={-86} width={124} height={86} rx={4} fill="#8A5A2E" {...O} />
      <rect x={-57} y={-81} width={114} height={76} rx={2} fill="#C9935C" {...D} />
      <Lbl y={-68} t="社团活动" s={10} fill="#4A2E18" />
      {[
        [-46, -60, "#FFFDF4", "篮球"],
        [-14, -58, "#FFE680", "吉他"],
        [18, -60, "#BDE3F0", "摄影"],
      ].map(([x, y, c, t]) => (
        <g key={t as string} transform={`rotate(${x === -14 ? 4 : -3} ${(x as number) + 14} ${(y as number) + 18})`}>
          <rect x={x as number} y={y as number} width={28} height={36} fill={c as string} {...D} />
          <Lbl x={(x as number) + 14} y={(y as number) + 14} t={t as string} s={7} />
          <path d={`M${(x as number) + 5} ${(y as number) + 22} h18 M${(x as number) + 5} ${(y as number) + 28} h12`} {...D} strokeOpacity={0.45} />
          <circle cx={(x as number) + 14} cy={(y as number) + 1} r={2.2} fill={RED} />
        </g>
      ))}
    </g>
  )),
  floor_sign: art(70, 56, () => (
    <g>
      <rect x={-35} y={-56} width={70} height={56} rx={6} fill="#2F7A5A" {...O} />
      <rect x={-30} y={-51} width={60} height={46} rx={3} fill="none" stroke="#FFFFFF" strokeWidth={1.5} />
      <Lbl y={-20} t="3楼" s={22} fill="#FFFFFF" w={900} />
      <Lbl y={-10} t="301–306" s={6} fill="#D9F2E4" />
      <Glaze d="M-26 -46 h16" w={2} />
    </g>
  )),
  tv_screen: art(150, 92, () => (
    <g>
      <rect x={-75} y={-92} width={150} height={86} rx={5} fill="#2E2B33" {...O} />
      <rect x={-69} y={-86} width={138} height={74} rx={2} fill="#7CC4E0" />
      <path d="M-69 -30 Q-30 -54 0 -40 T69 -48 V-12 H-69Z" fill="#4E9BB0" />
      <path d="M-20 -62 l14 8 l-14 8Z" fill="#FFFFFF" />
      <Lbl y={-74} t="品牌宣传片" s={9} fill="#FFFFFF" />
      <rect x={-30} y={-6} width={60} height={6} rx={2} fill="#4A4650" {...D} />
      <Glaze d="M-62 -80 l30 -0" w={2} />
    </g>
  )),
  air_con: art(170, 56, () => (
    <g>
      <rect x={-85} y={-56} width={170} height={50} rx={14} fill="#F4F4F0" {...O} />
      <Shade of="#F4F4F0" amt={0.1} d="M-80 -18 H80 Q84 -8 72 -6 H-72 Q-84 -8 -80 -18Z" />
      <path d="M-70 -16 H70" {...D} />
      <rect x={46} y={-46} width={24} height={9} rx={2} fill="#2E2B33" />
      <Lbl x={58} y={-39.5} t="26°" s={7} fill="#7CE0A0" />
      <Lbl x={-50} y={-36} t="空调" s={9} fill="#9A98A0" />
      <path d="M-60 -2 q4 6 0 12 M-30 -2 q4 6 0 12 M0 -2 q4 6 0 12" stroke="#BDE3F0" strokeWidth={2} fill="none" strokeLinecap="round" />
      <Glaze d="M-72 -48 h40" />
    </g>
  )),
  lantern_cai: art(70, 96, () => (
    <g>
      <path d="M0 -96 V-86" {...O} />
      <rect x={-14} y={-86} width={28} height={8} rx={2} fill="#C99A3B" {...O} />
      <path d="M-32 -50 Q-32 -78 0 -78 Q32 -78 32 -50 Q32 -22 0 -22 Q-32 -22 -32 -50Z" fill="#F2B33D" {...O} />
      <path d="M-14 -76 Q-20 -50 -14 -24 M14 -76 Q20 -50 14 -24 M0 -78 V-22" {...D} fill="none" strokeOpacity={0.6} />
      <Shade of="#F2B33D" d="M14 -74 Q32 -64 30 -46 Q28 -28 14 -25 Q22 -50 14 -74Z" />
      <path d="M-20 -58 q6 -8 14 -2 q8 6 16 -4" stroke={RED} strokeWidth={2.4} fill="none" />
      <circle cx={-8} cy={-44} r={4} fill={RED} />
      <rect x={-10} y={-22} width={20} height={7} rx={2} fill="#C99A3B" {...O} />
      {[-6, 0, 6].map((x) => <path key={x} d={`M${x} -15 V0`} stroke={RED} strokeWidth={2} />)}
      <Glaze d="M-24 -62 Q-26 -50 -22 -38" />
    </g>
  )),
  bamboo_basket: art(78, 70, () => (
    <g>
      <path d="M0 -70 V-58 M-24 -36 Q0 -74 24 -36" {...O} fill="none" />
      <path d="M-38 -36 Q-36 0 0 0 Q36 0 38 -36Z" fill="#D9B276" {...O} />
      {[-24, -12, 0, 12, 24].map((x) => <path key={x} d={`M${x} -34 Q${x * 0.9} -14 ${x * 0.7} -3`} {...D} strokeOpacity={0.45} fill="none" />)}
      <path d="M-34 -20 Q0 -10 34 -20" {...D} strokeOpacity={0.45} fill="none" />
      <Shade of="#D9B276" d="M16 -34 H38 Q37 -6 14 -2 Q26 -16 16 -34Z" />
      <ellipse cx={0} cy={-36} rx={38} ry={8} fill="#C99C58" {...O} />
      {[-18, -4, 12].map((x, i) => <circle key={x} cx={x} cy={-40 - (i % 2) * 3} r={8} fill={["#E85A3C", "#7FB24A", "#F2C14E"][i]} {...D} />)}
    </g>
  )),
  utensil_rack: art(110, 84, () => (
    <g>
      <rect x={-55} y={-84} width={110} height={10} rx={4} fill="#9AA3AE" {...O} />
      {[-40, -14, 12, 38].map((x, i) => (
        <g key={x}>
          <path d={`M${x} -76 V-70`} {...D} />
          <path d={`M${x} -70 V${i === 1 ? -28 : -24}`} stroke="#8F5A2E" strokeWidth={5} strokeLinecap="round" />
          {i === 0 && <ellipse cx={x} cy={-16} rx={11} ry={8} fill={STEEL} {...O} />}
          {i === 1 && <path d={`M${x - 12} -28 H${x + 12} L${x + 9} -4 H${x - 9}Z`} fill={STEEL} {...O} />}
          {i === 2 && <path d={`M${x - 8} -24 h16 v14 q-8 6 -16 0Z`} fill={STEEL} {...O} />}
          {i === 3 && <g>{[-6, 0, 6].map((d) => <path key={d} d={`M${x + d} -24 V-4`} {...O} />)}<path d={`M${x - 7} -24 h14`} {...O} /></g>}
        </g>
      ))}
      <Glaze d="M-48 -80 h30" w={1.8} />
    </g>
  )),
  wall_clock_big: art(60, 60, () => (
    <g>
      <circle cx={0} cy={-30} r={29} fill="#FFFDF8" {...O} />
      <circle cx={0} cy={-30} r={24} fill="none" {...D} strokeOpacity={0.4} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <path key={i} d={`M${Math.sin(a) * 20} ${-30 - Math.cos(a) * 20} L${Math.sin(a) * 23} ${-30 - Math.cos(a) * 23}`} {...D} />;
      })}
      <path d="M0 -30 V-46 M0 -30 L11 -24" {...O} />
      <circle cx={0} cy={-30} r={2.4} fill={RED} />
      <Glaze d="M-20 -46 Q-12 -54 -2 -55" />
    </g>
  )),
  key_hooks: art(90, 64, () => (
    <g>
      <rect x={-45} y={-64} width={90} height={18} rx={4} fill="#8A5A2E" {...O} />
      <Lbl y={-51} t="待认领钥匙" s={8} fill="#FFF3D6" />
      {[-30, -10, 10, 30].map((x, i) => (
        <g key={x}>
          <path d={`M${x} -46 v5`} {...O} />
          <circle cx={x} cy={-35} r={6} fill="none" stroke={["#C9A23C", "#9AA3AE", "#C9A23C", "#D9473A"][i]} strokeWidth={2.4} />
          <path d={`M${x} -29 v20 m0 -6 h4 m-4 -6 h3`} stroke={["#C9A23C", "#9AA3AE", "#C9A23C", "#9AA3AE"][i]} strokeWidth={3} strokeLinecap="round" />
          <rect x={x - 5} y={-10} width={10} height={9} rx={1.5} fill={CREAM} {...D} />
        </g>
      ))}
    </g>
  )),

  /* ---- floor things ---- */
  umbrella_stand: art(40, 76, () => (
    <g>
      <path d="M-8 -48 Q-20 -76 -4 -74 M6 -48 Q16 -80 22 -66" stroke="#2F6DB0" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-14 -56 L-10 -48 M14 -58 L8 -48" {...O} />
      <path d="M-18 -50 L-15 0 H15 L18 -50Z" fill="#8E9AA6" {...O} />
      <Shade of="#8E9AA6" d="M6 -50 H18 L15 0 H5Z" />
      <ellipse cx={0} cy={-50} rx={18} ry={4.5} fill="#5E6A76" {...O} />
      <Lbl y={-22} t="雨伞" s={8} fill="#FFFFFF" />
      <Glaze d="M-12 -44 V-8" w={2} />
    </g>
  )),
  trash_bin: bin("#3F86CF", "可回收"),
  trash_bin_green: bin("#4E9B5E", "厨余垃圾"),
  hydrant: art(40, 60, () => (
    <g>
      <rect x={-16} y={-8} width={32} height={8} rx={2} fill="#B8392E" {...O} />
      <path d="M-12 -8 V-44 Q-12 -56 0 -56 Q12 -56 12 -44 V-8Z" fill={RED} {...O} />
      <Shade of={RED} d="M4 -54 Q12 -52 12 -44 V-8 H4Z" />
      <rect x={-20} y={-38} width={40} height={10} rx={4} fill="#B8392E" {...O} />
      <circle cx={0} cy={-58} r={4} fill="#B8392E" {...O} />
      <Glaze d="M-7 -48 V-14" w={2} />
    </g>
  )),
  traffic_cone: art(44, 54, () => (
    <g>
      <rect x={-22} y={-6} width={44} height={6} rx={1.5} fill="#2E2B33" {...O} />
      <path d="M-15 -6 L-4 -54 H4 L15 -6Z" fill="#F07C2A" {...O} />
      <path d="M-11 -20 H11 L9 -30 H-9Z M-7 -38 H7 L5.6 -46 H-5.6Z" fill="#FFFFFF" />
      <Shade of="#F07C2A" d="M4 -54 L15 -6 H6Z" />
    </g>
  )),
  wet_floor_sign: art(46, 66, () => (
    <g>
      <path d="M-20 0 L-12 -64 H12 L20 0" fill="none" {...O} />
      <path d="M-18 -2 L-11 -62 H11 L18 -2Z" fill="#F7C531" {...O} />
      <path d="M0 -54 L11 -34 H-11Z" fill="none" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <path d="M0 -48 V-40 M0 -37 v0.5" {...O} />
      <Lbl y={-18} t="小心" s={8} />
      <Lbl y={-8} t="地滑" s={8} />
      <Shade of="#F7C531" d="M8 -62 H11 L18 -2 H12Z" />
    </g>
  )),
  rain_boots: art(56, 40, () => (
    <g>
      {[-13, 13].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-9 -40 H9 V-10 H14 Q18 -10 18 -4 V0 H-11 Q-11 -4 -9 -6Z" fill={i ? "#F2C14E" : "#E8B23A"} {...O} />
          <Shade of="#F2C14E" d="M3 -40 H9 V-10 H3Z" />
          <rect x={-10} y={-40} width={20} height={6} rx={1.5} fill="#2F6DB0" {...D} />
          <Glaze d="M-5 -30 V-12" w={1.8} />
        </g>
      ))}
    </g>
  )),
  luggage_cart: art(76, 76, () => (
    <g>
      <path d="M-30 -76 V-12 H32" {...O} fill="none" stroke="#7E8894" strokeWidth={4} />
      <path d="M-34 -76 H-24" {...O} />
      <Carton w={44} h={26} d={8} fill="#C9935C" />
      <g transform="translate(4 -26)">
        <rect x={-22} y={-26} width={40} height={26} rx={4} fill="#5B7FA6" {...O} />
        <path d="M-6 -26 v-6 h10 v6" {...O} fill="none" />
        <Shade of="#5B7FA6" d="M8 -26 H18 V-4 Q18 0 14 0 H8Z" />
      </g>
      {[-22, 24].map((x) => <circle key={x} cx={x} cy={-4} r={5} fill="#2E2B33" {...O} />)}
    </g>
  )),
  veg_crate: art(86, 52, () => (
    <g>
      {[-26, -6, 12, 28].map((x, i) => <circle key={x} cx={x} cy={-40 - (i % 2) * 4} r={11} fill={["#7FB24A", "#E85A3C", "#5C9E3E", "#F2A83D"][i]} {...O} />)}
      <path d="M-26 -50 q3 -6 6 -2 M12 -50 q2 -6 6 -3" stroke="#3E7A2E" strokeWidth={2} fill="none" />
      <rect x={-43} y={-36} width={86} height={36} rx={3} fill="#3F86CF" {...O} />
      {[-30, -14, 2, 18, 32].map((x) => <rect key={x} x={x - 4} y={-28} width={8} height={18} rx={2} fill={darker("#3F86CF", 0.25)} />)}
      <Shade of="#3F86CF" d="M26 -36 H43 V-3 Q43 0 40 0 H26Z" />
    </g>
  )),
  egg_basket: art(64, 40, () => (
    <g>
      {[-18, -6, 6, 18, -12, 0, 12].map((x, i) => <ellipse key={i} cx={x} cy={i < 4 ? -26 : -32} rx={7} ry={8.5} fill={i % 3 ? "#F6E7CF" : "#E9C9A0"} {...D} />)}
      <path d="M-30 -24 Q-28 0 0 0 Q28 0 30 -24Z" fill="#C99C58" {...O} />
      {[-16, 0, 16].map((x) => <path key={x} d={`M${x} -22 Q${x * 0.8} -10 ${x * 0.6} -2`} {...D} strokeOpacity={0.45} fill="none" />)}
      <Shade of="#C99C58" d="M12 -24 H30 Q28 -4 10 -1 Q20 -12 12 -24Z" />
      <rect x={-12} y={-16} width={24} height={9} rx={1.5} fill={CREAM} {...D} />
      <Lbl y={-9.5} t="土鸡蛋" s={6} fill="#8E2A1E" />
    </g>
  )),
  broom: art(46, 128, () => (
    <g>
      <path d="M8 -128 L-2 -40" stroke="#C99C58" strokeWidth={5} strokeLinecap="round" />
      <path d="M8 -128 L-2 -40" {...D} fill="none" />
      <path d="M-14 -44 H10 L20 0 H-22Z" fill="#E2B85C" {...O} />
      {[-12, -4, 4, 12].map((x) => <path key={x} d={`M${x * 0.6 - 1} -40 L${x * 1.4} -2`} {...D} strokeOpacity={0.5} />)}
      <rect x={-15} y={-48} width={26} height={8} rx={2} fill={RED} {...O} />
      <Shade of="#E2B85C" d="M6 -42 H10 L20 0 H12Z" />
    </g>
  )),
  backpack: art(52, 64, () => (
    <g>
      <path d="M-22 -48 Q-22 -64 0 -64 Q22 -64 22 -48 V-4 Q22 0 18 0 H-18 Q-22 0 -22 -4Z" fill="#E8735A" {...O} />
      <Shade of="#E8735A" d="M10 -60 Q22 -56 22 -48 V-4 Q22 0 18 0 H10Z" />
      <path d="M-14 -60 Q0 -74 14 -60" {...O} fill="none" />
      <rect x={-16} y={-30} width={32} height={22} rx={5} fill="#D25A44" {...O} />
      <path d="M-12 -22 H12" {...D} />
      <circle cx={0} cy={-46} r={4} fill="#FFE680" {...D} />
      <Glaze d="M-16 -50 Q-16 -58 -8 -60" />
    </g>
  )),
  slippers: art(60, 18, () => (
    <g>
      {[-15, 15].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <ellipse cx={0} cy={-6} rx={13} ry={6} fill="#F4A6B8" {...O} />
          <path d="M-9 -8 Q0 -20 9 -8" fill="#E8869C" {...O} />
          <circle cx={0} cy={-12} r={2.6} fill="#FFFDF4" {...D} />
        </g>
      ))}
    </g>
  )),
  extinguisher: art(34, 74, () => (
    <g>
      <path d="M-4 -70 H10 L16 -66" {...O} fill="none" />
      <path d="M8 -66 Q22 -54 16 -36" stroke="#2E2B33" strokeWidth={3} fill="none" strokeLinecap="round" />
      <rect x={-6} y={-70} width={10} height={8} rx={1.5} fill="#2E2B33" {...O} />
      <path d="M-13 -54 Q-13 -62 0 -62 Q13 -62 13 -54 V-3 Q13 0 10 0 H-10 Q-13 0 -13 -3Z" fill={RED} {...O} />
      <Shade of={RED} d="M5 -61 Q13 -58 13 -54 V-3 Q13 0 10 0 H5Z" />
      <rect x={-10} y={-42} width={20} height={20} rx={2} fill={CREAM} {...D} />
      <Lbl y={-34} t="灭火" s={7} fill={RED} />
      <Lbl y={-26} t="器" s={7} fill={RED} />
      <Glaze d="M-8 -52 V-8" w={2} />
    </g>
  )),
  file_box: art(72, 46, () => (
    <g>
      <Carton w={62} h={38} d={9} fill="#5B7FA6" label="案卷" s={8} />
    </g>
  )),
  lost_box: art(76, 52, () => <Carton w={64} h={44} d={11} fill="#D6A464" label="待认领" s={8} />),
  moving_box: art(96, 72, () => (
    <g>
      <g transform="translate(-14 0)"><Carton w={58} h={38} d={10} fill="#D6A464" label="厨房" s={7} /></g>
      <g transform="translate(14 0)"><Carton w={44} h={30} d={9} fill="#C99358" /></g>
      <g transform="translate(-8 -38)"><Carton w={46} h={28} d={9} fill="#DDB073" label="易碎" s={7} /></g>
    </g>
  )),
  vase: art(46, 96, () => (
    <g>
      {[-14, -2, 10].map((x, i) => (
        <g key={x}>
          <path d={`M${x * 0.3} -44 Q${x * 0.8} -66 ${x} -82`} stroke="#4E8B4A" strokeWidth={2.2} fill="none" />
          <circle cx={x} cy={-86} r={8} fill={["#F48A9A", "#FFE680", "#F4A6B8"][i]} {...D} />
          <circle cx={x} cy={-86} r={2.6} fill="#E85A3C" />
        </g>
      ))}
      <path d="M-10 -48 Q-22 -34 -16 -4 Q-15 0 -11 0 H11 Q15 0 16 -4 Q22 -34 10 -48Z" fill="#5BA3B5" {...O} />
      <Shade of="#5BA3B5" d="M6 -46 Q20 -32 15 -4 Q14 0 10 0 H6 Q14 -26 6 -46Z" />
      <path d="M-15 -24 Q0 -18 15 -24" stroke="#FFFDF4" strokeWidth={2.4} fill="none" />
      <ellipse cx={0} cy={-48} rx={10} ry={3} fill={darker("#5BA3B5", 0.2)} {...O} />
      <Glaze d="M-11 -38 Q-14 -24 -10 -10" />
    </g>
  )),
  flower_pot: art(70, 70, () => (
    <g>
      {[-22, -8, 8, 22, 0].map((x, i) => (
        <g key={i}>
          <path d={`M0 -34 Q${x * 0.6} -46 ${x} -54`} stroke="#4E8B4A" strokeWidth={2} fill="none" />
          <circle cx={x} cy={i === 4 ? -64 : -56} r={9} fill={["#F2667A", "#FFB547", "#F48A9A", "#FFE680", "#E8446A"][i]} {...D} />
          <circle cx={x} cy={i === 4 ? -64 : -56} r={3} fill="#FFF3D6" />
        </g>
      ))}
      <path d="M-24 -34 L-18 0 H18 L24 -34Z" fill="#C8693F" {...O} />
      <rect x={-27} y={-38} width={54} height={8} rx={2} fill="#B65B33" {...O} />
      <Shade of="#C8693F" d="M8 -30 H22 L18 0 H6Z" />
    </g>
  )),
  floor_lamp: art(52, 168, () => (
    <g>
      <ellipse cx={0} cy={-4} rx={18} ry={4} fill="#3A3640" {...O} />
      <path d="M0 -6 V-126" stroke="#3A3640" strokeWidth={3} />
      <path d="M-24 -126 L-16 -166 H16 L24 -126Z" fill="#F6E1B8" {...O} />
      <Shade of="#F6E1B8" d="M8 -166 H16 L24 -126 H12Z" />
      <path d="M-20 -126 H20" {...D} />
      <ellipse cx={0} cy={-122} rx={20} ry={5} fill="#FFE9A8" opacity={0.6} />
    </g>
  )),
  standing_fan: art(64, 132, () => (
    <g>
      <ellipse cx={0} cy={-4} rx={24} ry={5} fill="#F4F4F0" {...O} />
      <path d="M0 -6 V-78" stroke="#E4E4DE" strokeWidth={6} />
      <path d="M0 -6 V-78" {...D} fill="none" />
      <circle cx={0} cy={-102} r={30} fill="#EAF4F7" {...O} />
      {[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a} 0 -102)`} d="M0 -102 Q12 -126 2 -128 Q-10 -122 0 -102Z" fill="#7CC4E0" {...D} />)}
      <circle cx={0} cy={-102} r={30} fill="none" {...D} strokeOpacity={0.5} strokeDasharray="2 4" />
      <circle cx={0} cy={-102} r={5} fill={STEEL} {...O} />
      <rect x={-10} y={-74} width={20} height={10} rx={2} fill={CREAM} {...D} />
      <Lbl y={-66.5} t="新款" s={6} fill={RED} />
    </g>
  )),
  water_dispenser: art(44, 110, () => (
    <g>
      <path d="M-12 -110 Q-14 -94 -10 -86 H10 Q14 -94 12 -110Z" fill="#9FD6EA" {...O} />
      <Glaze d="M-7 -106 V-92" w={2} />
      <rect x={-20} y={-86} width={40} height={86} rx={4} fill="#F4F4F0" {...O} />
      <Shade of="#F4F4F0" amt={0.1} d="M10 -86 H20 V-4 Q20 0 16 0 H10Z" />
      <rect x={-14} y={-66} width={28} height={22} rx={2} fill="#DCE6EA" {...D} />
      <rect x={-9} y={-66} width={5} height={7} fill={RED} {...D} />
      <rect x={4} y={-66} width={5} height={7} fill="#3F86CF" {...D} />
      <Lbl y={-22} t="饮水机" s={7} fill="#9A98A0" />
    </g>
  )),
  rollup_banner: art(76, 192, () => (
    <g>
      <rect x={-34} y={-10} width={68} height={10} rx={3} fill="#9AA3AE" {...O} />
      <rect x={-30} y={-190} width={60} height={180} fill={CREAM} {...O} />
      <rect x={-30} y={-190} width={60} height={36} fill={RED} {...O} />
      <Lbl y={-168} t="小巧安静" s={10} fill="#FFFFFF" />
      <circle cx={0} cy={-118} r={20} fill="#BDE3F0" {...D} />
      <path d="M-8 -118 q8 -14 16 0 q-8 14 -16 0z" fill="#7CC4E0" {...D} />
      <Lbl y={-80} t="家用电器" s={9} fill={INK} />
      <Lbl y={-64} t="OEM · ODM" s={7} fill="#6A6670" />
      <path d="M-20 -46 h40 M-20 -36 h30" {...D} strokeOpacity={0.45} />
      <Shade of={CREAM} amt={0.06} d="M20 -154 H30 V-10 H20Z" />
    </g>
  )),
  toolbox: art(78, 46, () => (
    <g>
      <path d="M-14 -40 V-48 H14 V-40" {...O} fill="none" strokeWidth={3} />
      <rect x={-38} y={-40} width={76} height={40} rx={4} fill={RED} {...O} />
      <Shade of={RED} d="M22 -40 H38 V-4 Q38 0 34 0 H22Z" />
      <path d="M-38 -26 H38" {...D} />
      <rect x={-6} y={-30} width={12} height={8} rx={1.5} fill={STEEL} {...D} />
      <Lbl y={-9} t="工具箱" s={8} fill="#FFFFFF" />
      <Glaze d="M-32 -36 h24" w={2} />
    </g>
  )),

  /* ---- counter / table things ---- */
  candy_jar: art(40, 50, () => (
    <g>
      <Jar w={38} h={46} fill="#EAF4F7" lid="#E85A3C" />
      {[-10, 0, 10, -5, 5].map((x, i) => <circle key={i} cx={x} cy={i < 3 ? -12 : -21} r={4.5} fill={["#F2667A", "#FFE680", "#7FB24A", "#7CC4E0", "#F2A83D"][i]} {...D} />)}
      <Lbl y={-30} t="糖果" s={7} fill="#8E2A1E" />
    </g>
  )),
  mint_jar: art(32, 40, () => (
    <g>
      <Jar w={30} h={38} fill="#DFF2E8" lid="#4E9B5E" />
      {[-7, 0, 7].map((x) => <circle key={x} cx={x} cy={-10} r={3.6} fill="#FFFFFF" {...D} />)}
      <Lbl y={-22} t="薄荷糖" s={6} fill="#2F6A3E" />
    </g>
  )),
  sanitizer: art(26, 56, () => (
    <g>
      <path d="M-2 -56 H10 V-52 H2" {...O} fill="none" />
      <rect x={-4} y={-52} width={8} height={8} fill="#FFFFFF" {...O} />
      <Bottle w={24} h={44} fill="#BDE3F0" cap="#FFFFFF" label="洗手液" s={5.6} />
    </g>
  )),
  water_bottle: art(18, 48, () => <Bottle w={17} h={46} fill="#CFEAF4" cap="#3F86CF" label="水" s={6} labelFill="#3F86CF" labelInk="#FFFFFF" />),
  teacup: art(34, 30, () => (
    <g>
      <ellipse cx={0} cy={-2} rx={16} ry={3} fill="#E7DCC6" {...O} />
      <path d="M-11 -24 Q-11 -4 0 -4 Q11 -4 11 -24Z" fill="#FBF6EC" {...O} />
      <path d="M-9 -16 Q0 -12 9 -16" stroke="#2F6DB0" strokeWidth={1.6} fill="none" />
      <ellipse cx={0} cy={-24} rx={11} ry={3} fill="#C9A05A" {...O} />
      <path d="M-4 -28 q-3 -6 0 -10 M3 -28 q3 -6 0 -10" stroke="#FFFFFF" strokeOpacity={0.8} strokeWidth={1.8} fill="none" className="story-steam" />
    </g>
  )),
  queue_slips: art(64, 26, () => (
    <g>
      <g transform="translate(4 0)"><Paper w={52} h={20} title="" tone="#FFE9B0" rot={5} /></g>
      <Paper w={52} h={20} title="排号单 A19" s={7} tone="#FFFDF4" rot={-3} />
    </g>
  )),
  flyers: art(64, 26, () => (
    <g>
      <g transform="translate(5 0)"><Paper w={50} h={20} title="" tone="#BDE3F0" rot={6} /></g>
      <Paper w={52} h={20} title="社团招新" s={8} tone="#FFE680" rot={-4} />
    </g>
  )),
  rolling_pin: art(96, 18, () => (
    <g>
      <rect x={-32} y={-16} width={64} height={14} rx={7} fill="#E2B85C" {...O} />
      <Shade of="#E2B85C" d="M-30 -6 H30 Q32 -3 28 -2 H-28Z" />
      {[-1, 1].map((d) => <rect key={d} x={d < 0 ? -46 : 32} y={-12} width={14} height={6} rx={3} fill="#C99C58" {...O} />)}
      <Glaze d="M-26 -13 h28" w={1.8} />
    </g>
  )),
  dough_board: art(76, 32, () => (
    <g>
      <path d="M-36 -10 L-28 -18 H36 L28 -10Z" fill="#D9B276" {...O} />
      <rect x={-36} y={-10} width={64} height={8} fill="#C49A5E" {...O} />
      <path d="M-14 -16 Q-16 -32 0 -32 Q16 -32 14 -16Z" fill="#FBF0DA" {...O} />
      <path d="M2 -28 q6 2 8 8" stroke={GLAZE_SOFT} strokeWidth={2} fill="none" />
      {[-22, 18, 24].map((x) => <circle key={x} cx={x} cy={-14} r={1.4} fill="#FFFFFF" />)}
    </g>
  )),
  calculator: art(38, 18, () => (
    <g>
      <path d="M-16 -16 H18 L16 0 H-18Z" fill="#3A3640" {...O} />
      <rect x={-12} y={-14} width={24} height={5} rx={1} fill="#BDE0B4" />
      {[-9, -3, 3, 9].map((x) => [-6, -2.5].map((y) => <rect key={`${x}${y}`} x={x - 2} y={y} width={4} height={2.4} rx={0.6} fill={x === 9 ? "#F07C2A" : "#E7E4EA"} />))}
    </g>
  )),
  playing_cards: art(34, 18, () => (
    <g>
      <rect x={-10} y={-18} width={20} height={14} rx={2} fill="#FFFFFF" {...O} transform="rotate(-12 0 -10)" />
      <rect x={-6} y={-16} width={20} height={14} rx={2} fill="#FFFFFF" {...O} transform="rotate(8 4 -8)" />
      <Lbl x={2} y={-7} t="♥A" s={7} fill={RED} />
      <rect x={-14} y={-6} width={22} height={6} rx={1.5} fill="#2F6DB0" {...O} />
    </g>
  )),
  board_game: art(60, 22, () => (
    <g>
      <path d="M-26 -12 L-20 -20 H30 L24 -12Z" fill="#F6EBD2" {...O} />
      <path d="M2 -19 L-6 -13 L10 -13Z" fill="none" stroke="#C9A05A" strokeWidth={1} />
      {[[-12, -16, RED], [0, -17, "#2F6DB0"], [10, -15, "#4E9B5E"], [18, -17, "#F2C14E"], [-4, -14, RED]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={2} fill={c as string} {...D} />)}
      <rect x={-26} y={-12} width={50} height={10} fill="#E85A3C" {...O} />
      <Lbl y={-4} t="跳棋" s={7} fill="#FFFFFF" />
    </g>
  )),
  stamp_pad: art(54, 30, () => (
    <g>
      <path d="M-24 -6 L-20 -12 H8 L4 -6Z" fill={RED} {...O} />
      <rect x={-24} y={-6} width={28} height={6} fill="#8E2A1E" {...O} />
      <rect x={12} y={-30} width={10} height={18} rx={4} fill="#8A5A2E" {...O} />
      <rect x={9} y={-12} width={16} height={10} rx={2} fill="#C0392B" {...O} />
      <Glaze d="M14 -27 V-16" w={1.6} />
    </g>
  )),
  walkie: art(22, 52, () => (
    <g>
      <path d="M4 -52 V-38" stroke="#2E2B33" strokeWidth={4} strokeLinecap="round" />
      <rect x={-10} y={-40} width={20} height={40} rx={4} fill="#2E2B33" {...O} />
      <rect x={-7} y={-34} width={14} height={9} rx={1.5} fill="#9FD6A8" />
      {[-20, -15, -10].map((y) => <path key={y} d={`M-6 ${y} h12`} stroke="#6A6670" strokeWidth={1.6} />)}
      <circle cx={-5} cy={-43} r={2} fill={RED} />
    </g>
  )),
  glasses: art(46, 16, () => (
    <g>
      <path d="M-20 -12 L-24 -6 M20 -12 L24 -6" {...O} fill="none" />
      {[-11, 11].map((x) => <ellipse key={x} cx={x} cy={-7} rx={9} ry={6} fill="#DDEFF6" fillOpacity={0.7} {...O} />)}
      <path d="M-2 -8 q2 -3 4 0" {...O} fill="none" />
      <Glaze d="M-16 -9 l4 -2" w={1.4} />
    </g>
  )),
  laptop: art(70, 46, () => (
    <g>
      <path d="M-26 -44 H26 L28 -10 H-28Z" fill="#3A3640" {...O} />
      <path d="M-22 -40 H22 L23.5 -13 H-23.5Z" fill="#7CC4E0" />
      <path d="M-16 -32 h20 M-16 -26 h28 M-16 -20 h14" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" />
      <path d="M-34 -10 H34 L30 0 H-30Z" fill={STEEL} {...O} />
      <Glaze d="M-20 -38 l10 -0" w={1.6} />
    </g>
  )),
  globe: art(50, 70, () => (
    <g>
      <ellipse cx={0} cy={-4} rx={16} ry={4} fill="#8A5A2E" {...O} />
      <path d="M0 -8 V-16" {...O} />
      <path d="M-20 -22 Q-26 -46 -4 -64" stroke="#C9A23C" strokeWidth={3} fill="none" />
      <circle cx={0} cy={-42} r={22} fill="#7CC4E0" {...O} />
      <path d="M-14 -54 q6 -4 12 2 q4 8 -2 12 q-8 -2 -10 -14z M4 -40 q8 -4 12 4 q-2 10 -10 10 q-4 -6 -2 -14z" fill="#7FB24A" {...D} />
      <Shade of="#7CC4E0" d="M10 -61 Q24 -48 18 -30 Q12 -22 4 -20 Q18 -40 10 -61Z" />
      <Glaze d="M-14 -52 Q-18 -42 -14 -34" />
    </g>
  )),
  service_bell: art(40, 28, () => (
    <g>
      <rect x={-18} y={-6} width={36} height={6} rx={2} fill="#3A3640" {...O} />
      <path d="M-14 -6 Q-14 -24 0 -24 Q14 -24 14 -6Z" fill="#E2C25C" {...O} />
      <Shade of="#E2C25C" d="M4 -23 Q14 -20 14 -6 H6Z" />
      <rect x={-2} y={-28} width={4} height={5} rx={1} fill="#3A3640" {...O} />
      <Glaze d="M-9 -12 Q-8 -18 -3 -20" w={2} />
    </g>
  )),
  multimeter: art(36, 52, () => (
    <g>
      <path d="M-14 -50 Q-26 -30 -16 -10 M14 -50 Q26 -24 18 -6" stroke={RED} strokeWidth={2} fill="none" />
      <rect x={-14} y={-50} width={28} height={50} rx={5} fill="#F2C14E" {...O} />
      <rect x={-10} y={-46} width={20} height={12} rx={1.5} fill="#BDE0B4" {...D} />
      <Lbl y={-37} t="1.5V" s={6} />
      <circle cx={0} cy={-20} r={7} fill="#3A3640" {...O} />
      <path d="M0 -20 l4 -4" stroke="#FFFFFF" strokeWidth={1.6} />
      <Shade of="#F2C14E" d="M6 -50 H14 V-4 Q14 0 10 0 H6Z" />
    </g>
  )),
  card_holder: art(40, 30, () => (
    <g>
      <rect x={-14} y={-24} width={28} height={16} rx={1} fill="#FFFFFF" {...D} transform="rotate(-6 0 -16)" />
      <Lbl y={-15} t="名片" s={6} fill="#2F6DB0" />
      <path d="M-18 -12 H18 L16 0 H-16Z" fill="#3A3640" {...O} />
      <Glaze d="M-12 -9 h10" w={1.4} />
    </g>
  )),
  magnifier: art(54, 22, () => (
    <g>
      <path d="M8 -10 L26 -4" stroke="#8A5A2E" strokeWidth={6} strokeLinecap="round" />
      <path d="M8 -10 L26 -4" {...D} fill="none" />
      <ellipse cx={-8} cy={-12} rx={16} ry={10} fill="#DDEFF6" fillOpacity={0.75} stroke="#C9A23C" strokeWidth={3} />
      <ellipse cx={-8} cy={-12} rx={16} ry={10} fill="none" {...D} />
      <Glaze d="M-18 -14 q2 -5 8 -6" w={1.8} />
    </g>
  )),
  thermos: art(30, 70, () => (
    <g>
      <rect x={-7} y={-70} width={14} height={10} rx={3} fill="#C9A05A" {...O} />
      <path d="M-12 -60 H12 V-4 Q12 0 8 0 H-8 Q-12 0 -12 -4Z" fill={RED} {...O} />
      <Shade of={RED} d="M4 -60 H12 V-4 Q12 0 8 0 H4Z" />
      {[-26, -38].map((y) => <path key={y} d={`M-12 ${y} H12`} stroke="#F2C14E" strokeWidth={1.8} />)}
      <circle cx={0} cy={-32} r={5} fill="#FFFFFF" {...D} />
      <Lbl y={-30} t="福" s={6} fill={RED} />
      <Glaze d="M-8 -54 V-10" w={2} />
    </g>
  )),
} satisfies Record<string, VividArt>;

export const VIVID_ART = { ...BASE_ART, ...MORE_ART };
export type VividArtId = keyof typeof VIVID_ART;

/** Draws a vivid prop by its catalogue id (sauce tubs take their tone and label from the hotspot). */
export function VividPropArt({ art: id, tub }: { art: VividArtId; tub?: { fill: string; label: string; topping: "seeds" | "garlic" | "leaves" | "beef" | "oil" } }) {
  if (id === "sauce_tub" && tub) return <SauceTub {...tub} />;
  return <>{VIVID_ART[id].draw()}</>;
}
