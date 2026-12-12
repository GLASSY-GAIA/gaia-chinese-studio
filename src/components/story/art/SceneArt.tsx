/*
 * Warm, layered restaurant scenes (vector, 1600×900). Furniture lines up with the hotspot slots
 * in src/data/story/scenes.ts, so the props drawn there sit on tables and counters.
 */
import type { ReactNode } from "react";
import type { BackgroundId } from "@/types/story";
import { Lantern, useSvgId } from "./PropArt";

export const VW = 1600;
export const VH = 900;

const WOOD = ["#7A4A30", "#8C5838", "#9C6642", "#6A3E28"];

/** Steam wisps rising from a pot (GPU transform/opacity animation). */
export function Steam({ x, y, w = 220 }: { x: number; y: number; w?: number }) {
  return (
    <g aria-hidden data-decor pointerEvents="none">
      {[0, 1, 2, 3].map((i) => {
        const cx = x + (i - 1.5) * (w / 4);
        return (
          <path
            key={i}
            className="story-wisp"
            style={{ animationDelay: `${-i * 0.9}s` }}
            d={`M${cx} ${y} c -18 -30, 18 -50, 0 -80 c -16 -26, 14 -44, 2 -70`}
            stroke="#FFFFFF"
            strokeOpacity={0.55}
            strokeWidth={9}
            strokeLinecap="round"
            fill="none"
          />
        );
      })}
    </g>
  );
}

/**
 * Timber wall: recessed panels with a soft multi-stop grain gradient and a faint highlight on each
 * stile, in place of high-contrast stripes. `gap` sets the stile rhythm (panels are 4 stiles wide).
 */
function Slats({ x, y, w, h, gap = 34, colors = WOOD }: { x: number; y: number; w: number; h: number; gap?: number; colors?: string[] }) {
  const g = useSvgId("wood");
  const pw = gap * 4;
  const n = Math.ceil(w / pw);
  const [a, b, c, d] = colors;
  return (
    <g data-surface="wall" data-plane pointerEvents="none">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c} />
          <stop offset="45%" stopColor={b} />
          <stop offset="100%" stopColor={a} />
        </linearGradient>
        <linearGradient id={`${g}p`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={d} stopOpacity={0.22} />
          <stop offset="18%" stopColor={d} stopOpacity={0.04} />
          <stop offset="82%" stopColor="#FFFFFF" stopOpacity={0.03} />
          <stop offset="100%" stopColor={d} stopOpacity={0.16} />
        </linearGradient>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${g})`} />
      {Array.from({ length: n }, (_, i) => {
        const px = x + i * pw;
        const iw = Math.min(pw, x + w - px);
        if (iw < 24) return null;
        return (
          <g key={i}>
            {/* recessed panel + soft bevel */}
            <rect x={px + 12} y={y + 14} width={iw - 24} height={h - 28} fill={`url(#${g}p)`} />
            <path d={`M${px + 12} ${y + h - 14} V${y + 14} H${px + iw - 12}`} stroke={d} strokeOpacity={0.22} strokeWidth={3} fill="none" />
            <path d={`M${px + iw - 12} ${y + 14} V${y + h - 14} H${px + 12}`} stroke="#FFFFFF" strokeOpacity={0.12} strokeWidth={3} fill="none" />
            {/* a few long grain lines */}
            {[0.3, 0.55, 0.78].map((k) => (
              <path key={k} d={`M${px + 12 + (iw - 24) * k} ${y + 20} q ${8 - k * 10} ${h * 0.3} 0 ${h * 0.55} t 0 ${h * 0.4 - 40}`} stroke={d} strokeOpacity={0.07} strokeWidth={2} fill="none" />
            ))}
            {/* stile */}
            <rect x={px - 3} y={y} width={6} height={h} fill={d} opacity={0.28} />
          </g>
        );
      })}
      {/* top cornice shadow + skirting */}
      <rect x={x} y={y} width={w} height={10} fill={d} opacity={0.25} />
      <rect data-surface="baseboard" x={x} y={y + h - 12} width={w} height={12} fill={d} opacity={0.35} />
    </g>
  );
}

function Lattice({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const cols = 6;
  const rows = 4;
  return (
    <g data-surface="lattice">
      <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} fill="#5A3624" />
      <rect x={x} y={y} width={w} height={h} fill="#FFE2A8" />
      <rect x={x} y={y} width={w} height={h} fill="#FFF3D6" opacity={0.5} />
      {Array.from({ length: cols - 1 }, (_, i) => <rect key={`c${i}`} x={x + ((i + 1) * w) / cols - 3} y={y} width={6} height={h} fill="#6A3E28" />)}
      {Array.from({ length: rows - 1 }, (_, i) => <rect key={`r${i}`} x={x} y={y + ((i + 1) * h) / rows - 3} width={w} height={6} fill="#6A3E28" />)}
    </g>
  );
}

function Floor({ y, color = "#C99A6E", line = "rgba(90,54,36,0.18)" }: { y: number; color?: string; line?: string }) {
  return (
    <g data-surface="floor" data-plane data-depth-floor>
      <rect x={0} y={y} width={VW} height={VH - y} fill={color} />
      {Array.from({ length: 13 }, (_, i) => {
        const bx = i * 140 - 40;
        return <path key={i} d={`M${bx} ${VH} L${800 + (bx - 800) * 0.55} ${y}`} stroke={line} strokeWidth={3} />;
      })}
      {[0.25, 0.55, 0.85].map((k) => <path key={k} d={`M0 ${y + (VH - y) * k} H${VW}`} stroke={line} strokeWidth={3} />)}
      <rect data-decor x={0} y={y} width={VW} height={22} fill="#2B1A12" opacity={0.12} />
    </g>
  );
}

export function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g data-surface="plant" transform={`translate(${x} ${y}) scale(${s})`}>
      {[-40, -15, 10, 35, -28, 22].map((a, i) => (
        <path key={i} d={`M0 0 Q ${a * 1.4} -60 ${a * 2} -${110 + (i % 3) * 22}`} stroke={i % 2 ? "#4E8A3A" : "#5FA34A"} strokeWidth={16} strokeLinecap="round" fill="none" />
      ))}
      <path d="M-44 0 h88 l-12 70 h-64z" fill="#E9E1D2" />
      <rect x={-48} y={-6} width={96} height={12} fill="#D8CDBA" />
    </g>
  );
}

export function SignBoard({ x, y, w, h, text, sub }: { x: number; y: number; w: number; h: number; text: string; sub?: string }) {
  return (
    <g data-surface="shopSign">
      <rect x={x} y={y} width={w} height={h} fill="#B71F26" stroke="#5A1A1A" strokeWidth={4} />
      <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} fill="#D7282F" stroke="#E8B04B" strokeWidth={4} />
      <rect x={x + 12} y={y + 12} width={w - 24} height={Math.max(4, h * 0.12)} fill="#FFFFFF" opacity={0.12} />
      {[[x + 4, y + 4], [x + w - 4, y + 4], [x + 4, y + h - 4], [x + w - 4, y + h - 4]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={4} fill="#E8B04B" stroke="#5A1A1A" strokeWidth={1.5} />)}
      <text x={x + w / 2} y={y + h / 2 + (sub ? 2 : 14)} textAnchor="middle" fontSize={h * (sub ? 0.36 : 0.42)} fontWeight={800} fill="#FFE7B0" fontFamily="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif" letterSpacing={6}>
        {text}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h * 0.8} textAnchor="middle" fontSize={h * 0.16} fill="#FFE7B0" fontFamily="system-ui,sans-serif" letterSpacing={4}>
          {sub}
        </text>
      )}
    </g>
  );
}

/** Warm light pooling from above + darker corners, over the whole scene. */
function Lighting() {
  const g = useSvgId("light");
  const v = `${g}v`;
  return (
    <g data-warm-light pointerEvents="none">
      <defs>
        <radialGradient id={g} cx="42%" cy="18%" r="70%">
          <stop offset="0%" stopColor="#FFD9A0" stopOpacity={0.32} />
          <stop offset="100%" stopColor="#FFD9A0" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={v} cx="50%" cy="50%" r="75%">
          <stop offset="60%" stopColor="#2B1A12" stopOpacity={0} />
          <stop offset="100%" stopColor="#2B1A12" stopOpacity={0.38} />
        </radialGradient>
      </defs>
      <rect width={VW} height={VH} fill={`url(#${g})`} />
      <rect width={VW} height={VH} fill={`url(#${v})`} />
    </g>
  );
}

function Entrance() {
  return (
    <g>
      <rect data-surface="wall" width={VW} height={VH} fill="#F2E2CC" />
      {/* eave + facade */}
      <rect data-surface="storefront" x={0} y={0} width={VW} height={180} fill="#A81C23" />
      <g data-surface="eaves">
        <rect x={0} y={150} width={VW} height={30} fill="#6A3E28" />
        {Array.from({ length: 24 }, (_, i) => <rect key={i} x={i * 70} y={150} width={40} height={30} fill="#7A4A30" />)}
      </g>
      <SignBoard x={416} y={100} w={480} h={100} text="海底捞火锅" sub="HAIDILAO HOT POT" />
      <g data-surface="door">
      <rect x={460} y={196} width={392} height={444} fill="#5A3624" />
      <rect x={480} y={216} width={170} height={424} fill="#FFD9A0" />
      <rect x={662} y={216} width={170} height={424} fill="#FFD9A0" />
      <rect x={480} y={216} width={170} height={424} fill="#FFF4DC" opacity={0.35} />
      <path d="M500 230 l60 380 M690 230 l50 380" stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={12} />
      <rect x={636} y={400} width={8} height={70} fill="#E8B04B" />
      <rect x={668} y={400} width={8} height={70} fill="#E8B04B" />
      </g>
      {/* waiting-area wall panels */}
      <Slats x={0} y={180} w={440} h={460} gap={44} colors={["#E7D2B6", "#DCC4A4", "#E2CBAE", "#CDB391"]} />
      <Slats x={872} y={180} w={728} h={460} gap={44} colors={["#E7D2B6", "#DCC4A4", "#E2CBAE", "#CDB391"]} />
      <Floor y={640} color="#D8B48A" />
      <g data-surface="table">
      <ellipse cx={384} cy={616} rx={110} ry={20} fill="#8C5838" />
      <rect x={374} y={616} width={20} height={90} fill="#6A3E28" />
      <ellipse cx={384} cy={706} rx={60} ry={12} fill="#6A3E28" />
      <rect x={840} y={576} width={180} height={18} fill="#8C5838" />
      <rect x={852} y={594} width={14} height={110} fill="#6A3E28" />
      <rect x={994} y={594} width={14} height={110} fill="#6A3E28" />
      </g>
      {/* waiting stools */}
      {[150, 1040].map((x) => (
        <g key={x} data-surface="stool">
          <rect x={x} y={700} width={150} height={26} fill="#D7282F" />
          <rect x={x + 14} y={726} width={14} height={80} fill="#4A3B36" />
          <rect x={x + 122} y={726} width={14} height={80} fill="#4A3B36" />
        </g>
      ))}
      <Plant x={1540} y={640} s={0.9} />
    </g>
  );
}

function Booth() {
  return (
    <g>
      <Slats x={0} y={0} w={VW} h={420} gap={36} />
      <Lattice x={70} y={70} w={330} h={170} />
      {/* shelf for the little extras (item slot) */}
      <g data-surface="shelf">
        <rect x={700} y={297} width={260} height={14} fill="#5A3624" />
        <rect x={712} y={311} width={10} height={24} fill="#5A3624" />
        <rect x={938} y={311} width={10} height={24} fill="#5A3624" />
      </g>
      {/* booth seat backrest */}
      <g data-surface="booth">
        <rect x={0} y={250} width={1080} height={180} fill="#8E1E23" />
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={10 + i * 178} y={262} width={164} height={160} fill="#B0262C" />
        ))}
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${30 + i * 178} 300 h124`} stroke="#C9363B" strokeWidth={6} />)}
      </g>
      {/* partition to the right */}
      <rect data-surface="partition" x={1060} y={0} width={36} height={900} fill="#5A3624" />
      <Slats x={1096} y={0} w={504} h={640} gap={40} colors={["#9C6642", "#A87148", "#B07A50", "#7A4A30"]} />
      <Floor y={640} color="#B58460" />
      {/* the table */}
      <g data-surface="table">
        <path d="M30 420 H1050 L1070 610 H10z" fill="#C88E5E" />
        <path d="M30 420 H1050 L1053 446 H27z" fill="#DDA675" />
        <rect x={10} y={610} width={1060} height={34} fill="#7A4A30" />
      </g>
      <g data-surface="booth">
        <rect x={10} y={644} width={1060} height={256} fill="#6E1A1F" />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={20 + i * 176} y={660} width={160} height={240} fill="#8E1E23" />)}
      </g>
      {/* place settings */}
      {[220, 840].map((x) => (
        <g key={x} data-surface="plates">
          {/* chopsticks on a little rest beside each place (the dishes stand on their own trays) */}
          <rect x={x + 78} y={576} width={18} height={8} rx={3} fill="#F2B04E" stroke="#7A3E3E" strokeWidth={2.4} />
          <path d={`M${x + 64} 586 l70 -16 M${x + 66} 596 l72 -14`} stroke="#7A3E3E" strokeWidth={8} strokeLinecap="round" />
          <path d={`M${x + 64} 586 l70 -16 M${x + 66} 596 l72 -14`} stroke="#C98A4B" strokeWidth={4} strokeLinecap="round" />
          <path d={`M${x + 112} 575 l22 -5 M${x + 116} 586 l22 -4`} stroke="#E8312F" strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
      {/* the induction cooker set into the table top, right under the pot (pot slot 352–704 × 360–558) */}
      <g data-testid="induction-cooker" data-surface="stove">
        <ellipse cx={528} cy={552} rx={136} ry={26} fill="#2B2628" />
        <ellipse cx={528} cy={549} rx={124} ry={21} fill="#3B3436" stroke="#1C1A1B" strokeWidth={3} />
        <ellipse cx={528} cy={550} rx={104} ry={15} fill="none" stroke="#FF6A3D" strokeOpacity={0.55} strokeWidth={4} />
        <rect x={612} y={572} width={46} height={14} rx={4} fill="#1C1A1B" />
        <circle cx={624} cy={579} r={3} fill="#FF6A3D" />
        <circle cx={644} cy={579} r={3} fill="#7FD1B9" />
      </g>
      <Steam x={528} y={420} w={260} />
    </g>
  );
}

function SauceBarScene() {
  return (
    <g>
      <rect data-surface="wall" width={VW} height={VH} fill="#F4ECE0" />
      {/* tiled backsplash */}
      <g data-surface="wallTiles">
        {Array.from({ length: 20 }, (_, i) =>
          Array.from({ length: 7 }, (_, j) => <rect key={`${i}-${j}`} x={i * 82 + 2} y={140 + j * 40 + 2} width={78} height={36} fill={(i + j) % 2 ? "#FBF6EE" : "#F1E8DA"} />),
        )}
      </g>
      <rect data-surface="beam" x={0} y={0} width={VW} height={140} fill="#7A4A30" />
      <SignBoard x={192} y={100} w={512} h={99} text="自助小料台" />
      {/* sneeze guard */}
      <g data-surface="sneezeGuard">
        <rect x={40} y={300} width={1000} height={70} fill="#E6F2F7" opacity={0.55} />
        <rect x={40} y={296} width={1000} height={8} fill="#B9C3CA" />
      </g>
      {/* counter with steel tray */}
      <g data-surface="tray2">
        <rect x={20} y={410} width={1040} height={80} fill="#C9CDD2" />
        <rect x={20} y={404} width={1040} height={12} fill="#E7EAED" />
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={40 + i * 102} y={420} width={92} height={56} fill="#B4BAC1" />)}
      </g>
      <g data-surface="cabinet">
        <rect x={20} y={490} width={1040} height={150} fill="#8C5838" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={30 + i * 130} y={505} width={118} height={120} fill="#9C6642" />)}
      </g>
      {/* front ledge for the learner's bowl */}
      <rect data-surface="ledge" x={10} y={628} width={1060} height={18} fill="#6A3E28" />
      <Floor y={646} color="#CFA77E" />
      <Slats x={1080} y={140} w={520} h={506} gap={40} colors={["#B07A50", "#A87148", "#9C6642", "#7A4A30"]} />
    </g>
  );
}

function NoodleStage() {
  return (
    <g>
      <Slats x={0} y={0} w={VW} h={560} gap={40} colors={["#7A4A30", "#6A3E28", "#845236", "#4E2E1E"]} />
      {/* mural panel behind the performance */}
      <g data-surface="painting">
        <rect x={420} y={60} width={620} height={420} fill="#A81C23" />
        <rect x={436} y={76} width={588} height={388} fill="#C8232B" stroke="#E8B04B" strokeWidth={5} />
        <circle cx={730} cy={270} r={140} fill="#D7282F" stroke="#E8B04B" strokeWidth={4} />
        <path d="M620 300 q60 -120 120 -40 t110 -20" stroke="#E8B04B" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
      <SignBoard x={96} y={198} w={288} h={108} text="捞面秀" />
      <Floor y={560} color="#B58460" />
      {/* spotlight */}
      <path data-decor d="M700 0 L560 560 H1080 L860 0z" fill="#FFE7B0" opacity={0.14} />
      {/* foreground table */}
      <g data-surface="table">
        <path d="M40 560 H1060 L1080 690 H20z" fill="#C88E5E" />
        <path d="M40 560 H1060 L1063 584 H37z" fill="#DDA675" />
        <rect x={20} y={690} width={1060} height={30} fill="#7A4A30" />
        <rect x={20} y={720} width={1060} height={180} fill="#5A3624" />
      </g>
      <Steam x={256} y={440} w={200} />
    </g>
  );
}

function Checkout() {
  return (
    <g>
      <Slats x={0} y={0} w={VW} h={520} gap={40} colors={["#E7D2B6", "#DCC4A4", "#E2CBAE", "#CDB391"]} />
      <rect data-surface="beam" x={0} y={0} width={VW} height={24} fill="#6A3E28" />
      <SignBoard x={288} y={100} w={480} h={99} text="收银台" />
      {/* gift shelves */}
      <g data-surface="shelf">
        {[220, 330].map((y) => (
          <g key={y}>
            <rect x={60} y={y} width={280} height={12} fill="#6A3E28" />
          </g>
        ))}
      </g>
      <g data-surface="boxes">
        {[80, 150, 220, 290].map((x, i) => <rect key={x} x={x} y={170} width={44} height={50} fill={["#D7282F", "#F2C14E", "#E2553A", "#C99560"][i]} />)}
        {[90, 170, 250].map((x, i) => <rect key={x} x={x} y={286} width={58} height={44} fill={["#F2C14E", "#D7282F", "#BFE08A"][i]} />)}
      </g>
      {/* menu board */}
      <g data-surface="board">
        <rect x={820} y={160} width={220} height={150} fill="#2E2A33" />
        {[184, 214, 244, 274].map((y) => <path key={y} d={`M844 ${y} h${y % 60 ? 170 : 130}`} stroke="#F2E2CC" strokeWidth={6} strokeOpacity={0.7} />)}
      </g>
      {/* counter */}
      <g data-surface="checkout">
      <rect x={20} y={490} width={1060} height={44} fill="#F4EEE6" />
      <rect x={20} y={484} width={1060} height={10} fill="#FFFFFF" />
      <rect x={20} y={534} width={1060} height={366} fill="#C8232B" />
      <rect x={40} y={554} width={1020} height={326} fill="#D7282F" />
      <circle cx={550} cy={716} r={90} fill="none" stroke="#E8B04B" strokeWidth={6} />
      <text x={550} y={736} textAnchor="middle" fontSize={56} fontWeight={800} fill="#FFE7B0" fontFamily="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif">
        谢谢
      </text>
      </g>
      {/* POS register */}
      <g data-surface="cashier">
        <rect x={300} y={430} width={110} height={60} fill="#3A3340" />
        <rect x={312} y={400} width={86} height={50} fill="#2E2836" transform="rotate(-8 355 425)" />
        <rect x={318} y={406} width={74} height={38} fill="#8FD0E8" transform="rotate(-8 355 425)" />
      </g>
      <Plant x={1540} y={520} s={0.9} />
    </g>
  );
}

/** A queue-number display (叫号屏): dark screen, amber call, the next numbers below. */
function QueueScreen({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g data-surface="queueScreen">
      <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} fill="#4A3B36" />
      <rect x={x} y={y} width={w} height={h} fill="#1E1A22" />
      <text x={x + w / 2} y={y + h * 0.3} textAnchor="middle" fontSize={h * 0.17} fill="#F2C14E" fontWeight={700} fontFamily="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif" letterSpacing={4}>
        请 A18 号用餐
      </text>
      <rect x={x + w * 0.06} y={y + h * 0.42} width={w * 0.88} height={4} fill="#3A3340" />
      {["小桌 A19-A26", "中桌 B07-B12", "大桌 C03-C05"].map((t, i) => (
        <text key={t} x={x + w * 0.1} y={y + h * (0.6 + i * 0.15)} fontSize={h * 0.1} fill="#CFE8F2" fontFamily="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif">
          {t}
        </text>
      ))}
      <circle cx={x + w - 24} cy={y + 22} r={7} fill="#E2553A" className="story-flicker" />
    </g>
  );
}

/** A diner in the background: a soft silhouette, never a speaking character. */
export function Silhouette({ x, y, s = 1, tone = "#5A3E34" }: { x: number; y: number; s?: number; tone?: string }) {
  return (
    <g data-surface="customer" transform={`translate(${x} ${y}) scale(${s})`} opacity={0.55}>
      <circle cx={0} cy={-150} r={34} fill={tone} />
      <path d="M-62 0 Q-60 -96 0 -108 Q60 -96 62 0z" fill={tone} />
    </g>
  );
}

function Reception() {
  return (
    <g>
      <Slats x={0} y={0} w={VW} h={600} gap={40} colors={["#8C5838", "#9C6642", "#A87148", "#6A3E28"]} />
      <rect data-surface="beam" x={0} y={0} width={VW} height={28} fill="#5A3624" />
      <SignBoard x={672} y={100} w={320} h={92} text="前台接待" />
      <QueueScreen x={120} y={90} w={460} h={250} />
      <Floor y={600} color="#C99A6E" />
      {/* the reception desk */}
      <g data-surface="reception">
      <rect x={60} y={470} width={1000} height={36} fill="#F4EEE6" />
      <rect x={60} y={464} width={1000} height={10} fill="#FFFFFF" />
      <rect x={60} y={506} width={1000} height={394} fill="#B71F26" />
      <rect x={84} y={528} width={952} height={350} fill="#C8232B" />
      <circle cx={560} cy={700} r={96} fill="none" stroke="#E8B04B" strokeWidth={6} />
      <text x={560} y={724} textAnchor="middle" fontSize={64} fontWeight={800} fill="#FFE7B0" fontFamily="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif">
        捞
      </text>
      </g>
      {/* opening hours plaque */}
      <g data-surface="hours">
      <rect x={720} y={190} width={240} height={150} fill="#F4EEE6" stroke="#6A3E28" strokeWidth={6} />
      <text x={840} y={240} textAnchor="middle" fontSize={30} fontWeight={700} fill="#6A3E28" fontFamily="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif">营业时间</text>
      <text x={840} y={292} textAnchor="middle" fontSize={34} fill="#B71F26" fontFamily="system-ui,sans-serif">10:00 – 07:00</text>
      </g>
      <Plant x={1540} y={600} s={0.9} />
    </g>
  );
}

function WaitingArea() {
  return (
    <g>
      <Slats x={0} y={0} w={VW} h={560} gap={44} colors={["#E7D2B6", "#DCC4A4", "#E2CBAE", "#CDB391"]} />
      <rect data-surface="beam" x={0} y={0} width={VW} height={28} fill="#6A3E28" />
      <SignBoard x={560} y={100} w={300} h={86} text="等位区" />
      <QueueScreen x={70} y={70} w={380} h={200} />
      <Lattice x={940} y={80} w={300} h={170} />
      <Floor y={560} color="#D8B48A" />
      {/* waiting diners in the background (they never speak) */}
      <Silhouette x={260} y={520} s={0.9} />
      <Silhouette x={400} y={530} s={1} tone="#6A4A3E" />
      <Silhouette x={940} y={520} s={0.85} tone="#6A4A3E" />
      {/* benches */}
      {[90, 760].map((x) => (
        <g key={x} data-surface="bench">
          <rect x={x} y={500} width={420} height={36} fill="#B71F26" />
          <rect x={x} y={470} width={420} height={34} fill="#C8232B" />
          <rect x={x + 20} y={536} width={18} height={90} fill="#4A3B36" />
          <rect x={x + 382} y={536} width={18} height={90} fill="#4A3B36" />
        </g>
      ))}
      {/* the snack table */}
      <g data-surface="table">
        <rect x={560} y={600} width={440} height={22} fill="#8C5838" />
        <rect x={580} y={622} width={18} height={140} fill="#6A3E28" />
        <rect x={962} y={622} width={18} height={140} fill="#6A3E28" />
      </g>
      <Plant x={1540} y={560} s={0.9} />
    </g>
  );
}

const SCENES: Partial<Record<BackgroundId, () => ReactNode>> = {
  entrance_facade: Entrance,
  reception_desk: Reception,
  waiting_area: WaitingArea,
  dining_booth: Booth,
  sauce_bar: SauceBarScene,
  noodle_stage: NoodleStage,
  checkout_counter: Checkout,
};

/** Pendant lanterns that belong to each scene (the lantern hotspot slot is drawn on top), clear of the HUD band. */
const AMBIENT_LANTERNS: Partial<Record<BackgroundId, Array<[number, number, number]>>> = {
  entrance_facade: [[1300, 170, 46]],
  reception_desk: [[1180, 165, 44]],
  waiting_area: [[1380, 165, 42]],
  dining_booth: [[860, 165, 40]],
  sauce_bar: [[1260, 165, 40]],
  noodle_stage: [[1300, 170, 46]],
  checkout_counter: [[1260, 165, 40]],
};

export function SceneBackground({ id }: { id: BackgroundId }) {
  const S = SCENES[id] ?? Entrance;
  return (
    <g>
      <S />
      {/* hung on long cords from the ceiling, below the HUD band */}
      {(AMBIENT_LANTERNS[id] ?? []).map(([x, y, r]) => (
        <g key={`${x}`} data-surface="lantern">
          <path d={`M${x} 0 V${y - r * 1.9}`} stroke="#3A2E2A" strokeWidth={r * 0.06} />
          <Lantern cx={x} cy={y} r={r} />
        </g>
      ))}
    </g>
  );
}

export function SceneLighting() {
  return <Lighting />;
}
