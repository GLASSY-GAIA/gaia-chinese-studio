"use client";
import { getAudioEngine } from "@/lib/audio/engine";
import { useStoryAudio } from "./audioSettings";
import { useNpcVoice } from "./ttsEngine";
import { create } from "zustand";
import { useRecorder } from "@/lib/state/recorder";
import type { PropFoleyId } from "./propFoleyIds";
import { AMBIENCE_EVENTS, barPlan, playFoley, playNote, startDrone, stepSeconds, type AmbienceEvent, type StoryAudioSceneProfile } from "./storySynth";
import { DUCKING, shouldDuck, VoiceDuckingController } from "./voiceDucking";
import { sceneSoundFiles, type SceneAccent, type SceneSound } from "./sceneAmbience";

/*
 * Story soundscape: four layers on the app's shared AudioContext.
 *
 *   1. music     the campaign's synthesized bed (storySynth.ts: pentatonic 古筝 for 四川 and 海底捞,
 *                lo-fi electric piano for 北大 and 直播, marimba pulse for 地铁 and 广东工厂), or a CC0
 *                recording for the other stories; low-passed at 1.8 kHz
 *   2. ambience  looping recordings for the scene on screen (sceneAmbience.ts: rain, traffic, trains,
 *                wok…) with accents dropped in now and then, plus the campaign's sparse synth events
 *                (a broth bubble, a leaf rustle, a rail pulse)
 *      music and ambience both pass a 2.2 kHz speech-band notch (−10 dB), so Mandarin initials sit clear
 *   3. foley     one-shot recordings (clink, chime, right / try again, door, scanner…) and synthesized
 *                prop sounds (playPropFoley)
 *   4. ducking   VoiceDuckingController: while an NPC speaks or 🎙 records, music → 15%, ambience → 10%
 *                (110 ms), notch → −14 dB; back over 320 ms
 *
 * Recordings live in /public/audio/* with a CREDITS.md beside them. Playback starts on the learner's
 * first click into a scene and follows the 🎵 settings live.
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

/** Music bus at the learner's default 🎵 level (0.7); scales with the slider. */
const MUSIC_BASE = 0.28;
const DEFAULT_MUSIC_VOLUME = 0.7;
/** Crossfade between campaign beds. */
const BED_FADE = 0.4;
/** Synth bed scheduler: wake every 100 ms, schedule notes up to 350 ms ahead. */
const TICK_MS = 100;
const LOOKAHEAD = 0.35;
/** Skip a few ms at each end of a loop so MP3 encoder padding never clicks at the seam. */
const LOOP_EDGE = 0.03;

/** Live state for the ♪ popover: the campaign bed that is playing and whether ducking is active. */
export const useSoundscapeStatus = create<{ profile: StoryAudioSceneProfile | null; ducking: boolean }>(() => ({ profile: null, ducking: false }));

/** A synthesized campaign bed: music scheduler + sparse ambience events + drone, behind one fade gain. */
class SynthBed {
  private music: GainNode;
  private amb: GainNode;
  private interval: ReturnType<typeof setInterval> | null = null;
  private timers: ReturnType<typeof setTimeout>[] = [];
  private stopDrone: () => void = () => undefined;
  private bar = 0;
  private nextBar = 0;

  constructor(private ctx: AudioContext, musicDest: AudioNode, ambDest: AudioNode, readonly profile: StoryAudioSceneProfile) {
    const t = ctx.currentTime;
    this.music = ctx.createGain();
    this.amb = ctx.createGain();
    for (const [g, dest] of [[this.music, musicDest], [this.amb, ambDest]] as const) {
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(1, t + BED_FADE);
      g.connect(dest);
    }
    this.nextBar = t + 0.08;
    this.schedule();
    this.interval = setInterval(() => this.schedule(), TICK_MS);
    for (const ev of AMBIENCE_EVENTS[profile]) this.event(ev, ev.every[0] * 0.5 + Math.random() * ev.every[0]);
    this.stopDrone = startDrone(ctx, this.amb, profile);
  }

  private schedule() {
    const step = stepSeconds(this.profile);
    // After a long background-tab stall, skip ahead instead of firing a burst of late notes.
    if (this.nextBar < this.ctx.currentTime - 0.1) this.nextBar = this.ctx.currentTime + 0.05;
    while (this.nextBar < this.ctx.currentTime + LOOKAHEAD) {
      for (const n of barPlan(this.profile, this.bar)) playNote(this.ctx, this.music, this.nextBar + n.step * step, n, n.len * step);
      this.bar++;
      this.nextBar += 8 * step;
    }
  }

  private event(ev: AmbienceEvent, wait: number) {
    this.timers.push(
      setTimeout(() => {
        if (this.interval == null) return;
        ev.play(this.ctx, this.amb, this.ctx.currentTime + 0.02);
        this.event(ev, ev.every[0] + Math.random() * (ev.every[1] - ev.every[0]));
      }, wait * 1000),
    );
  }

  stop() {
    if (this.interval) clearInterval(this.interval);
    this.interval = null;
    this.timers.forEach(clearTimeout);
    this.timers = [];
    const t = this.ctx.currentTime;
    for (const g of [this.music, this.amb]) {
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + BED_FADE);
    }
    this.stopDrone();
    const { music, amb } = this;
    setTimeout(() => [music, amb].forEach((g) => g.disconnect()), (BED_FADE + 2) * 1000);
  }
}

/*
 * Graph (4 layers into one gentle bus compressor):
 *
 *   music (recorded loop or synth bed) ─ user level ─ duck ─┐
 *                                                           ├─ 2.2 kHz speech notch ─┐
 *   ambience (recordings + synth events) ─ user level ─ duck┘                        ├─ out ─ compressor ─ scene switch ─ engine master
 *   foley (recorded one-shots + synth prop sounds) ─ user level ──────────────────────┘
 *
 * The duck stages belong to VoiceDuckingController (NPC voice + 🎙 recording).
 */
class Soundscape {
  private ctx: AudioContext;
  private music: GainNode;
  private musicDuck: GainNode;
  private ambience: GainNode;
  private ambienceDuck: GainNode;
  private notch: BiquadFilterNode;
  private sfx: GainNode;
  private out: GainNode;
  private sceneSwitch: GainNode;
  private ducking: VoiceDuckingController;
  /** Recorded loops of the current scene, behind their own fades so the synth bed can run on. */
  private sceneGains: GainNode[] = [];
  private loops: AudioBufferSourceNode[] = [];
  private bed: SynthBed | null = null;
  private buffers = new Map<string, Promise<AudioBuffer | null>>();
  private profile: SoundProfile = "hotpot";
  private sceneKey = "";
  private timers: ReturnType<typeof setTimeout>[] = [];
  private unsubs: Array<() => void> = [];
  private generation = 0;
  running = false;

  constructor() {
    const e = getAudioEngine();
    const ctx = (this.ctx = e.ctx);
    this.sceneSwitch = ctx.createGain();
    this.sceneSwitch.connect(e.master);
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.knee.value = 12;
    comp.ratio.value = 3;
    comp.attack.value = 0.005;
    comp.release.value = 0.2;
    comp.connect(this.sceneSwitch);
    this.out = ctx.createGain();
    this.out.gain.value = 0;
    this.out.connect(comp);
    this.notch = ctx.createBiquadFilter();
    this.notch.type = "peaking";
    this.notch.frequency.value = DUCKING.notchHz;
    this.notch.Q.value = DUCKING.notchQ;
    this.notch.gain.value = DUCKING.notchIdleDb;
    this.notch.connect(this.out);
    this.musicDuck = ctx.createGain();
    this.musicDuck.connect(this.notch);
    // Keep the synth bed's harmonics warm, under the consonants.
    const warm = ctx.createBiquadFilter();
    warm.type = "lowpass";
    warm.frequency.value = 1800;
    warm.Q.value = 0.5;
    warm.connect(this.musicDuck);
    this.music = ctx.createGain();
    this.music.connect(warm);
    this.ambienceDuck = ctx.createGain();
    this.ambienceDuck.connect(this.notch);
    this.ambience = ctx.createGain();
    this.ambience.connect(this.ambienceDuck);
    this.sfx = ctx.createGain();
    this.sfx.connect(this.out);
    this.ducking = new VoiceDuckingController(ctx, { music: this.musicDuck.gain, ambience: this.ambienceDuck.gain, notch: this.notch.gain }, (d) => useSoundscapeStatus.setState({ ducking: d }));
    // Ducking listens all the time, so one-shots before the bed starts follow it too.
    const sync = () => this.ducking.set(this.wantsDuck());
    useNpcVoice.subscribe((s, p) => s.speaking !== p.speaking && sync());
    useRecorder.subscribe((s, p) => s.recording !== p.recording && sync());
    useStoryAudio.subscribe((s, p) => s.duckingOn !== p.duckingOn && sync());
  }

  private wantsDuck() {
    return shouldDuck({ enabled: useStoryAudio.getState().duckingOn, npcSpeaking: useNpcVoice.getState().speaking, micRecording: useRecorder.getState().recording });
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
    this.sceneSwitch.gain.setTargetAtTime(a.sceneAudioOn ? 1 : 0, t, 0.08);
    this.ambience.gain.setTargetAtTime(a.ambienceOn ? a.ambienceVolume : 0, t, 0.08);
    this.music.gain.setTargetAtTime(a.musicOn ? (MUSIC_BASE * a.musicVolume) / DEFAULT_MUSIC_VOLUME : 0, t, 0.08);
    this.sfx.gain.setTargetAtTime(a.sfxOn ? a.sfxVolume : 0, t, 0.05);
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
  private accent(a: SceneAccent, dest: AudioNode, gen: number, wait: number) {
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
      src.connect(g).connect(pan).connect(dest);
      src.start();
      if (!a.once) this.accent(a, dest, gen, a.every[0] + Math.random() * (a.every[1] - a.every[0]));
    }, wait * 1000);
    this.timers.push(timer);
  }

  /** Swap the synth bed for another campaign's (400 ms crossfade), or keep it when it's the same. */
  private setBed(campaign: StoryAudioSceneProfile | null) {
    if (this.bed?.profile === campaign) return;
    this.bed?.stop();
    this.bed = campaign ? new SynthBed(this.ctx, this.music, this.ambience, campaign) : null;
    useSoundscapeStatus.setState({ profile: campaign });
  }

  /** Fade out the scene's recorded loops and accents (the synth bed carries on). */
  private stopScene() {
    this.generation++;
    this.timers.forEach(clearTimeout);
    this.timers = [];
    const gains = this.sceneGains;
    this.sceneGains = [];
    const loops = this.loops;
    this.loops = [];
    gains.forEach((g) => g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15));
    setTimeout(() => {
      loops.forEach((l) => {
        try {
          l.stop();
        } catch {
          /* stopped */
        }
      });
      gains.forEach((g) => g.disconnect());
    }, 900);
  }

  /* ---------------------------------------------------------------- lifecycle */

  async start(profile: SoundProfile = "hotpot", scene: SceneSound | null = null, campaign: StoryAudioSceneProfile | null = null) {
    const key = scene ? sceneSoundFiles(scene).join("|") : "";
    if (this.running && this.profile === profile && this.sceneKey === key && this.bed?.profile === (campaign ?? undefined)) return;
    if (this.running) this.stopScene();
    this.profile = profile;
    this.sceneKey = key;
    const wasRunning = this.running;
    this.running = true;
    const gen = ++this.generation;
    await getAudioEngine().resume();
    if (gen !== this.generation) return;
    this.applySettings();
    if (!wasRunning) {
      this.ducking.snap(this.wantsDuck());
      this.unsubs.push(useStoryAudio.subscribe(() => this.applySettings()));
    }
    this.setBed(campaign);
    const fadeIn = (dest: AudioNode) => {
      const g = this.ctx.createGain();
      g.gain.value = 0;
      g.gain.setTargetAtTime(1, this.ctx.currentTime, 0.3);
      g.connect(dest);
      this.sceneGains.push(g);
      return g;
    };
    const layer = fadeIn(this.ambience);
    const bed = STORY_BEDS[profile];
    for (const a of scene?.layers ?? bed.ambience) void this.loop(a.file, layer, a.gain, gen);
    for (const a of scene?.accents ?? []) this.accent(a, layer, gen, a.first ?? a.every[0] + Math.random() * (a.every[1] - a.every[0]));
    // The six campaigns with a synth bed don't need the recorded music track.
    if (!campaign) void this.loop(bed.music, fadeIn(this.music), 1, gen);
    // Warm the one-shots so the first click sounds straight away.
    for (const f of new Set([...Object.values(STORY_SFX_FILES), ...Object.values(PROFILE_SFX[profile] ?? {})])) void this.load(f);
    this.out.gain.setTargetAtTime(1, this.ctx.currentTime, 0.4);
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.stopScene();
    this.setBed(null);
    this.unsubs.forEach((u) => u());
    this.unsubs = [];
    this.out.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15);
  }

  /* ---------------------------------------------------------------- sfx */

  private wake() {
    if (this.ctx.state !== "running") void getAudioEngine().resume();
    if (!this.running) {
      // Sounds can fire before the bed starts (e.g. a click on the hub): let them through.
      this.applySettings();
      this.out.gain.setTargetAtTime(1, this.ctx.currentTime, 0.02);
    }
  }

  play(kind: StorySfx) {
    this.wake();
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

  /** A synthesized tactile prop sound: no file, so it sounds the moment it's asked for. */
  foley(id: PropFoleyId) {
    this.wake();
    playFoley(this.ctx, this.sfx, id, this.ctx.currentTime + 0.005);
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
export function startSoundscape(profile: SoundProfile = "hotpot", scene: SceneSound | null = null, campaign: StoryAudioSceneProfile | null = null) {
  void get()?.start(profile, scene, campaign);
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

/**
 * A scene prop's tactile sound (bowl clink, contract rustle, card beep…), synthesized on the foley
 * bus. Call it on the click, before the word is pronounced: it is under 180 ms and needs no
 * download, so it lands ahead of the word without delaying it.
 */
export function playPropFoley(id: PropFoleyId) {
  try {
    get()?.foley(id);
  } catch {
    /* audio unavailable */
  }
}
