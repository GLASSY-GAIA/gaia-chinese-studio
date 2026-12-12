import type { BackgroundId, StoryEvent } from "@/types/story";

/*
 * What each story scene sounds like, keyed by its background: rain on the rainy street, traffic at
 * the metro exit, the trains on the platform, the wok in the noodle shop. This is data only, kept
 * apart from the scene art so the two can change independently. soundscapeEngine plays it.
 *
 * Every file is a real recording (public/audio/scenes/CREDITS.md, rebuilt by
 * scripts/build-scene-audio.sh, or the story sets beside it). Beds are 30 s seamless mono loops
 * normalised to −26 LUFS, so `gain` is a plain mix level. Accents are one-shots dropped in at
 * random intervals (a train pulling in, a car horn) so a long scene never sounds like a loop.
 */

export interface SceneLayer {
  file: string;
  gain: number;
}

export interface SceneAccent {
  file: string;
  gain: number;
  /** Seconds between plays: a random wait in [min, max]. */
  every: [number, number];
  /** Seconds before the first play (default: a random wait from `every`). */
  first?: number;
  /** Play only once per scene. */
  once?: boolean;
}

export interface SceneSound {
  layers: SceneLayer[];
  accents?: SceneAccent[];
}

const S = "/audio/scenes/";
const A = {
  // per-scene recordings (public/audio/scenes)
  rain: S + "city-rain.mp3",
  traffic: S + "shanghai-traffic.mp3",
  street: S + "city-street.mp3",
  platform: S + "metro-platform.mp3",
  metroHall: S + "metro-hall.mp3",
  airport: S + "airport.mp3",
  car: S + "car-interior.mp3",
  crowd: S + "crowd-cn.mp3",
  wok: S + "wok.mp3",
  chopping: S + "chopping.mp3",
  teahouse: S + "teahouse.mp3",
  crickets: S + "crickets.mp3",
  nightMarket: S + "night-market.mp3",
  computer: S + "computer-hum.mp3",
  quietStreet: S + "quiet-street.mp3",
  room: S + "room-tone.mp3",
  boiler: S + "boiler-room.mp3",
  birds: S + "birds.mp3",
  river: S + "river.mp3",
  trainArrive: S + "train-arrive.mp3",
  trainDoors: S + "train-doors.mp3",
  applause: S + "applause.mp3",
  horn: S + "horn.mp3",
  // the story sets already in the app
  restaurant: "/audio/story/hotpot-room.mp3",
  broth: "/audio/story/hotpot-broth.mp3",
  shopHum: "/audio/story/store-hum.mp3",
  euroStreet: "/audio/story/store-street.mp3",
  market: "/audio/market/market-ambience.mp3",
  cafe: "/audio/luckin/cafe-ambience.mp3",
  office: "/audio/retail/office-room.mp3",
  hvac: "/audio/retail/office-hvac.mp3",
  storeFloor: "/audio/retail/store-floor.mp3",
} as const;

const horns = (gain = 0.35): SceneAccent => ({ file: A.horn, gain, every: [14, 32] });

/**
 * Scenes whose sound differs from their story's default bed. A background missing here keeps the
 * story's own bed (the hot pot room, the 美宜佳 hum, the market, the café…), which already fits.
 */
export const SCENE_SOUNDS: Partial<Record<BackgroundId, SceneSound>> = {
  /* ---------- 海底捞: only the street outside differs from the dining room */
  entrance_facade: { layers: [{ file: A.euroStreet, gain: 0.55 }, { file: A.restaurant, gain: 0.25 }] },

  /* ---------- 美宜佳: on the pavement by the door */
  myj_storefront: { layers: [{ file: A.street, gain: 0.55 }, { file: A.shopHum, gain: 0.15 }], accents: [horns(0.25)] },

  /* ---------- 广州菜市场: the gate opens onto the street */
  gzm_entrance: { layers: [{ file: A.market, gain: 0.45 }, { file: A.street, gain: 0.35 }] },

  /* ---------- 瑞幸 */
  lk_outside: { layers: [{ file: A.street, gain: 0.55 }, { file: A.cafe, gain: 0.15 }], accents: [horns(0.25)] },
  lk_office: { layers: [{ file: A.office, gain: 0.5 }, { file: A.hvac, gain: 0.2 }] },

  /* ---------- 蜜雪冰城 */
  mx_outside: { layers: [{ file: A.street, gain: 0.55 }, { file: A.quietStreet, gain: 0.3 }], accents: [horns(0.25)] },

  /* ---------- 零售求职冒险: job hunting at home, then HQ, then the store */
  rj_portal: { layers: [{ file: A.room, gain: 0.45 }, { file: A.computer, gain: 0.2 }, { file: A.quietStreet, gain: 0.15 }] },
  rj_chat: { layers: [{ file: A.room, gain: 0.45 }, { file: A.computer, gain: 0.2 }, { file: A.quietStreet, gain: 0.15 }] },
  rj_home: { layers: [{ file: A.room, gain: 0.45 }, { file: A.quietStreet, gain: 0.25 }] },

  /* ---------- 北京大学租房记 (was the office bed everywhere) */
  pku_campus: { layers: [{ file: A.birds, gain: 0.45 }, { file: A.quietStreet, gain: 0.45 }, { file: A.crowd, gain: 0.1 }] },
  pku_guestroom: { layers: [{ file: A.room, gain: 0.5 }, { file: A.birds, gain: 0.12 }] },
  pku_weigongcun: { layers: [{ file: A.room, gain: 0.45 }, { file: A.quietStreet, gain: 0.35 }], accents: [horns(0.12)] },
  pku_shared: { layers: [{ file: A.room, gain: 0.45 }, { file: A.shopHum, gain: 0.15 }, { file: A.chopping, gain: 0.08 }] },
  pku_agency: { layers: [{ file: A.office, gain: 0.45 }, { file: A.street, gain: 0.2 }] },
  pku_studio: { layers: [{ file: A.room, gain: 0.5 }, { file: A.quietStreet, gain: 0.2 }] },
  pku_property: { layers: [{ file: A.boiler, gain: 0.45 }, { file: A.office, gain: 0.2 }] },
  pku_legal: { layers: [{ file: A.office, gain: 0.45 }, { file: A.hvac, gain: 0.2 }] },
  pku_forum: { layers: [{ file: A.crowd, gain: 0.4 }, { file: A.hvac, gain: 0.2 }] },

  /* ---------- 城市出行记 (was the shop-floor or office bed everywhere) */
  shanghai_metro_entrance: { layers: [{ file: A.traffic, gain: 0.5 }, { file: A.crowd, gain: 0.25 }], accents: [horns()] },
  metro_ticket_hall: { layers: [{ file: A.metroHall, gain: 0.55 }, { file: A.crowd, gain: 0.15 }] },
  metro_platform_train: {
    layers: [{ file: A.platform, gain: 0.6 }],
    accents: [
      { file: A.trainArrive, gain: 0.5, every: [35, 60], first: 6 },
      { file: A.trainDoors, gain: 0.35, every: [35, 60], first: 22 },
    ],
  },
  shenzhen_office_exit: { layers: [{ file: A.street, gain: 0.5 }, { file: A.traffic, gain: 0.3 }], accents: [horns(0.25)] },
  chengdu_didi_pickup: { layers: [{ file: A.traffic, gain: 0.45 }, { file: A.crowd, gain: 0.2 }], accents: [horns()] },
  didi_car_interior: { layers: [{ file: A.car, gain: 0.6 }, { file: A.traffic, gain: 0.1 }], accents: [horns(0.15)] },
  beijing_transfer_hub: { layers: [{ file: A.crowd, gain: 0.45 }, { file: A.metroHall, gain: 0.35 }] },
  rainy_hangzhou_street: { layers: [{ file: A.rain, gain: 0.9 }, { file: A.traffic, gain: 0.25 }], accents: [horns(0.25)] },
  guangzhou_airport_terminal: { layers: [{ file: A.airport, gain: 0.6 }, { file: A.hvac, gain: 0.15 }] },
  night_concert_station: { layers: [{ file: A.crowd, gain: 0.45 }, { file: A.crickets, gain: 0.12 }, { file: A.traffic, gain: 0.12 }] },
  metro_lost_and_found: { layers: [{ file: A.office, gain: 0.4 }, { file: A.metroHall, gain: 0.2 }] },
  tech_conference_stage: {
    layers: [{ file: A.crowd, gain: 0.2 }, { file: A.hvac, gain: 0.25 }],
    accents: [{ file: A.applause, gain: 0.4, every: [0, 0], first: 1.2, once: true }],
  },

  /* ---------- 中国直播间购物记: a quiet flat with the stream playing, the studio, the parcel station, a store, the café */
  chengdu_apartment_bare: { layers: [{ file: A.room, gain: 0.55 }, { file: A.quietStreet, gain: 0.2 }] },
  chengdu_apartment_furnished: { layers: [{ file: A.room, gain: 0.5 }, { file: A.quietStreet, gain: 0.18 }, { file: A.birds, gain: 0.06 }] },
  douyin_livestream_studio: { layers: [{ file: A.room, gain: 0.35 }, { file: A.computer, gain: 0.2 }, { file: A.crowd, gain: 0.08 }] },
  neighborhood_courier_station: { layers: [{ file: A.shopHum, gain: 0.4 }, { file: A.street, gain: 0.25 }, { file: A.crowd, gain: 0.12 }], accents: [horns(0.12)] },
  offline_home_goods_store: { layers: [{ file: A.storeFloor, gain: 0.5 }, { file: A.shopHum, gain: 0.2 }] },
  university_campus_cafe: { layers: [{ file: A.cafe, gain: 0.55 }, { file: A.birds, gain: 0.08 }] },
  neighbor_hallway: { layers: [{ file: A.room, gain: 0.45 }, { file: A.quietStreet, gain: 0.25 }] },

  /* ---------- 广东工厂参观记: the office, the airport, the hotel lobby, then machines, labs, the dock, the fair */
  hcmc_trading_office: { layers: [{ file: A.office, gain: 0.45 }, { file: A.street, gain: 0.12 }], accents: [horns(0.1)] },
  guangzhou_airport_hsr: { layers: [{ file: A.airport, gain: 0.55 }, { file: A.crowd, gain: 0.2 }] },
  dongguan_business_hotel: { layers: [{ file: A.room, gain: 0.45 }, { file: A.hvac, gain: 0.2 }, { file: A.quietStreet, gain: 0.12 }] },
  dongguan_factory_showroom: { layers: [{ file: A.office, gain: 0.35 }, { file: A.boiler, gain: 0.1 }] },
  dongguan_assembly_workshop: { layers: [{ file: A.boiler, gain: 0.55 }, { file: A.hvac, gain: 0.25 }, { file: A.crowd, gain: 0.08 }] },
  dongguan_qc_testing_lab: { layers: [{ file: A.computer, gain: 0.35 }, { file: A.boiler, gain: 0.18 }, { file: A.hvac, gain: 0.2 }] },
  dongguan_warehouse_loading: { layers: [{ file: A.boiler, gain: 0.35 }, { file: A.street, gain: 0.25 }], accents: [horns(0.18)] },
  dongguan_conference_room: { layers: [{ file: A.office, gain: 0.4 }, { file: A.hvac, gain: 0.2 }] },
  foshan_alternative_factory: { layers: [{ file: A.boiler, gain: 0.6 }, { file: A.hvac, gain: 0.2 }] },
  shenzhen_rd_electronics_hub: { layers: [{ file: A.computer, gain: 0.45 }, { file: A.office, gain: 0.2 }] },
  guangzhou_canton_fair: { layers: [{ file: A.crowd, gain: 0.5 }, { file: A.hvac, gain: 0.2 }] },

  /* ---------- 四川街头美食探索记 */
  sc_noodle_shop: { layers: [{ file: A.restaurant, gain: 0.5 }, { file: A.wok, gain: 0.25 }, { file: A.broth, gain: 0.12 }] },
  sc_breakfast: { layers: [{ file: A.street, gain: 0.45 }, { file: A.wok, gain: 0.2 }, { file: A.crowd, gain: 0.15 }], accents: [horns(0.15)] },
  sc_teahouse: { layers: [{ file: A.teahouse, gain: 0.6 }, { file: A.birds, gain: 0.2 }] },
  sc_night_market: { layers: [{ file: A.nightMarket, gain: 0.55 }, { file: A.wok, gain: 0.15 }, { file: A.crowd, gain: 0.2 }] },
  sc_wet_market: { layers: [{ file: A.market, gain: 0.6 }] },
  sc_kitchen: { layers: [{ file: A.room, gain: 0.3 }, { file: A.wok, gain: 0.35 }, { file: A.chopping, gain: 0.25 }, { file: A.broth, gain: 0.1 }] },
  sc_leshan: { layers: [{ file: A.street, gain: 0.4 }, { file: A.river, gain: 0.2 }, { file: A.birds, gain: 0.15 }] },
  sc_zigong: { layers: [{ file: A.quietStreet, gain: 0.5 }, { file: A.birds, gain: 0.2 }, { file: A.crowd, gain: 0.1 }] },
  sc_archive: { layers: [{ file: A.office, gain: 0.4 }, { file: A.hvac, gain: 0.25 }] },
  sc_edit_suite: { layers: [{ file: A.computer, gain: 0.45 }, { file: A.room, gain: 0.25 }, { file: A.crickets, gain: 0.06 }] },
};

/** Rush hour adds a busier crowd and more horns on top of the scene. */
const RUSH: SceneSound = { layers: [{ file: A.crowd, gain: 0.25 }], accents: [{ file: A.horn, gain: 0.3, every: [8, 20] }] };

/** The scene's own sound (with rush hour layered on), or null to keep the story's default bed. */
export function sceneSoundFor(event: Pick<StoryEvent, "backgroundId" | "rush">): SceneSound | null {
  const base = SCENE_SOUNDS[event.backgroundId] ?? null;
  if (!base || !event.rush) return base;
  const layers = [...base.layers];
  for (const l of RUSH.layers) if (!layers.some((x) => x.file === l.file)) layers.push(l);
  return { layers, accents: [...(base.accents ?? []).filter((a) => a.file !== A.horn), ...(RUSH.accents ?? [])] };
}

/** Every file a scene can play (for prefetching). */
export function sceneSoundFiles(s: SceneSound | null): string[] {
  return s ? [...s.layers.map((l) => l.file), ...(s.accents ?? []).map((a) => a.file)] : [];
}
