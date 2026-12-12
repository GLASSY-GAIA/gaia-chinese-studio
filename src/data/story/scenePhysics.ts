import type { BackgroundId } from "@/types/story";
import { pctBox, type Box, type PropPhysics, type SceneDecor, type ScenePhysics, type Surface } from "@/lib/story/scenePhysics";
import { METRO_DECOR } from "@/data/stories/metro/world";

/*
 * What holds every prop up, and how big it really is, for every story background.
 * Checked by tests/scene-physics.test.ts against the prop boxes in HOTSPOT_SLOTS
 * (src/lib/story/scenePhysics.ts explains the rules).
 *
 * Each prop: [support, largest real-world dimension in cm, kind]. Support is "floor", "wall",
 * "ceiling", "post", "screen", or the id of a surface listed for the scene.
 * Values are stage percentages; scenes drawn in 1200 × 675 units convert with `u`.
 */

const U = (v: number, of: number) => +((v / of) * 100).toFixed(2);
/** 1200 × 675 stage units → percent: a y line, an x range, or a box. */
const uy = (y: number) => U(y, 675);
const ux = (x: number) => U(x, 1200);
const ub = (x: number, y: number, w: number, h: number): Box => pctBox([x, y, w, h], 1200, 675);
/** A surface in 1200 × 675 units. */
const us = (y: number, x0: number, x1: number): Surface => [uy(y), ux(x0), ux(x1)];

const decor = (id: string, box: Box, phys: PropPhysics): SceneDecor => ({ id, box, phys });
const md = (bg: keyof typeof METRO_DECOR, id: string, phys: PropPhysics): SceneDecor => {
  const r = METRO_DECOR[bg]![id];
  return decor(id, ub(r[0], r[1], r[2], r[3]), phys);
};

/* Real sizes (largest dimension, cm) used across the stories. */
const CM = {
  ticket: 9, card: 9, phone: 15, watch: 22, cup: 14, bowl: 18, plate: 26, bottle: 25, can: 12,
  receipt: 20, paper: 35, book: 25, laptop: 34, monitor: 60, mic: 30, pen: 14,
  bag: 45, backpack: 45, suitcase: 70, umbrella: 90, umbrellaStand: 90, basket: 50,
  person: 170, rider: 180, bike: 170, car: 450, chair: 90, stool: 45, table: 120, desk: 160,
  counter: 300, bench: 180, fridge: 180, door: 220, tree: 600, plant: 90, lamp: 50,
} as const;

/* ------------------------------------------------------------------ 城市出行记 (Metro & DiDi), 1200 × 675 */

const METRO: Partial<Record<BackgroundId, ScenePhysics>> = {
  shanghai_metro_entrance: {
    floor: uy(410),
    walls: [ub(0, 150, 1200, 260)],
    props: {
      sign: ["wall", 300, "flat"],
      entrance: ["floor", 400, "fixture"],
      arrow: ["floor", 300, "flat"],
      crossing: ["floor", 600, "area"],
      bike: ["floor", CM.bike, "vehicle"],
      tree: ["floor", 700, "plant"],
    },
    decor: [md("shanghai_metro_entrance", "rider", ["floor", CM.rider, "vehicle"])],
  },
  metro_ticket_hall: {
    floor: uy(480),
    walls: true,
    surfaces: { gate: us(320, 420, 760) },
    props: {
      machine: ["floor", 190, "fixture"],
      map: ["wall", 200, "flat"],
      fares: ["wall", 100, "flat"],
      qr: ["wall", 60, "flat"],
      gate: ["floor", 300, "fixture"],
      ticket: ["gate", CM.ticket, "item"],
    },
  },
  metro_platform_train: {
    floor: uy(450),
    walls: true,
    props: {
      screen: ["wall", 150, "flat"],
      map: ["wall", 200, "flat"],
      doors: ["floor", 260, "fixture"],
      seat: ["floor", 200, "furniture"],
      line: ["floor", 1000, "area"],
      clock: ["wall", 50, "flat"],
    },
  },
  shenzhen_office_exit: {
    floor: uy(390),
    walls: [],
    surfaces: { table: us(430, 384, 520) },
    props: {
      tower: ["floor", 8000, "building"],
      exit: ["floor", 300, "flat"],
      bus: ["floor", 300, "fixture"],
      coffee: ["table", CM.cup, "item"],
      bike: ["floor", CM.bike, "vehicle"],
      watch: ["table", CM.watch, "item"],
    },
    decor: [md("shenzhen_office_exit", "rider", ["floor", CM.rider, "vehicle"]), md("shenzhen_office_exit", "table", ["floor", 80, "furniture"])],
  },
  chengdu_didi_pickup: {
    floor: uy(300),
    walls: [ub(425, 100, 160, 200)],
    surfaces: { bench: us(364, 452, 576) },
    props: {
      mall: ["floor", 6000, "building"],
      pin: ["floor", 260, "flat"],
      plate: ["floor", CM.car, "vehicle"],
      panda: ["floor", 220, "fixture"],
      phone: ["bench", CM.phone, "item"],
      door: ["floor", 260, "fixture"],
    },
    decor: [md("chengdu_didi_pickup", "rider", ["floor", CM.rider, "vehicle"]), md("chengdu_didi_pickup", "bench", ["floor", CM.bench, "furniture"])],
  },
  didi_car_interior: {
    // Seen from the back seat: the dashboard's top edge is the "floor" things stand on.
    floor: uy(318),
    walls: [ub(0, 0, 330, 330)],
    surfaces: { dash: us(318, 150, 760) },
    props: {
      nav: ["dash", 30, "fixture"],
      window: ["wall", 90, "flat"],
      wheel: ["floor", 38, "fixture"],
      belt: ["floor", 120, "fixture"],
      umbrella: ["floor", CM.umbrella, "item"],
      receipt: ["dash", CM.receipt, "item"],
    },
  },
  beijing_transfer_hub: {
    floor: uy(460),
    walls: true,
    surfaces: { kiosk: us(342, 668, 760) },
    props: {
      transfer: ["wall", 300, "flat"],
      escalator: ["floor", 800, "fixture"],
      exitsign: ["wall", 150, "flat"],
      gate: ["floor", 300, "fixture"],
      map: ["wall", 120, "flat"],
      phone: ["kiosk", CM.phone, "item"],
    },
    decor: [md("beijing_transfer_hub", "kiosk", ["floor", 110, "fixture"])],
  },
  rainy_hangzhou_street: {
    floor: uy(300),
    walls: [],
    props: {
      store: ["floor", 1200, "building"],
      umbrella: ["floor", CM.umbrella, "item"],
      plate: ["floor", CM.car, "vehicle"],
      lamp: ["floor", 600, "fixture"],
      puddle: ["floor", 300, "area"],
      tower: ["floor", 8000, "building"],
    },
    decor: [md("rainy_hangzhou_street", "rider", ["floor", CM.rider, "vehicle"])],
  },
  guangzhou_airport_terminal: {
    floor: uy(440),
    walls: true,
    surfaces: { counter: us(300, 50, 390) },
    props: {
      board: ["wall", 300, "flat"],
      counter: ["floor", 350, "furniture"],
      security: ["wall", 200, "flat"],
      suitcase: ["floor", CM.suitcase, "item"],
      pass: ["counter", 20, "item"],
      express: ["floor", 260, "flat"],
    },
  },
  night_concert_station: {
    floor: uy(420),
    walls: [ub(410, 20, 370, 400)],
    surfaces: { hill: us(250, 0, 450), xray: us(280, 480, 760), barrier: us(324, 50, 450) },
    props: {
      venue: ["hill", 6000, "building"],
      lasttrain: ["wall", 150, "flat"],
      barrier: ["floor", 400, "fixture"],
      xray: ["floor", 280, "fixture"],
      lightstick: ["xray", 30, "item"],
      sign: ["barrier", 200, "flat"],
    },
  },
  metro_lost_and_found: {
    floor: uy(480),
    walls: true,
    surfaces: { desk: us(330, 60, 530), shelf: us(300, 440, 780) },
    props: {
      sign: ["wall", 300, "flat"],
      desk: ["floor", 250, "furniture"],
      phone: ["shelf", CM.phone, "item"],
      umbrella: ["shelf", CM.umbrella, "item"],
      form: ["desk", CM.paper, "item"],
      bag: ["shelf", CM.backpack, "item"],
      id: ["desk", CM.card, "item"],
    },
  },
  tech_conference_stage: {
    floor: uy(460),
    walls: true,
    surfaces: { podium: us(250, 590, 760) },
    props: {
      screen: ["wall", 500, "flat"],
      podium: ["floor", 120, "furniture"],
      mic: ["podium", CM.mic, "item"],
      audience: ["floor", 600, "figure"],
      badge: ["podium", 10, "item"],
      chart: ["wall", 150, "flat"],
    },
  },
};

/* ------------------------------------------------------------------ 星禾零售 求职冒险 (retail career), 1200 × 675 */

const RETAIL: Partial<Record<BackgroundId, ScenePhysics>> = {
  rj_portal: {
    floor: uy(560),
    walls: true,
    surfaces: { desk: us(440, 0, 800) },
    screens: [ub(90, 60, 520, 330)],
    props: {
      post: ["screen", 30, "flat"],
      salary: ["screen", 15, "flat"],
      duty: ["screen", 20, "flat"],
      req: ["screen", 20, "flat"],
      apply: ["screen", 15, "flat"],
      brochure: ["desk", CM.paper, "item"],
      phone: ["desk", CM.phone, "item"],
      cup: ["desk", CM.cup, "item"],
    },
  },
  rj_chat: {
    floor: uy(560),
    walls: true,
    surfaces: { desk: us(470, 0, 1200) },
    screens: [ub(60, 40, 1110, 410)],
    props: {
      bubble: ["screen", 30, "flat"],
      invite: ["screen", 30, "flat"],
      resume: ["screen", 20, "flat"],
      calendar: ["screen", 20, "flat"],
      input: ["screen", 50, "flat"],
      phone: ["desk", CM.phone, "item"],
      headphones: ["desk", 20, "item"],
    },
  },
  rj_home: {
    floor: uy(560),
    walls: true,
    surfaces: { desk: us(470, 0, 800) },
    props: {
      laptop: ["desk", CM.laptop, "item"],
      resume: ["desk", CM.paper, "item"],
      notes: ["wall", 30, "flat"],
      calendar: ["wall", 40, "flat"],
      lamp: ["desk", CM.lamp, "item"],
      tea: ["desk", 10, "item"],
      bookshelf: ["wall", 120, "furniture"],
    },
  },
  rj_reception: {
    floor: uy(470),
    walls: true,
    surfaces: { desk: us(340, 150, 570) },
    props: {
      logo: ["wall", 300, "flat"],
      desk: ["floor", 300, "furniture"],
      badge: ["desk", 12, "item"],
      register: ["desk", CM.paper, "item"],
      lift: ["floor", 230, "fixture"],
      plant: ["floor", 150, "plant"],
      clock: ["wall", 40, "flat"],
    },
  },
  rj_interview: {
    floor: uy(470),
    walls: true,
    surfaces: { table: us(400, 120, 680) },
    props: {
      glass: ["floor", 300, "flat"],
      board: ["wall", 180, "flat"],
      resume: ["table", CM.paper, "item"],
      notebook: ["table", 25, "item"],
      water: ["table", 12, "item"],
      card: ["table", CM.card, "item"],
      chair: ["floor", 110, "furniture"],
    },
  },
  rj_boardroom: {
    floor: uy(470),
    walls: true,
    surfaces: { table: us(374, 80, 600) },
    props: {
      dashboard: ["wall", 200, "flat"],
      map: ["wall", 120, "flat"],
      skyline: ["wall", 250, "flat"],
      table: ["floor", 400, "furniture"],
      folder: ["table", 32, "item"],
      projector: ["table", 30, "item"],
      mic: ["table", 25, "item"],
    },
  },
  rj_store_floor: {
    floor: uy(470),
    walls: true,
    rails: [uy(24)],
    props: {
      sign: ["ceiling", 400, "flat"],
      shelf: ["floor", 200, "furniture"],
      endcap: ["floor", 140, "furniture"],
      price_tag: ["wall", 10, "flat"],
      poster: ["wall", 80, "flat"],
      cart: ["floor", 100, "vehicle"],
      stock: ["floor", 220, "fixture"],
    },
  },
  rj_service_desk: {
    floor: uy(470),
    walls: true,
    surfaces: { desk: us(350, 80, 600) },
    props: {
      policy: ["wall", 100, "flat"],
      desk: ["floor", 300, "furniture"],
      receipt: ["desk", CM.receipt, "item"],
      product: ["desk", 40, "item"],
      member: ["desk", CM.card, "item"],
      bell: ["desk", 10, "item"],
      screen: ["wall", 100, "flat"],
    },
  },
  rj_checkout: {
    floor: uy(470),
    walls: true,
    surfaces: { counter: us(330, 70, 590) },
    props: {
      counter: ["floor", 300, "furniture"],
      scanner: ["counter", 18, "item"],
      price_tag: ["wall", 10, "flat"],
      pos: ["counter", 45, "item"],
      qr: ["counter", 20, "item"],
      bag: ["counter", 40, "item"],
      lane: ["floor", 220, "flat"],
    },
  },
  rj_manager_office: {
    floor: uy(480),
    walls: true,
    surfaces: { desk: us(380, 230, 600) },
    props: {
      layout: ["wall", 120, "flat"],
      rota: ["wall", 100, "flat"],
      kpi: ["wall", 120, "flat"],
      cctv: ["wall", 60, "flat"],
      radio: ["desk", 25, "item"],
      cabinet: ["floor", 130, "furniture"],
      desk: ["floor", 160, "furniture"],
    },
  },
  rj_case_room: {
    floor: uy(470),
    walls: true,
    surfaces: { table: us(360, 60, 720) },
    props: {
      laptop: ["table", CM.laptop, "item"],
      packet: ["table", CM.paper, "item"],
      planogram: ["wall", 100, "flat"],
      board: ["wall", 180, "flat"],
      calc: ["table", 15, "item"],
      notes: ["table", 10, "item"],
      clock: ["wall", 35, "flat"],
    },
  },
  rj_presentation: {
    floor: uy(470),
    walls: true,
    surfaces: { lectern: us(330, 600, 750), table: us(410, 100, 390) },
    props: {
      screen: ["wall", 300, "flat"],
      chart: ["wall", 120, "flat"],
      pointer: ["lectern", 14, "item"],
      lectern: ["floor", 120, "furniture"],
      score: ["table", CM.paper, "item"],
      timer: ["table", 12, "item"],
      seats: ["floor", 150, "furniture"],
    },
  },
  rj_hr_room: {
    floor: uy(470),
    walls: true,
    surfaces: { table: us(370, 60, 760) },
    props: {
      offer: ["table", CM.paper, "item"],
      pay: ["table", CM.paper, "item"],
      contract: ["table", CM.paper, "item"],
      handbook: ["wall", 60, "flat"],
      rota: ["wall", 80, "flat"],
      checklist: ["wall", 50, "flat"],
      pen: ["table", CM.pen, "item"],
    },
  },
};

/* ------------------------------------------------------------------ 北京大学租房记 (PKU rental), 1200 × 675 */

const PKU: Partial<Record<BackgroundId, ScenePhysics>> = {
  pku_campus: {
    floor: uy(320),
    walls: [],
    props: {
      gate: ["floor", 1000, "building"],
      banner: ["post", 500, "flat"],
      board: ["floor", 220, "flat"],
      map: ["floor", 200, "flat"],
      bike: ["floor", CM.bike, "vehicle"],
      desk: ["floor", 240, "furniture"],
      handbook: ["floor", 90, "furniture"],
    },
  },
  pku_guestroom: {
    floor: uy(480),
    walls: true,
    surfaces: { desk: us(378, 40, 560), suitcase: us(262, 600, 750) },
    props: {
      laptop: ["desk", CM.laptop, "item"],
      lamp: ["desk", CM.lamp, "item"],
      phone: ["desk", CM.phone, "item"],
      suitcase: ["floor", CM.suitcase, "item"],
      card: ["suitcase", CM.card, "item"],
      notes: ["desk", 25, "item"],
    },
  },
  pku_weigongcun: {
    floor: uy(480),
    walls: true,
    surfaces: { desk: us(330, 290, 570), washer: us(286, 600, 760) },
    props: {
      ac: ["wall", 90, "fixture"],
      receipt: ["desk", CM.receipt, "item"],
      keys: ["wall", 30, "fixture"],
      radiator: ["wall", 120, "fixture"],
      desk: ["floor", 140, "furniture"],
      router: ["washer", 30, "item"],
      washer: ["floor", 85, "furniture"],
    },
  },
  pku_shared: {
    floor: uy(480),
    walls: true,
    surfaces: { counter: us(396, 196, 586) },
    props: {
      fridge: ["floor", CM.fridge, "furniture"],
      meter: ["wall", 50, "fixture"],
      rota: ["wall", 50, "flat"],
      agreement: ["wall", 80, "flat"],
      stove: ["counter", 70, "fixture"],
      sink: ["counter", 60, "fixture"],
      sofa: ["floor", 190, "furniture"],
    },
  },
  pku_agency: {
    floor: uy(480),
    walls: true,
    surfaces: { desk: us(456, 40, 780) },
    props: {
      screen: ["wall", 150, "flat"],
      metro: ["wall", 120, "flat"],
      photo: ["wall", 80, "flat"],
      contract: ["desk", CM.paper, "item"],
      calc: ["desk", 15, "item"],
      computer: ["desk", CM.monitor, "item"],
      card: ["desk", 20, "item"],
    },
  },
  pku_studio: {
    floor: uy(480),
    walls: true,
    props: {
      meter: ["wall", 50, "fixture"],
      keys: ["wall", 30, "fixture"],
      radiator: ["wall", 120, "fixture"],
      desk: ["floor", 120, "furniture"],
      bed: ["floor", 200, "furniture"],
      door: ["floor", CM.door, "fixture"],
    },
  },
  pku_property: {
    floor: uy(480),
    walls: true,
    surfaces: { counter: us(458, 260, 690) },
    props: {
      pipe: ["ceiling", 500, "fixture"],
      boiler: ["floor", 180, "fixture"],
      thermo: ["wall", 40, "flat"],
      notice: ["wall", 60, "flat"],
      keybox: ["wall", 60, "fixture"],
      form: ["counter", CM.paper, "item"],
      register: ["counter", CM.paper, "item"],
    },
  },
  pku_legal: {
    floor: uy(480),
    walls: true,
    surfaces: { desk: us(456, 270, 780), books: us(340, 280, 410) },
    props: {
      shelf: ["floor", 200, "furniture"],
      lamp: ["books", CM.lamp, "item"],
      sign: ["wall", 150, "flat"],
      book: ["desk", 35, "item"],
      contract: ["desk", CM.paper, "item"],
      form: ["desk", CM.paper, "item"],
    },
  },
  pku_forum: {
    floor: uy(470),
    walls: true,
    surfaces: { podium: us(258, 470, 630) },
    props: {
      screen: ["wall", 300, "flat"],
      poster: ["wall", 100, "flat"],
      mic: ["podium", CM.mic, "item"],
      podium: ["floor", 120, "furniture"],
      guide: ["floor", 70, "furniture"],
      box: ["floor", 60, "furniture"],
    },
  },
};

/* ------------------------------------------------------------------ 一口四川 (Sichuan food), 1200 × 675 */

const SICHUAN: Partial<Record<BackgroundId, ScenePhysics>> = {
  sc_noodle_shop: {
    floor: uy(440),
    walls: [ub(0, 100, 1200, 340)],
    rails: [uy(114)],
    surfaces: { counter: [uy(318), ux(30), ux(670), uy(354)], table: [uy(424), ux(136), ux(582), uy(502)] },
    props: {
      lantern: ["ceiling", 60, "fixture"],
      sign: ["wall", 300, "flat"],
      menu: ["wall", 120, "flat"],
      pot: ["counter", 50, "item"],
      chopsticks: ["table", 24, "item"],
      dandan: ["table", CM.bowl, "item"],
      dumplings: ["table", CM.bowl, "item"],
      chili_oil: ["table", 14, "item"],
      pepper: ["table", 10, "item"],
      vinegar: ["table", CM.bottle, "item"],
      stool: ["floor", 45, "furniture"],
    },
  },
  sc_breakfast: {
    floor: uy(370),
    walls: [ub(0, 130, 1200, 240)],
    surfaces: { table: us(410, 100, 770) },
    props: {
      awning: ["wall", 300, "fixture"],
      board: ["wall", 80, "flat"],
      steamer: ["table", 40, "item"],
      soymilk: ["table", CM.cup, "item"],
      douhua: ["table", CM.bowl, "item"],
      guokui: ["table", 20, "item"],
      condiments: ["table", 30, "item"],
      table: ["floor", 180, "furniture"],
    },
  },
  sc_teahouse: {
    floor: uy(360),
    walls: [ub(0, 170, 1200, 190)],
    rails: [uy(150)],
    surfaces: { table: us(396, 30, 470), side: us(422, 610, 750) },
    props: {
      // a far tree over the courtyard wall: placement only, like a far building
      ginkgo: ["behind", 1000, "building"],
      birdcage: ["ceiling", 50, "fixture"],
      kettle: ["table", 40, "item"],
      gaiwan: ["table", 12, "item"],
      chair: ["floor", CM.chair, "furniture"],
      tangyuan: ["side", 15, "item"],
      mahjong: ["table", 40, "item"],
      lantern: ["ceiling", 60, "fixture"],
    },
    decor: [decor("tea-table", ub(30, 396, 440, 104), ["floor", 150, "furniture"]), decor("side-table", ub(610, 422, 140, 78), ["floor", 60, "furniture"])],
  },
  sc_night_market: {
    floor: uy(480),
    walls: [ub(0, 150, 1200, 330)],
    rails: [uy(150)],
    surfaces: { counter: us(308, 50, 670), low: us(440, 80, 780), roof: us(150, 0, 1200) },
    props: {
      lanterns: ["ceiling", 200, "fixture"],
      banner: ["roof", 260, "flat"],
      potato: ["counter", 25, "item"],
      grill: ["counter", 80, "fixture"],
      fridge: ["counter", 100, "fixture"],
      pot: ["low", 45, "item"],
      sticks: ["low", 30, "item"],
      bingfen: ["low", 15, "item"],
    },
    decor: [decor("stall-counter", ub(50, 308, 620, 172), ["floor", 300, "fixture"]), decor("low-table", ub(80, 440, 700, 40), ["floor", 300, "furniture"])],
  },
  sc_wet_market: {
    floor: uy(500),
    walls: true,
    rails: [uy(136)],
    surfaces: { counter: us(456, 0, 1200) },
    props: {
      chilies: ["ceiling", 80, "item"],
      price: ["wall", 60, "flat"],
      pork: ["ceiling", 70, "item"],
      scale: ["ceiling", 80, "item"],
      pepper: ["counter", 30, "item"],
      doubanjiang: ["counter", 40, "item"],
      greens: ["counter", 40, "item"],
      garlic: ["counter", 20, "item"],
    },
  },
  sc_kitchen: {
    floor: uy(420),
    walls: true,
    surfaces: { counter: us(420, 0, 1200), stove: us(388, 180, 410), board: us(382, 20, 170) },
    props: {
      hood: ["wall", 90, "fixture"],
      shelf: ["wall", 100, "fixture"],
      cleaver: ["board", 30, "item"],
      wok: ["stove", 40, "item"],
      board: ["counter", 40, "item"],
      doubanjiang: ["counter", 25, "item"],
      pickle: ["counter", 50, "item"],
      stove: ["counter", 60, "fixture"],
    },
  },
  sc_leshan: {
    floor: uy(480),
    walls: [ub(0, 300, 1200, 180)],
    rails: [uy(300)],
    surfaces: { roof: us(270, 0, 1200), counter: us(410, 250, 780) },
    props: {
      duck: ["ceiling", 70, "item"],
      sign: ["roof", 300, "flat"],
      plaque: ["roof", 150, "flat"],
      bobo: ["counter", 40, "item"],
      beef: ["counter", 25, "item"],
      tofu: ["counter", 15, "item"],
      ticket: ["counter", CM.ticket, "item"],
    },
    decor: [decor("counter", ub(250, 410, 530, 70), ["floor", 300, "fixture"])],
  },
  sc_zigong: {
    floor: uy(470),
    walls: true,
    surfaces: { counter: us(470, 0, 1200) },
    props: {
      derrick: ["counter", 150, "fixture"],
      map: ["wall", 150, "flat"],
      panel: ["wall", 100, "flat"],
      salt: ["counter", 20, "item"],
      rabbit: ["counter", 25, "item"],
      noodles: ["counter", CM.bowl, "item"],
      yacai: ["counter", 20, "item"],
    },
  },
  sc_archive: {
    floor: uy(490),
    walls: true,
    surfaces: { desk: us(490, 0, 1200) },
    props: {
      shelves: ["floor", 200, "furniture"],
      photo: ["wall", 60, "flat"],
      screen: ["wall", 200, "flat"],
      lectern: ["floor", 120, "furniture"],
      recipe: ["desk", CM.paper, "flat"],
      laptop: ["desk", CM.laptop, "item"],
      recorder: ["desk", 12, "item"],
    },
  },
  sc_edit_suite: {
    floor: uy(500),
    walls: true,
    surfaces: { desk: us(500, 0, 1200) },
    props: {
      monitors: ["wall", 120, "fixture"],
      poster: ["wall", 100, "flat"],
      timeline: ["wall", 150, "fixture"],
      camera: ["desk", 60, "item"],
      consent: ["desk", CM.paper, "flat"],
      headphones: ["desk", 20, "item"],
      drive: ["desk", 12, "item"],
    },
  },
};

/* ------------------------------------------------------------------ 瑞幸 (Luckin) & 蜜雪冰城 (Mixue), 1200 × 675 */

const CAFES: Partial<Record<BackgroundId, ScenePhysics>> = {
  lk_outside: {
    floor: uy(470),
    walls: [ub(40, 40, 740, 430)],
    surfaces: { sill: us(430, 390, 650) },
    props: {
      sign: ["wall", 400, "flat"],
      door: ["floor", CM.door, "fixture"],
      poster: ["floor", 120, "flat"],
      qr: ["sill", 30, "item"],
      bags: ["sill", CM.bag, "item"],
      scooter: ["floor", CM.bike, "vehicle"],
    },
  },
  lk_inside: {
    floor: uy(478),
    walls: true,
    surfaces: { shelf: us(188, 410, 750), back: us(380, 410, 790), counter: us(408, 0, 800) },
    props: {
      menu_screen: ["wall", 150, "flat"],
      milk: ["shelf", CM.bottle, "item"],
      oat: ["shelf", CM.bottle, "item"],
      beans: ["shelf", 30, "item"],
      machine: ["back", 70, "fixture"],
      grinder: ["back", 45, "item"],
      cup1: ["counter", CM.cup, "item"],
      cup2: ["counter", CM.cup, "item"],
      counter_pad: ["counter", 30, "item"],
      qr: ["counter", 20, "item"],
    },
  },
  lk_pickup: {
    floor: uy(478),
    walls: true,
    surfaces: { counter: us(408, 0, 800) },
    props: {
      pickup_screen: ["wall", 150, "flat"],
      cup1: ["counter", CM.cup, "item"],
      cup2: ["counter", CM.cup, "item"],
      cup3: ["counter", CM.cup, "item"],
      label: ["counter", 16, "item"],
      bags: ["counter", CM.bag, "item"],
      straws: ["counter", 25, "item"],
    },
  },
  lk_office: {
    floor: uy(480),
    walls: true,
    surfaces: { table: us(420, 0, 800) },
    props: {
      whiteboard: ["wall", 150, "flat"],
      clock: ["wall", 30, "fixture"],
      cup1: ["table", CM.cup, "item"],
      laptop: ["table", CM.laptop, "item"],
      phone: ["table", CM.phone, "item"],
      cup2: ["table", CM.cup, "item"],
    },
  },
  mx_outside: {
    floor: uy(460),
    walls: [ub(20, 20, 580, 440)],
    props: {
      sign: ["wall", 500, "flat"],
      lightbox: ["wall", 100, "fixture"],
      door: ["floor", CM.door, "fixture"],
      snow_king: ["floor", 180, "figure"],
      poster: ["floor", 100, "flat"],
      rider: ["floor", CM.rider, "vehicle"],
    },
  },
  mx_inside: {
    floor: uy(500),
    walls: true,
    surfaces: { back: us(300, 0, 800) },
    props: {
      menu: ["wall", 250, "flat"],
      softserve: ["back", 80, "fixture"],
      shaker: ["back", 25, "item"],
      ice: ["back", 40, "item"],
      lemons: ["back", 30, "item"],
      cups: ["back", 30, "item"],
      sealer: ["floor", 100, "fixture"],
      pickup_shelf: ["floor", 150, "fixture"],
    },
  },
  mx_counter: {
    floor: uy(500),
    walls: true,
    surfaces: { counter: us(398, 0, 800) },
    props: {
      menu: ["wall", 250, "flat"],
      price: ["wall", 60, "flat"],
      promo: ["wall", 60, "flat"],
      cone: ["counter", 20, "item"],
      register: ["counter", 40, "item"],
      qr: ["counter", 25, "item"],
      receipt: ["counter", 20, "item"],
      queue: ["floor", 100, "fixture"],
    },
  },
  mx_pickup: {
    floor: uy(500),
    walls: true,
    surfaces: { counter: us(412, 0, 800) },
    props: {
      screen: ["wall", 150, "flat"],
      cone: ["counter", 20, "item"],
      lemonade: ["counter", 18, "item"],
      fruittea: ["counter", 18, "item"],
      milktea: ["counter", 18, "item"],
      label: ["counter", 10, "flat"],
      bag: ["counter", CM.bag, "item"],
      straws: ["counter", 25, "item"],
    },
  },
};

/* ------------------------------------------------------------------ 海底捞 (Haidilao), 1600 × 900 art, slots already in % */

/** 1600 × 900 art units → percent. */
const hy = (y: number) => U(y, 900);
const hx = (x: number) => U(x, 1600);
/** A deep top (table, desk) in 1600 × 900 units: back line, x range, front edge. */
const hs = (y: number, x0: number, x1: number, front?: number): Surface => (front === undefined ? [hy(y), hx(x0), hx(x1)] : [hy(y), hx(x0), hx(x1), hy(front)]);
const LANTERN = 45;

const HAIDILAO: Partial<Record<BackgroundId, ScenePhysics>> = {
  entrance_facade: {
    squareArt: true,
    floor: hy(640),
    walls: true,
    surfaces: { round: hs(616, 274, 494), side: hs(576, 840, 1020) },
    props: {
      sign: ["wall", 400, "flat"],
      lantern: ["wall", LANTERN, "fixture"],
      door: ["floor", CM.door, "fixture"],
      kiosk: ["floor", 60, "fixture"],
      drink: ["side", CM.cup, "item"],
      snack: ["round", 15, "item"],
    },
  },
  reception_desk: {
    squareArt: true,
    floor: hy(600),
    walls: true,
    surfaces: { desk: hs(464, 60, 1060, 506) },
    props: {
      screen: ["wall", 150, "flat"],
      sign: ["wall", 150, "flat"],
      hours: ["wall", 80, "flat"],
      tablet: ["desk", 25, "item"],
      receipt: ["desk", CM.receipt, "item"],
      lantern: ["wall", LANTERN, "fixture"],
    },
  },
  waiting_area: {
    squareArt: true,
    floor: hy(560),
    walls: true,
    surfaces: { table: hs(600, 560, 1000), shelf: hs(300, 900, 1220) },
    props: {
      screen: ["wall", 150, "flat"],
      sign: ["wall", 150, "flat"],
      snack: ["table", 15, "item"],
      drink: ["table", CM.cup, "item"],
      fruit: ["table", 20, "item"],
      nail: ["shelf", 10, "item"],
      lantern: ["wall", LANTERN, "fixture"],
    },
  },
  dining_booth: {
    squareArt: true,
    floor: hy(640),
    walls: true,
    surfaces: { table: hs(420, 30, 1050, 610), shelf: hs(297, 700, 960) },
    props: {
      lantern: ["wall", LANTERN, "fixture"],
      tablet: ["table", 25, "item"],
      pot: ["table", 40, "item"],
      plate_l: ["table", CM.plate, "item"],
      plate_r: ["table", CM.plate, "item"],
      drink: ["table", CM.cup, "item"],
      item: ["shelf", 15, "item"],
    },
  },
  sauce_bar: {
    squareArt: true,
    floor: hy(646),
    walls: true,
    surfaces: { counter: hs(404, 20, 1060, 490), ledge: hs(628, 10, 1070) },
    props: {
      sign: ["wall", 300, "flat"],
      lantern: ["wall", LANTERN, "fixture"],
      sauce_l: ["counter", 30, "item"],
      sauce_m: ["counter", 30, "item"],
      sauce_r: ["counter", 30, "item"],
      fruit: ["counter", 30, "item"],
      bowl: ["ledge", 15, "item"],
    },
  },
  noodle_stage: {
    squareArt: true,
    floor: hy(560),
    walls: true,
    surfaces: { table: hs(560, 40, 1060, 690) },
    props: {
      lantern: ["wall", LANTERN, "fixture"],
      noodles: ["wall", 250, "flat"],
      pot: ["table", 40, "item"],
      plate_l: ["table", CM.plate, "item"],
      plate_r: ["table", CM.plate, "item"],
      sign: ["wall", 150, "flat"],
    },
  },
  checkout_counter: {
    squareArt: true,
    floor: hy(900),
    walls: true,
    surfaces: { counter: hs(484, 20, 1080, 534) },
    props: {
      sign: ["wall", 300, "flat"],
      lantern: ["wall", LANTERN, "fixture"],
      scanner: ["counter", 20, "item"],
      receipt: ["counter", CM.receipt, "item"],
      gift: ["counter", 30, "item"],
      card: ["counter", CM.card, "item"],
    },
  },
};

/* ------------------------------------------------------------------ 美宜佳 (Meiyijia), slots in %, icons drawn as squares */

/** Packaged products on the shelves are drawn as same-size thumbnails: one typical size. */
const PRODUCT: PropPhysics = ["shelf", 20, "item"];
const shelfGrid = (rows: number, surfaces: string[]): Record<string, PropPhysics> =>
  Object.fromEntries(Array.from({ length: rows * 4 }, (_, i) => [`g${i + 1}`, [surfaces[Math.floor(i / 4)], 20, "item"] as PropPhysics]));
const MYJ_SHELVES = { s1: [32, 1.8, 64] as Surface, s2: [55, 1.8, 64] as Surface, s3: [78, 1.8, 64] as Surface };

const MEIYIJIA: Partial<Record<BackgroundId, ScenePhysics>> = {
  myj_storefront: {
    squareArt: true,
    floor: 76,
    walls: [{ x: 0, y: 0, w: 62.5, h: 78 }],
    props: {
      sign: ["wall", 500, "flat"],
      door: ["floor", CM.door, "fixture"],
      hours: ["wall", 60, "flat"],
      aframe: ["floor", 100, "flat"],
      ac: ["wall", 80, "fixture"],
    },
  },
  myj_drinks: { squareArt: true, floor: 80, walls: true, surfaces: MYJ_SHELVES, props: { sign: ["wall", 300, "flat"], ...shelfGrid(3, ["s1", "s2", "s3"]) } },
  myj_snacks: { squareArt: true, floor: 80, walls: true, surfaces: MYJ_SHELVES, props: { sign: ["wall", 300, "flat"], ...shelfGrid(3, ["s1", "s2", "s3"]) } },
  myj_daily: { squareArt: true, floor: 80, walls: true, surfaces: MYJ_SHELVES, props: { sign: ["wall", 300, "flat"], ...shelfGrid(3, ["s1", "s2", "s3"]) } },
  myj_instant: {
    squareArt: true,
    floor: 80,
    walls: true,
    surfaces: { ...MYJ_SHELVES, counter: [78, 0, 64] },
    props: {
      sign: ["wall", 300, "flat"],
      ...shelfGrid(2, ["s1", "s2"]),
      microwave: ["counter", 50, "fixture"],
      hotwater: ["counter", 50, "fixture"],
      g9: ["counter", 20, "item"],
      g10: ["counter", 20, "item"],
    },
  },
  myj_promo: {
    squareArt: true,
    floor: 80,
    walls: true,
    surfaces: { shelf: [77, 1.8, 64] },
    props: {
      poster: ["wall", 80, "flat"],
      rules: ["wall", 60, "flat"],
      coupon: ["wall", 20, "flat"],
      expiry: ["wall", 20, "flat"],
      e1: PRODUCT,
      e2: PRODUCT,
      e3: PRODUCT,
      e4: PRODUCT,
    },
  },
  myj_cashier: {
    squareArt: true,
    floor: 100,
    walls: true,
    surfaces: { counter: [58, 0, 100, 61] },
    props: {
      sign: ["wall", 300, "flat"],
      wechat: ["counter", 25, "item"],
      alipay: ["counter", 25, "item"],
      scanner: ["counter", 20, "item"],
      pos: ["counter", 30, "item"],
      receipt: ["counter", CM.receipt, "item"],
      goods: ["counter", 45, "item"],
      bag: ["counter", 40, "item"],
    },
  },
  myj_parcel: {
    squareArt: true,
    floor: 100,
    walls: true,
    surfaces: { counter: [76, 0, 100, 79] },
    props: {
      shelf: ["wall", 200, "fixture"],
      code: ["wall", 60, "flat"],
      topup: ["wall", 60, "flat"],
      parcel: ["counter", 40, "item"],
      scanner: ["counter", 20, "item"],
      phone: ["counter", CM.phone, "item"],
      receipt: ["counter", CM.receipt, "item"],
    },
  },
};

/* ------------------------------------------------------------------ 广州菜市场 (Guangzhou wet market), slots in %, icons drawn as squares */

/** Each grid slot is one crate / tray / tank of goods, drawn as a same-size thumbnail: one typical size. */
const GOOD = 40;
const stallGrid = (cols: number, rows: number, skip: string[] = []): Record<string, PropPhysics> =>
  Object.fromEntries(
    Array.from({ length: cols * rows }, (_, i) => [`g${i + 1}`, [["s1", "s2", "counter"][Math.floor(i / cols)], GOOD, "item"] as PropPhysics]).filter(([k]) => !skip.includes(k as string)),
  );
/** Shelf boards under each row of crates, and the stall counter (a deep top) along the bottom. */
const GZM_STALL = { s1: [32, 1.8, 64] as Surface, s2: [55, 1.8, 64] as Surface, counter: [77, 0, 69.4, 79.6] as Surface };
const CARRIED: Record<string, PropPhysics> = { c1: ["held", 20, "item"], c2: ["held", 20, "item"] };
const gzm = (props: Record<string, PropPhysics>, surfaces: Record<string, Surface> = {}): ScenePhysics => ({
  squareArt: true,
  floor: hy(780),
  walls: true,
  surfaces: { ...GZM_STALL, ...surfaces },
  props,
});

const MARKET: Partial<Record<BackgroundId, ScenePhysics>> = {
  gzm_entrance: gzm({
    sign: ["wall", 500, "flat"],
    hours: ["wall", 60, "flat"],
    map: ["wall", 80, "flat"],
    g1: ["counter", GOOD, "item"],
    g2: ["counter", GOOD, "item"],
    g3: ["counter", GOOD, "item"],
    trolley: ["floor", 95, "vehicle"],
  }),
  gzm_veg: gzm({ ...stallGrid(4, 3), ...CARRIED }),
  gzm_fruit: gzm({ ...stallGrid(4, 3, ["g12"]), sample: ["counter", 25, "item"], ...CARRIED }),
  gzm_meat: gzm({ ...stallGrid(5, 2), block: ["counter", 40, "item"], prep: ["counter", 50, "flat"], ...CARRIED }),
  gzm_seafood: gzm(
    {
      ...stallGrid(4, 2, ["g8"]),
      tank: ["s2", GOOD, "fixture"],
      sink: ["bench", 50, "fixture"],
      descale: ["bench", 30, "item"],
      gut: ["bench", 30, "item"],
      gift1: ["counter", GOOD, "item"],
      gift2: ["counter", GOOD, "item"],
      floor: ["floor", 60, "flat"],
    },
    { bench: [60, 1.8, 46, 79] },
  ),
  gzm_tofu: gzm({ ...stallGrid(4, 2, ["g8"]), tray: ["s2", GOOD, "fixture"], gift1: ["counter", GOOD, "item"], gift2: ["counter", GOOD, "item"], ...CARRIED }),
  gzm_dry: gzm({ ...stallGrid(6, 3), ...CARRIED }),
  gzm_deli: gzm({ ...stallGrid(4, 2, ["g7", "g8"]), display: ["s2", 2 * GOOD, "area"], chop: ["counter", 40, "item"], ...CARRIED }),
  gzm_scale: gzm(
    {
      chart: ["wall", 80, "flat"],
      price: ["wall", 30, "flat"],
      display: ["wall", 60, "flat"],
      scale: ["bench", 40, "fixture"],
      pan: ["platform", 30, "item"],
      bag: ["counter", CM.bag, "item"],
      goods: ["counter", GOOD, "item"],
    },
    { bench: [58, 20, 66, 60], platform: [47, 36, 52] },
  ),
  gzm_pay: gzm(
    {
      wechat: ["shelf", 25, "item"],
      alipay: ["shelf", 25, "item"],
      speaker: ["shelf", 15, "item"],
      cash: ["shelf", 15, "item"],
      bag: ["counter", CM.bag, "item"],
      ecobag: ["counter", CM.bag, "item"],
      goods: ["counter", GOOD, "item"],
      change: ["counter", 15, "item"],
    },
    { shelf: [52, 1.8, 57.8] },
  ),
};

/* ------------------------------------------------------------------ 中国直播间购物记 (livestream shopping), 1200 × 675 */

const APARTMENT: ScenePhysics = {
  floor: uy(400),
  walls: true,
  surfaces: { bed: us(330, 16, 252), shelf: us(286, 262, 348), desk: us(300, 540, 760) },
  props: {
    hangers: ["wall", 80, "fixture"],
    curtain: ["wall", 200, "flat"],
    window: ["wall", 150, "flat"],
    bedding: ["bed", 150, "item"],
    bed: ["floor", 200, "furniture"],
    storage: ["shelf", 40, "item"],
    shelf: ["floor", 150, "furniture"],
    basket: ["floor", CM.basket, "item"],
    chair: ["floor", 120, "furniture"],
    vacuum: ["floor", 110, "item"],
    lamp: ["desk", 45, "item"],
    phone: ["desk", CM.phone, "item"],
    fan: ["desk", 40, "item"],
    cups: ["desk", 20, "item"],
    desk: ["floor", CM.table, "furniture"],
    mat: ["floor", 120, "flat"],
    trash: ["floor", 35, "item"],
  },
};
const BARE = new Set(["window", "bed", "desk", "lamp", "phone", "fan"]);

const LIVESTREAM: Partial<Record<BackgroundId, ScenePhysics>> = {
  chengdu_apartment_bare: { ...APARTMENT, props: Object.fromEntries(Object.entries(APARTMENT.props).filter(([k]) => BARE.has(k))) },
  chengdu_apartment_furnished: APARTMENT,
  douyin_livestream_studio: {
    floor: uy(440),
    walls: true,
    surfaces: { table: us(350, 210, 600) },
    props: {
      live: ["wall", 80, "flat"],
      screen: ["wall", 120, "flat"],
      cart: ["wall", 90, "flat"],
      timer: ["wall", 90, "flat"],
      tripod: ["floor", 150, "fixture"],
      cups: ["table", 20, "item"],
      basket: ["table", CM.basket, "item"],
      lamp: ["table", 45, "item"],
      box: ["table", 40, "item"],
      mic: ["table", CM.mic, "item"],
      table: ["floor", 160, "furniture"],
      ringlight: ["floor", 170, "fixture"],
    },
  },
  neighborhood_courier_station: {
    floor: uy(450),
    walls: true,
    surfaces: { counter: us(340, 370, 670) },
    props: {
      sign: ["wall", 300, "flat"],
      notice: ["wall", 80, "flat"],
      shelves: ["floor", 200, "fixture"],
      scanner: ["counter", 20, "item"],
      parcel: ["counter", 60, "item"],
      monitor: ["counter", CM.monitor, "item"],
      counter: ["floor", 110, "fixture"],
      trolley: ["floor", 100, "item"],
    },
  },
  offline_home_goods_store: {
    floor: uy(450),
    walls: true,
    surfaces: { table: us(360, 320, 620) },
    props: {
      sign: ["wall", 300, "flat"],
      shelf: ["floor", 200, "fixture"],
      lamp: ["table", 45, "item"],
      cups: ["table", 20, "item"],
      storage: ["table", 40, "item"],
      tag: ["table", 15, "flat"],
      table: ["floor", CM.table, "furniture"],
      vacuum: ["floor", 110, "item"],
      trolley: ["floor", 100, "item"],
    },
  },
  university_campus_cafe: {
    floor: uy(440),
    walls: true,
    surfaces: { table: us(370, 160, 580) },
    props: {
      window: ["wall", 200, "flat"],
      menu: ["wall", 100, "flat"],
      poster: ["wall", 80, "flat"],
      plant: ["floor", CM.table, "plant"],
      laptop: ["table", CM.laptop, "item"],
      coffee: ["table", CM.cup, "item"],
      notebook: ["table", CM.book, "item"],
      phone: ["table", CM.phone, "item"],
      table: ["floor", CM.table, "furniture"],
      chair: ["floor", CM.chair, "furniture"],
    },
  },
  neighbor_hallway: {
    floor: uy(450),
    walls: true,
    props: {
      door: ["floor", 210, "fixture"],
      notice: ["wall", 100, "flat"],
      meter: ["wall", 50, "fixture"],
      shoerack: ["floor", 80, "furniture"],
      plant: ["floor", 60, "plant"],
      parcel: ["floor", 50, "item"],
      stairs: ["floor", 300, "fixture"],
    },
  },
};

/* ------------------------------------------------------------------ 广东工厂参观记 (Guangdong factory), 1200 × 675 */

const GUANGDONG: Partial<Record<BackgroundId, ScenePhysics>> = {
  hcmc_trading_office: {
    floor: uy(462),
    walls: true,
    surfaces: { desk: us(324, 280, 680) },
    props: {
      window: ["wall", 150, "flat"],
      board: ["wall", 150, "flat"],
      map: ["wall", 100, "flat"],
      plant: ["floor", 100, "plant"],
      laptop: ["desk", CM.laptop, "item"],
      catalog: ["desk", 30, "item"],
      passport: ["desk", 13, "item"],
      sample: ["desk", 40, "item"],
      desk: ["floor", CM.desk, "furniture"],
      chair: ["floor", 100, "furniture"],
      suitcase: ["floor", CM.suitcase, "item"],
    },
  },
  guangzhou_airport_hsr: {
    floor: uy(455),
    walls: true,
    props: {
      board: ["wall", 250, "flat"],
      hsr: ["wall", 150, "flat"],
      taxi: ["wall", 150, "flat"],
      window: ["wall", 500, "flat"],
      machine: ["floor", 190, "fixture"],
      gate: ["floor", 300, "fixture"],
      suitcase: ["floor", CM.suitcase, "item"],
      bench: ["floor", CM.bench, "furniture"],
    },
  },
  dongguan_business_hotel: {
    floor: uy(455),
    walls: true,
    surfaces: { counter: us(340, 40, 440) },
    props: {
      sign: ["wall", 250, "flat"],
      wifi: ["wall", 60, "flat"],
      breakfast: ["wall", 100, "flat"],
      monitor: ["counter", CM.monitor, "item"],
      card: ["counter", CM.card, "item"],
      counter: ["floor", CM.counter, "fixture"],
      sofa: ["floor", 200, "furniture"],
      suitcase: ["floor", CM.suitcase, "item"],
    },
  },
  dongguan_factory_showroom: {
    floor: uy(455),
    walls: true,
    surfaces: { table: us(360, 290, 760) },
    props: {
      sign: ["wall", 250, "flat"],
      certs: ["wall", 150, "flat"],
      shelf: ["floor", 200, "fixture"],
      fan: ["table", 40, "item"],
      lamp: ["table", CM.lamp, "item"],
      kettle: ["table", 25, "item"],
      humidifier: ["table", 30, "item"],
      catalog: ["table", 30, "item"],
      table: ["floor", 250, "furniture"],
    },
  },
  dongguan_assembly_workshop: {
    floor: uy(455),
    walls: true,
    surfaces: { line: us(360, 30, 570) },
    props: {
      banner: ["wall", 300, "flat"],
      kanban: ["wall", 200, "flat"],
      motor: ["line", 12, "item"],
      blades: ["line", 30, "item"],
      housing: ["line", 30, "item"],
      base: ["line", 25, "item"],
      panel: ["line", 15, "item"],
      line: ["floor", 600, "fixture"],
      machine: ["floor", 300, "fixture"],
      aisle: ["floor", 600, "area"],
    },
  },
  dongguan_qc_testing_lab: {
    floor: uy(450),
    walls: true,
    surfaces: { bench: us(340, 30, 460) },
    props: {
      sign: ["wall", 250, "flat"],
      chart: ["wall", 120, "flat"],
      sample: ["bench", 40, "item"],
      tester: ["bench", 40, "item"],
      report: ["bench", 30, "item"],
      meter: ["bench", 20, "item"],
      bench: ["floor", 200, "furniture"],
      bin: ["floor", 50, "item"],
      rack: ["floor", 200, "furniture"],
    },
  },
  dongguan_warehouse_loading: {
    floor: uy(450),
    walls: true,
    props: {
      sign: ["wall", 250, "flat"],
      list: ["wall", 40, "flat"],
      racks: ["floor", 250, "fixture"],
      cartons: ["floor", 120, "furniture"],
      forklift: ["floor", 250, "vehicle"],
      container: ["floor", 260, "fixture"],
    },
  },
  dongguan_conference_room: {
    floor: uy(455),
    walls: true,
    surfaces: { table: us(350, 60, 660) },
    props: {
      window: ["wall", 200, "flat"],
      screen: ["wall", 200, "flat"],
      clock: ["wall", 35, "flat"],
      quote: ["table", 30, "item"],
      contract: ["table", 30, "item"],
      tea: ["table", 9, "item"],
      sample: ["table", 40, "item"],
      laptop: ["table", CM.laptop, "item"],
      table: ["floor", 300, "furniture"],
      plant: ["floor", 100, "plant"],
    },
  },
  foshan_alternative_factory: {
    floor: uy(455),
    walls: true,
    surfaces: { line: us(360, 210, 590) },
    props: {
      sign: ["wall", 300, "flat"],
      certs: ["wall", 150, "flat"],
      robot: ["floor", 200, "fixture"],
      fan: ["line", 40, "item"],
      purifier: ["line", 60, "item"],
      cartons: ["line", 40, "item"],
      line: ["floor", 500, "fixture"],
      press: ["floor", 250, "fixture"],
    },
  },
  shenzhen_rd_electronics_hub: {
    floor: uy(455),
    walls: true,
    surfaces: { bench: us(340, 40, 600) },
    props: {
      window: ["wall", 200, "flat"],
      drawing: ["wall", 150, "flat"],
      pcb: ["bench", 20, "item"],
      parts: ["bench", 25, "item"],
      prototype: ["bench", 35, "item"],
      microscope: ["bench", 35, "item"],
      printer: ["bench", 50, "item"],
      bench: ["floor", 250, "furniture"],
      cabinet: ["floor", 180, "furniture"],
    },
  },
  guangzhou_canton_fair: {
    floor: uy(455),
    walls: true,
    surfaces: { counter: us(350, 280, 540) },
    props: {
      banner: ["wall", 400, "flat"],
      booth: ["wall", 150, "flat"],
      poster: ["wall", 150, "flat"],
      shelf: ["floor", 250, "fixture"],
      brochure: ["counter", 30, "item"],
      humidifier: ["counter", 30, "item"],
      counter: ["floor", 200, "fixture"],
      purifier: ["floor", 60, "item"],
    },
  },
};

export const SCENE_PHYSICS: Partial<Record<BackgroundId, ScenePhysics>> = {
  ...METRO,
  ...RETAIL,
  ...PKU,
  ...SICHUAN,
  ...CAFES,
  ...HAIDILAO,
  ...MEIYIJIA,
  ...MARKET,
  ...LIVESTREAM,
  ...GUANGDONG,
};
