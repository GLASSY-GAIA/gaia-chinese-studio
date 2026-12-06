import { type Grid, outline } from "../garden/sprites";

/**
 * Original 16×16 (pets) and 16×24 (plants) pixel art for the companion widget. Each sprite is a
 * fill grid; `outline()` adds the 1px ink border the rest of the app uses. "." is transparent.
 * Drawn for GLASSY-GAIA (side-view chibi style); no third-party tiles are traced or copied.
 */

export const COMPANION_PALETTE: Record<string, string> = {
  k: "#2B2523", // ink
  w: "#FFFFFF",
  c: "#FFF9F1",
  p: "#F5D5DD", // blush
  q: "#F7A8B8", // light pink
  x: "#D66885", // pink accent
  r: "#D77992",
  R: "#B95C76",
  v: "#C3A3E0", // violet
  l: "#D8D0F0", // lavender
  L: "#A99AD6",
  a: "#8FC1E3", // sky blue
  A: "#5B86B5", // deep blue
  i: "#CFE8F5", // ice / belly
  s: "#C9DCC5",
  g: "#8FB289",
  G: "#5E8C61",
  H: "#3F6B4B",
  y: "#E9B949",
  Y: "#F6E2A6",
  o: "#E08E45",
  O: "#C8553D",
  m: "#E7C39B", // tan
  b: "#B08968",
  B: "#7A5C47",
  h: "#5C4033", // dark brown
  n: "#B9B4BE", // grey
  N: "#7D7684",
  t: "#E07A5F", // terracotta pot
  T: "#B85C45",
  d: "#9C7A5B",
};

export type PetId =
  | "cat"
  | "unicorn"
  | "dog"
  | "hamster"
  | "fish"
  | "bird"
  | "mouse"
  | "beaver"
  | "otter"
  | "dolphin"
  | "whale"
  | "platypus"
  | "sea_lion";

export type PlantId = "sprout" | "rose" | "sunflower" | "lily" | "cactus" | "sakura" | "lotus" | "bamboo" | "pine";

/* ------------------------------------------------------------------ pets (fill ≤ 14×14) */
const PETS: Record<PetId, Grid> = {
  cat: [
    "..w...w.......",
    ".wpw.wpw......",
    ".wwwwwww......",
    ".wkwwwkw.....w",
    ".wwwrwww.....w",
    "..wwwww.....ww",
    "..wwwwwwwwwww.",
    "..wwwwwwwwwww.",
    "..wwwwwwwwwww.",
    "..ww.ww..ww.ww",
    "..nn.nn..nn.nn",
  ],
  unicorn: [
    "...........y..",
    "..........yy..",
    "........vwww..",
    ".......vxwkww.",
    ".......xowwwwq",
    "......xoywww..",
    ".v....oywww...",
    "vxo.wwwwwww...",
    "xoywwwwwwww...",
    "oy.wwwwwwwww..",
    "...wwwwwwwww..",
    "...ww.w..w.ww.",
    "...ww.w..w.ww.",
    "...LL.L..L.LL.",
  ],
  dog: [
    "........mmm...",
    ".......mmkmm..",
    "......BmmmmmB.",
    "......BmmmmBBk",
    ".b....BmmmmB..",
    ".b.....bbbb...",
    "..bbbbbbbbbb..",
    "..bbBBBbbbbb..",
    "..bbBBBwwwbb..",
    "..bbbbbwwwbb..",
    "..bb.bb..bb.bb",
    "..ww.ww..ww.ww",
  ],
  hamster: [
    "..............",
    "...oo....oo...",
    "..oqo....oqo..",
    "..oooooooooo..",
    ".oookoooookoo.",
    ".oooooxxooooo.",
    ".occoooooocco.",
    ".occcccccccco.",
    ".oocccccccooo.",
    "..oooooooooo..",
    "...q......q...",
  ],
  fish: [
    "..............",
    "......aa......",
    ".....aAAa.....",
    "a...aaaaaaa...",
    "aa.aaiaaaakaa.",
    "aaaaaiiaaaaaay",
    "aa.aaiaaaaaa..",
    "a...aaaaaaa...",
    ".....aAAa.....",
    "......aa......",
  ],
  bird: [
    "......yyy.....",
    ".....yyyyy....",
    ".....yykyyoo..",
    ".....yyyyyo...",
    "..aaayyyyy....",
    ".aaayyYYYyy...",
    "aaa.yYYYYYy...",
    "aa..yyYYYyy...",
    ".....yyyyy....",
    "......o.o.....",
    ".....oo.oo....",
  ],
  mouse: [
    "..............",
    "........nn....",
    ".......nqqn...",
    ".......nqnnn..",
    "......nnnnkn..",
    "......nnnnnnq.",
    "..nnnnnnnnnn..",
    ".nnnnnnnnnn...",
    "q.nnnnnnnnn...",
    "q..nn....nn...",
    ".qq...........",
  ],
  beaver: [
    "........bbb...",
    ".......bbkbb..",
    ".......bbbbbh.",
    ".......bbbbbw.",
    ".....bbbbbbb..",
    "....bbbbbbbb..",
    "...bbbmmmbbb..",
    "...bbbmmmbbb..",
    "hhh.bbmmmbb...",
    "hHhh.bb..bb...",
    "hhhh..........",
  ],
  otter: [
    ".........bbb..",
    "........bmkmb.",
    "........bmmmbh",
    ".......bbmmb..",
    "......bbbbb...",
    ".....bbbbbb...",
    "....bbbmmbb...",
    "...bbbbmmbb...",
    "..bbbbbbbbb...",
    ".bb.bb..bb....",
    "bb............",
  ],
  dolphin: [
    "..............",
    ".......a......",
    "......aa......",
    ".....aaaaaa...",
    "...aaaaaakaa..",
    "a.aaaaaaaaaaAA",
    "aaaaiiiiiiaa..",
    "aa..aiiiia....",
    "a.....aa......",
    "..............",
  ],
  whale: [
    "..a.a.........",
    "...a..........",
    "..AAAAAA......",
    ".AAAAAAAAA....",
    "AAAkAAAAAAA.AA",
    "AAAAAAAAAAAAAA",
    "AiiiiiiiAAAA.A",
    ".iiiiiiiiAA...",
    "..iiiiiiA.....",
  ],
  platypus: [
    "..............",
    "........hhhh..",
    ".......hhkhhh.",
    ".....hhhhhhNNN",
    "...hhhhhhhhNNN",
    "bbbhhhhhhhh...",
    "bBbhhhhhhhh...",
    "bbb.hhhhhh....",
    "....oo..oo....",
  ],
  sea_lion: [
    "........NN....",
    ".......NNkN...",
    ".......NNNNnn.",
    ".......NNNN...",
    "......NNNN....",
    ".....NNNNN....",
    "....NNNnnN....",
    "...NNNNnnN....",
    "..NNNNNNNNN...",
    "NNNNN..NN.NN..",
  ],
};

/* ------------------------------------------------------------------ plants (fill ≤ 14×22) */
const POT = ["..tttttttttt..", "..TTTTTTTTTT..", "...tttttttt...", "...tttttttt...", "....tttttt...."];

const PLANT_TOPS: Record<PlantId, Grid> = {
  sprout: ["..............", "....gg..gg....", "...gssggssg...", "....gggsgg....", "......gg......", "......g.......", "......g......."],
  rose: [
    ".....rrr......",
    "....rRrRr.....",
    "....rrRrr.....",
    ".....rrr..rr..",
    "..gg..g..rRr..",
    ".gGgg.g...r...",
    "..gg.Gg..g....",
    "......gggg.gg.",
    "......g...gGg.",
    "..gg..g....g..",
    ".gGg..g.......",
    "..gggGg.......",
    "......g.......",
  ],
  sunflower: [
    "....y.y.y.....",
    "...yyyyyyy....",
    "..yyhhhhhyy...",
    "...yhBhBhy....",
    "..yyhhhhhyy...",
    "...yyyyyyy....",
    "....y.y.y.....",
    "......g.......",
    "..ggg.g.......",
    ".gGGg.g.ggg...",
    "..gggGg.gGGg..",
    "......gGggg...",
    "......g.......",
    "......g.......",
  ],
  lily: [
    "..w.......w...",
    "..ww.....ww...",
    "..wqw...wqw...",
    "...wwy.yww....",
    "....wwyww.....",
    "...w..g..w....",
    "......g.......",
    "..g...g...g...",
    "..gg..g..gg...",
    "...gg.g.gg....",
    "....ggggg.....",
    ".....ggg......",
  ],
  cactus: [
    ".....q.q......",
    "....qxqxq.....",
    ".....ggg......",
    "....gGgGg.....",
    ".g..gGgGg..g..",
    ".gg.gGgGg.gg..",
    ".Gg.gGgGg.gG..",
    "..gggGgGgggg..",
    "....gGgGg.....",
    "....gGgGg.....",
    "....gGgGg.....",
  ],
  sakura: [
    "...pp.qq.pp...",
    "..pqqpppqqpp..",
    ".pqqpqqpqqpqp.",
    ".ppqqpppqqpp..",
    "..pqpBpqpBpq..",
    "...pp.Bp.pp...",
    "......B.B.....",
    "......BBB.....",
    ".......B......",
    ".......B......",
    "......BBB.....",
  ],
  lotus: [
    "......q.......",
    ".....qxq......",
    "...q.qxq.q....",
    "...qqqxqqq....",
    "....qqqqq.....",
    "......g.......",
    ".aaGGGgGGGaa..",
    "aaGGGGGGGGGaa.",
    ".aaaaaaaaaaa..",
  ],
  bamboo: [
    "...g.....g....",
    "..gGg...gGg...",
    "...g.g.g.g....",
    "....gG.Gg.....",
    "....gs.sg.....",
    "....GG.GG.....",
    "....gs.sg..g..",
    ".g..gs.sg.gG..",
    ".Gg.GG.GGg....",
    "...ggs.sg.....",
    "....gs.sg.....",
    "....GG.GG.....",
    "....gs.sg.....",
  ],
  pine: [
    "......G.......",
    ".....GGG......",
    "....GgGgG.....",
    "......B..GGG..",
    "..GGG.B.GgGgG.",
    ".GgGgGB...B...",
    "....B.BBBBB...",
    "....BBB.......",
    "......B.......",
    "......BB......",
    ".......B......",
  ],
};

/** Which fill characters are flowers (hidden while the plant is still growing). */
const BLOOM = /[rRqxyhvwpY]/g;

export function petSprite(id: PetId): Grid {
  return outline(PETS[id] ?? PETS.cat);
}

/** Growth 0 = sprout in the pot, 1 = leafy (no flowers yet), 2 = full bloom. */
export function plantSprite(id: PlantId, growth: 0 | 1 | 2 = 2): Grid {
  const top = growth === 0 ? PLANT_TOPS.sprout : PLANT_TOPS[id] ?? PLANT_TOPS.sprout;
  const shaped = growth === 1 && id !== "sprout" ? top.map((r) => r.replace(BLOOM, (ch) => (ch === "w" && id === "lily" ? "g" : "g"))) : top;
  return outline([...shaped, ...POT]);
}

export const PET_IDS = Object.keys(PETS) as PetId[];
export const PLANT_IDS = Object.keys(PLANT_TOPS) as PlantId[];
