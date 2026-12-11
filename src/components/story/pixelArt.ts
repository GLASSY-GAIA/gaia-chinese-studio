/*
 * Procedural pixel art for the STORY pane: a shared palette, 16×16 food / object icons built from
 * small generators (plates, bowls, pots, cups) plus a few hand-drawn grids. Everything renders as
 * crispEdges SVG rects; no image files, so nothing extra ships to the Cloudflare Worker.
 *
 * Grid characters map to PAL below; "." is transparent.
 */

export const PAL: Record<string, string> = {
  o: "#37343A", // outline / ink
  k: "#1F1B22", // deep shadow
  w: "#FFFDF9", // paper white
  W: "#FFFFFF",
  c: "#FFF0EB", // brand tint
  p: "#FFC193", // brand soft (peach)
  m: "#FF8383", // brand mid (coral)
  r: "#FF3737", // brand strong (red)
  R: "#B8231F", // dark red
  b: "#D9352B", // mala broth
  t: "#F05A3C", // tomato
  e: "#F3E3B5", // clear broth
  y: "#F6E2A6", // butter
  Y: "#F2B544", // gold
  L: "#FFD27A", // lantern glow
  d: "#5B3A29", // dark wood
  n: "#8A5A3B", // wood
  N: "#B9804F", // light wood
  g: "#8CC56B", // veg green
  G: "#4E8A3A", // dark green
  s: "#F4C9A3", // skin
  S: "#D9A27E", // skin shade
  h: "#2E2530", // hair
  H: "#5A4038", // brown hair
  i: "#F49AA0", // meat pink
  I: "#FBE7E3", // fat white
  u: "#C9C2BC", // grey
  U: "#8E8790", // dark grey
  v: "#3E6B57", // booth green
  V: "#2C4F40",
  l: "#C9B8E8", // lavender
  q: "#7A4A2E", // sauce brown
  z: "#A9D3E8", // glass blue
};

export type Grid = string[];
const E = "................";

function blank(): string[][] {
  return Array.from({ length: 16 }, () => [...E]);
}
const out = (g: string[][]): Grid => g.map((r) => r.join(""));
function set(g: string[][], x: number, y: number, c: string) {
  if (y >= 0 && y < 16 && x >= 0 && x < 16) g[y][x] = c;
}
function hline(g: string[][], x0: number, x1: number, y: number, c: string) {
  for (let x = x0; x <= x1; x++) set(g, x, y, c);
}

/** An oval plate (rows 9–14) with food heaped on it. pattern picks the food look. */
function plate(food: string, accent: string, pattern: "stripes" | "marble" | "blob" | "rolls" | "cubes" | "balls" | "leaves" | "rings" | "sticks" | "slices"): Grid {
  const g = blank();
  // plate
  hline(g, 2, 13, 10, "o");
  hline(g, 1, 14, 11, "o");
  hline(g, 2, 13, 11, "W");
  hline(g, 1, 14, 12, "o");
  hline(g, 2, 13, 12, "u");
  hline(g, 3, 12, 13, "o");
  set(g, 1, 11, "o");
  set(g, 14, 11, "o");
  // food
  const rows: Array<[number, number, number]> = [
    [4, 5, 10],
    [5, 4, 11],
    [6, 3, 12],
    [7, 3, 12],
    [8, 3, 12],
    [9, 3, 12],
    [10, 4, 11],
  ];
  for (const [y, x0, x1] of rows) {
    set(g, x0 - 1, y, "o");
    set(g, x1 + 1, y, "o");
    for (let x = x0; x <= x1; x++) {
      let c = food;
      if (pattern === "stripes") c = (x + y) % 3 === 0 ? accent : food;
      else if (pattern === "marble") c = (x * 7 + y * 3) % 5 === 0 ? accent : (x + y) % 4 === 0 ? "I" : food;
      else if (pattern === "rolls") c = x % 3 === 0 ? "o" : y % 2 ? accent : food;
      else if (pattern === "cubes") c = x % 3 === 0 || y % 3 === 0 ? accent : food;
      else if (pattern === "balls") c = (x % 4 === 0 || y === 7) ? accent : food;
      else if (pattern === "leaves") c = x % 2 === 0 ? accent : food;
      else if (pattern === "rings") c = (x - 7) ** 2 + (y - 7) ** 2 < 4 ? accent : (x + y) % 2 ? food : accent;
      else if (pattern === "sticks") c = x % 2 === 0 ? food : accent;
      else if (pattern === "slices") c = y % 2 === 0 ? accent : food;
      else c = (x === 6 && y === 6) || (x === 9 && y === 8) ? accent : food;
      set(g, x, y, c);
    }
  }
  hline(g, 5, 10, 3, "o");
  return out(g);
}

/** A round bowl with a coloured filling and a topping fleck. */
function bowl(fill: string, topping: string): Grid {
  const g = blank();
  hline(g, 2, 13, 6, "o");
  hline(g, 3, 12, 7, fill);
  hline(g, 3, 12, 8, fill);
  set(g, 5, 7, topping);
  set(g, 9, 8, topping);
  set(g, 11, 7, topping);
  set(g, 2, 7, "o");
  set(g, 13, 7, "o");
  set(g, 2, 8, "o");
  set(g, 13, 8, "o");
  const body: Array<[number, number, number]> = [
    [9, 2, 13],
    [10, 3, 12],
    [11, 4, 11],
    [12, 5, 10],
  ];
  for (const [y, x0, x1] of body) {
    set(g, x0, y, "o");
    set(g, x1, y, "o");
    hline(g, x0 + 1, x1 - 1, y, y === 9 ? "W" : "w");
  }
  hline(g, 5, 10, 13, "o");
  hline(g, 4, 11, 14, "o");
  hline(g, 5, 10, 14, "r");
  return out(g);
}

/** A hot pot with handles; two colours make a 鸳鸯 twin pot. */
function pot(left: string, right: string = left, bits = ""): Grid {
  const g = blank();
  hline(g, 2, 13, 5, "o");
  for (let y = 6; y <= 8; y++) {
    set(g, 1, y, "o");
    set(g, 14, y, "o");
    for (let x = 2; x <= 13; x++) set(g, x, y, x < 8 ? left : right);
  }
  if (left !== right) for (let y = 6; y <= 8; y++) set(g, 8, y, "o");
  bits.split("").forEach((c, i) => set(g, 3 + ((i * 5) % 10), 6 + (i % 3), c));
  set(g, 0, 7, "o");
  set(g, 15, 7, "o");
  const body: Array<[number, number, number]> = [
    [9, 1, 14],
    [10, 1, 14],
    [11, 2, 13],
    [12, 3, 12],
  ];
  for (const [y, x0, x1] of body) {
    set(g, x0, y, "o");
    set(g, x1, y, "o");
    hline(g, x0 + 1, x1 - 1, y, y === 9 ? "U" : "o");
  }
  hline(g, 4, 11, 13, "o");
  hline(g, 3, 12, 14, "d");
  return out(g);
}

function cup(fill: string, glass = false): Grid {
  const g = blank();
  for (let y = 4; y <= 13; y++) {
    set(g, 4, y, "o");
    set(g, 11, y, "o");
    hline(g, 5, 10, y, y < 6 ? (glass ? "z" : "w") : fill);
  }
  hline(g, 4, 11, 3, "o");
  hline(g, 4, 11, 14, "o");
  if (glass) {
    set(g, 6, 7, "W");
    set(g, 6, 8, "W");
    set(g, 8, 6, "Y");
    set(g, 9, 6, "Y");
  }
  set(g, 10, 2, "G");
  set(g, 9, 1, "o");
  return out(g);
}

const H = (rows: string[]): Grid => {
  const r = rows.map((s) => s.padEnd(16, ".").slice(0, 16));
  while (r.length < 16) r.push(E);
  return r.slice(0, 16);
};

export const ICONS: Record<string, Grid> = {
  // broths
  pot_tomato: pot("t", "t", "rmrm"),
  pot_clear: pot("e", "e", "gGgN"),
  pot_twin: pot("t", "e", "rgmg"),
  pot_mala: pot("b", "b", "RYRY"),
  pot_mushroom: pot("N", "N", "qwqw"),
  pot_chicken: pot("y", "y", "IwgI"),
  // meats
  beef_slices: plate("i", "I", "stripes"),
  pork_slices: plate("m", "I", "slices"),
  wagyu: plate("i", "W", "marble"),
  tripe: plate("u", "U", "leaves"),
  beef_bowl: bowl("R", "g"),
  aorta: plate("y", "Y", "rings"),
  duck_intestine: plate("p", "I", "sticks"),
  fish_slices: plate("W", "u", "slices"),
  // signatures
  shrimp_paste: plate("m", "I", "blob"),
  tofu_roll: plate("Y", "y", "rolls"),
  noodles: bowl("y", "g"),
  ciba: plate("q", "y", "cubes"),
  gluten_puff: plate("Y", "N", "balls"),
  // veggies
  cabbage: plate("y", "g", "leaves"),
  tofu: plate("w", "u", "cubes"),
  potato: plate("y", "N", "slices"),
  enoki: plate("w", "y", "sticks"),
  corn: plate("Y", "y", "cubes"),
  // drinks
  sour_plum: cup("R"),
  lemon_water: cup("y", true),
  soy_milk: cup("w"),
  beer: cup("Y", true),
  // sauces
  sauce_sesame: bowl("q", "y"),
  sauce_garlic: bowl("y", "w"),
  sauce_cilantro: bowl("g", "G"),
  sauce_scallion: bowl("G", "g"),
  sauce_chili: bowl("r", "Y"),
  sauce_beef: bowl("R", "q"),
  sauce_oil: bowl("Y", "L"),
  // objects
  lantern: H([
    ".......oo.......",
    "......oYYo......",
    "....oooooooo....",
    "...orrrrrrrro...",
    "..orrLrrrrLrro..",
    "..orLLrrrrLLro..",
    "..orrrrrrrrrro..",
    "..orrLrrrrLrro..",
    "..orLLrrrrLLro..",
    "...orrrrrrrro...",
    "....oooooooo....",
    "......oYYo......",
    "......oYYo......",
    ".......YY.......",
    "......Y..Y......",
  ]),
  tablet: H([
    "................",
    ".oooooooooooooo.",
    ".owwwwwwwwwwwwo.",
    ".owrrwiiwttwwwo.",
    ".owrrwiiwttwwwo.",
    ".owwwwwwwwwwwwo.",
    ".owggwyywmmwwwo.",
    ".owggwyywmmwwwo.",
    ".owwwwwwwwwwwwo.",
    ".owwwwwwwrrrrwo.",
    ".owwwwwwwrrrrwo.",
    ".owwwwwwwwwwwwo.",
    ".oooooooooooooo.",
    "......oUUo......",
    "....oooooooo....",
  ]),
  kiosk: H([
    "...oooooooooo...",
    "...orrrrrrrro...",
    "...owwwwwwwwo...",
    "...owoooooowo...",
    "...owozzzzowo...",
    "...owozwwzowo...",
    "...owoooooowo...",
    "...owwwwwwwwo...",
    "...owwoooowwo...",
    "...owwwwwwwwo...",
    "...owwwwwwwwo...",
    "...oUUUUUUUUo...",
    "...oUUUUUUUUo...",
    "...oUUUUUUUUo...",
    "...oooooooooo...",
  ]),
  receipt: H([
    "....oooooooo....",
    "....owwwwwwo....",
    "....owooowwo....",
    "....owwwwwwo....",
    "....owoooowo....",
    "....owwwwwwo....",
    "....owoooowo....",
    "....owwwwwwo....",
    "....owoooowo....",
    "....owwwwwwo....",
    "....owwrrrwo....",
    "....owwwwwwo....",
    "....owowowoo....",
    "....o.o.o.o.....",
  ]),
  qr: H([
    "..oooooooooooo..",
    "..owwwwwwwwwwo..",
    "..owooowwoooowo.",
    "..owowowwowowwo.",
    "..owooowwoooowo.",
    "..owwwwwwwwwwo..",
    "..owowowoowowo..",
    "..owwowwowwowo..",
    "..owooowwowowo..",
    "..owowowowowwo..",
    "..owooowwoowoo..",
    "..owwwwwwwwwwo..",
    "..oooooooooooo..",
  ]),
  gift: H([
    "................",
    ".....oo..oo.....",
    "....orro.orro...",
    ".....orroorro...",
    "..oooooooooooo..",
    "..orrrrryrrrrro.",
    "..oooooooooooo..",
    "...ommmmymmmmo..",
    "...ommmmymmmmo..",
    "...ommmmymmmmo..",
    "...ommmmymmmmo..",
    "...ommmmymmmmo..",
    "...oooooooooooo.",
  ]),
  cake: H([
    ".......r........",
    ".......Y........",
    ".......w........",
    "...oooooooooo...",
    "..owwwwwwwwwwo..",
    "..omwmwmwmwmwo..",
    "..owwwwwwwwwwo..",
    "..oppppppppppo..",
    "..oppppppppppo..",
    "..ommmmmmmmmmo..",
    "..oppppppppppo..",
    ".oooooooooooooo.",
    ".ouuuuuuuuuuuuo.",
    "..oooooooooooo..",
  ]),
  card: H([
    "................",
    "................",
    ".oooooooooooooo.",
    ".orrrrrrrrrrrro.",
    ".owwwwwwwwwwwwo.",
    ".owooowwwwwwwwo.",
    ".owooowoooooowo.",
    ".owwwwwwwwwwwwo.",
    ".owwwwwoooooowo.",
    ".owwwwwwwwwwwwo.",
    ".oooooooooooooo.",
  ]),
  phone: H([
    ".....oooooo.....",
    "....owwwwwwo....",
    "....ozzzzzzo....",
    "....ozwzzzzo....",
    "....ozzzzzzo....",
    "....ozzzzwzo....",
    "....ozzzzzzo....",
    "....ozzzzzzo....",
    "....ozzzzzzo....",
    "....owwwwwwo....",
    "....owwoowwo....",
    ".....oooooo.....",
  ]),
  apron: H([
    "....oo....oo....",
    "...o..o..o..o...",
    "....oooooooo....",
    "....orrrrrro....",
    "....orrwwrro....",
    "....orrrrrro....",
    "..oorrrrrrrroo..",
    ".o.orrrrrrrro.o.",
    "...orrrrrrrro...",
    "...orryyyyrro...",
    "...orryrryrro...",
    "...orryyyyrro...",
    "...orrrrrrrro...",
    "...oooooooooo...",
  ]),
  towel: H([
    "................",
    "....w...w.......",
    ".....w...w......",
    "....w...w.......",
    "..oooooooooooo..",
    "..owwwwwwwwwwo..",
    "..owuuuuuuuuwo..",
    "..owwwwwwwwwwo..",
    "..owuuuuuuuuwo..",
    "..owwwwwwwwwwo..",
    "..oooooooooooo..",
  ]),
  napkin: H([
    "................",
    "....oooooooo....",
    "...owwwwwwwwo...",
    "..owwwwwwwwwwo..",
    "..owuuwwwwwwwo..",
    "..owwwuuwwwwwo..",
    "..owwwwwuuwwwo..",
    "..owwwwwwwwwwo..",
    "..oooooooooooo..",
    "..owwwwwwwwwwo..",
    "..oooooooooooo..",
  ]),
  chopsticks: H([
    "..............o.",
    ".............oN.",
    "............oNo.",
    "...........oNo..",
    "..........oNo.o.",
    ".........oNo.oN.",
    "........oNo.oNo.",
    ".......oNo.oNo..",
    "......oNo.oNo...",
    ".....oNo.oNo....",
    "....oNo.oNo.....",
    "...oNo.oNo......",
    "...oo.oNo.......",
    "......oo........",
  ]),
  ladle: H([
    "...........oo...",
    "..........oNo...",
    ".........oNo....",
    "........oNo.....",
    ".......oNo......",
    "..ooooooo.......",
    ".ouuuuuuuo......",
    ".ouououuuo......",
    ".ouuuuouuo......",
    "..ouuuuuo.......",
    "...ooooo........",
  ]),
  kettle: H([
    "......oooo......",
    ".....oUUUUo.....",
    "...oooooooooo...",
    "..ouuuuuuuuuuo..",
    ".oouuuuuuuuuuoo.",
    "o.ouuuuuuuuuuo.o",
    "o.ouuuuuuuuuuooo",
    ".oouuuuuuuuuuo..",
    "..ouuuuuuuuuuo..",
    "..oooooooooooo..",
  ]),
  box: H([
    "................",
    "...oooooooooo...",
    "..owwwwwwwwwwo..",
    ".oooooooooooooo.",
    ".owwwwwwwwwwwwo.",
    ".owwwwrrrrwwwwo.",
    ".owwwwrwwrwwwwo.",
    ".owwwwrrrrwwwwo.",
    ".owwwwwwwwwwwwo.",
    ".oooooooooooooo.",
  ]),
  fruit: H([
    "................",
    ".......G........",
    "......oGo.......",
    "....oooooooo....",
    "...orrrgggyyo...",
    "..orrWrggGyYyo..",
    "..orrrrgggyyyo..",
    "..oWWWWWWWWWWo..",
    "..ouuuuuuuuuuo..",
    "...oooooooooo...",
  ]),
  watermelon: H([
    "................",
    "................",
    ".oooooooooooooo.",
    ".orrrrrrrrrrrro.",
    "..orrorrrrorro..",
    "..orrrrrorrrro..",
    "...orrrrrrrro...",
    "....oggggggo....",
    ".....oGGGGo.....",
    "......oooo......",
  ]),
  sign: H([
    "................",
    "oooooooooooooooo",
    "orrrrrrrrrrrrrro",
    "orYYYrrYYYrrYYYo",
    "orYrrrrYrYrrYrro",
    "orYYYrrYYYrrYYYo",
    "orrrrrrrrrrrrrro",
    "oooooooooooooooo",
    "...o........o...",
  ]),
  door: H([
    "oooooooooooooooo",
    "onnnnnnoonnnnnno",
    "onLLLLnoonLLLLno",
    "onLooLnoonLooLno",
    "onLLLLnoonLLLLno",
    "onnnnnnoonnnnnno",
    "onnnnnYooYnnnnno",
    "onnnnnnoonnnnnno",
    "onLLLLnoonLLLLno",
    "onLooLnoonLooLno",
    "onLLLLnoonLLLLno",
    "onnnnnnoonnnnnno",
    "onnnnnnoonnnnnno",
    "oooooooooooooooo",
  ]),
  mask: H([
    "................",
    "...oooooooooo...",
    "..orrrrrrrrrro..",
    ".orrYrrrrrrYrro.",
    ".orooorrrrooorro",
    ".orowworrowworo.",
    ".orooorrrrooorro",
    ".orrrrrrrrrrrro.",
    ".orrrYrrrrYrrro.",
    "..orrrooooorro..",
    "...orrrrrrrro...",
    "....oooooooo....",
  ]),
  nail: H([
    "................",
    "....oo.oo.oo....",
    "...omoomoomo....",
    "...osoosoosoo...",
    "...osoosoosomo..",
    "...osssssssoso..",
    "...osssssssoso..",
    "...ossssssssso..",
    "....osssssssso..",
    ".....osssssso...",
    "......oooooo....",
  ]),
  shoe: H([
    "................",
    "................",
    "................",
    "....oooooo......",
    "...okkkkkko.....",
    "...okWkkkkkoo...",
    "...okkkkkkkkko..",
    "..okkkkkkkkkkko.",
    "..oooooooooooooo",
    "..oUUUUUUUUUUUUo",
    "...ooooooooooooo",
  ]),
  stove: H([
    "................",
    "................",
    "..oooooooooooo..",
    "..okkkkkkkkkko..",
    "..okkoooooookko.",
    "..okoUUUUUUokko.",
    "..okoUkkkkUokko.",
    "..okoUUUUUUokko.",
    "..okkoooooookko.",
    "..okkkkkkkrrkko.",
    "..oooooooooooo..",
  ]),
  ac: H([
    "................",
    ".oooooooooooooo.",
    ".owwwwwwwwwwwwo.",
    ".owwwwwwwwwggwo.",
    ".oooooooooooooo.",
    ".ouuuuuuuuuuuuo.",
    ".oooooooooooooo.",
    "..z..z..z..z....",
    "...z..z..z..z...",
    "..z..z..z..z....",
  ]),
  rice: bowl("W", "w"),
  dumplings: plate("w", "y", "balls"),
  noodle_long: bowl("y", "G"),
  snack: plate("Y", "q", "balls"),
};

/** Which icon stands for a hotspot word on stage. */
export const WORD_ICON: Record<string, string> = {
  海底捞: "sign",
  灯笼: "lantern",
  门口: "door",
  取号机: "kiosk",
  小吃: "snack",
  柠檬水: "lemon_water",
  西瓜: "watermelon",
  围裙: "apron",
  番茄锅: "pot_tomato",
  三鲜锅: "pot_clear",
  鸳鸯锅: "pot_twin",
  清油麻辣锅: "pot_mala",
  菌汤锅: "pot_mushroom",
  猪肚鸡锅: "pot_chicken",
  点餐平板: "tablet",
  精品肥牛: "beef_slices",
  猪梅花肉: "pork_slices",
  日本和牛: "wagyu",
  捞派毛肚: "tripe",
  捞派滑牛肉: "beef_bowl",
  黄喉: "aorta",
  鸭肠: "duck_intestine",
  巴沙鱼片: "fish_slices",
  招牌虾滑: "shrimp_paste",
  响铃卷: "tofu_roll",
  油面筋: "gluten_puff",
  红糖糍粑: "ciba",
  娃娃菜: "cabbage",
  冻豆腐: "tofu",
  香菜: "sauce_cilantro",
  酸梅汤: "sour_plum",
  豆浆: "soy_milk",
  啤酒: "beer",
  餐巾纸: "napkin",
  纸巾: "napkin",
  扫码: "qr",
  二维码: "qr",
  账单: "receipt",
  发票: "receipt",
  合同: "receipt",
  小料费: "receipt",
  小礼物: "gift",
  伴手礼: "gift",
  打包盒: "box",
  漏勺: "ladle",
  汤壶: "kettle",
  小料台: "sign",
  芝麻酱: "sauce_sesame",
  蒜泥: "sauce_garlic",
  牛肉粒: "sauce_beef",
  香油: "sauce_oil",
  小碗: "sauce_garlic",
  水果: "fruit",
  果盘: "fruit",
  美甲: "nail",
  擦鞋: "shoe",
  筷子: "chopsticks",
  公筷: "chopsticks",
  捞面: "noodle_long",
  捞派捞面: "noodles",
  表演: "sign",
  变脸: "mask",
  面具: "mask",
  餐具: "chopsticks",
  去渍笔: "card",
  热毛巾: "towel",
  手机: "phone",
  团购券: "card",
  代金券: "card",
  学生证: "card",
  定金: "card",
  生日蛋糕: "cake",
  灯牌: "sign",
  长寿面: "noodles",
  空调: "ac",
  饺子: "dumplings",
  小卡片: "card",
  包间: "door",
  米饭: "rice",
  电磁炉: "stove",
  明厨亮灶: "sign",
};

/** Run-length rects for a grid: [x, y, width, colour]. */
export function gridRects(grid: Grid): Array<[number, number, number, string]> {
  const rects: Array<[number, number, number, string]> = [];
  grid.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === ch) end++;
      if (PAL[ch]) rects.push([x, y, end - x, PAL[ch]]);
      x = end;
    }
  });
  return rects;
}
