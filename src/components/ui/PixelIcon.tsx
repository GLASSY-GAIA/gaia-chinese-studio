import { EDITION } from "@/config/appEdition";
import { memo } from "react";

/*
 * 16×16 pixel icons: one charcoal outline (#37343A) and the four app pastels, drawn on a grid and
 * rendered as crisp SVG rects. They replace emoji and vector glyphs so every icon shares one style.
 *
 *   o outline   r rose   g sage   l lavender   y butter   w paper
 */

const FILL: Record<string, string> = {
  o: "#37343A",
  r: EDITION.palette.mid,
  g: "#C9DCC5",
  l: EDITION.palette.alt,
  y: "#F6E2A6",
  w: "#FFFBF6",
};

type Grid = string[];
const E = "................";

const pad = (rows: string[], top = 0): Grid => {
  const out = [...Array(top).fill(E), ...rows.map((r) => r.padEnd(16, ".").slice(0, 16))];
  while (out.length < 16) out.push(E);
  return out.slice(0, 16);
};
const mirror = (g: Grid): Grid => g.map((r) => [...r].reverse().join(""));
const swap = (g: Grid, from: string, to: string): Grid => g.map((r) => r.split(from).join(to));
const paint = (g: Grid, cells: Array<[number, number, string]>): Grid => {
  const out = g.map((r) => [...r]);
  for (const [x, y, c] of cells) out[y][x] = c;
  return out.map((r) => r.join(""));
};
/** Place a small grid inside a 16×16 canvas. */
const place = (base: Grid, part: string[], x: number, y: number): Grid => {
  const out = base.map((r) => [...r]);
  part.forEach((row, dy) => [...row].forEach((c, dx) => c !== "." && (out[y + dy][x + dx] = c)));
  return out.map((r) => r.join(""));
};

const HEART = pad(
  [
    "..oooo....oooo..",
    ".orrrro..orrrro.",
    "orrwrrroorrrrrro",
    "orwwrrrrrrrrrrro",
    "orrrrrrrrrrrrrro",
    "orrrrrrrrrrrrrro",
    ".orrrrrrrrrrrro.",
    "..orrrrrrrrrro..",
    "...orrrrrrrro...",
    "....orrrrrro....",
    ".....orrrro.....",
    "......orro......",
    ".......oo.......",
  ],
  2,
);

const PLAY = pad(
  [
    "....oo..........",
    "....oroo........",
    "....orrroo......",
    "....orrrrroo....",
    "....orrrrrrroo..",
    "....orrrrrrrrro.",
    "....orrrrrrrrro.",
    "....orrrrrrroo..",
    "....orrrrroo....",
    "....orrroo......",
    "....oroo........",
    "....oo..........",
  ],
  2,
);

const TRI = ["oo......", "oroo....", "orrroo..", "orrrrroo", "orrrrrro", "orrrrrro", "orrrrroo", "orrroo..", "oroo....", "oo......"];
const BAR = ["oo", "oo", "oo", "oo", "oo", "oo", "oo", "oo", "oo", "oo"];
const SKIP_FWD = place(place(pad([]), TRI, 3, 3), BAR, 12, 3);

const CHEV_LEFT = pad(
  [
    "......oo....oo..",
    ".....oo....oo...",
    "....oo....oo....",
    "...oo....oo.....",
    "..oo....oo......",
    "..oo....oo......",
    "...oo....oo.....",
    "....oo....oo....",
    ".....oo....oo...",
    "......oo....oo..",
  ],
  3,
);

const LOOP = pad(
  [
    "..........o.....",
    "...ooooooooo....",
    "..o.......o.....",
    ".o..............",
    ".o..............",
    ".o............o.",
    ".o............o.",
    "..............o.",
    "..............o.",
    ".....o.......o..",
    "....ooooooooo...",
    ".....o..........",
  ],
  2,
);

const ICONS = {
  /** STORY: a steaming hot pot (火锅). */
  hotpot: [
    "...l....l....l..",
    "....l....l....l.",
    "...l....l....l..",
    "....l....l......",
    "..oooooooooooo..",
    ".orrryrrrrgrrro.",
    ".orgrrrryrrrrro.",
    "oooooooooooooooo",
    "o.owwwwwwwwwwo.o",
    "..owwwwwwwwwwo..",
    "..orrrrrrrrrro..",
    "...owwwwwwwwo...",
    "....oooooooo....",
    "...oyyyyyyyyo...",
    "...oooooooooo...",
    "................",
  ],
  book: pad(
    [
      ".oooooo..oooooo.",
      "owwwwwwoowwwwwwo",
      "owllllwoowllllwo",
      "owwwwwwoowwwwwwo",
      "owllllwoowllllwo",
      "owwwwwwoowwwwwwo",
      "owlllwwoowlllwwo",
      "owwwwwwoowwwwwwo",
      "owwwwwwoowwwwwwo",
      "oooooooooooooooo",
      "orrrrrrrrrrrrrro",
      ".oooooooooooooo.",
    ],
    2,
  ),
  clapper: pad(
    [
      ".oooooooooooooo.",
      ".olloolloolloolo",
      ".oooooooooooooo.",
      ".orrrrrrrrrrrro.",
      ".orwwwwwwwwwwro.",
      ".orwwwwwwwwwwro.",
      ".orwwwwwwwwwwro.",
      ".orwwwwwwwwwwro.",
      ".orrrrrrrrrrrro.",
      ".oooooooooooooo.",
    ],
    3,
  ),
  heart: HEART,
  "heart-empty": swap(HEART, "r", "w"),
  sprout: pad(
    [
      ".oooo......oooo.",
      "oggggo....oggggo",
      "ogggggo..ogggggo",
      ".oggggooooggggo.",
      "..oooooggooooo..",
      "......oggo......",
      "......oggo......",
      "......oggo......",
      "..oooooooooooo..",
      "..orrrrrrrrrro..",
      "...orrrrrrrro...",
      "...orrrrrrrro...",
      "....oooooooo....",
    ],
    2,
  ),
  mic: pad(
    [
      "......oooo......",
      ".....orrrro.....",
      ".....orwrro.....",
      ".....orwrro.....",
      ".....orrrro.....",
      "...o.orrrro.o...",
      "...o.orrrro.o...",
      "...o..oooo..o...",
      "....o......o....",
      ".....oooooo.....",
      ".......oo.......",
      ".......oo.......",
      ".....oooooo.....",
    ],
    1,
  ),
  question: pad(
    [
      ".....oooooo.....",
      "....oo....oo....",
      "....oo....oo....",
      "..........oo....",
      ".........oo.....",
      "........oo......",
      ".......oo.......",
      ".......oo.......",
      "................",
      ".......oo.......",
      ".......oo.......",
    ],
    2,
  ),
  "chevrons-left": CHEV_LEFT,
  "chevrons-right": mirror(CHEV_LEFT),
  flame: pad(
    [
      ".......oo.......",
      "......orro......",
      "......orro......",
      ".....orrrro.....",
      "....orrrrrro....",
      "...orrryrrrro...",
      "...orryyyyrro...",
      "..orryyyyyyrro..",
      "..orryywwyyrro..",
      "..orryywwyyrro..",
      "..orryyyyyyrro..",
      "...orryyyyrro...",
      "....orrrrrro....",
      ".....oooooo.....",
    ],
    1,
  ),
  garden: pad(
    [
      ".....oooooo.....",
      "...oogggggggoo..",
      "..oggggggggggo..",
      ".ogggggggggwggo.",
      ".oggwgggggggggo.",
      ".oggggggggggggo.",
      "..oggggggggggo..",
      "....oooooooo....",
      ".......oo.......",
      ".......oo.......",
      "...oooooooooo...",
      "...oyyyyyyyyo...",
      "....oyyyyyyo....",
      "....oooooooo....",
    ],
    1,
  ),
  play: PLAY,
  pause: pad(["...oooo..oooo...", ...Array(8).fill("...orro..orro..."), "...oooo..oooo..."], 3),
  stop: pad(["...oooooooooo...", ...Array(8).fill("...orrrrrrrro..."), "...oooooooooo..."], 3),
  note: pad(
    [
      ".....ooooooooo..",
      ".....orrrrrrro..",
      ".....ooooooooo..",
      ".....o.......o..",
      ".....o.......o..",
      ".....o.......o..",
      ".....o.......o..",
      ".....o.......o..",
      "..oooo....oooo..",
      ".orrro...orrro..",
      "orrrro..orrrro..",
      "orrrro..orrrro..",
      ".oooo...oooo....",
    ],
    1,
  ),
  headphones: pad(
    [
      "....oooooooo....",
      "...o........o...",
      "..o..........o..",
      ".o............o.",
      ".o............o.",
      ".o............o.",
      "ooooo......ooooo",
      "orrro......orrro",
      "orrro......orrro",
      "orrro......orrro",
      "orrro......orrro",
      "ooooo......ooooo",
    ],
    2,
  ),
  gear: pad(
    [
      "......oooo......",
      "..oo..ollo..oo..",
      ".ollooollooollo.",
      ".ollllllllllllo.",
      "..olloooooollo..",
      "ollllo....ollllo",
      "ollllo....ollllo",
      "ollllo....ollllo",
      "ollllo....ollllo",
      "..olloooooollo..",
      ".ollllllllllllo.",
      ".ollooollooollo.",
      "..oo..ollo..oo..",
      "......oooo......",
    ],
    1,
  ),
  sliders: pad(
    [
      "........oooo....",
      "ooooooooolloooo.",
      "........oooo....",
      "................",
      "...oooo.........",
      "oooorroooooooooo",
      "...oooo.........",
      "................",
      "..........oooo..",
      "oooooooooooggooo",
      "..........oooo..",
    ],
    2,
  ),
  "skip-forward": SKIP_FWD,
  "skip-back": mirror(SKIP_FWD),
  loop: LOOP,
  "repeat-one": paint(LOOP, [
    [7, 5, "r"],
    [8, 5, "r"],
    [6, 6, "r"],
    [7, 6, "r"],
    [8, 6, "r"],
    [7, 7, "r"],
    [8, 7, "r"],
    [7, 8, "r"],
    [8, 8, "r"],
    [7, 9, "r"],
    [8, 9, "r"],
    [7, 10, "r"],
    [8, 10, "r"],
  ]),
  paragraph: pad(
    [
      "....oooooooo....",
      "...orrrrro.o....",
      "...orrrrro.o....",
      "...orrrrro.o....",
      "...orrrrro.o....",
      "....oooooo.o....",
      ".........o.o....",
      ".........o.o....",
      ".........o.o....",
      ".........o.o....",
      ".........o.o....",
      ".........o.o....",
    ],
    2,
  ),
  speaker: pad(
    [
      "........o.......",
      ".......oo.......",
      "......olo...o...",
      ".oooooolo....o..",
      ".ollllllo.o..o..",
      ".ollllllo.o..o..",
      ".ollllllo.o..o..",
      ".oooooolo....o..",
      "......olo...o...",
      ".......oo.......",
      "........o.......",
    ],
    3,
  ),
  trash: pad(
    [
      "......oooo......",
      "..oooooooooooo..",
      "..orrrrrrrrrro..",
      "..oooooooooooo..",
      "...owwwwwwwwo...",
      "...owlwwlwwlo...",
      "...owlwwlwwlo...",
      "...owlwwlwwlo...",
      "...owlwwlwwlo...",
      "...owlwwlwwlo...",
      "...owwwwwwwwo...",
      "....oooooooo....",
    ],
    2,
  ),
  close: pad(
    [
      "..oo........oo..",
      "...oo......oo...",
      "....oo....oo....",
      ".....oo..oo.....",
      "......oooo......",
      "......oooo......",
      ".....oo..oo.....",
      "....oo....oo....",
      "...oo......oo...",
      "..oo........oo..",
    ],
    3,
  ),
  plus: pad(
    [
      "......oooo......",
      "......orro......",
      "......orro......",
      "..ooooorrooooo..",
      "..orrrrrrrrrro..",
      "..orrrrrrrrrro..",
      "..ooooorrooooo..",
      "......orro......",
      "......orro......",
      "......oooo......",
    ],
    3,
  ),
  minus: pad(["..oooooooooooo..", "..orrrrrrrrrro..", "..orrrrrrrrrro..", "..oooooooooooo.."], 6),
} satisfies Record<string, Grid>;

export type PixelIconName = keyof typeof ICONS;
export const PIXEL_ICON_NAMES = Object.keys(ICONS) as PixelIconName[];
export const pixelIconGrid = (name: PixelIconName): Grid => ICONS[name];

/** A 16×16 pixel icon drawn at 16 or 20 px (any integer multiple stays crisp). */
export const PixelIcon = memo(function PixelIcon({ name, size = 16, title, className }: { name: PixelIconName; size?: 16 | 18 | 20 | 24 | 32; title?: string; className?: string }) {
  const grid = ICONS[name];
  const rects: Array<[number, number, number, string]> = [];
  grid.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === ch) end++;
      if (FILL[ch]) rects.push([x, y, end - x, FILL[ch]]);
      x = end;
    }
  });
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`inline-block shrink-0 align-[-3px] ${className ?? ""}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {rects.map(([x, y, w, fill]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={1} fill={fill} />
      ))}
    </svg>
  );
});
