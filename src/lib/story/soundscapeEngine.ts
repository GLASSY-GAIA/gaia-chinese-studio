"use client";
import { getAudioEngine } from "@/lib/audio/engine";
import { useStoryAudio } from "./audioSettings";
import { useNpcVoice } from "./ttsEngine";

/*
 * Story soundscape: real recordings, played through the app's shared AudioContext.
 *
 *   bed bus ─┬─ ambience: looping room recordings (restaurant + simmering broth, or shop hum + street)
 *            └─ music:    a CC0 background track, looped
 *            (ducked to 50% over 180 ms while an NPC speaks)
 *   sfx bus ─── one-shot recordings (clink, chime, right / try again, queue call, door, scanner, payment)
 *
 * Every file lives in /public/audio/story and comes from an openly licensed source:
 * see public/audio/story/CREDITS.md (scripts/build-story-audio.sh rebuilds them).
 * Nothing here is synthesized. Playback starts on the learner's first click into a scene and
 * follows the 🎵 settings live.
 */

export const STORY_AUDIO_BASE = "/audio/story/";

export type StorySfx = "sizzle" | "clink" | "chime" | "correct" | "wrong" | "door_chime" | "scan" | "pay_chime" | "queue";

/** Ambience + music profile: the hot pot restaurant or the 美宜佳 convenience store. */
export type SoundProfile = "hotpot" | "meiyijia";

/** Which recording each one-shot plays. */
export const STORY_SFX_FILES: Record<StorySfx, string> = {
  sizzle: "plop.mp3", // food going into the simmering pot
  clink: "clink.mp3",
  chime: "chime.mp3",
  correct: "correct.mp3",
  wrong: "wrong.mp3",
  queue: "queue.mp3",
  door_chime: "door.mp3",
  scan: "scan.mp3",
  pay_chime: "pay.mp3",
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
      p = fetch(STORY_AUDIO_BASE + file)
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
    this.music.gain.setTargetAtTime(a.ambienceOn ? MUSIC_LEVEL * (0.4 + a.ambienceVolume) : 0, t, 0.08);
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

  /* ---------------------------------------------------------------- lifecycle */

  async start(profile: SoundProfile = "hotpot") {
    if (this.running && this.profile === profile) return;
    if (this.running) this.stop();
    this.profile = profile;
    this.running = true;
    const gen = ++this.generation;
    await getAudioEngine().resume();
    if (gen !== this.generation) return;
    this.applySettings();
    this.duck(useNpcVoice.getState().speaking);
    const bed = STORY_BEDS[profile];
    for (const a of bed.ambience) void this.loop(a.file, this.ambience, a.gain, gen);
    void this.loop(bed.music, this.music, 1, gen);
    // Warm the one-shots so the first click sounds straight away.
    for (const f of new Set(Object.values(STORY_SFX_FILES))) void this.load(f);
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
    void this.load(STORY_SFX_FILES[kind]).then((buf) => {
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

/** Start the scene bed (ambience + music) for a story's profile. Call from a user gesture. */
export function startSoundscape(profile: SoundProfile = "hotpot") {
  void get()?.start(profile);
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
