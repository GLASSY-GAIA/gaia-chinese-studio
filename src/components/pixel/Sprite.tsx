import { EDITION } from "@/config/appEdition";

/**
 * Tiny pixel-art sprites rendered as crisp SVG rects (no image assets).
 * Each sprite is a string grid; characters map to palette colors.
 */

const PALETTE: Record<string, string> = {
  k: "#37343A", // outline
  w: "#FFFFFF",
  c: "#FFF9F1",
  p: EDITION.mascot.light,
  r: EDITION.mascot.dark,
  s: "#C9DCC5",
  g: "#8FB289",
  l: EDITION.palette.alt,
  y: "#E9B949",
  b: "#B08968",
};

const SPRITES: Record<string, string[]> = {
  // Mochi the Cat (12×11)
  mochi: [
    "..k......k..",
    ".kpk....kpk.",
    ".kwwkkkkwwk.",
    "kwwwwwwwwwwk",
    "kwkwwwwwwkwk",
    "kwwwwrrwwwwk",
    "kwpwwwwwwpwk",
    ".kwwwwwwwwk.",
    ".kwwkwwkwwk.",
    "..kkk..kkk..",
    "............",
  ],
  sprout: [
    "....gg......",
    "...gssg.gg..",
    "...gssggssg.",
    "....gggssg..",
    ".....kg.g...",
    "......g.....",
    "......g.....",
    "...bbbbbb...",
    "..bbbbbbbb..",
    "...bbbbbb...",
  ],
  // Film clapperboard with a sprout on top (original, for the VIDEO pane) (13×12)
  clapper: [
    "......g......",
    ".....gsg.....",
    "......g......",
    "kkkkkkkkkkkkk",
    "kwkkwwkkwwkkk",
    "kkkkkkkkkkkkk",
    "kllllllllllk.",
    "klpppppppplk.",
    "klpkkppppplk.",
    "klpppprrpplk.",
    "kllllllllllk.",
    "kkkkkkkkkkkk.",
  ],
  heart: [".rr.rr.", "rrrrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."],
  flame: ["...y...", "..yry..", ".yrrry.", ".yrrry.", "yrrrrry", ".yrrry.", "..yyy.."],
};

export function Sprite({ name, size = 4, className, title }: { name: keyof typeof SPRITES | string; size?: number; className?: string; title?: string }) {
  const grid = SPRITES[name] ?? SPRITES.heart;
  const h = grid.length;
  const w = Math.max(...grid.map((r) => r.length));
  return (
    <svg
      className={`pixelated ${className ?? ""}`}
      width={w * size}
      height={h * size}
      viewBox={`0 0 ${w} ${h}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {grid.flatMap((row, y) =>
        [...row].map((ch, x) => (PALETTE[ch] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PALETTE[ch]} /> : null)),
      )}
    </svg>
  );
}
