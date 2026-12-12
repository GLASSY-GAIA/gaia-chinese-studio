import type { PropFoleyId } from "./propFoleyIds";

/*
 * Web Audio synthesis for the story soundscape: the musical bed of each campaign, sparse ambience
 * events (a broth bubble, a leaf rustle, a rail pulse…) and the tactile prop foley. No files.
 *
 * Composition is pure (barPlan: which notes a bar plays) so it can be tested without audio;
 * the voices below render those notes on any BaseAudioContext (live or offline).
 */

export type StoryAudioSceneProfile =
  | "sichuan_street_food" // warm pentatonic guzheng / rhodes pluck + night-market murmur & broth simmer
  | "haidilao_hotpot" // cozy acoustic lounge chord bed + soft broth bubble & ceramic clink
  | "pku_beijing_rental" // calm lo-fi electric piano + courtyard breeze & room tone
  | "livestream_shopping" // upbeat soft marimba / lo-fi loop + indoor room tone & UI shimmer
  | "metro_didi_transit" // smooth Rhodes travel groove + soft rail cadence & station chime
  | "guangdong_factory"; // clean minimal marimba pulse + low conveyor hum

export const STORY_AUDIO_PROFILES: readonly StoryAudioSceneProfile[] = [
  "sichuan_street_food",
  "haidilao_hotpot",
  "pku_beijing_rental",
  "livestream_shopping",
  "metro_didi_transit",
  "guangdong_factory",
];

/** Which campaign plays which bed (stories not listed keep their recorded music). */
export const CAMPAIGN_PROFILE: Readonly<Record<string, StoryAudioSceneProfile>> = {
  "sichuan-street-food": "sichuan_street_food",
  "haidilao-adventure": "haidilao_hotpot",
  "pku-rental-adventure": "pku_beijing_rental",
  "livestream-shopping": "livestream_shopping",
  "metro-didi-mobility": "metro_didi_transit",
  "guangdong-factory": "guangdong_factory",
};

export const campaignProfileFor = (storyId: string): StoryAudioSceneProfile | null => CAMPAIGN_PROFILE[storyId] ?? null;

/** Popover badge: Chinese name + a short gloss. */
export const PROFILE_LABEL: Record<StoryAudioSceneProfile, { zh: string; en: string; vi: string }> = {
  sichuan_street_food: { zh: "四川街头", en: "Sichuan street food", vi: "Phố ẩm thực Tứ Xuyên" },
  haidilao_hotpot: { zh: "海底捞火锅", en: "Hot pot dining room", vi: "Nhà hàng lẩu" },
  pku_beijing_rental: { zh: "北京小屋", en: "Beijing flat", vi: "Căn hộ Bắc Kinh" },
  livestream_shopping: { zh: "直播间", en: "Livestream room", vi: "Phòng livestream" },
  metro_didi_transit: { zh: "地铁出行", en: "Metro & DiDi", vi: "Tàu điện & DiDi" },
  guangdong_factory: { zh: "广东工厂", en: "Guangdong factory", vi: "Nhà máy Quảng Đông" },
};

/* ------------------------------------------------------------------ composition */

export type Voice = "pluck" | "epiano" | "marimba" | "bass";

export interface NoteEvent {
  voice: Voice;
  /** Offset from the bar start, in 8th-note steps (0–7). */
  step: number;
  midi: number;
  /** Length in 8th-note steps. */
  len: number;
  /** 0–1. */
  vel: number;
}

interface BedSpec {
  bpm: number;
  /** Chords (MIDI), one per bar, cycled. */
  chords: number[][];
  /** Melody scale (MIDI). */
  scale: number[];
  /** Voice for the held chord. */
  chordVoice: Voice;
  /** Voice for the melody / pulse. */
  lead: Voice;
  /** Chance a melody step sounds (0–1). */
  density: number;
  /** A fixed 8-step pulse pattern of scale degrees (null = random walk). */
  ostinato?: (number | null)[];
  /** Comp the chord again on the "and" of 2 (lo-fi push). */
  push?: boolean;
}

// D 宫 pentatonic (D E F♯ A B) for 四川, C 宫 for 海底捞: plucked melody over warm held chords.
const D_GONG = [62, 64, 66, 69, 71, 74, 76, 78];
const C_GONG = [60, 62, 64, 67, 69, 72, 74, 76];

export const BEDS: Record<StoryAudioSceneProfile, BedSpec> = {
  sichuan_street_food: {
    bpm: 80,
    chords: [[50, 57, 64, 66], [47, 54, 59, 62, 66], [45, 52, 57, 62, 64], [52, 57, 59, 64]],
    scale: D_GONG,
    chordVoice: "epiano",
    lead: "pluck",
    density: 0.5,
  },
  haidilao_hotpot: {
    bpm: 76,
    chords: [[48, 55, 60, 64, 69], [45, 52, 57, 60, 64], [50, 57, 62, 64, 67], [43, 50, 55, 60, 64]],
    scale: C_GONG,
    chordVoice: "epiano",
    lead: "pluck",
    density: 0.32,
  },
  // Fmaj7 · Em7 · Dm9 · Cmaj7 on a warm electric piano, pushed like a lo-fi loop.
  pku_beijing_rental: {
    bpm: 74,
    chords: [[41, 53, 57, 60, 64], [40, 52, 55, 59, 62], [38, 50, 53, 57, 64], [36, 52, 55, 59, 62]],
    scale: [64, 65, 67, 69, 72, 74, 76],
    chordVoice: "epiano",
    lead: "epiano",
    density: 0.18,
    push: true,
  },
  // B♭maj7 · Am7 · Gm7 · C9sus with a bright marimba arpeggio.
  livestream_shopping: {
    bpm: 88,
    chords: [[46, 53, 57, 62, 65], [45, 52, 55, 60, 64], [43, 50, 53, 58, 62], [48, 53, 58, 62, 65]],
    scale: [65, 67, 69, 72, 74, 77, 79],
    chordVoice: "epiano",
    lead: "marimba",
    density: 0.55,
    push: true,
  },
  // E♭maj9 · Cm9 · A♭maj7 · B♭6: smooth Rhodes with a soft marimba pulse.
  metro_didi_transit: {
    bpm: 84,
    chords: [[39, 51, 55, 58, 62, 65], [36, 51, 55, 58, 62], [44, 51, 55, 60, 63], [46, 50, 55, 58, 62]],
    scale: [63, 65, 67, 70, 72, 75],
    chordVoice: "epiano",
    lead: "marimba",
    density: 0,
    ostinato: [0, null, 2, null, 1, null, 3, null],
  },
  // A minor pentatonic ostinato over a sparse held chord: clean, minimal, factory-floor steady.
  guangdong_factory: {
    bpm: 86,
    chords: [[45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62], [45, 57, 60, 64]],
    scale: [69, 72, 74, 76, 79, 81],
    chordVoice: "epiano",
    lead: "marimba",
    density: 0,
    ostinato: [0, 2, 1, 3, 0, 2, 4, 3],
  },
};

/** Seconds per 8th-note step. */
export const stepSeconds = (p: StoryAudioSceneProfile) => 30 / BEDS[p].bpm;

/**
 * The notes of one bar: the held chord (and its root in the bass), then the melody. `rng` makes
 * the random walk testable.
 */
export function barPlan(profile: StoryAudioSceneProfile, bar: number, rng: () => number = Math.random): NoteEvent[] {
  const spec = BEDS[profile];
  const chord = spec.chords[bar % spec.chords.length];
  const out: NoteEvent[] = [{ voice: "bass", step: 0, midi: chord[0] - 12 < 28 ? chord[0] : chord[0] - 12, len: 7, vel: 0.55 }];
  for (const m of chord.slice(1)) out.push({ voice: spec.chordVoice, step: 0, midi: m, len: 8, vel: 0.34 });
  if (spec.push) for (const m of chord.slice(1, 4)) out.push({ voice: spec.chordVoice, step: 3, midi: m, len: 4, vel: 0.22 });
  if (spec.ostinato) {
    spec.ostinato.forEach((deg, step) => {
      if (deg == null) return;
      out.push({ voice: spec.lead, step, midi: spec.scale[deg % spec.scale.length], len: 1, vel: step % 4 === 0 ? 0.5 : 0.36 });
    });
    return out;
  }
  // Random walk on the scale, resting often, leaning back toward the middle.
  let i = Math.floor(spec.scale.length / 2);
  for (let step = 0; step < 8; step++) {
    if (rng() > spec.density) continue;
    const move = Math.floor(rng() * 5) - 2;
    i = Math.max(0, Math.min(spec.scale.length - 1, i + move));
    out.push({ voice: spec.lead, step, midi: spec.scale[i], len: rng() < 0.3 ? 2 : 1, vel: 0.32 + rng() * 0.2 });
  }
  return out;
}

/* ------------------------------------------------------------------ voices */

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

function env(ctx: BaseAudioContext, dest: AudioNode, t: number, peak: number, attack: number, decay: number): GainNode {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  g.connect(dest);
  return g;
}

function osc(ctx: BaseAudioContext, type: OscillatorType, freq: number, t: number, stop: number, dest: AudioNode, detuneCents = 0) {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.detune.value = detuneCents;
  o.connect(dest);
  o.start(t);
  o.stop(stop);
  return o;
}

function panned(ctx: BaseAudioContext, dest: AudioNode, pan: number): AudioNode {
  if (!("createStereoPanner" in ctx)) return dest;
  const p = ctx.createStereoPanner();
  p.pan.value = pan;
  p.connect(dest);
  return p;
}

/** Overall note level: puts the bed (at the 0.28 music bus) near the recorded tracks' loudness. */
const NOTE_LEVEL = 2.3;

/** Render one note. `dur` in seconds. */
export function playNote(ctx: BaseAudioContext, dest: AudioNode, t: number, n: Pick<NoteEvent, "voice" | "midi" | "vel">, dur: number) {
  const f = hz(n.midi);
  const v = n.vel * NOTE_LEVEL;
  switch (n.voice) {
    case "epiano": {
      // Two detuned sines spread left/right (a gentle chorus) and a quieter bell-like tine an octave up.
      const decay = Math.max(0.6, dur * 1.4);
      const l = env(ctx, panned(ctx, dest, -0.35), t, v * 0.18, 0.012, decay);
      const r = env(ctx, panned(ctx, dest, 0.35), t, v * 0.18, 0.012, decay);
      osc(ctx, "sine", f, t, t + decay + 0.05, l, -5);
      osc(ctx, "sine", f, t, t + decay + 0.05, r, 5);
      const tine = env(ctx, dest, t, v * 0.05, 0.004, 0.35);
      osc(ctx, "triangle", f * 2, t, t + 0.4, tine);
      break;
    }
    case "pluck": {
      // 古筝-ish: a bright triangle/saw through a closing low-pass, with a small press-bend into pitch.
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(3200, t);
      lp.frequency.exponentialRampToValueAtTime(700, t + 0.35);
      lp.Q.value = 0.8;
      const g = env(ctx, panned(ctx, dest, (n.midi % 7) / 10 - 0.3), t, v * 0.16, 0.004, 1.1);
      lp.connect(g);
      for (const type of ["triangle", "sawtooth"] as const) {
        const o = osc(ctx, type, f * 1.012, t, t + 1.2, lp);
        o.frequency.exponentialRampToValueAtTime(f, t + 0.06);
      }
      break;
    }
    case "marimba": {
      const g = env(ctx, panned(ctx, dest, (n.midi % 5) / 8 - 0.25), t, v * 0.22, 0.003, 0.45);
      osc(ctx, "sine", f, t, t + 0.5, g);
      const over = env(ctx, dest, t, v * 0.06, 0.002, 0.07);
      osc(ctx, "sine", f * 3.93, t, t + 0.1, over);
      break;
    }
    case "bass": {
      const g = env(ctx, dest, t, v * 0.2, 0.03, Math.max(0.8, dur));
      osc(ctx, "sine", f, t, t + dur + 0.1, g);
      osc(ctx, "triangle", f, t, t + dur + 0.1, env(ctx, dest, t, v * 0.04, 0.03, Math.max(0.6, dur * 0.8)));
      break;
    }
  }
}

/* ------------------------------------------------------------------ noise */

const noiseBuffers = new WeakMap<BaseAudioContext, AudioBuffer>();
/** 2 s of white noise, made once per context. */
export function noise(ctx: BaseAudioContext): AudioBuffer {
  let b = noiseBuffers.get(ctx);
  if (!b) {
    b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    noiseBuffers.set(ctx, b);
  }
  return b;
}

function noiseBurst(ctx: BaseAudioContext, dest: AudioNode, t: number, filter: BiquadFilterType, freq: number, q: number, peak: number, attack: number, decay: number) {
  const src = ctx.createBufferSource();
  src.buffer = noise(ctx);
  const f = ctx.createBiquadFilter();
  f.type = filter;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = env(ctx, dest, t, peak, attack, decay);
  src.connect(f).connect(g);
  src.start(t, Math.random() * 1.5);
  src.stop(t + attack + decay + 0.02);
  return g;
}

function bubble(ctx: BaseAudioContext, dest: AudioNode, t: number, peak: number, from = 280, to = 720, len = 0.05) {
  const g = env(ctx, dest, t, peak, 0.005, len);
  const o = osc(ctx, "sine", from, t, t + len + 0.02, g);
  o.frequency.exponentialRampToValueAtTime(to, t + len);
}

function ring(ctx: BaseAudioContext, dest: AudioNode, t: number, partials: number[], peak: number, decay: number) {
  partials.forEach((f, i) => {
    const g = env(ctx, dest, t, peak / (1 + i * 0.6), 0.002, decay * (1 - i * 0.12));
    osc(ctx, "sine", f, t, t + decay + 0.02, g);
  });
}

/* ------------------------------------------------------------------ ambience events */

export interface AmbienceEvent {
  /** Seconds between plays: a random wait in [min, max]. */
  every: [number, number];
  play(ctx: BaseAudioContext, dest: AudioNode, t: number): void;
}

const simmer: AmbienceEvent = {
  every: [4, 7],
  play(ctx, dest, t) {
    const n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) bubble(ctx, dest, t + i * (0.07 + Math.random() * 0.12), 0.05 + Math.random() * 0.03, 220 + Math.random() * 120, 520 + Math.random() * 300);
  },
};

const clink: AmbienceEvent = {
  every: [9, 16],
  play(ctx, dest, t) {
    ring(ctx, panned(ctx, dest, Math.random() - 0.5), t, [2400, 3700, 5900].map((f) => f * (0.9 + Math.random() * 0.2)), 0.025, 0.25);
  },
};

const leaves: AmbienceEvent = {
  every: [6, 11],
  play(ctx, dest, t) {
    noiseBurst(ctx, panned(ctx, dest, Math.random() * 1.2 - 0.6), t, "bandpass", 3800 + Math.random() * 1500, 0.7, 0.05, 0.5, 0.9);
  },
};

const shimmer: AmbienceEvent = {
  every: [9, 15],
  play(ctx, dest, t) {
    [88, 92, 95].forEach((m, i) => ring(ctx, dest, t + i * 0.07, [hz(m)], 0.02, 0.35));
  },
};

const rail: AmbienceEvent = {
  every: [6, 10],
  play(ctx, dest, t) {
    for (const dt of [0, 0.22]) {
      noiseBurst(ctx, dest, t + dt, "lowpass", 260, 0.7, 0.09, 0.005, 0.14);
      const g = env(ctx, dest, t + dt, 0.05, 0.005, 0.16);
      osc(ctx, "sine", 68, t + dt, t + dt + 0.2, g);
    }
  },
};

const stationChime: AmbienceEvent = {
  every: [40, 70],
  play(ctx, dest, t) {
    [76, 72, 79].forEach((m, i) => ring(ctx, dest, t + i * 0.32, [hz(m), hz(m) * 2.01], 0.035, 0.9));
  },
};

const machine: AmbienceEvent = {
  every: [5, 9],
  play(ctx, dest, t) {
    noiseBurst(ctx, dest, t, "bandpass", 900, 3, 0.03, 0.002, 0.05);
    noiseBurst(ctx, dest, t + 0.09, "bandpass", 700, 3, 0.025, 0.002, 0.05);
  },
};

export const AMBIENCE_EVENTS: Record<StoryAudioSceneProfile, AmbienceEvent[]> = {
  sichuan_street_food: [simmer, clink],
  haidilao_hotpot: [simmer, clink],
  pku_beijing_rental: [leaves],
  livestream_shopping: [shimmer],
  metro_didi_transit: [rail, stationChime],
  guangdong_factory: [machine],
};

/**
 * A steady texture under the bed: the factory's conveyor hum (other campaigns have none). Returns a stop.
 * Kept low; the recordings carry the room.
 */
export function startDrone(ctx: BaseAudioContext, dest: AudioNode, profile: StoryAudioSceneProfile): () => void {
  if (profile !== "guangdong_factory") return () => undefined;
  const t = ctx.currentTime;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.025, t + 1.5);
  g.connect(dest);
  // Low conveyor hum: 55 + 110 Hz with a slow wobble, and a brown-ish rumble.
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.35;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.008; // a ±30% wobble on the 0.025 hum level
  lfo.connect(lfoGain).connect(g.gain);
  const half = ctx.createGain();
  half.gain.value = 0.4;
  half.connect(g);
  const oscs = [osc(ctx, "sine", 55, t, t + 36000, g), osc(ctx, "sine", 110, t, t + 36000, half)];
  const src = ctx.createBufferSource();
  src.buffer = noise(ctx);
  src.loop = true;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 180;
  const ng = ctx.createGain();
  ng.gain.value = 0.3;
  src.connect(lp).connect(ng).connect(g);
  src.start(t);
  lfo.start(t);
  return () => {
    const now = ctx.currentTime;
    g.gain.cancelScheduledValues(now);
    g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    for (const n of [...oscs, src, lfo]) n.stop(now + 0.5);
  };
}

/* ------------------------------------------------------------------ prop foley */

/** Every foley sound is shorter than this (seconds), so it is over before the word is spoken. */
export const FOLEY_MAX = 0.18;

/** Render one tactile prop sound at `t`. `vel` (0–1) varies loudness and pitch a little. */
export function playFoley(ctx: BaseAudioContext, dest: AudioNode, id: PropFoleyId, t: number, vel = 0.85 + Math.random() * 0.15) {
  const k = 0.97 + Math.random() * 0.06; // ±3% pitch, so repeats never sound copy-pasted
  const out = ctx.createGain();
  out.gain.value = vel;
  out.connect(dest);
  switch (id) {
    case "ceramic_bowl_clink":
      ring(ctx, out, t, [1850 * k, 2980 * k, 4720 * k], 0.22, 0.16);
      break;
    case "glass_bottle_clink":
      ring(ctx, out, t, [3500 * k, 5240 * k, 7800 * k], 0.18, 0.17);
      break;
    case "chopsticks_tap":
      for (const dt of [0, 0.055]) {
        noiseBurst(ctx, out, t + dt, "bandpass", 2300 * k, 2, 1.2, 0.001, 0.03);
        ring(ctx, out, t + dt, [1150 * k], 0.15, 0.04);
      }
      break;
    case "soup_simmer_sizzle": {
      const g = noiseBurst(ctx, out, t, "highpass", 3500, 0.7, 0.12, 0.01, 0.16);
      // Crackle: chop the hiss into little grains.
      for (let i = 1; i < 8; i++) g.gain.setValueAtTime(0.03 + Math.random() * 0.09, t + i * 0.018);
      bubble(ctx, out, t + 0.02, 0.1, 260 * k, 620 * k, 0.045);
      bubble(ctx, out, t + 0.09, 0.07, 300 * k, 760 * k, 0.04);
      break;
    }
    case "paper_contract_rustle": {
      const g = noiseBurst(ctx, out, t, "bandpass", 2600 * k, 0.9, 0.28, 0.008, 0.15);
      for (let i = 1; i < 9; i++) g.gain.setValueAtTime(0.06 + Math.random() * 0.22, t + i * 0.016);
      break;
    }
    case "stamp_seal_thud": {
      const g = env(ctx, out, t, 0.5, 0.003, 0.12);
      const o = osc(ctx, "sine", 130 * k, t, t + 0.15, g);
      o.frequency.exponentialRampToValueAtTime(55, t + 0.1);
      noiseBurst(ctx, out, t, "lowpass", 900, 0.7, 0.18, 0.002, 0.05);
      break;
    }
    case "livestream_pop_chime": {
      bubble(ctx, out, t, 0.2, 380 * k, 1100 * k, 0.025);
      ring(ctx, out, t + 0.035, [1318.5 * k, 1975.5 * k], 0.11, 0.14);
      break;
    }
    case "cardboard_box_tap": {
      noiseBurst(ctx, out, t, "lowpass", 750 * k, 1.2, 0.45, 0.002, 0.07);
      const g = env(ctx, out, t, 0.28, 0.002, 0.08);
      osc(ctx, "sine", 175 * k, t, t + 0.1, g);
      break;
    }
    case "transit_card_beep": {
      // 嘀: a clean square-ish beep, softened by a low-pass so it never stings.
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 4000;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.09, t + 0.006);
      g.gain.setValueAtTime(0.09, t + 0.11);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
      lp.connect(g).connect(out);
      osc(ctx, "square", 1760 * k, t, t + 0.14, lp);
      break;
    }
    case "factory_switch_click":
      noiseBurst(ctx, out, t, "highpass", 5000, 1, 0.35, 0.001, 0.012);
      ring(ctx, out, t, [2400 * k], 0.1, 0.03);
      noiseBurst(ctx, out, t + 0.045, "lowpass", 600, 1, 0.3, 0.002, 0.06);
      break;
  }
}
