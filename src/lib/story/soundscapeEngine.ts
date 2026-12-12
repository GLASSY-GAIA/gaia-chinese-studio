"use client";
import { getAudioEngine } from "@/lib/audio/engine";
import { useStoryAudio } from "./audioSettings";
import { useNpcVoice } from "./ttsEngine";
import { sceneSoundFiles, type SceneAccent, type SceneSound } from "./sceneAmbience";

/*
 * Story soundscape: real recordings, played through the app's shared AudioContext.
 *
 *   bed bus ─┬─ ambience: looping recordings for the scene on screen (sceneAmbience.ts: rain, traffic,
 *            │            trains, wok…; else the story's own room: restaurant + broth, shop hum + street)
 *            │            plus accents dropped in now and then (a train pulling in, a car horn)
 *            └─ music:    a CC0 background track, looped (its own 🎵 switch)
 *            (ducked to 50% over 180 ms while an NPC speaks)
 *   sfx bus ─── one-shot recordings (clink, chime, right / try again, queue call, door, scanner, payment)
 *
 * Every file lives in /public/audio/story (or /public/audio/market for 广州菜市场) and comes from an openly licensed source:
 * see the CREDITS.md beside them (scripts/build-story-audio.sh rebuilds the story set).
 * Nothing here is synthesized. Playback starts on the learner's first click into a scene and
 * follows the 🎵 settings live.
 */

export const STORY_AUDIO_BASE = "/audio/story/";

/** 广州菜市场 recordings (CC0 / CC BY from Freesound, credited in public/audio/market/CREDITS.md). */
export const MARKET_AUDIO = {
  ambience: "/audio/market/market-ambience.mp3",
  tank: "/audio/market/fish-tank.mp3",
  music: "/audio/market/acoustic-bgm.mp3",
  scale_beep: "/audio/market/scale-beep.mp3",
  pay_chime: "/audio/market/pay-chime.mp3",
  chop: "/audio/market/cleaver-chop.mp3",
} as const;

/** 瑞幸咖啡 recordings (CC0 from Freesound, credited in public/audio/luckin/CREDITS.md). */
export const LUCKIN_AUDIO = {
  ambience: "/audio/luckin/cafe-ambience.mp3",
  steam: "/audio/luckin/milk-steam.mp3",
  grinder: "/audio/luckin/grinder.mp3",
  music: "/audio/luckin/lobby-bossa.mp3",
  order_chime: "/audio/luckin/order-chime.mp3",
} as const;

/** 蜜雪冰城 recordings (CC0 from Freesound, credited in public/audio/mixue/CREDITS.md). */
export const MIXUE_AUDIO = {
  ambience: "/audio/mixue/parlor-ambience.mp3",
  hum: "/audio/mixue/softserve-hum.mp3",
  music: "/audio/mixue/summer-guitar.mp3",
  ice: "/audio/mixue/ice-clink.mp3",
  shaker: "/audio/mixue/shaker.mp3",
  pickup_bell: "/audio/mixue/pickup-bell.mp3",
} as const;

export type StorySfx = "sizzle" | "clink" | "chime" | "correct" | "wrong" | "door_chime" | "scan" | "pay_chime" | "queue" | "scale_beep" | "chop" | "order_chime" | "pickup_call" | "ice_clink" | "shaker" | "pickup_bell" | "message" | "slide" | "paper";

/** Ambience + music profile: the hot pot restaurant, the 美宜佳 convenience store, the 广州 wet market, 瑞幸, 蜜雪冰城, or the retail job story's head office (retail_hq) and store floor (retail_store). */
export type SoundProfile = "hotpot" | "meiyijia" | "guangzhou_market" | "luckin_cafe" | "mixue_shop" | "retail_hq" | "retail_store";
/** 零售求职冒险 recordings (Oculus CC BY 4.0 + CC0 music, credited in public/audio/retail/CREDITS.md). */
export const RETAIL_AUDIO = {
  office: "/audio/retail/office-room.mp3",
  hvac: "/audio/retail/office-hvac.mp3",
  floor: "/audio/retail/store-floor.mp3",
  music_office: "/audio/retail/music-office.mp3",
  music_store: "/audio/retail/music-retail.mp3",
  message: "/audio/retail/message.mp3",
  slide: "/audio/retail/slide.mp3",
  paper: "/audio/retail/paper.mp3",
} as const;


/** Which recording each one-shot plays. */
export const STORY_SFX_FILES: Record<StorySfx, string> = {
  sizzle: "plop.mp3", // food going into the simmering pot
  clink: "clink.mp3",
  chime: "chime.mp3",
  correct: "correct.mp3",
  wrong: "wrong.mp3",
  queue: "queue.mp3",
  scale_beep: MARKET_AUDIO.scale_beep,
  chop: MARKET_AUDIO.chop,
  order_chime: LUCKIN_AUDIO.order_chime, // 下单成功 in the 📱 app
  pickup_call: "queue.mp3", // 请 A042 号取餐 at the pickup screen
  door_chime: "door.mp3",
  scan: "scan.mp3",
  pay_chime: "pay.mp3",
  message: RETAIL_AUDIO.message,
  slide: RETAIL_AUDIO.slide,
  paper: RETAIL_AUDIO.paper,
  ice_clink: MIXUE_AUDIO.ice,
  shaker: MIXUE_AUDIO.shaker,
  pickup_bell: MIXUE_AUDIO.pickup_bell,
};

export interface SoundBed {
  ambience: Array<{ file: string; gain: number }>;
  music: string;
}

/** The looping beds for each profile. */
export const STORY_BEDS: Record<SoundProfile, SoundBed> = {
  hotpot: {
    ambience: [
      { file: "hotpot-room.mp3", gain: 1 },
      { file: "hotpot-broth.mp3", gain: 0.3 },
    ],
    music: "music-hotpot.mp3",
  },
  meiyijia: {
    ambience: [
      { file: "store-hum.mp3", gain: 0.35 },
      { file: "store-street.mp3", gain: 0.3 },
    ],
    music: "music-store.mp3",
  },
  // A Hong Kong wet-market recording with a fish-tank trickle, under a calm acoustic guitar piece.
  guangzhou_market: {
    ambience: [
      { file: MARKET_AUDIO.ambience, gain: 0.55 },
      { file: MARKET_AUDIO.tank, gain: 0.22 },
    ],
    music: MARKET_AUDIO.music,
  },
  // Head office: a quiet room tone with the air-con under it, and a calm CC0 piece.
  retail_hq: {
    ambience: [
      { file: RETAIL_AUDIO.office, gain: 0.5 },
      { file: RETAIL_AUDIO.hvac, gain: 0.22 },
    ],
    music: RETAIL_AUDIO.music_office,
  },
  // Store floor: shoppers' murmur and the fridge / air-con hum; the till beep is the 美宜佳 scanner.
  retail_store: {
    ambience: [
      { file: RETAIL_AUDIO.floor, gain: 0.4 },
      { file: "store-hum.mp3", gain: 0.3 },
    ],
    music: RETAIL_AUDIO.music_store,
  },
  // A real coffee-shop room tone with a faint milk-steam wand and grinder under a soft bossa loop.
  luckin_cafe: {
    ambience: [
      { file: LUCKIN_AUDIO.ambience, gain: 0.5 },
      { file: LUCKIN_AUDIO.steam, gain: 0.1 },
      { file: LUCKIN_AUDIO.grinder, gain: 0.06 },
    ],
    music: LUCKIN_AUDIO.music,
  },
  // An ice-cream parlour room tone with the soft-serve machine's hum under a light summer guitar loop.
  mixue_shop: {
    ambience: [
      { file: MIXUE_AUDIO.ambience, gain: 0.5 },
      { file: MIXUE_AUDIO.hum, gain: 0.12 },
    ],
    music: MIXUE_AUDIO.music,
  },
};

/** One-shots a profile plays with its own recording. */
const PROFILE_SFX: Partial<Record<SoundProfile, Partial<Record<StorySfx, string>>>> = {
  guangzhou_market: { pay_chime: MARKET_AUDIO.pay_chime },
  luckin_cafe: { pay_chime: LUCKIN_AUDIO.order_chime },
  mixue_shop: { pickup_call: MIXUE_AUDIO.pickup_bell },
};

const MUSIC_LEVEL = 0.32;
const DUCK = 0.5;
const DUCK_TIME = 0.18;
/** Skip a few ms at each end of a loop so MP3 encoder padding never clicks at the seam. */
const LOOP_EDGE = 0.03;

class Soundscape {
  private ctx: AudioContext;
  private bed: GainNode;
  private ambience: GainNode;
  private music: GainNode;
  private sfx: GainNode;
  private out: GainNode;
  private loops: AudioBufferSourceNode[] = [];
  private buffers = new Map<string, Promise<AudioBuffer | null>>();
  private profile: SoundProfile = "hotpot";
  private sceneKey = "";
  private timers: ReturnType<typeof setTimeout>[] = [];
  private unsubs: Array<() => void> = [];
  private generation = 0;
  running = false;

  constructor() {
    const e = getAudioEngine();
    this.ctx = e.ctx;
    this.out = this.ctx.createGain();
    this.out.gain.value = 0;
    this.out.connect(e.master);
    this.bed = this.ctx.createGain();
    this.bed.connect(this.out);
    this.ambience = this.ctx.createGain();
    this.ambience.connect(this.bed);
    this.music = this.ctx.createGain();
    this.music.connect(this.bed);
    this.sfx = this.ctx.createGain();
    this.sfx.connect(this.out);
  }

  private load(file: string): Promise<AudioBuffer | null> {
    let p = this.buffers.get(file);
    if (!p) {
      p = fetch(file.startsWith("/") ? file : STORY_AUDIO_BASE + file)
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
        .then((b) => this.ctx.decodeAudioData(b))
        .catch(() => {
          this.buffers.delete(file); // try again next time
          return null;
        });
      this.buffers.set(file, p);
    }
    return p;
  }

  private applySettings() {
    const a = useStoryAudio.getState();
    const t = this.ctx.currentTime;
    this.ambience.gain.setTargetAtTime(a.ambienceOn ? a.ambienceVolume : 0, t, 0.08);
    this.music.gain.setTargetAtTime(a.musicOn ? MUSIC_LEVEL * (0.4 + a.musicVolume) : 0, t, 0.08);
    this.sfx.gain.setTargetAtTime(a.sfxOn ? a.sfxVolume : 0, t, 0.05);
  }

  private duck(on: boolean) {
    this.bed.gain.setTargetAtTime(on ? DUCK : 1, this.ctx.currentTime, DUCK_TIME / 3);
  }

  private async loop(file: string, dest: AudioNode, level: number, gen: number) {
    const buf = await this.load(file);
    if (!buf || gen !== this.generation || !this.running) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    if (buf.duration > 4 * LOOP_EDGE) {
      src.loopStart = LOOP_EDGE;
      src.loopEnd = buf.duration - LOOP_EDGE;
    }
    const g = this.ctx.createGain();
    g.gain.value = level;
    src.connect(g).connect(dest);
    // Start each bed at a random point so repeat visits don't always open on the same moment.
    src.start(this.ctx.currentTime + 0.05, LOOP_EDGE + Math.random() * Math.max(0, buf.duration - 4 * LOOP_EDGE));
    this.loops.push(src);
  }

  /** Drop a scene accent in now and then, through the ambience bus (so it ducks and mutes with it). */
  private accent(a: SceneAccent, gen: number, wait: number) {
    const timer = setTimeout(async () => {
      if (gen !== this.generation || !this.running) return;
      const buf = await this.load(a.file);
      if (!buf || gen !== this.generation || !this.running) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const g = this.ctx.createGain();
      g.gain.value = a.gain * (0.75 + Math.random() * 0.25);
      const pan = this.ctx.createStereoPanner();
      pan.pan.value = Math.random() * 1.2 - 0.6;
      src.connect(g).connect(pan).connect(this.ambience);
      src.start();
      if (!a.once) this.accent(a, gen, a.every[0] + Math.random() * (a.every[1] - a.every[0]));
    }, wait * 1000);
    this.timers.push(timer);
  }

  /* ---------------------------------------------------------------- lifecycle */

  async start(profile: SoundProfile = "hotpot", scene: SceneSound | null = null) {
    const key = scene ? sceneSoundFiles(scene).join("|") : "";
    if (this.running && this.profile === profile && this.sceneKey === key) return;
    if (this.running) this.stop();
    this.profile = profile;
    this.sceneKey = key;
    this.running = true;
    const gen = ++this.generation;
    await getAudioEngine().resume();
    if (gen !== this.generation) return;
    this.applySettings();
    this.duck(useNpcVoice.getState().speaking);
    const bed = STORY_BEDS[profile];
    for (const a of scene?.layers ?? bed.ambience) void this.loop(a.file, this.ambience, a.gain, gen);
    for (const a of scene?.accents ?? []) this.accent(a, gen, a.first ?? a.every[0] + Math.random() * (a.every[1] - a.every[0]));
    void this.loop(bed.music, this.music, 1, gen);
    // Warm the one-shots so the first click sounds straight away.
    for (const f of new Set([...Object.values(STORY_SFX_FILES), ...Object.values(PROFILE_SFX[profile] ?? {})])) void this.load(f);
    this.out.gain.setTargetAtTime(1, this.ctx.currentTime, 0.4);
    this.unsubs.push(useStoryAudio.subscribe(() => this.applySettings()));
    this.unsubs.push(useNpcVoice.subscribe((s, p) => s.speaking !== p.speaking && this.duck(s.speaking)));
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.generation++;
    this.unsubs.forEach((u) => u());
    this.unsubs = [];
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.out.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15);
    const loops = this.loops;
    this.loops = [];
    setTimeout(() => loops.forEach((l) => { try { l.stop(); } catch { /* stopped */ } }), 900);
  }

  /* ---------------------------------------------------------------- sfx */

  play(kind: StorySfx) {
    if (this.ctx.state !== "running") void getAudioEngine().resume();
    if (!this.running) {
      // Sounds can fire before the bed starts (e.g. a click on the hub): let them through.
      this.applySettings();
      this.out.gain.setTargetAtTime(1, this.ctx.currentTime, 0.02);
    }
    const asked = this.ctx.currentTime;
    void this.load(PROFILE_SFX[this.profile]?.[kind] ?? STORY_SFX_FILES[kind]).then((buf) => {
      // Drop a sound that arrives too late to still match the click that caused it.
      if (!buf || this.ctx.currentTime - asked > 0.6) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.connect(this.sfx);
      src.start();
    });
  }
}

let instance: Soundscape | null = null;
const get = () => (typeof window === "undefined" ? null : (instance ??= new Soundscape()));

const prefetched = new Set<SoundProfile>();
/**
 * Warm the HTTP cache with a story's recordings while the learner is still on the hub, so the
 * first scene's sound starts at once. Plain low-priority fetches: no AudioContext before a gesture.
 */
export function prefetchSoundscape(profile: SoundProfile = "hotpot") {
  if (typeof window === "undefined" || prefetched.has(profile)) return;
  prefetched.add(profile);
  const bed = STORY_BEDS[profile];
  const files = [...bed.ambience.map((a) => a.file), ...new Set(Object.values(STORY_SFX_FILES)), bed.music];
  const run = () => files.forEach((f) => void fetch(f.startsWith("/") ? f : STORY_AUDIO_BASE + f, { priority: "low" } as RequestInit).catch(() => prefetched.delete(profile)));
  if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 3000 });
  else setTimeout(run, 1500);
}

/**
 * Warm the HTTP cache with a scene's own recordings (e.g. the next scene's rain or trains) so its
 * bed starts at once when the learner gets there.
 */
export function prefetchSceneSound(scene: SceneSound | null) {
  if (typeof window === "undefined") return;
  for (const f of sceneSoundFiles(scene)) {
    if (prefetchedFiles.has(f)) continue;
    prefetchedFiles.add(f);
    void fetch(f, { priority: "low" } as RequestInit).catch(() => prefetchedFiles.delete(f));
  }
}
const prefetchedFiles = new Set<string>();

/**
 * Start the scene bed (ambience + music) for a story's profile. `scene` (from sceneSoundFor) swaps
 * the profile's room sound for the scene's own: rain, traffic, trains… Call from a user gesture.
 */
export function startSoundscape(profile: SoundProfile = "hotpot", scene: SceneSound | null = null) {
  void get()?.start(profile, scene);
}

export function stopSoundscape() {
  instance?.stop();
}

/** One-shot foley / feedback sound (no-op on the server). */
export function playSfx(kind: StorySfx) {
  try {
    get()?.play(kind);
  } catch {
    /* audio unavailable */
  }
}
