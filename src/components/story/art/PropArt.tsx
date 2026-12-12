/*
 * Vector scene props for the story scenes and the ordering tablet / sauce bar: soft, warm
 * illustration style (gradients, gentle highlights, no heavy outlines). Every prop draws inside a
 * 100×100 box; <PropArt> scales it into any slot. Ids match the menu/sauce/word icon ids.
 */
import { useId, type ReactNode } from "react";
import { kawaiiProp } from "./KawaiiFood";

const INK = "#3A2E2A";
const LINE = "rgba(58,46,42,0.28)";

export const BROTH: Record<string, [string, string]> = {
  pot_tomato: ["#E2553A", "#F38A5C"],
  pot_mala: ["#B3261E", "#E0452B"],
  pot_mushroom: ["#9A6A3E", "#C99560"],
  pot_clear: ["#E9D7A8", "#F7EBC8"],
  pot_chicken: ["#E8C27A", "#F6DDA0"],
  pot_butter: ["#9E1C14", "#D4421C"],
};

/** A stable, url()-safe gradient id (same on server and client). */
export const useSvgId = (p: string) => `${p}${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

function Ceramic({ cx = 50, cy = 70, rx = 44, ry = 15, rim = "#FFFFFF", inner = "#F3EEE8", children }: { cx?: number; cy?: number; rx?: number; ry?: number; rim?: string; inner?: string; children?: ReactNode }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + 4} rx={rx * 0.92} ry={ry * 0.8} fill="rgba(43,36,56,0.14)" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={rim} stroke={LINE} strokeWidth={0.8} />
      <ellipse cx={cx} cy={cy - 1} rx={rx * 0.78} ry={ry * 0.68} fill={inner} />
      {children}
    </g>
  );
}

/** Thin meat slices fanned on a plate: colour + fat marbling. */
function Slices({ base, fat, n = 5, curl = false }: { base: string; fat: string; n?: number; curl?: boolean }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = 22 + i * (52 / (n - 1 || 1));
        const rot = -28 + i * (56 / (n - 1 || 1));
        return (
          <g key={i} transform={`rotate(${rot} ${x} 66)`}>
            <path d={`M${x - 9} 66 q 9 ${curl ? -22 : -16} 18 0 q -9 7 -18 0z`} fill={base} />
            <path d={`M${x - 6} 62 q 4 -5 9 -3 M${x - 3} 58 q 5 -3 8 1 M${x - 5} 64 q 6 -2 10 0`} stroke={fat} strokeWidth={1.4} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
}

function Pot({ broth, twin }: { broth: [string, string]; twin?: [string, string] }) {
  const g = useSvgId("pot");
  const g2 = `${g}b`;
  return (
    <g>
      <defs>
        <radialGradient id={g} cx="45%" cy="40%" r="70%">
          <stop offset="0%" stopColor={broth[1]} />
          <stop offset="100%" stopColor={broth[0]} />
        </radialGradient>
        {twin && (
          <radialGradient id={g2} cx="55%" cy="40%" r="70%">
            <stop offset="0%" stopColor={twin[1]} />
            <stop offset="100%" stopColor={twin[0]} />
          </radialGradient>
        )}
      </defs>
      <ellipse cx={50} cy={84} rx={44} ry={9} fill="rgba(43,36,56,0.18)" />
      {/* cooktop */}
      <rect x={10} y={72} width={80} height={10} fill="#2F2A33" />
      <ellipse cx={50} cy={72} rx={40} ry={7} fill="#3B3540" />
      {/* pot body */}
      <path d="M12 52 h76 v14 q0 12 -38 12 q-38 0 -38 -12z" fill="#C9CDD2" />
      <path d="M12 52 h76 v4 q-38 6 -76 0z" fill="#E7EAED" />
      <rect x={4} y={54} width={9} height={5} fill="#A9AEB4" />
      <rect x={87} y={54} width={9} height={5} fill="#A9AEB4" />
      <ellipse cx={50} cy={52} rx={38} ry={11} fill="#DDE1E5" />
      <ellipse cx={50} cy={52} rx={34} ry={9} fill={`url(#${g})`} />
      {twin && (
        <>
          <path d="M50 43 C 40 47, 60 57, 50 61 A 34 9 0 0 0 84 52 A 34 9 0 0 0 50 43z" fill={`url(#${g2})`} />
          <path d="M50 43 C 40 47, 60 57, 50 61" stroke="#DDE1E5" strokeWidth={2.2} fill="none" />
        </>
      )}
      {/* garnish */}
      <circle cx={36} cy={51} r={2.2} fill="#7FB35A" />
      <circle cx={44} cy={55} r={1.6} fill="#F7E3A1" />
      <circle cx={60} cy={50} r={1.8} fill="#FFFFFF" opacity={0.7} />
      <circle cx={66} cy={54} r={1.4} fill="#7FB35A" />
    </g>
  );
}

function Glass({ fill, top, foam }: { fill: string; top?: string; foam?: boolean }) {
  return (
    <g>
      <ellipse cx={50} cy={90} rx={20} ry={4} fill="rgba(43,36,56,0.15)" />
      <path d="M32 20 h36 l-4 68 q-14 4 -28 0z" fill="rgba(255,255,255,0.55)" stroke={LINE} strokeWidth={0.8} />
      <path d={`M34 ${foam ? 34 : 38} h32 l-3 49 q-13 3 -26 0z`} fill={fill} />
      {foam && <path d="M33 26 h34 l-1 9 q-16 4 -32 0z" fill="#FFF8E7" />}
      {top && <circle cx={58} cy={36} r={7} fill={top} stroke="#F7F1C8" strokeWidth={1.5} />}
      <path d="M38 26 l-2 56" stroke="rgba(255,255,255,0.7)" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  );
}

function Pitcher({ fill }: { fill: string }) {
  return (
    <g>
      <ellipse cx={46} cy={91} rx={24} ry={4} fill="rgba(43,36,56,0.15)" />
      <path d="M28 18 h34 l6 -4 l2 6 l-6 4 l2 62 q-19 6 -38 0z" fill="rgba(255,255,255,0.6)" stroke={LINE} strokeWidth={0.8} />
      <path d="M31 34 h30 l1 52 q-16 5 -32 0z" fill={fill} />
      <path d="M64 30 q18 4 14 26 q-3 14 -14 14" stroke="rgba(255,255,255,0.85)" strokeWidth={5} fill="none" />
      <path d="M36 24 l-2 58" stroke="rgba(255,255,255,0.75)" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  );
}

function SauceBowl({ fill, bits }: { fill: string; bits?: string }) {
  return (
    <g>
      <ellipse cx={50} cy={80} rx={38} ry={8} fill="rgba(43,36,56,0.15)" />
      <path d="M12 56 q4 26 38 26 q34 0 38 -26z" fill="#FFFFFF" stroke={LINE} strokeWidth={0.8} />
      <path d="M18 66 q10 8 32 8 q22 0 32 -8" stroke="#D9473B" strokeWidth={1.6} fill="none" opacity={0.6} />
      <ellipse cx={50} cy={56} rx={38} ry={11} fill="#F4F0EA" stroke={LINE} strokeWidth={0.8} />
      <ellipse cx={50} cy={57} rx={31} ry={8} fill={fill} />
      {bits && [30, 42, 55, 64, 48, 38].map((x, i) => <circle key={i} cx={x} cy={55 + (i % 3)} r={1.8} fill={bits} />)}
    </g>
  );
}

function Device({ screen, children }: { screen: string; children?: ReactNode }) {
  return (
    <g>
      <ellipse cx={50} cy={92} rx={26} ry={4} fill="rgba(43,36,56,0.16)" />
      <path d="M44 72 h12 l6 18 h-24z" fill="#4A4352" />
      <rect x={14} y={14} width={72} height={58} fill="#2E2836" />
      <rect x={18} y={18} width={64} height={50} fill={screen} />
      {children}
    </g>
  );
}

function Box({ body, ribbon }: { body: string; ribbon: string }) {
  return (
    <g>
      <ellipse cx={50} cy={90} rx={36} ry={5} fill="rgba(43,36,56,0.15)" />
      <rect x={16} y={40} width={68} height={48} fill={body} />
      <rect x={12} y={30} width={76} height={14} fill={body} stroke="rgba(0,0,0,0.08)" />
      <rect x={45} y={30} width={10} height={58} fill={ribbon} />
      <path d="M50 30 q-18 -18 -22 -6 q4 8 22 6 q18 2 22 -6 q-4 -12 -22 6" fill={ribbon} />
    </g>
  );
}

const PLATE = (children: ReactNode, rim = "#FFFFFF", inner = "#F3EEE8") => (
  <Ceramic rim={rim} inner={inner}>
    {children}
  </Ceramic>
);

/** The drawing for one prop id, in a 100×100 box. */
export function propDrawing(icon: string): ReactNode {
  if (BROTH[icon]) return <Pot broth={BROTH[icon]} />;
  switch (icon) {
    case "pot_twin":
      return <Pot broth={BROTH.pot_mala} twin={BROTH.pot_tomato} />;
    case "beef_slices":
      return PLATE(<Slices base="#C94A4A" fat="#F6D7CF" />);
    case "wagyu":
      return PLATE(<Slices base="#D25A5A" fat="#FBE7E1" n={4} />, "#2F2A33", "#3E3842");
    case "pork_slices":
      return PLATE(<Slices base="#E89C93" fat="#FFF1EC" />);
    case "fish_slices":
      return PLATE(<Slices base="#F6EDE4" fat="#E5D3C4" />, "#FFFFFF", "#DCEAF2");
    case "tripe":
      return PLATE(
        <g>
          {[28, 40, 52, 64].map((x, i) => (
            <path key={i} d={`M${x - 8} 68 q8 -14 16 0`} fill="#4D4643" stroke="#6E6662" strokeWidth={2} strokeDasharray="2 2" />
          ))}
          <path d="M30 70 h40" stroke="#B9E0F5" strokeWidth={2} />
        </g>,
        "#FFFFFF",
        "#CFE6F3",
      );
    case "beef_bowl":
      return PLATE(<g>{[35, 45, 55, 65].map((x, i) => <path key={i} d={`M${x - 7} 68 q7 -12 14 0z`} fill="#B5483B" />)}<circle cx={50} cy={60} r={3} fill="#7FB35A" /></g>);
    case "aorta":
      return PLATE(<g>{[30, 42, 54, 66].map((x, i) => <rect key={i} x={x - 5} y={58} width={10} height={10} fill="#F2C9C0" stroke="#E3A79B" />)}</g>);
    case "duck_intestine":
      return PLATE(<g>{[32, 48, 64].map((x, i) => <path key={i} d={`M${x - 10} 66 q5 -10 10 0 q5 10 10 0`} stroke="#F2B9A6" strokeWidth={4} fill="none" strokeLinecap="round" />)}</g>);
    case "shrimp_paste":
      return PLATE(<g><path d="M24 70 q26 -18 52 0 q-26 6 -52 0z" fill="#F7B6A3" /><path d="M30 66 h40" stroke="#FFFFFF" strokeWidth={1.5} strokeDasharray="4 4" /><path d="M70 62 l8 -6" stroke="#5B4B47" strokeWidth={1.5} /></g>, "#FFFFFF", "#DCEAF2");
    case "tofu_roll":
      return PLATE(<g>{[34, 50, 66].map((x, i) => <g key={i}><ellipse cx={x} cy={66} rx={7} ry={5} fill="#F2D08A" /><ellipse cx={x} cy={66} rx={4} ry={2.5} fill="#E3B866" /></g>)}</g>);
    case "noodles":
    case "noodle_long":
      return (
        <g>
          <Ceramic cy={72} rx={40} ry={13}>
            <path d="M22 70 q10 -10 20 0 t20 0 t20 0" stroke="#F4DC9A" strokeWidth={3} fill="none" />
            <path d="M24 74 q10 -8 20 0 t20 0 t18 0" stroke="#EBCB7C" strokeWidth={3} fill="none" />
          </Ceramic>
        </g>
      );
    case "ciba":
      return PLATE(<g>{[34, 50, 66].map((x, i) => <g key={i}><rect x={x - 7} y={58} width={14} height={10} fill="#F6EED8" /><rect x={x - 7} y={58} width={14} height={3} fill="#C98A3B" /></g>)}<path d="M28 72 h44" stroke="#C98A3B" strokeWidth={2} /></g>);
    case "gluten_puff":
      return PLATE(<g>{[32, 44, 56, 68, 40, 60].map((x, i) => <circle key={i} cx={x} cy={i > 3 ? 60 : 67} r={6} fill="#E8B860" stroke="#C9923C" strokeWidth={1} />)}</g>);
    case "cabbage":
      return PLATE(<g><path d="M26 70 q8 -26 24 -16 q16 -10 24 16z" fill="#BFE08A" /><path d="M50 54 v16 M40 60 l10 6 M60 60 l-10 6" stroke="#E8F5CF" strokeWidth={2} /></g>);
    case "tofu":
      return PLATE(<g>{[[30, 58], [46, 58], [62, 58], [38, 64], [54, 64]].map(([x, y], i) => <rect key={i} x={x} y={y} width={12} height={9} fill="#FBF6EA" stroke="#E6DCC4" />)}</g>);
    case "potato":
      return PLATE(<g>{[30, 42, 54, 66].map((x, i) => <ellipse key={i} cx={x + 2} cy={64} rx={7} ry={6} fill="#F3D9A0" stroke="#E2BE77" />)}</g>);
    case "enoki":
      return PLATE(<g>{Array.from({ length: 9 }, (_, i) => <g key={i}><path d={`M${36 + i * 3.5} 72 v-14`} stroke="#FAF5E6" strokeWidth={2} /><circle cx={36 + i * 3.5} cy={57} r={2.2} fill="#F1E6C8" /></g>)}</g>);
    case "corn":
      return PLATE(<g>{[36, 50, 64].map((x, i) => <g key={i}><ellipse cx={x} cy={64} rx={6} ry={8} fill="#F6C945" /><path d={`M${x - 4} 60 h8 M${x - 4} 64 h8 M${x - 4} 68 h8`} stroke="#E3A925" strokeWidth={1} /></g>)}</g>);
    case "rice":
      return <SauceBowl fill="#FFFFFF" bits="#F1EADB" />;
    case "pot_quad":
      return <Pot broth={BROTH.pot_butter} twin={BROTH.pot_mushroom} />;
    case "meatballs":
      return PLATE(<g>{[[34, 62], [50, 60], [66, 62], [42, 68], [58, 68]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={i % 2 ? "#E9E2D2" : "#B98A6A"} stroke="#9C7356" strokeWidth={1} />)}</g>);
    case "duck_blood":
      return PLATE(<g>{[[30, 60], [46, 60], [62, 60], [38, 66], [54, 66]].map(([x, y], i) => <rect key={i} x={x} y={y} width={12} height={9} fill="#7A1E22" stroke="#5A1418" />)}</g>);
    case "greens":
      return PLATE(<g>{[34, 48, 62].map((x, i) => <path key={i} d={`M${x} 70 q-10 -14 0 -22 q10 8 0 22z`} fill={i % 2 ? "#7CC25A" : "#5FA34A"} />)}</g>);
    case "lotus":
      return PLATE(<g>{[34, 52, 68].map((x, i) => <g key={i}><circle cx={x} cy={63} r={8} fill="#F4ECD8" stroke="#DCCDA8" />{[0, 1, 2, 3].map((k) => <circle key={k} cx={x + Math.cos(k * 1.57) * 4} cy={63 + Math.sin(k * 1.57) * 4} r={1.6} fill="#DCCDA8" />)}</g>)}</g>);
    case "squid":
      return PLATE(<g>{[34, 50, 66].map((x, i) => <ellipse key={i} cx={x} cy={63} rx={8} ry={5} fill="none" stroke="#F3E8E0" strokeWidth={3} />)}</g>);
    case "dumplings":
      return PLATE(<g>{[32, 50, 68].map((x, i) => <path key={i} d={`M${x - 9} 68 q9 -16 18 0z`} fill="#FBF3E2" stroke="#E6D6B6" />)}</g>);
    case "sour_plum":
      return <Pitcher fill="#7A2E2A" />;
    case "lemon_water":
      return <Glass fill="rgba(240,240,200,0.65)" top="#F6E36A" />;
    case "soy_milk":
      return <Glass fill="#F6EEDC" />;
    case "beer":
      return <Glass fill="#E7A93B" foam />;
    case "sauce_sesame":
      return <SauceBowl fill="#B7814A" />;
    case "sauce_garlic":
      return <SauceBowl fill="#F7EDC8" bits="#FFFFFF" />;
    case "sauce_cilantro":
      return <SauceBowl fill="#E9E1D2" bits="#5FA34A" />;
    case "sauce_scallion":
      return <SauceBowl fill="#E9E1D2" bits="#3E8A3A" />;
    case "sauce_chili":
      return <SauceBowl fill="#E64A2E" bits="#FFB74A" />;
    case "sauce_beef":
      return <SauceBowl fill="#8E4A2F" bits="#C1683F" />;
    case "sauce_oil":
      return <SauceBowl fill="#F2B544" />;
    case "tablet":
      return (
        <Device screen="#FFF7EE">
          <rect x={18} y={18} width={64} height={9} fill="#D7282F" />
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={22 + c * 20} y={31 + r * 12} width={16} height={9} fill={["#F2B9A6", "#E2553A", "#BFE08A"][(r + c) % 3]} />))}
        </Device>
      );
    case "kiosk":
      return (
        <g>
          <ellipse cx={50} cy={95} rx={26} ry={4} fill="rgba(43,36,56,0.16)" />
          <rect x={30} y={8} width={40} height={84} fill="#F2EEE9" stroke={LINE} />
          <rect x={30} y={8} width={40} height={12} fill="#D7282F" />
          <rect x={35} y={24} width={30} height={26} fill="#2E2836" />
          <rect x={38} y={27} width={24} height={20} fill="#BFE3F2" />
          <rect x={41} y={58} width={18} height={3} fill="#3A3340" />
          <path d="M44 61 h12 v8 h-12z" fill="#FFFFFF" stroke={LINE} />
        </g>
      );
    case "receipt":
      return (
        <g>
          <ellipse cx={50} cy={92} rx={24} ry={4} fill="rgba(43,36,56,0.14)" />
          <path d="M30 10 h40 v78 l-5 -4 l-5 4 l-5 -4 l-5 4 l-5 -4 l-5 4 l-5 -4 l-5 4z" fill="#FFFFFF" stroke={LINE} />
          {[22, 30, 38, 46, 54].map((y) => <path key={y} d={`M36 ${y} h${y % 16 ? 28 : 20}`} stroke="#B8AEA8" strokeWidth={2} />)}
          <path d="M36 66 h28" stroke={INK} strokeWidth={2.5} />
        </g>
      );
    case "qr":
      return (
        <g>
          <ellipse cx={50} cy={92} rx={26} ry={4} fill="rgba(43,36,56,0.16)" />
          <rect x={24} y={12} width={52} height={76} fill="#FFFFFF" stroke={LINE} />
          <rect x={24} y={12} width={52} height={12} fill="#D7282F" />
          <g fill={INK}>
            <rect x={32} y={32} width={12} height={12} /><rect x={56} y={32} width={12} height={12} /><rect x={32} y={56} width={12} height={12} />
            <rect x={50} y={50} width={5} height={5} /><rect x={58} y={58} width={5} height={5} /><rect x={64} y={50} width={4} height={4} /><rect x={50} y={62} width={4} height={6} />
          </g>
        </g>
      );
    case "gift":
      return <Box body="#D7282F" ribbon="#F2C14E" />;
    case "box":
      return <Box body="#C99560" ribbon="#8A5A3B" />;
    case "cake":
      return (
        <g>
          <ellipse cx={50} cy={90} rx={36} ry={6} fill="rgba(43,36,56,0.15)" />
          <rect x={18} y={52} width={64} height={34} fill="#FBEBDD" />
          <rect x={18} y={52} width={64} height={8} fill="#F6B8C2" />
          <path d="M18 60 q8 6 16 0 t16 0 t16 0 t16 0" fill="#F6B8C2" />
          <rect x={47} y={34} width={6} height={18} fill="#F2C14E" />
          <path d="M50 22 q5 6 0 11 q-5 -5 0 -11" fill="#FF9F43" />
          <circle cx={32} cy={50} r={3} fill="#E2553A" /><circle cx={68} cy={50} r={3} fill="#E2553A" />
        </g>
      );
    case "card":
      return (
        <g>
          <ellipse cx={50} cy={78} rx={34} ry={5} fill="rgba(43,36,56,0.14)" />
          <rect x={16} y={30} width={68} height={44} fill="#2F5D8C" />
          <rect x={22} y={40} width={14} height={10} fill="#F2C14E" />
          <path d="M22 62 h36" stroke="#FFFFFF" strokeWidth={2.5} />
        </g>
      );
    case "phone":
      return (
        <g>
          <ellipse cx={50} cy={92} rx={18} ry={3} fill="rgba(43,36,56,0.14)" />
          <rect x={32} y={10} width={36} height={78} fill="#2E2836" />
          <rect x={35} y={16} width={30} height={64} fill="#6EC07A" />
          <circle cx={50} cy={44} r={9} fill="#FFFFFF" />
          <path d="M46 44 l3 3 l6 -6" stroke="#6EC07A" strokeWidth={2} fill="none" />
        </g>
      );
    case "apron":
      return (
        <g>
          <path d="M34 14 q16 10 32 0 l4 20 h8 l-6 56 h-44 l-6 -56 h8z" fill="#D7282F" />
          <rect x={42} y={42} width={16} height={12} fill="#F2C14E" />
          <path d="M34 14 q16 10 32 0" stroke="#FFFFFF" strokeWidth={2} fill="none" />
        </g>
      );
    case "towel":
      return PLATE(<g><rect x={34} y={58} width={32} height={12} fill="#FFFFFF" stroke="#DDE3E8" /><path d="M34 64 h32" stroke="#DDE3E8" /></g>, "#F7F7F7", "#E8EEF2");
    case "napkin":
      return (
        <g>
          <ellipse cx={50} cy={88} rx={34} ry={5} fill="rgba(43,36,56,0.14)" />
          <rect x={18} y={48} width={64} height={38} fill="#D7282F" />
          <rect x={18} y={48} width={64} height={6} fill="#B71F26" />
          <path d="M40 48 q10 -22 20 0" fill="#FFFFFF" stroke="#E6E2DC" />
        </g>
      );
    case "chopsticks":
      return (
        <g>
          <ellipse cx={50} cy={78} rx={38} ry={4} fill="rgba(43,36,56,0.12)" />
          <path d="M12 62 l76 -16" stroke="#B9824F" strokeWidth={4} strokeLinecap="round" />
          <path d="M14 70 l76 -12" stroke="#A36F40" strokeWidth={4} strokeLinecap="round" />
          <rect x={10} y={66} width={10} height={8} fill="#FFFFFF" stroke={LINE} />
        </g>
      );
    case "ladle":
      return (
        <g>
          <path d="M22 28 l40 36" stroke="#AEB4BA" strokeWidth={4} strokeLinecap="round" />
          <ellipse cx={68} cy={70} rx={16} ry={9} fill="#C9CDD2" />
          <ellipse cx={68} cy={68} rx={12} ry={5} fill="#E2553A" />
        </g>
      );
    case "kettle":
      return (
        <g>
          <ellipse cx={50} cy={90} rx={30} ry={5} fill="rgba(43,36,56,0.15)" />
          <path d="M26 40 h48 l4 44 h-56z" fill="#C9CDD2" />
          <path d="M74 50 l16 -10 l-2 6 l-12 12z" fill="#AEB4BA" />
          <path d="M34 40 q16 -26 32 0" stroke="#3A3340" strokeWidth={4} fill="none" />
          <rect x={26} y={40} width={52} height={6} fill="#E7EAED" />
        </g>
      );
    case "fruit":
      return PLATE(<g><path d="M24 68 q14 -18 26 0z" fill="#3E8A3A" /><path d="M26 67 q12 -14 22 0z" fill="#E2553A" /><circle cx={60} cy={64} r={7} fill="#F2C14E" /><circle cx={70} cy={67} r={5} fill="#F2994A" /></g>);
    case "watermelon":
      return PLATE(<g>{[34, 50, 66].map((x, i) => <g key={i}><path d={`M${x - 8} 70 l8 -16 l8 16z`} fill="#E8495A" /><path d={`M${x - 8} 70 h16`} stroke="#3E8A3A" strokeWidth={3} /><circle cx={x} cy={64} r={1} fill={INK} /></g>)}</g>);
    case "snack":
      return PLATE(<g>{[30, 40, 50, 60, 70, 45, 55].map((x, i) => <circle key={i} cx={x} cy={i > 4 ? 60 : 66} r={4.5} fill={["#E8B860", "#F3D9A0", "#C98A3B"][i % 3]} />)}</g>, "#FFFFFF", "#F7EFE2");
    case "lantern":
      return <Lantern cx={50} cy={50} r={30} />;
    case "sign":
      return (
        <g>
          <rect x={4} y={22} width={92} height={56} fill="#D7282F" />
          <rect x={8} y={26} width={84} height={48} fill="none" stroke="#F2C14E" strokeWidth={2} />
        </g>
      );
    case "door":
      return (
        <g>
          <rect x={10} y={4} width={80} height={92} fill="#5A3A2A" />
          <rect x={15} y={9} width={33} height={84} fill="rgba(255,220,170,0.75)" />
          <rect x={52} y={9} width={33} height={84} fill="rgba(255,220,170,0.75)" />
          <rect x={43} y={46} width={3} height={14} fill="#F2C14E" /><rect x={54} y={46} width={3} height={14} fill="#F2C14E" />
        </g>
      );
    case "mask":
      return (
        <g>
          <ellipse cx={50} cy={78} rx={30} ry={4} fill="rgba(43,36,56,0.12)" />
          <path d="M24 44 q26 -10 52 0 v18 q-26 14 -52 0z" fill="#EAF2F7" stroke="#C8D6DF" />
          <path d="M24 50 q-12 0 -10 10 q2 8 10 6 M76 50 q12 0 10 10 q-2 8 -10 6" stroke="#C8D6DF" strokeWidth={2} fill="none" />
          <path d="M30 52 h40 M30 58 h40" stroke="#C8D6DF" />
        </g>
      );
    case "nail":
      return (
        <g>
          <ellipse cx={50} cy={84} rx={26} ry={4} fill="rgba(43,36,56,0.12)" />
          <rect x={40} y={40} width={20} height={42} fill="#F6B8C2" />
          <rect x={43} y={26} width={14} height={16} fill="#3A3340" />
          <rect x={42} y={54} width={16} height={10} fill="#FFFFFF" />
        </g>
      );
    case "shoe":
      return (
        <g>
          <ellipse cx={50} cy={82} rx={38} ry={5} fill="rgba(43,36,56,0.14)" />
          <path d="M14 76 v-14 q18 2 30 -20 h14 q2 20 30 26 q4 2 4 8z" fill="#5A3A2A" />
          <path d="M14 76 h78" stroke="#2E2836" strokeWidth={4} />
        </g>
      );
    case "stove":
      return (
        <g>
          <rect x={10} y={60} width={80} height={22} fill="#2F2A33" />
          <ellipse cx={50} cy={60} rx={36} ry={8} fill="#3B3540" />
          <ellipse cx={50} cy={60} rx={20} ry={4} fill="none" stroke="#E2553A" strokeWidth={2} />
        </g>
      );
    case "ac":
      return (
        <g>
          <rect x={8} y={30} width={84} height={34} fill="#F4F6F8" stroke={LINE} />
          <path d="M14 54 h72" stroke="#C8D2DA" strokeWidth={2} />
          <circle cx={80} cy={40} r={2} fill="#6EC07A" />
        </g>
      );
    default:
      return <Box body="#D7282F" ribbon="#F2C14E" />;
  }
}

/** A silk pendant lantern with a warm glow (glow flickers via .story-flicker). */
export function Lantern({ cx, cy, r, glow = true }: { cx: number; cy: number; r: number; glow?: boolean }) {
  const g = useSvgId("lan");
  const gl = `${g}g`;
  return (
    <g data-surface="lantern">
      <defs>
        <radialGradient id={g} cx="40%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#FF8A5B" />
          <stop offset="55%" stopColor="#E0322B" />
          <stop offset="100%" stopColor="#A3191C" />
        </radialGradient>
        <radialGradient id={gl}>
          <stop offset="0%" stopColor="#FFD38A" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#FFD38A" stopOpacity={0} />
        </radialGradient>
      </defs>
      {glow && <circle cx={cx} cy={cy} r={r * 2.4} fill={`url(#${gl})`} className="story-flicker" />}
      <path d={`M${cx} ${cy - r * 1.9} V${cy - r * 0.9}`} stroke="#3A2E2A" strokeWidth={r * 0.06} />
      <rect x={cx - r * 0.42} y={cy - r * 0.98} width={r * 0.84} height={r * 0.18} fill="#E8B04B" stroke="#7A4A1E" strokeWidth={r * 0.03} />
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.86} fill={`url(#${g})`} stroke="#7A1E1E" strokeWidth={r * 0.05} />
      <ellipse cx={cx - r * 0.38} cy={cy - r * 0.34} rx={r * 0.2} ry={r * 0.12} fill="#FFFFFF" opacity={0.35} />
      {[-0.6, -0.3, 0, 0.3, 0.6].map((k) => (
        <path key={k} d={`M${cx + k * r * 0.4} ${cy - r * 0.82} Q ${cx + k * r * 1.35} ${cy} ${cx + k * r * 0.4} ${cy + r * 0.82}`} stroke="rgba(120,20,20,0.35)" strokeWidth={r * 0.035} fill="none" />
      ))}
      <rect x={cx - r * 0.42} y={cy + r * 0.8} width={r * 0.84} height={r * 0.18} fill="#E8B04B" stroke="#7A4A1E" strokeWidth={r * 0.03} />
      <path d={`M${cx} ${cy + r * 0.98} v${r * 0.6}`} stroke="#E8B04B" strokeWidth={r * 0.1} />
      <path d={`M${cx - r * 0.12} ${cy + r * 1.5} h${r * 0.24} l${r * 0.06} ${r * 0.5} h-${r * 0.36}z`} fill="#D7282F" />
    </g>
  );
}

/** Draw a prop scaled into a box (preserving its 1:1 drawing). */
/*
 * Soft watercolour look for food and props (after the hand-drawn references): wobbly edges, a warm
 * pastel wash, a thin sepia ink line and paper grain. One SVG filter, applied to whole props.
 */
export function WatercolorDefs({ id }: { id: string }) {
  return (
    <defs>
      <filter id={id} x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={2} seed={7} result="warp" />
        <feDisplacementMap in="SourceGraphic" in2="warp" scale={3.2} xChannelSelector="R" yChannelSelector="G" result="wob" />
        <feColorMatrix in="wob" type="matrix" values="0.82 0.1 0.04 0 0.07  0.05 0.84 0.07 0 0.06  0.04 0.08 0.8 0 0.05  0 0 0 0.96 0" result="wash" />
        <feMorphology in="wob" operator="dilate" radius={1.1} result="fat" />
        <feFlood floodColor="#6B4A35" floodOpacity={0.7} />
        <feComposite in2="fat" operator="in" result="ink" />
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={1} seed={3} result="grain" />
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0.22 0" result="tint" />
        <feComposite in="tint" in2="wob" operator="in" result="paper" />
        <feMerge>
          <feMergeNode in="ink" />
          <feMergeNode in="wash" />
          <feMergeNode in="paper" />
        </feMerge>
      </filter>
    </defs>
  );
}

/** Filter id used for props inside a scene (ScenarioStage renders WatercolorDefs once with it). */
export const SCENE_WATERCOLOR = "story-watercolor";

export function PropArt({ icon, x, y, w, h }: { icon: string; x: number; y: number; w: number; h: number }) {
  const s = Math.min(w, h) / 100;
  // Crisp kawaii line art (the ordering tablet's style) where it exists; the watercolour drawing otherwise.
  const crisp = kawaiiProp(icon);
  return (
    <g transform={`translate(${x + (w - 100 * s) / 2} ${y + (h - 100 * s)}) scale(${s})`} data-prop-style={crisp ? "kawaii" : "watercolor"}>
      {crisp ?? <g filter={`url(#${SCENE_WATERCOLOR})`}>{propDrawing(icon)}</g>}
    </g>
  );
}

/** A standalone prop icon (menus, chips, the sauce mixer), in the same watercolour look. */
export function PropIcon({ icon, size = 40, className }: { icon: string; size?: number; className?: string }) {
  const id = `wc-${useSvgId("i")}`;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden>
      <WatercolorDefs id={id} />
      <g filter={`url(#${id})`}>{propDrawing(icon)}</g>
    </svg>
  );
}
