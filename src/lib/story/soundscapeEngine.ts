"use client";
import { crossfadeLoop, decodeUrl } from "@/lib/audio/ambient/sfx";
import { getAudioEngine } from "@/lib/audio/engine";
import { useStoryAudio } from "./audioSettings";
import { useNpcVoice } from "./ttsEngine";

/*
 * The Haidilao soundscape: zero-dependency Web Audio on the app's shared AudioContext.
 *
 *   bed bus ─┬─ ambience: simmering broth (bubbles + low simmer), steam hiss, room tone + murmur
 *            └─ music:    a soft electric-piano chord loop at 0.14
 *            (ducked to 50% over 180 ms while an NPC speaks)
 *   sfx bus ─── sizzle, ceramic clink, service chime, major-9th "right", muted marimba "try again"
 *
 * The hot pot and 美宜佳 beds are synthesized. The 广州菜市场 profile plays real recordings instead
 * (public/audio/market, CC0 / CC BY from Freesound, credited in CREDITS.md): a Hong Kong wet-market
 * ambience and a fish-tank trickle on the ambience bus, a calm acoustic guitar piece on the music bus
 * (both looped with a crossfade, both ducked to 50% while a vendor speaks), and recorded one-shots
 * for the scale beep, the QR payment chime and the cleaver.
 *
 * Everything starts on the learner's first click into a scene and follows the 🎵 settings live.
 */

/** 广州菜市场 recordings (see public/audio/market/CREDITS.md). */
export const MARKET_AUDIO = {
  ambience: "/audio/market/market-ambience.mp3",
  tank: "/audio/market/fish-tank.mp3",
  music: "/audio/market/acoustic-bgm.mp3",
  scale_beep: "/audio/market/scale-beep.mp3",
  pay_chime: "/audio/market/pay-chime.mp3",
  chop: "/audio/market/cleaver-chop.mp3",
} as const;
/** Mix of the market beds (the recordings are loudness-normalised). */
const MARKET_MIX = { ambience: 0.55, tank: 0.22, music: 2.2 };

const MUSIC_LEVEL = 0.14;
const DUCK = 0.5;
const DUCK_TIME = 0.18;

type Ctx = AudioContext;

function noiseBuffer(ctx: Ctx, seconds: number, color: "white" | "brown" | "pink"): AudioBuffer {
  const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  let b0 = 0,
    b1 = 0,
    b2 = 0;
  for (let i = 0; i < d.length; i++) {
    const w = Math.random() * 2 - 1;
    if (color === "white") d[i] = w;
    else if (color === "brown") {
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.5;
    } else {
      b0 = 0.99765 * b0 + w * 0.099046;
      b1 = 0.963 * b1 + w * 0.2965164;
      b2 = 0.57 * b2 + w * 1.0526913;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.11;
    }
  }
  return buf;
}

class Soundscape {
  private ctx: Ctx;
  private bed: GainNode;
  private ambience: GainNode;
  private music: GainNode;
  private sfx: GainNode;
  private out: GainNode;
  private loops: AudioBufferSourceNode[] = [];
  private oscs: OscillatorNode[] = [];
  private timers: ReturnType<typeof setInterval>[] = [];
  private white: AudioBuffer;
  private nextBar = 0;
  private bar = 0;
  private profile: SoundProfile = "hotpot";
  private unsubs: Array<() => void> = [];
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
    this.white = noiseBuffer(this.ctx, 3, "white");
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

  private loop(buf: AudioBuffer, dest: AudioNode, setup: (src: AudioBufferSourceNode) => AudioNode) {
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    setup(src).connect(dest);
    src.start();
    this.loops.push(src);
  }

  private filter(type: BiquadFilterType, freq: number, q = 0.7) {
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    return f;
  }

  private gain(v: number) {
    const g = this.ctx.createGain();
    g.gain.value = v;
    return g;
  }

  /** Slow random "breathing" of a gain, for murmur and steam. */
  private wander(g: GainNode, lo: number, hi: number, every: number) {
    this.timers.push(
      setInterval(() => {
        g.gain.setTargetAtTime(lo + Math.random() * (hi - lo), this.ctx.currentTime, every / 2500);
      }, every),
    );
  }

  private bubble(at: number, dest: AudioNode, loud = 1) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const f0 = 160 + Math.random() * 280;
    const len = 0.04 + Math.random() * 0.06;
    o.type = "sine";
    o.frequency.setValueAtTime(f0, at);
    o.frequency.exponentialRampToValueAtTime(f0 * (1.5 + Math.random() * 0.5), at + len);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(0.045 * loud, at + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0005, at + len);
    o.connect(g).connect(dest);
    o.start(at);
    o.stop(at + len + 0.02);
  }

  /** 美宜佳: drink-cooler compressor hum, fluorescent buzz, air-con and a soft room tone. */
  private startStoreAmbience() {
    const ctx = this.ctx;
    // Cooler compressor: 50 Hz mains hum + its 2nd/3rd harmonics, slowly cycling.
    const hum = this.gain(0.0);
    hum.connect(this.ambience);
    for (const [f, a] of [[50, 0.05], [100, 0.03], [150, 0.012]] as const) {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const g = this.gain(a);
      o.connect(g).connect(hum);
      o.start();
      this.oscs.push(o);
    }
    hum.gain.setTargetAtTime(0.9, ctx.currentTime, 1.5);
    this.wander(hum, 0.55, 1, 4200);
    // Fluorescent tubes: a faint high buzz.
    const buzz = this.gain(0.0025);
    this.loop(this.white, this.ambience, (s) => s.connect(this.filter("bandpass", 7400, 8)).connect(buzz));
    // Air-con and room tone.
    this.loop(noiseBuffer(ctx, 5, "pink"), this.ambience, (s) => s.connect(this.filter("lowpass", 700)).connect(this.gain(0.045)));
    // Distant street (scooters, people) through the glass door, filtered so no words are heard.
    const street = this.gain(0.01);
    this.loop(noiseBuffer(ctx, 5, "brown"), this.ambience, (s) => s.connect(this.filter("bandpass", 380, 0.9)).connect(street));
    this.wander(street, 0.004, 0.02, 1600);
  }

  private startAmbience() {
    const ctx = this.ctx;
    // Low simmer of the broth.
    this.loop(noiseBuffer(ctx, 4, "brown"), this.ambience, (s) => s.connect(this.filter("lowpass", 190)).connect(this.gain(0.09)));
    // Bubbles: an irregular little rhythm.
    const bubbles = this.filter("lowpass", 1400);
    bubbles.connect(this.ambience);
    this.timers.push(
      setInterval(() => {
        const t = ctx.currentTime;
        const n = Math.random() < 0.35 ? 2 : 1;
        for (let i = 0; i < n; i++) this.bubble(t + Math.random() * 0.18, bubbles, 0.6 + Math.random() * 0.5);
      }, 170),
    );
    // Steam hiss.
    const hiss = this.gain(0.006);
    this.loop(this.white, this.ambience, (s) => s.connect(this.filter("bandpass", 5200, 0.6)).connect(hiss));
    this.wander(hiss, 0.003, 0.01, 1800);
    // Room tone and a distant murmur (filtered so no words are heard).
    this.loop(noiseBuffer(ctx, 5, "pink"), this.ambience, (s) => s.connect(this.filter("lowpass", 420)).connect(this.gain(0.05)));
    const murmur = this.gain(0.015);
    this.loop(noiseBuffer(ctx, 5, "pink"), this.ambience, (s) => s.connect(this.filter("bandpass", 520, 1.4)).connect(this.filter("lowpass", 900)).connect(murmur));
    this.wander(murmur, 0.006, 0.026, 900);
  }

  /* ---------------------------------------------------------------- music */

  // Cmaj9 · Am9 · Fmaj9 · G6/9: warm, unhurried, never resolving loudly.
  private static CHORDS = [
    [48, 55, 59, 62, 64],
    [45, 52, 55, 59, 60],
    [41, 48, 52, 55, 57],
    [43, 50, 52, 57, 59],
  ];
  private static BAR = 60 / 68 * 4;
  // 美宜佳 in-store music: a light, bright major loop (I · vi · IV · V in G), a little quicker.
  private static STORE_CHORDS = [
    [43, 55, 59, 62, 67],
    [40, 52, 55, 59, 64],
    [36, 48, 52, 55, 60],
    [38, 50, 54, 57, 62],
  ];
  private static STORE_BAR = 60 / 92 * 4;

  private ep(midi: number, at: number, dur: number, vel: number) {
    const f = 440 * 2 ** ((midi - 69) / 12);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vel, at + 0.012);
    g.gain.exponentialRampToValueAtTime(vel * 0.35, at + 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    const lp = this.filter("lowpass", 2200);
    g.connect(lp).connect(this.music);
    for (const [mult, amp, type] of [
      [1, 1, "sine"],
      [2, 0.22, "sine"],
      [3.98, 0.05, "triangle"],
    ] as const) {
      const o = this.ctx.createOscillator();
      o.type = type;
      o.frequency.value = f * mult;
      o.detune.value = (Math.random() - 0.5) * 6;
      const a = this.gain(amp);
      o.connect(a).connect(g);
      o.start(at);
      o.stop(at + dur + 0.05);
    }
  }

  private scheduleMusic() {
    const ahead = this.ctx.currentTime + 1.2;
    const store = this.profile === "meiyijia";
    const chords = store ? Soundscape.STORE_CHORDS : Soundscape.CHORDS;
    const BAR = store ? Soundscape.STORE_BAR : Soundscape.BAR;
    while (this.nextBar < ahead) {
      const chord = chords[Math.floor(this.bar / 2) % chords.length];
      const t = this.nextBar;
      const beat = BAR / 4;
      if (store) {
        // Bass on 1 and 3, a light arpeggio on the off-beats (quiet: it sits under the voices).
        this.ep(chord[0] - 12, t, beat * 1.8, 0.35);
        this.ep(chord[0] - 12, t + 2 * beat, beat * 1.8, 0.28);
        chord.slice(1).forEach((n, i) => this.ep(n + 12, t + (i + 0.5) * beat, beat * 0.9, 0.07));
        this.nextBar += BAR;
        this.bar++;
        continue;
      }
      // Bass on 1, a soft rolled chord on 1 and a lighter echo on 3.
      this.ep(chord[0] - 12, t, Soundscape.BAR * 0.95, 0.5);
      chord.slice(1).forEach((n, i) => this.ep(n, t + i * 0.045, Soundscape.BAR * 0.9, 0.22));
      if (this.bar % 2 === 1) chord.slice(2).forEach((n, i) => this.ep(n + 12, t + 2 * beat + i * 0.06, beat * 1.8, 0.08));
      this.nextBar += BAR;
      this.bar++;
    }
  }

  /* ---------------------------------------------------------------- lifecycle */

  async start(profile: SoundProfile = "hotpot") {
    if (this.running && this.profile === profile) return;
    if (this.running) this.stop();
    this.profile = profile;
    this.running = true;
    await getAudioEngine().resume();
    this.applySettings();
    this.duck(useNpcVoice.getState().speaking);
    if (profile === "guangzhou_market") this.startMarketAudio();
    else {
      if (profile === "meiyijia") this.startStoreAmbience();
      else this.startAmbience();
      this.nextBar = this.ctx.currentTime + 0.3;
      this.bar = 0;
      this.scheduleMusic();
      this.timers.push(setInterval(() => this.scheduleMusic(), 300));
    }
    this.out.gain.setTargetAtTime(1, this.ctx.currentTime, 0.4);
    this.unsubs.push(useStoryAudio.subscribe(() => this.applySettings()));
    this.unsubs.push(useNpcVoice.subscribe((s, p) => s.speaking !== p.speaking && this.duck(s.speaking)));
  }

  /** Recorded beds for the market: ambience + tank trickle, and the acoustic guitar loop. */
  private startMarketAudio() {
    const e = getAudioEngine();
    const bed = (url: string, dest: AudioNode, level: number) => {
      const g = this.gain(level);
      g.connect(dest);
      void decodeUrl(e, url)
        .then((buf) => {
          if (!this.running || this.profile !== "guangzhou_market") return;
          this.stoppers.push(crossfadeLoop(e, g, buf));
        })
        .catch(() => undefined);
      this.stoppers.push(() => setTimeout(() => g.disconnect(), 1000));
    };
    bed(MARKET_AUDIO.ambience, this.ambience, MARKET_MIX.ambience);
    bed(MARKET_AUDIO.tank, this.ambience, MARKET_MIX.tank);
    bed(MARKET_AUDIO.music, this.music, MARKET_MIX.music);
  }

  private stoppers: Array<() => void> = [];

  /** A recorded one-shot on the sfx bus. */
  private playFile(url: string, vol = 1) {
    const e = getAudioEngine();
    void decodeUrl(e, url)
      .then((buf) => {
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const g = this.gain(vol);
        src.connect(g).connect(this.sfx);
        src.onended = () => g.disconnect();
        src.start();
      })
      .catch(() => undefined);
  }

  /** Warm the decoder so the first beep or chime is not late. */
  preload(urls: readonly string[]) {
    const e = getAudioEngine();
    urls.forEach((u) => void decodeUrl(e, u).catch(() => undefined));
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.stoppers.forEach((f) => f());
    this.stoppers = [];
    this.unsubs.forEach((u) => u());
    this.unsubs = [];
    this.timers.forEach(clearInterval);
    this.timers = [];
    const t = this.ctx.currentTime;
    this.out.gain.setTargetAtTime(0, t, 0.15);
    const loops: Array<AudioScheduledSourceNode> = [...this.loops, ...this.oscs];
    this.loops = [];
    this.oscs = [];
    setTimeout(() => loops.forEach((l) => { try { l.stop(); } catch { /* stopped */ } }), 900);
  }

  /* ---------------------------------------------------------------- sfx */

  private noiseBurst(at: number, len: number, hp: number, vol: number) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.white;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vol, at + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0005, at + len);
    src.connect(this.filter("highpass", hp)).connect(g).connect(this.sfx);
    src.start(at, Math.random() * 2);
    src.stop(at + len + 0.05);
  }

  private bell(at: number, freq: number, vol: number, len = 1.2, partials: Array<[number, number]> = [[1, 1], [2.76, 0.32], [5.4, 0.12]]) {
    for (const [m, a] of partials) {
      const o = this.ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = freq * m;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(vol * a, at + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, at + len / m ** 0.4);
      o.connect(g).connect(this.sfx);
      o.start(at);
      o.stop(at + len + 0.05);
    }
  }

  play(kind: StorySfx) {
    if (!this.ctx || this.ctx.state !== "running") void getAudioEngine().resume();
    const t = this.ctx.currentTime + 0.01;
    // The market plays recordings for its own sounds.
    if (kind === "scale_beep" || kind === "chop" || (kind === "pay_chime" && this.profile === "guangzhou_market")) {
      this.playFile(MARKET_AUDIO[kind], kind === "chop" ? 0.5 : 0.8);
      return;
    }
    switch (kind) {
      case "sizzle":
        this.noiseBurst(t, 0.45, 2800, 0.09);
        for (let i = 0; i < 4; i++) this.bubble(t + 0.05 + i * 0.07, this.sfx, 1.4);
        break;
      case "clink":
        this.bell(t, 2637, 0.05, 0.3, [[1, 1], [1.5, 0.5], [2.01, 0.3]]);
        break;
      case "chime":
        this.bell(t, 1318.5, 0.09);
        this.bell(t + 0.28, 1046.5, 0.09);
        break;
      case "correct":
        [72, 76, 79, 83, 86].forEach((m, i) => this.bell(t + i * 0.055, 440 * 2 ** ((m - 69) / 12), 0.05, 0.9, [[1, 1], [2, 0.18]]));
        break;
      case "queue":
        // The queue-call announcement tone before "请 A18 号顾客用餐": ding–ding–dong.
        [[76, 0], [72, 0.32], [67, 0.64]].forEach(([m, dt]) => this.bell(t + dt, 440 * 2 ** ((m - 69) / 12), 0.08, 1.1, [[1, 1], [2, 0.25], [3, 0.08]]));
        break;
      case "wrong":
        [67, 65].forEach((m, i) => this.bell(t + i * 0.12, 440 * 2 ** ((m - 69) / 12), 0.1, 0.16, [[1, 1], [3.9, 0.15]]));
        break;
      case "door_chime":
        // Convenience-store entry chime: a soft two-tone 叮咚 (E6 → C6), with a longer tail.
        this.bell(t, 1318.5, 0.08, 1.4, [[1, 1], [2.01, 0.2], [3.0, 0.06]]);
        this.bell(t + 0.42, 1046.5, 0.08, 1.8, [[1, 1], [2.01, 0.2], [3.0, 0.06]]);
        break;
      case "scan": {
        // Barcode scanner: a crisp ~2.6 kHz square-ish beep, 90 ms.
        const o = this.ctx.createOscillator();
        o.type = "square";
        o.frequency.value = SCAN_HZ;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.035, t + 0.004);
        g.gain.setValueAtTime(0.035, t + 0.08);
        g.gain.linearRampToValueAtTime(0, t + 0.09);
        o.connect(this.filter("lowpass", 6000)).connect(g).connect(this.sfx);
        o.start(t);
        o.stop(t + 0.1);
        break;
      }
      case "pay_chime":
        // QR payment confirmed: a bright rising three-note chime (generic, not any app's sound).
        [76, 81, 88].forEach((m, i) => this.bell(t + i * 0.09, 440 * 2 ** ((m - 69) / 12), 0.06, 0.8, [[1, 1], [2, 0.25]]));
        break;
    }
  }
}

export type StorySfx = "sizzle" | "clink" | "chime" | "correct" | "wrong" | "door_chime" | "scan" | "pay_chime" | "queue" | "scale_beep" | "chop";

/** Ambience + music profile: the hot pot restaurant, the 美宜佳 convenience store or the 广州 wet market. */
export type SoundProfile = "hotpot" | "meiyijia" | "guangzhou_market";

/** The barcode beep frequency (Hz). */
export const SCAN_HZ = 2600;

let instance: Soundscape | null = null;
const get = () => (typeof window === "undefined" ? null : (instance ??= new Soundscape()));

/** Start the scene bed (ambience + music) for a story's profile. Call from a user gesture. */
export function startSoundscape(profile: SoundProfile = "hotpot") {
  const sc = get();
  if (!sc) return;
  void sc.start(profile);
  if (profile === "guangzhou_market") sc.preload([MARKET_AUDIO.scale_beep, MARKET_AUDIO.pay_chime, MARKET_AUDIO.chop]);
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
