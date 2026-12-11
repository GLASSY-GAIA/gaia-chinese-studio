"use client";
import { memo, type ReactNode, useState } from "react";
import { HOTSPOT_SLOTS, NPC_WORD } from "@/data/story/scenes";
import type { BackgroundId, NpcExpression, NpcId, SceneHotspot } from "@/types/story";
import { glossFor } from "@/lib/story/storyText";
import { gridRects, ICONS, PAL, WORD_ICON } from "./pixelArt";

/*
 * The STORY stage: a 320×180 procedural pixel-art restaurant (crispEdges SVG), the scene's NPC with
 * swappable expressions, and an HTML layer of hoverable / clickable hotspots on top.
 */

const VW = 320;
const VH = 180;

type R = [number, number, number, number, string];

function Rects({ rects, className }: { rects: R[]; className?: string }) {
  return (
    <g className={className}>
      {rects.map(([x, y, w, h, c], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={c} />
      ))}
    </g>
  );
}

/** A 16×16 icon drawn at an integer scale, centred in a box. */
export const PixelSprite = memo(function PixelSprite({ icon, x, y, size }: { icon: string; x: number; y: number; size: number }) {
  const grid = ICONS[icon];
  if (!grid) return null;
  const s = Math.max(1, Math.floor(size / 16));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {gridRects(grid).map(([gx, gy, w, c]) => (
        <rect key={`${gx}-${gy}`} x={gx} y={gy} width={w} height={1} fill={c} />
      ))}
    </g>
  );
});

/** A standalone 16×16 icon as its own <svg> (tablet cards, sauce bowls, the nav). */
export function PixelIconSvg({ icon, size = 32, title }: { icon: string; size?: number; title?: string }) {
  const grid = ICONS[icon];
  if (!grid) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} className="inline-block shrink-0">
      {gridRects(grid).map(([gx, gy, w, c]) => (
        <rect key={`${gx}-${gy}`} x={gx} y={gy} width={w} height={1} fill={c} />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ backgrounds */

const px = (b: { x: number; y: number; w: number; h: number }) => ({ x: (b.x / 100) * VW, y: (b.y / 100) * VH, w: (b.w / 100) * VW, h: (b.h / 100) * VH });

function Steam({ x, y }: { x: number; y: number }) {
  return (
    <g className="story-steam" aria-hidden>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={x + i * 7} y={y} width={3} height={3} fill="#FFFFFF" opacity={0.75} style={{ animationDelay: `${i * 0.45}s` }} />
      ))}
    </g>
  );
}

function Lantern({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x + 7} y={y - 30} width={1} height={30} fill={PAL.o} />
      <circle cx={x + 8} cy={y + 9} r={16} fill={PAL.L} opacity={0.22} className="story-flicker" />
      <PixelSprite icon="lantern" x={x} y={y} size={16} />
    </g>
  );
}

function floor(y: number, a: string, b: string): R[] {
  const out: R[] = [[0, y, VW, VH - y, a]];
  for (let x = 0; x < VW; x += 20) for (let yy = y; yy < VH; yy += 10) if (((x / 20 + (yy - y) / 10) | 0) % 2 === 0) out.push([x, yy, 20, 10, b]);
  out.push([0, y, VW, 1, PAL.o]);
  return out;
}

function lattice(x: number, y: number, w: number, h: number): R[] {
  const out: R[] = [[x, y, w, h, PAL.L], [x, y, w, 2, PAL.d], [x, y + h - 2, w, 2, PAL.d], [x, y, 2, h, PAL.d], [x + w - 2, y, 2, h, PAL.d]];
  for (let gx = x + 8; gx < x + w - 2; gx += 8) out.push([gx, y, 1, h, PAL.n]);
  for (let gy = y + 8; gy < y + h - 2; gy += 8) out.push([x, gy, w, 1, PAL.n]);
  return out;
}

function Background({ id }: { id: BackgroundId }) {
  switch (id) {
    case "entrance_facade":
      return (
        <>
          <Rects rects={[[0, 0, VW, VH, "#2B1E27"], [0, 0, VW, 26, "#3A2631"]]} />
          <Rects rects={[[8, 30, 210, 100, PAL.R], ...lattice(14, 44, 62, 56), ...lattice(140, 44, 70, 56), [0, 26, VW, 6, PAL.d], [0, 32, VW, 2, PAL.Y]]} />
          <Rects rects={[[0, 30, 10, 100, PAL.r], [214, 30, 10, 100, PAL.r], [0, 30, 2, 100, PAL.o], [222, 30, 2, 100, PAL.o]]} />
          <Rects rects={[[230, 40, 90, 90, "#4A2E2A"], ...lattice(240, 50, 70, 50)]} />
          <Rects rects={floor(128, "#6B4632", "#7A5139")} />
          <Steam x={150} y={36} />
        </>
      );
    case "dining_booth":
      return (
        <>
          <Rects rects={[[0, 0, VW, VH, PAL.n]]} />
          <Rects rects={Array.from({ length: 16 }, (_, i): R => [i * 20, 0, 1, 100, PAL.d])} />
          <Rects rects={[[0, 0, VW, 8, PAL.d], ...lattice(150, 14, 60, 34), [0, 60, VW, 40, PAL.v], [0, 60, VW, 3, PAL.V], [0, 96, VW, 4, PAL.V]]} />
          <Rects rects={[[4, 98, 210, 30, PAL.N], [4, 98, 210, 2, PAL.Y], [4, 126, 210, 3, PAL.d], [20, 129, 6, 30, PAL.d], [190, 129, 6, 30, PAL.d]]} />
          <Rects rects={floor(150, "#6B4632", "#7A5139")} />
        </>
      );
    case "sauce_bar":
      return (
        <>
          <Rects rects={[[0, 0, VW, VH, PAL.c]]} />
          <Rects rects={Array.from({ length: 32 }, (_, i): R => [(i % 16) * 20, Math.floor(i / 16) * 20 + 30, 20, 1, PAL.u]).concat(Array.from({ length: 16 }, (_, i): R => [i * 20, 30, 1, 40, PAL.u]))} />
          <Rects rects={[[0, 0, VW, 26, PAL.n], [0, 24, VW, 2, PAL.d]]} />
          <Rects rects={[[4, 92, 214, 36, "#D8D2CC"], [4, 92, 214, 3, PAL.W], [4, 126, 214, 3, PAL.U], [4, 129, 214, 30, PAL.u]]} />
          <Rects rects={floor(150, "#B9A99C", "#C8B9AC")} />
        </>
      );
    case "noodle_stage":
      return (
        <>
          <Rects rects={[[0, 0, VW, VH, "#3A2631"]]} />
          <Rects rects={Array.from({ length: 12 }, (_, i): R => [i * 18, 0, 9, 110, i % 2 ? PAL.R : PAL.r])} />
          <Rects rects={[[0, 0, 216, 10, PAL.Y], [0, 8, 216, 2, PAL.o]]} />
          <polygon points="90,0 60,140 160,140 130,0" fill={PAL.L} opacity={0.18} className="story-flicker" />
          <Rects rects={[[0, 110, 216, 6, PAL.d], [4, 116, 214, 12, PAL.N], [4, 128, 214, 3, PAL.d]]} />
          <Rects rects={floor(140, "#5B3A29", "#6B4632")} />
        </>
      );
    case "checkout_counter":
      return (
        <>
          <Rects rects={[[0, 0, VW, VH, "#7A5139"]]} />
          <Rects rects={[[0, 0, VW, 6, PAL.d], ...lattice(240, 12, 70, 40), [60, 30, 100, 40, PAL.w], [60, 30, 100, 2, PAL.o], [60, 68, 100, 2, PAL.o], [60, 30, 2, 40, PAL.o], [158, 30, 2, 40, PAL.o]]} />
          <Rects rects={Array.from({ length: 4 }, (_, i): R => [68, 38 + i * 8, 60 - i * 8, 2, PAL.U])} />
          <Rects rects={[[0, 98, 216, 34, PAL.R], [0, 98, 216, 3, PAL.Y], [0, 130, 216, 3, PAL.o]]} />
          <Rects rects={floor(132, "#5B3A29", "#6B4632")} />
        </>
      );
  }
}

/** Default scenery for slots an event leaves empty (so every scene still looks furnished). */
const DEFAULT_SLOT_ICON: Partial<Record<BackgroundId, Record<string, string>>> = {
  entrance_facade: { lantern: "lantern", sign: "sign", door: "door" },
  dining_booth: { lantern: "lantern", pot: "pot_tomato" },
  sauce_bar: { lantern: "lantern", sauce_l: "sauce_sesame", sauce_m: "sauce_garlic", sauce_r: "sauce_chili", fruit: "fruit" },
  noodle_stage: { lantern: "lantern", pot: "pot_tomato" },
  checkout_counter: { lantern: "lantern", scanner: "qr", gift: "gift" },
};

function SlotArt({ bg, hotspots }: { bg: BackgroundId; hotspots: SceneHotspot[] }) {
  const slots = HOTSPOT_SLOTS[bg];
  const filled: Record<string, string> = { ...(DEFAULT_SLOT_ICON[bg] ?? {}) };
  for (const h of hotspots) {
    if (h.isNpc) continue;
    const slot = h.id.split("-").pop()!;
    filled[slot] = WORD_ICON[h.word] ?? "gift";
  }
  return (
    <>
      {Object.entries(filled).map(([slot, icon]) => {
        const b = slots[slot];
        if (!b) return null;
        const r = px(b);
        if (icon === "lantern") return <Lantern key={slot} x={r.x + r.w / 2 - 8} y={r.y + 8} />;
        if (slot === "noodles")
          return (
            <g key={slot} className="story-noodle">
              <path d={`M ${r.x} ${r.y + r.h} Q ${r.x + r.w / 2} ${r.y - 10} ${r.x + r.w} ${r.y + r.h / 2}`} stroke={PAL.y} strokeWidth={3} fill="none" />
              <path d={`M ${r.x} ${r.y + r.h} Q ${r.x + r.w / 2} ${r.y - 10} ${r.x + r.w} ${r.y + r.h / 2}`} stroke={PAL.o} strokeWidth={1} fill="none" strokeDasharray="2 6" />
            </g>
          );
        const size = Math.min(r.w, r.h);
        const s = Math.max(16, Math.floor(size / 16) * 16);
        const isPot = icon.startsWith("pot_");
        return (
          <g key={slot}>
            <PixelSprite icon={icon} x={Math.round(r.x + (r.w - s) / 2)} y={Math.round(r.y + (r.h - s) / 2)} size={s} />
            {isPot && <Steam x={Math.round(r.x + r.w / 2 - 8)} y={Math.round(r.y + (r.h - s) / 2) - 4} />}
          </g>
        );
      })}
    </>
  );
}

/* ------------------------------------------------------------------ NPCs */

interface NpcLook {
  hair: string;
  long: boolean;
  bun?: boolean;
  top: string;
  trim: string;
  shirt: string;
  hat?: string;
  glasses?: boolean;
  apron?: boolean;
}

const LOOKS: Record<NpcId, NpcLook> = {
  greeter_xiaolin: { hair: PAL.h, long: true, bun: true, top: PAL.r, trim: PAL.Y, shirt: PAL.W },
  server_xiaochen: { hair: PAL.H, long: false, top: PAL.W, trim: PAL.r, shirt: PAL.W, apron: true },
  noodle_master_wang: { hair: PAL.h, long: false, top: PAL.W, trim: PAL.r, shirt: PAL.W, hat: PAL.r },
  manager_zhou: { hair: PAL.h, long: true, top: "#4A4550", trim: PAL.Y, shirt: PAL.W },
  local_friend_anu: { hair: PAL.H, long: false, top: PAL.m, trim: PAL.p, shirt: PAL.m, glasses: true },
};

function face(expr: NpcExpression): R[] {
  const o = PAL.o;
  const out: R[] = [];
  // brows
  if (expr === "confused") out.push([12, 13, 4, 1, o], [20, 12, 4, 1, o], [15, 12, 1, 1, o]);
  else if (expr === "surprised") out.push([12, 11, 4, 1, o], [20, 11, 4, 1, o]);
  else out.push([12, 13, 4, 1, o], [20, 13, 4, 1, o]);
  // eyes
  if (expr === "happy_delighted") out.push([12, 16, 1, 1, o], [13, 15, 2, 1, o], [15, 16, 1, 1, o], [20, 16, 1, 1, o], [21, 15, 2, 1, o], [23, 16, 1, 1, o]);
  else if (expr === "surprised") out.push([12, 14, 4, 4, PAL.W], [13, 15, 2, 2, o], [20, 14, 4, 4, PAL.W], [21, 15, 2, 2, o]);
  else if (expr === "confused") out.push([13, 15, 2, 2, o], [21, 16, 2, 1, o]);
  else out.push([13, 15, 2, 2, o], [21, 15, 2, 2, o]);
  // cheeks
  if (expr === "happy_delighted" || expr === "welcoming") out.push([11, 18, 2, 1, PAL.m], [23, 18, 2, 1, PAL.m]);
  // mouth
  if (expr === "happy_delighted") out.push([15, 19, 6, 1, o], [15, 20, 6, 1, PAL.R], [16, 21, 4, 1, o], [15, 20, 1, 1, o], [20, 20, 1, 1, o]);
  else if (expr === "surprised") out.push([16, 19, 4, 1, o], [16, 20, 1, 2, o], [19, 20, 1, 2, o], [17, 20, 2, 2, PAL.R], [16, 22, 4, 1, o]);
  else if (expr === "confused") out.push([15, 20, 2, 1, o], [17, 21, 2, 1, o], [19, 20, 2, 1, o]);
  else if (expr === "explaining") out.push([16, 20, 4, 1, o], [17, 21, 2, 1, PAL.R]);
  else out.push([15, 19, 1, 1, o], [16, 20, 4, 1, o], [20, 19, 1, 1, o]);
  return out;
}

function NpcBody({ id, expr }: { id: NpcId; expr: NpcExpression }) {
  const L = LOOKS[id];
  const o = PAL.o;
  const skin = PAL.s;
  // Torso & legs (36×64 grid).
  const body: R[] = [
    [6, 26, 24, 38, o],
    [7, 27, 22, 37, L.top],
    [15, 26, 6, 5, L.shirt],
    [17, 26, 2, 3, skin],
    [7, 27, 1, 37, L.trim],
    [28, 27, 1, 37, L.trim],
  ];
  if (L.apron) body.push([10, 40, 16, 24, o], [11, 41, 14, 23, PAL.r], [16, 44, 4, 3, PAL.Y]);
  if (id === "manager_zhou") body.push([20, 32, 5, 3, PAL.Y], [20, 32, 5, 1, o]);
  if (id === "local_friend_anu") body.push([12, 27, 1, 10, PAL.W], [23, 27, 1, 10, PAL.W], [11, 50, 14, 6, PAL.p]);
  // Arms
  const arms: R[] = [];
  const armL: R[] = [[2, 28, 5, 22, o], [3, 29, 3, 18, L.top], [3, 47, 3, 3, skin]];
  const armR: R[] = [[29, 28, 5, 22, o], [30, 29, 3, 18, L.top], [30, 47, 3, 3, skin]];
  if (expr === "happy_delighted") {
    // right arm raised, waving
    arms.push(...armL, [29, 8, 5, 22, o], [30, 12, 3, 18, L.top], [30, 7, 4, 5, skin], [29, 6, 6, 1, o], [34, 5, 1, 2, o], [35, 9, 1, 2, o]);
  } else if (expr === "explaining") {
    // left arm pointing out to the scene
    arms.push(...armR, [-8, 32, 15, 5, o], [-7, 33, 13, 3, L.top], [-11, 33, 4, 3, skin], [-12, 34, 1, 1, o]);
  } else if (expr === "surprised") {
    arms.push([1, 18, 5, 14, o], [2, 22, 3, 10, L.top], [2, 18, 3, 4, skin], [30, 18, 5, 14, o], [31, 22, 3, 10, L.top], [31, 18, 3, 4, skin], [2, 32, 4, 18, o], [30, 32, 4, 18, o]);
  } else if (expr === "confused") {
    // hand scratching the head
    arms.push(...armL, [29, 12, 5, 20, o], [30, 16, 3, 15, L.top], [28, 10, 5, 5, skin], [29, 32, 4, 18, o]);
  } else arms.push(...armL, ...armR);
  // Head
  const head: R[] = [[10, 6, 16, 20, o], [11, 7, 14, 18, skin], [11, 22, 14, 3, PAL.S], [10, 15, 1, 4, PAL.S], [25, 15, 1, 4, PAL.S]];
  const hair: R[] = [[9, 3, 18, 8, o], [10, 4, 16, 6, L.hair], [10, 10, 3, 4, L.hair], [23, 10, 3, 4, L.hair]];
  if (L.long) hair.push([8, 8, 3, 20, o], [9, 9, 2, 18, L.hair], [25, 8, 3, 20, o], [25, 9, 2, 18, L.hair]);
  if (L.bun) hair.push([14, -1, 8, 5, o], [15, 0, 6, 4, L.hair], [21, 1, 2, 2, PAL.r]);
  if (L.hat) hair.push([9, 2, 18, 4, o], [10, 3, 16, 2, L.hat]);
  if (L.glasses) hair.push([11, 14, 6, 4, o], [12, 15, 4, 2, "#E6F2F8"], [19, 14, 6, 4, o], [20, 15, 4, 2, "#E6F2F8"], [17, 15, 2, 1, o]);
  const tilt = expr === "confused" ? "rotate(-8 18 24)" : undefined;
  return (
    <g>
      <Rects rects={body} />
      <Rects rects={arms} />
      <g transform={tilt}>
        <Rects rects={head} />
        <Rects rects={hair.slice(0, L.glasses ? hair.length - 5 : hair.length)} />
        <Rects rects={face(expr)} />
        {L.glasses && <Rects rects={hair.slice(hair.length - 5)} />}
      </g>
      {expr === "confused" && (
        <g data-testid="npc-confused-bubble">
          <Rects rects={[[27, 6, 2, 3, "#7EC8F0"], [26, 8, 4, 2, "#7EC8F0"], [26, 6, 1, 1, o]]} />
          <Rects rects={[[30, -12, 12, 11, o], [31, -11, 10, 9, PAL.W], [33, -1, 2, 2, o], [34, -9, 4, 1, o], [37, -8, 1, 2, o], [35, -6, 2, 1, o], [35, -5, 1, 1, o], [35, -3, 1, 1, o]]} />
        </g>
      )}
      {expr === "surprised" && <Rects rects={[[30, -6, 2, 6, o], [34, -8, 2, 6, o], [38, -6, 2, 6, o]]} />}
    </g>
  );
}

export function PixelNpc({ id, expression, size = 2 }: { id: NpcId; expression: NpcExpression; size?: number }) {
  return (
    <svg viewBox="-14 -14 54 80" width={54 * size} height={80 * size} shapeRendering="crispEdges" aria-label={`${NPC_WORD[id].name} · ${expression}`} role="img" data-expression={expression}>
      <NpcBody id={id} expr={expression} />
    </svg>
  );
}

/* ------------------------------------------------------------------ stage */

export interface StageProps {
  backgroundId: BackgroundId;
  npcId: NpcId;
  expression: NpcExpression;
  hotspots: SceneHotspot[];
  onPick(h: SceneHotspot): void;
  /** The NPC's subtitle box, laid over the bottom of the stage. */
  subtitle?: ReactNode;
  /** In-scene overlay (tablet / sauce bar). */
  overlay?: ReactNode;
}

export function PixelStage({ backgroundId, npcId, expression, hotspots, onPick, subtitle, overlay }: StageProps) {
  const [hover, setHover] = useState<string | null>(null);
  const npc = HOTSPOT_SLOTS.npc;
  return (
    <div className="relative w-full select-none overflow-hidden border-[1.5px] border-charcoal bg-charcoal shadow-[3px_3px_0_#37343A]" style={{ aspectRatio: "16 / 9" }} data-testid="story-stage" data-background={backgroundId} data-expression={expression}>
      <svg viewBox={`0 0 ${VW} ${VH}`} className="absolute inset-0 h-full w-full" shapeRendering="crispEdges" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <Background id={backgroundId} />
        <SlotArt bg={backgroundId} hotspots={hotspots} />
        <g transform={`translate(${(npc.x / 100) * VW - 6} ${(npc.y / 100) * VH - 8}) scale(1.75)`}>
          <g className={expression === "happy_delighted" ? "story-bounce" : undefined}>
            <g transform="translate(14 14)">
              <NpcBody id={npcId} expr={expression} />
            </g>
          </g>
        </g>
      </svg>
      {hotspots.map((h) => {
        const g = glossFor(h);
        const active = hover === h.id;
        return (
          <div
            key={h.id}
            role="button"
            tabIndex={0}
            data-testid={h.isNpc ? "hotspot-npc" : "hotspot"}
            data-word={h.word}
            aria-label={`${h.word} · ${h.pinyin} · ${g}`}
            className={`absolute cursor-pointer outline-none ${active ? "outline-[1.5px] outline-dashed outline-offset-0 outline-[#FF3737]" : "focus-visible:outline-[1.5px] focus-visible:outline-dashed focus-visible:outline-[#FF3737]"}`}
            style={{ left: `${h.bounds.x}%`, top: `${h.bounds.y}%`, width: `${h.bounds.w}%`, height: `${h.bounds.h}%` }}
            onMouseEnter={() => setHover(h.id)}
            onMouseLeave={() => setHover((v) => (v === h.id ? null : v))}
            onFocus={() => setHover(h.id)}
            onBlur={() => setHover((v) => (v === h.id ? null : v))}
            onClick={() => onPick(h)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                onPick(h);
              }
            }}
          >
            {active && (
              <span
                data-testid="hotspot-tooltip"
                className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-none border-[1.5px] border-[#37343A] bg-[#FFFDF9] px-2 py-0.5 text-[12px] text-charcoal shadow-[2px_2px_0_#37343A]"
                style={h.bounds.y > 18 ? { bottom: "calc(100% + 4px)" } : { top: "calc(100% + 4px)" }}
              >
                <b lang="zh-Hans" className="font-zh">{h.word}</b>
                <span className="mx-1 text-charcoal/40">·</span>
                <span className="text-ruby">{h.pinyin}</span>
                <span className="mx-1 text-charcoal/40">·</span>
                <span>{g}</span>
              </span>
            )}
          </div>
        );
      })}
      {overlay && <div className="absolute inset-0 z-10">{overlay}</div>}
      {subtitle && <div className="absolute inset-x-0 bottom-0 z-[5]">{subtitle}</div>}
    </div>
  );
}
