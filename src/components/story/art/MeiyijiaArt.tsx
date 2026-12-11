/*
 * 美宜佳 store art (vector, 1600×900, same frame as the restaurant scenes): bright fluorescent
 * convenience-store zones in red and white, shelf products in a 100×100 box, the shop assistant
 * (店员) in a red-and-white vest, and non-speaking customer silhouettes for rush hour.
 * Everything is drawn in code (no images); text on signs is plain SVG text.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { mouthLevel, useNpcVoice } from "@/lib/story/ttsEngine";
import { MeiyijiaBack, MeiyijiaMid } from "./MeiyijiaScenes";
import type { MeiyijiaZoneId } from "@/types/story";

export const VW = 1600;
export const VH = 900;

const RED = "#E1251B";
const RED_D = "#B81A12";
const WHITE = "#FFFFFF";
const INK = "#4A3428";
const ZH = "'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif";

/* ------------------------------------------------------------------ products (100×100 box) */

function Bottle({ body, cap, label, tall = 1, labelText }: { body: string; cap: string; label: string; tall?: number; labelText?: string }) {
  const top = 100 - 86 * tall;
  return (
    <g>
      <ellipse cx={50} cy={97} rx={20} ry={3} fill="rgba(0,0,0,0.15)" />
      <rect x={43} y={top} width={14} height={8} rx={2} fill={cap} />
      <path d={`M43 ${top + 8} q-11 8 -11 22 V93 q0 4 4 4 h28 q4 0 4 -4 V${top + 30} q0 -14 -11 -22z`} fill={body} />
      <rect x={32} y={top + 36} width={36} height={Math.max(14, 30 * tall)} fill={label} />
      {labelText && (
        <text x={50} y={top + 36 + Math.max(14, 30 * tall) / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={WHITE} fontFamily={ZH}>
          {labelText}
        </text>
      )}
      <rect x={36} y={top + 14} width={4} height={56 * tall} rx={2} fill="#FFFFFF" opacity={0.35} />
    </g>
  );
}

function Can({ color, band = WHITE, text }: { color: string; band?: string; text?: string }) {
  return (
    <g>
      <ellipse cx={50} cy={96} rx={18} ry={3} fill="rgba(0,0,0,0.15)" />
      <rect x={33} y={34} width={34} height={62} rx={5} fill={color} />
      <ellipse cx={50} cy={35} rx={17} ry={4} fill="#D9DEE2" />
      <path d="M33 58 q17 10 34 0 v10 q-17 10 -34 0z" fill={band} opacity={0.9} />
      {text && (
        <text x={50} y={86} textAnchor="middle" fontSize={11} fontWeight={700} fill={WHITE} fontFamily={ZH}>
          {text}
        </text>
      )}
      <rect x={37} y={40} width={4} height={50} rx={2} fill="#FFFFFF" opacity={0.3} />
    </g>
  );
}

function Bag({ color, accent, text, w = 56 }: { color: string; accent: string; text?: string; w?: number }) {
  const x = 50 - w / 2;
  return (
    <g>
      <ellipse cx={50} cy={96} rx={w / 2} ry={3} fill="rgba(0,0,0,0.15)" />
      <path d={`M${x} 24 h${w} l-3 6 l3 6 v54 l-3 3 h${-w + 6} l-3 -3 v-54 l3 -6z`} fill={color} />
      <path d={`M${x} 24 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6`} fill="none" stroke={accent} strokeWidth={2} />
      <ellipse cx={50} cy={62} rx={w / 3} ry={15} fill={accent} />
      {text && (
        <text x={50} y={66} textAnchor="middle" fontSize={11} fontWeight={800} fill={INK} fontFamily={ZH}>
          {text}
        </text>
      )}
    </g>
  );
}

function Box({ color, accent, text, w = 60, h = 52 }: { color: string; accent: string; text?: string; w?: number; h?: number }) {
  const x = 50 - w / 2;
  const y = 96 - h;
  return (
    <g>
      <ellipse cx={50} cy={97} rx={w / 2 + 2} ry={3} fill="rgba(0,0,0,0.15)" />
      <rect x={x} y={y} width={w} height={h} rx={3} fill={color} />
      <rect x={x} y={y + h * 0.55} width={w} height={h * 0.18} fill={accent} />
      {text && (
        <text x={50} y={y + h * 0.42} textAnchor="middle" fontSize={11} fontWeight={800} fill={WHITE} fontFamily={ZH}>
          {text}
        </text>
      )}
    </g>
  );
}

function Cup({ color, lid, text }: { color: string; lid: string; text?: string }) {
  return (
    <g>
      <ellipse cx={50} cy={96} rx={22} ry={3} fill="rgba(0,0,0,0.15)" />
      <path d="M26 40 h48 l-6 56 h-36z" fill={color} />
      <ellipse cx={50} cy={40} rx={25} ry={6} fill={lid} />
      <path d="M30 62 h40 l-1 12 h-38z" fill={WHITE} opacity={0.85} />
      {text && (
        <text x={50} y={72} textAnchor="middle" fontSize={10} fontWeight={800} fill={color} fontFamily={ZH}>
          {text}
        </text>
      )}
    </g>
  );
}

function Standee({ color, label, sub }: { color: string; label: string; sub?: string }) {
  return (
    <g>
      <path d="M30 96 l8 -10 h24 l8 10z" fill="#8C939A" />
      <rect x={22} y={10} width={56} height={78} rx={4} fill={color} />
      <rect x={30} y={24} width={40} height={40} fill={WHITE} />
      {[0, 1, 2, 3, 4].map((i) =>
        [0, 1, 2, 3, 4].map((j) => ((i * 7 + j * 3) % 4 === 0 || i === 0 || j === 0 || (i === 4 && j === 4) ? <rect key={`${i}${j}`} x={32 + i * 7.2} y={26 + j * 7.2} width={6} height={6} fill={INK} /> : null)),
      )}
      <text x={50} y={80} textAnchor="middle" fontSize={10} fontWeight={800} fill={WHITE} fontFamily={ZH}>
        {label}
      </text>
      {sub && (
        <text x={50} y={20} textAnchor="middle" fontSize={8} fontWeight={700} fill={WHITE} fontFamily={ZH}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Notice({ title, lines, color = RED }: { title: string; lines: string[]; color?: string }) {
  return (
    <g>
      <rect x={6} y={8} width={88} height={84} rx={3} fill={WHITE} stroke="#D7DCE0" strokeWidth={2} />
      <rect x={6} y={8} width={88} height={22} rx={3} fill={color} />
      <text x={50} y={24} textAnchor="middle" fontSize={13} fontWeight={800} fill={WHITE} fontFamily={ZH}>
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={i} x={50} y={46 + i * 16} textAnchor="middle" fontSize={11} fontWeight={600} fill={INK} fontFamily={ZH}>
          {l}
        </text>
      ))}
    </g>
  );
}

const PRODUCT: Record<string, () => ReactNode> = {
  water: () => <Bottle body="#CFEAFB" cap="#2B7BD0" label="#2B7BD0" labelText="水" />,
  big_water: () => <Bottle body="#CFEAFB" cap="#2B7BD0" label="#1F63AE" tall={1.05} labelText="1.5L" />,
  cola: () => <Can color="#C8102E" text="可乐" />,
  sprite: () => <Can color="#1E9E4A" band="#F2E14A" text="雪碧" />,
  juice: () => <Bottle body="#FFB03A" cap="#E2711D" label="#E2711D" labelText="果汁" />,
  green_tea: () => <Bottle body="#C9E7A8" cap="#3E8E3A" label="#3E8E3A" labelText="绿茶" />,
  ice_tea: () => <Bottle body="#C96A2B" cap="#E1251B" label="#E1251B" labelText="冰红茶" />,
  coffee: () => <Can color="#5B3A29" band="#D9B98A" text="咖啡" />,
  milk_tea: () => <Bottle body="#E9CFA9" cap="#8C5A3C" label="#8C5A3C" labelText="奶茶" />,
  milk: () => <Box color="#FFFFFF" accent="#2B7BD0" w={40} h={64} text="" />,
  yogurt: () => <Bottle body="#FFF3F6" cap="#E0567A" label="#E0567A" tall={0.8} labelText="酸奶" />,
  lemon_tea: () => <Box color="#F6CF2E" accent="#E1251B" w={40} h={66} text="柠檬茶" />,
  chips: () => <Bag color="#F7C531" accent="#FFE89A" text="薯片" />,
  chips_spicy: () => <Bag color="#D7282F" accent="#FFB199" text="麻辣" />,
  chips_big: () => <Bag color="#F7C531" accent="#FFE89A" text="大包" w={70} />,
  cookies: () => <Box color="#2F6FB5" accent="#F6CF2E" text="饼干" />,
  cookies_small: () => <Box color="#2F6FB5" accent="#F6CF2E" text="小包" w={44} h={38} />,
  chocolate: () => <Box color="#5B3A29" accent="#C9A227" text="巧克力" w={68} h={30} />,
  spicy_strip: () => <Bag color="#E1251B" accent="#FFDDCF" text="辣条" w={44} />,
  nuts: () => <Bag color="#A8743F" accent="#F4E2C4" text="坚果" w={46} />,
  gum: () => <Box color="#2FB3A3" accent="#FFFFFF" text="口香糖" w={54} h={26} />,
  bread: () => <Bag color="#F4E2C4" accent="#E0A458" text="面包" />,
  candy: () => <Bag color="#E45AA0" accent="#FFE0F0" text="糖果" w={48} />,
  seeds: () => <Bag color="#3A3A3A" accent="#F7C531" text="瓜子" w={50} />,
  noodles: () => <Cup color="#C23B22" lid="#F2C14E" text="红烧" />,
  noodles_spicy: () => <Cup color="#9E1B17" lid="#E1251B" text="香辣" />,
  self_heat: () => <Box color="#D7282F" accent="#F6CF2E" text="自热" w={70} h={42} />,
  sausage: () => (
    <g>
      <ellipse cx={50} cy={96} rx={28} ry={3} fill="rgba(0,0,0,0.15)" />
      {[0, 1, 2].map((i) => <rect key={i} x={22} y={60 + i * 11} width={56} height={10} rx={5} fill="#E2553A" stroke="#C23B22" strokeWidth={1.5} />)}
    </g>
  ),
  rice_ball: () => (
    <g>
      <ellipse cx={50} cy={96} rx={24} ry={3} fill="rgba(0,0,0,0.15)" />
      <path d="M50 44 L76 92 H24z" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth={2} />
      <rect x={36} y={72} width={28} height={20} fill="#1F2A24" />
    </g>
  ),
  bento: () => <Box color="#FFFFFF" accent="#E1251B" text="" w={74} h={36} />,
  sandwich: () => (
    <g>
      <ellipse cx={50} cy={96} rx={26} ry={3} fill="rgba(0,0,0,0.15)" />
      <path d="M24 92 L50 50 L76 92z" fill="#F4E2C4" stroke="#E0A458" strokeWidth={3} />
      <path d="M30 84 L50 58 L70 84z" fill="#9ACD5A" opacity={0.8} />
    </g>
  ),
  egg: () => (
    <g>
      <ellipse cx={50} cy={96} rx={18} ry={3} fill="rgba(0,0,0,0.15)" />
      <ellipse cx={50} cy={74} rx={16} ry={21} fill="#8A5A34" />
      <path d="M38 66 q6 6 12 0 q6 6 12 0 M36 80 q7 -6 14 0 q7 -6 14 0" stroke="#5B3A29" strokeWidth={2} fill="none" />
    </g>
  ),
  microwave: () => (
    <g>
      <rect x={4} y={30} width={92} height={60} rx={4} fill="#E7EBEE" stroke="#AEB6BD" strokeWidth={2} />
      <rect x={12} y={38} width={60} height={44} rx={3} fill="#2E3A44" />
      <rect x={16} y={42} width={22} height={36} fill="#FFFFFF" opacity={0.12} />
      {[44, 56, 68].map((y) => <circle key={y} cx={84} cy={y} r={4} fill="#8C939A" />)}
    </g>
  ),
  hotwater: () => (
    <g>
      <rect x={24} y={6} width={52} height={88} rx={5} fill="#F2F4F6" stroke="#AEB6BD" strokeWidth={2} />
      <rect x={32} y={14} width={36} height={14} rx={2} fill="#2E3A44" />
      <text x={50} y={25} textAnchor="middle" fontSize={9} fill="#7CF0A0" fontFamily="monospace">
        98°C
      </text>
      <rect x={45} y={40} width={10} height={12} fill="#8C939A" />
      <rect x={30} y={70} width={40} height={6} fill="#AEB6BD" />
      <text x={50} y={66} textAnchor="middle" fontSize={9} fontWeight={800} fill={RED} fontFamily={ZH}>
        小心烫
      </text>
    </g>
  ),
  chopsticks: () => (
    <g>
      <rect x={26} y={40} width={48} height={8} rx={2} fill="#F4E2C4" transform="rotate(-20 50 44)" />
      <rect x={26} y={56} width={48} height={8} rx={2} fill="#E9CFA9" transform="rotate(-20 50 60)" />
      <rect x={20} y={72} width={60} height={18} fill="#FFFFFF" stroke="#E1251B" strokeWidth={2} />
    </g>
  ),
  fork: () => <path d="M46 92 V54 h-8 V30 h4 v20 h3 V30 h4 v20 h3 V30 h4 v20 h3 V30 h4 v24 h-8 v38z" fill="#F2F4F6" stroke="#AEB6BD" strokeWidth={1.5} />,
  tissue: () => <Box color="#F7F2EC" accent="#E0567A" text="" w={60} h={34} />,
  toothbrush: () => <Box color="#DDEFFC" accent="#2B7BD0" text="牙刷" w={22} h={76} />,
  toothpaste: () => <Box color="#FFFFFF" accent="#E1251B" text="牙膏" w={70} h={22} />,
  wipes: () => <Box color="#DDF3EA" accent="#2FB3A3" text="湿巾" w={58} h={28} />,
  shampoo: () => <Bottle body="#7B4FB5" cap="#3A2A55" label="#FFFFFF" tall={1.02} />,
  shampoo_small: () => <Bottle body="#7B4FB5" cap="#3A2A55" label="#FFFFFF" tall={0.55} />,
  hand_cream: () => <Box color="#FFE4E9" accent="#E0567A" text="" w={24} h={56} />,
  umbrella: () => (
    <g>
      <path d="M50 18 q-36 2 -40 34 q10 -8 20 0 q10 -8 20 0 q10 -8 20 0 q10 -8 20 0 q-4 -32 -40 -34z" fill="#2F6FB5" />
      <path d="M50 52 V86 q0 8 -8 8" stroke={INK} strokeWidth={4} fill="none" />
    </g>
  ),
  ice_cream: () => (
    <g>
      <path d="M38 52 L50 94 L62 52z" fill="#E0A458" />
      <circle cx={50} cy={44} r={15} fill="#FFE0EC" />
      <circle cx={42} cy={36} r={9} fill="#FFF4D6" />
    </g>
  ),
  ice_cream_box: () => <Cup color="#E7F2FF" lid="#2B7BD0" text="冰淇淋" />,
  dumplings: () => <Bag color="#E7F2FF" accent="#2B7BD0" text="饺子" w={62} />,
  ice: () => <Bag color="#E7F2FF" accent="#B8E1FA" text="冰" w={52} />,
  promo_poster: () => <Notice title="优惠活动" lines={["满30减5", "第二件半价", "买一送一"]} />,
  promo_rules: () => <Notice title="活动规则" lines={["部分商品参加", "特价不叠加"]} color="#2F6FB5" />,
  coupon_qr: () => <Standee color="#F28A1A" label="领券" sub="满20可用" />,
  promo_expiry: () => <Notice title="有效期" lines={["至本月底"]} color="#2B2438" />,
  combo: () => (
    <g>
      <g transform="translate(-14 0)">
        <Bottle body="#FFB03A" cap="#E2711D" label="#E2711D" tall={0.8} />
      </g>
      <g transform="translate(18 18) scale(0.8)">
        <Bag color="#F4E2C4" accent="#E0A458" text="面包" />
      </g>
    </g>
  ),
  member_card: () => (
    <g>
      <rect x={14} y={34} width={72} height={46} rx={6} fill={RED} />
      <rect x={14} y={46} width={72} height={8} fill={WHITE} opacity={0.9} />
      <text x={50} y={72} textAnchor="middle" fontSize={12} fontWeight={800} fill={WHITE} fontFamily={ZH}>
        会员卡
      </text>
    </g>
  ),
  wechat_qr: () => <Standee color="#1AAD19" label="微信支付" />,
  alipay_qr: () => <Standee color="#1677FF" label="支付宝" />,
  scanner: () => (
    <g>
      <path d="M34 30 h34 q8 0 8 8 v14 q0 8 -8 8 h-12 l-6 30 h-12 l4 -30 h-8 q-8 0 -8 -8 v-14 q0 -8 8 -8z" fill="#2E3A44" />
      <path d="M76 40 l18 -8 v24 l-18 -8z" fill="#FF3B3B" opacity={0.6} />
    </g>
  ),
  pos: () => (
    <g>
      <rect x={18} y={62} width={64} height={30} rx={3} fill="#3A3340" />
      <rect x={24} y={20} width={52} height={40} rx={3} fill="#2E2836" />
      <rect x={28} y={24} width={44} height={30} fill="#8FD0E8" />
      <text x={50} y={44} textAnchor="middle" fontSize={11} fontWeight={800} fill={INK} fontFamily="monospace">
        ¥8.50
      </text>
    </g>
  ),
  receipt: () => (
    <g>
      <path d="M30 10 h40 v82 l-5 -4 l-5 4 l-5 -4 l-5 4 l-5 -4 l-5 4 l-5 -4 l-5 4z" fill="#FFFFFF" stroke="#D7DCE0" strokeWidth={1.5} />
      {[22, 32, 42, 52, 62].map((y) => <path key={y} d={`M36 ${y} h${y % 20 ? 28 : 20}`} stroke="#8C939A" strokeWidth={3} />)}
      <path d="M36 76 h28" stroke={INK} strokeWidth={4} />
    </g>
  ),
  bag: () => (
    <g>
      <path d="M22 40 h56 l-4 54 h-48z" fill="#FFFFFF" stroke="#D7DCE0" strokeWidth={2} />
      <path d="M36 40 q0 -22 14 -22 q14 0 14 22" stroke="#D7DCE0" strokeWidth={4} fill="none" />
      <text x={50} y={74} textAnchor="middle" fontSize={11} fontWeight={800} fill={RED} fontFamily={ZH}>
        美宜佳
      </text>
    </g>
  ),
  goods: () => (
    <g>
      <path d="M14 50 h72 l-8 42 h-56z" fill={RED} />
      <path d="M14 50 h72" stroke={RED_D} strokeWidth={4} />
      <path d="M30 50 q0 -24 20 -24 q20 0 20 24" stroke={RED_D} strokeWidth={4} fill="none" />
    </g>
  ),
  parcel_shelf: () => (
    <g>
      <rect x={2} y={4} width={96} height={92} fill="#8C939A" />
      {[4, 34, 64].map((y) => <rect key={y} x={4} y={y + 26} width={92} height={4} fill="#5F666D" />)}
      {[
        [8, 10, 26, 20, "#C99560"],
        [38, 14, 20, 16, "#E0B07A"],
        [62, 8, 30, 22, "#B5824F"],
        [10, 42, 22, 18, "#E0B07A"],
        [36, 40, 30, 20, "#C99560"],
        [70, 46, 22, 14, "#F2F4F6"],
        [8, 70, 34, 20, "#B5824F"],
        [48, 74, 18, 16, "#E0B07A"],
        [70, 72, 22, 18, "#C99560"],
      ].map(([x, y, w, h, c], i) => (
        <g key={i}>
          <rect x={x as number} y={y as number} width={w as number} height={h as number} fill={c as string} />
          <rect x={(x as number) + 3} y={(y as number) + 3} width={8} height={5} fill={WHITE} />
        </g>
      ))}
    </g>
  ),
  pickup_code: () => <Notice title="取件码" lines={["5-8-6-2-3", "凭码取件"]} color="#F28A1A" />,
  topup: () => <Notice title="话费充值" lines={["移动 联通 电信", "30 / 50 / 100"]} color="#2F6FB5" />,
  parcel: () => (
    <g>
      <ellipse cx={50} cy={96} rx={36} ry={3} fill="rgba(0,0,0,0.15)" />
      <rect x={16} y={42} width={68} height={52} fill="#C99560" />
      <rect x={16} y={42} width={68} height={10} fill="#B5824F" />
      <rect x={46} y={42} width={8} height={52} fill="#E0B07A" />
      <rect x={22} y={62} width={20} height={14} fill={WHITE} />
    </g>
  ),
  phone: () => (
    <g>
      <rect x={32} y={14} width={36} height={76} rx={6} fill="#2E2836" />
      <rect x={35} y={20} width={30} height={60} rx={2} fill="#DDEFFC" />
      <rect x={38} y={26} width={24} height={14} rx={2} fill="#1AAD19" />
      <rect x={38} y={44} width={24} height={4} fill="#8C939A" />
      <rect x={38} y={52} width={18} height={4} fill="#8C939A" />
    </g>
  ),
  door: () => null,
  sign: () => null,
  hours: () => <Notice title="营业时间" lines={["24小时", "营业"]} />,
  aframe: () => (
    <g>
      <path d="M20 96 L36 8 h28 L80 96z" fill="#FFFFFF" stroke={RED} strokeWidth={4} />
      <rect x={32} y={18} width={36} height={20} fill={RED} />
      <text x={50} y={33} textAnchor="middle" fontSize={11} fontWeight={800} fill={WHITE} fontFamily={ZH}>
        今日
      </text>
      <text x={50} y={58} textAnchor="middle" fontSize={13} fontWeight={800} fill={RED} fontFamily={ZH}>
        特价
      </text>
      <text x={50} y={78} textAnchor="middle" fontSize={10} fontWeight={700} fill={INK} fontFamily={ZH}>
        买一送一
      </text>
    </g>
  ),
  aircon: () => (
    <g>
      <rect x={6} y={30} width={88} height={40} rx={8} fill="#F2F4F6" stroke="#AEB6BD" strokeWidth={2} />
      <path d="M14 58 h72" stroke="#AEB6BD" strokeWidth={3} />
      <path d="M24 74 q4 8 0 16 M50 74 q4 8 0 16 M76 74 q4 8 0 16" stroke="#8FD0E8" strokeWidth={3} fill="none" />
    </g>
  ),
};

export function MeiyijiaProduct({ icon, x, y, w, h }: { icon: string; x: number; y: number; w: number; h: number }) {
  const draw = PRODUCT[icon];
  if (!draw) return null;
  const s = Math.min(w, h) / 100;
  // Drawn through the watercolor ink filter (defined by WatercolorDefs in the stage).
  return (
    <g transform={`translate(${x + (w - 100 * s) / 2} ${y + (h - 100 * s)}) scale(${s})`}>
      <g filter="url(#myjInk)">{draw()}</g>
    </g>
  );
}

export function MeiyijiaProductIcon({ icon, size = 40 }: { icon: string; size?: number }) {
  const draw = PRODUCT[icon];
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
      {draw ? draw() : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ zones (see MeiyijiaScenes.tsx) */

export { MeiyijiaBack, MeiyijiaFore, MeiyijiaFx, MeiyijiaLighting, MeiyijiaMid, PAPER_GRAIN, Queue, SceneMotionStyle, WatercolorDefs } from "./MeiyijiaScenes";

/** Back + mid layers in one group (no parallax), e.g. for thumbnails. */
export function MeiyijiaBackground({ id, rush }: { id: MeiyijiaZoneId; rush?: boolean }) {
  return (
    <g>
      <MeiyijiaBack id={id} rush={rush} />
      <MeiyijiaMid id={id} />
    </g>
  );
}

/* ------------------------------------------------------------------ the shop assistant */

export type ClerkMood = "idle" | "welcoming" | "pleased" | "thoughtful" | "attentive";

/**
 * 店员 in a red-and-white Meiyijia vest, 400×640 local box (waist at the bottom edge).
 * `gender` follows the learner's voice choice; `mouth` (0…1) follows the live voice.
 */
export function MeiyijiaClerk({ gender, mood }: { gender: "female" | "male"; mood: ClerkMood }) {
  const speaking = useNpcVoice((s) => s.speaking);
  const mouthRef = useRef<SVGEllipseElement>(null);
  useEffect(() => {
    if (!speaking) return;
    let raf = 0;
    const tick = () => {
      mouthRef.current?.setAttribute("ry", String(3 + mouthLevel() * 12));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speaking]);
  const skin = gender === "female" ? "#F6D2B8" : "#EFC39F";
  const shade = gender === "female" ? "#E9B898" : "#DCA882";
  const hair = gender === "female" ? "#2A1E1C" : "#1F1A1A";
  const tilt = mood === "thoughtful" ? "rotate(-6 200 200)" : mood === "attentive" ? "translate(0 6)" : undefined;
  const open = speaking ? 6 : mood === "pleased" ? 12 : 0;
  return (
    <g data-testid="npc-character" data-npc={gender === "female" ? "myj_clerk_f" : "myj_clerk_m"} data-state={speaking ? "speaking" : mood} data-mood={mood}>
      {speaking && <ellipse cx={200} cy={330} rx={230} ry={320} fill="#FFFFFF" opacity={0.18} className="npc-glow" />}
      <g className="npc-breathe">
        {gender === "female" && <path d="M104 170 Q100 80 200 78 Q300 80 296 170 L300 300 Q280 316 256 300 L144 300 Q120 316 100 300z" fill={hair} />}
        {/* body: white polo + red vest with white trim */}
        <path d="M66 640 L84 388 Q94 338 150 324 L250 324 Q306 338 316 388 L334 640z" fill={WHITE} />
        <path d="M96 640 L106 392 Q112 350 156 336 L176 640z M304 640 L294 392 Q288 350 244 336 L224 640z" fill={RED} />
        <path d="M156 336 L176 640 M244 336 L224 640" stroke={WHITE} strokeWidth={6} />
        <path d="M168 312 l32 30 l32 -30 l12 24 l-44 30 l-44 -30z" fill={WHITE} stroke="#E2E2DE" strokeWidth={2} />
        <rect x={238} y={420} width={52} height={24} rx={3} fill={WHITE} />
        <text x={264} y={437} textAnchor="middle" fontSize={14} fontWeight={800} fill={RED} fontFamily={ZH}>
          美宜佳
        </text>
        <rect x={112} y={424} width={40} height={16} rx={2} fill="#FFFFFF" opacity={0.9} />
        <g transform={tilt}>
          <path d="M172 270 h56 v56 q-28 14 -56 0z" fill={shade} />
          <ellipse cx={116} cy={206} rx={14} ry={22} fill={shade} />
          <ellipse cx={284} cy={206} rx={14} ry={22} fill={shade} />
          <path d="M120 180 Q118 104 200 102 Q282 104 280 180 Q280 280 200 290 Q120 280 120 180z" fill={skin} />
          <ellipse cx={146} cy={234} rx={18} ry={10} fill="#F29C9C" opacity={mood === "pleased" ? 0.6 : 0.3} />
          <ellipse cx={254} cy={234} rx={18} ry={10} fill="#F29C9C" opacity={mood === "pleased" ? 0.6 : 0.3} />
          {/* brows */}
          <g stroke={hair} strokeWidth={6} strokeLinecap="round">
            <path d={mood === "thoughtful" ? "M148 166 q18 -6 34 4" : "M148 168 q18 -10 34 0"} fill="none" />
            <path d={mood === "thoughtful" ? "M218 164 q18 -12 34 0" : "M218 168 q18 -10 34 0"} fill="none" />
          </g>
          {/* eyes */}
          {mood === "pleased" ? (
            <g stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round">
              <path d="M150 196 q16 -16 32 0" />
              <path d="M218 196 q16 -16 32 0" />
            </g>
          ) : (
            <g className="npc-blink">
              {[166, 234].map((x) => (
                <g key={x}>
                  <ellipse cx={x} cy={194} rx={14} ry={15} fill={WHITE} />
                  <circle cx={x + (mood === "thoughtful" ? -5 : 0)} cy={195} r={10} fill="#3A2A22" />
                  <circle cx={x + 3} cy={191} r={3} fill={WHITE} />
                </g>
              ))}
            </g>
          )}
          <path d="M200 206 q-6 22 2 30" stroke={shade} strokeWidth={4} fill="none" strokeLinecap="round" />
          {/* mouth */}
          {open > 0 ? <ellipse ref={speaking ? mouthRef : undefined} data-testid={speaking ? "npc-mouth-speaking" : undefined} cx={200} cy={252} rx={18} ry={open / 2 + 2} fill="#9C3B3B" /> : <path d={mood === "thoughtful" ? "M184 254 q16 -4 32 2" : "M182 248 q18 14 36 0"} stroke="#9C3B3B" strokeWidth={5} fill="none" strokeLinecap="round" />}
          {/* hair (front) + red cap for the male clerk */}
          {gender === "female" ? (
            <path d="M118 170 Q112 92 200 88 Q288 92 282 170 Q270 128 232 120 Q210 140 160 136 Q130 140 118 170z" fill={hair} />
          ) : (
            <g>
              <path d="M120 168 Q110 84 204 84 Q290 88 282 160 Q272 118 236 112 Q196 132 140 124 Q126 138 120 168z" fill={hair} />
              <path d="M118 140 Q120 76 200 74 Q280 76 282 140z" fill={RED} />
              <path d="M200 138 h96 q4 10 -6 14 h-90z" fill={RED_D} />
              <text x={200} y={124} textAnchor="middle" fontSize={20} fontWeight={800} fill={WHITE} fontFamily={ZH}>
                美宜佳
              </text>
            </g>
          )}
        </g>
        {/* arms */}
        {mood === "welcoming" ? (
          <g>
            <path d="M96 392 Q74 500 118 610" stroke="#5B3B2A" strokeWidth={56} fill="none" strokeLinecap="round" />
            <path d="M96 392 Q74 500 118 610" stroke={WHITE} strokeWidth={50} fill="none" strokeLinecap="round" />
            <path d="M304 392 Q350 330 330 240" stroke="#5B3B2A" strokeWidth={52} fill="none" strokeLinecap="round" />
            <path d="M304 392 Q350 330 330 240" stroke={WHITE} strokeWidth={46} fill="none" strokeLinecap="round" />
            <ellipse cx={330} cy={226} rx={24} ry={28} fill={skin} className="npc-wave" />
          </g>
        ) : mood === "thoughtful" ? (
          <g>
            <path d="M96 392 Q74 500 118 610" stroke="#5B3B2A" strokeWidth={56} fill="none" strokeLinecap="round" />
            <path d="M96 392 Q74 500 118 610" stroke={WHITE} strokeWidth={50} fill="none" strokeLinecap="round" />
            <path d="M304 392 Q330 330 250 300" stroke="#5B3B2A" strokeWidth={52} fill="none" strokeLinecap="round" />
            <path d="M304 392 Q330 330 250 300" stroke={WHITE} strokeWidth={46} fill="none" strokeLinecap="round" />
            <ellipse cx={246} cy={292} rx={22} ry={24} fill={skin} />
          </g>
        ) : (
          <g>
            <path d="M96 392 Q74 500 118 610" stroke="#5B3B2A" strokeWidth={56} fill="none" strokeLinecap="round" />
            <path d="M96 392 Q74 500 118 610" stroke={WHITE} strokeWidth={50} fill="none" strokeLinecap="round" />
            <path d="M304 392 Q326 500 282 610" stroke="#5B3B2A" strokeWidth={56} fill="none" strokeLinecap="round" />
            <path d="M304 392 Q326 500 282 610" stroke={WHITE} strokeWidth={50} fill="none" strokeLinecap="round" />
          </g>
        )}
      </g>
      {mood === "pleased" && (
        <g className="npc-sparkle" fill="#FFD25A">
          {[
            [70, 120, 16],
            [336, 96, 12],
          ].map(([x, y, r], i) => (
            <path key={i} d={`M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3}z`} />
          ))}
        </g>
      )}
      {mood === "thoughtful" && (
        <g data-testid="npc-confused-bubble">
          <ellipse cx={366} cy={36} rx={34} ry={28} fill={WHITE} />
          <text x={366} y={50} textAnchor="middle" fontSize={40} fontWeight={700} fill={RED} fontFamily="system-ui, sans-serif">
            ?
          </text>
        </g>
      )}
    </g>
  );
}
