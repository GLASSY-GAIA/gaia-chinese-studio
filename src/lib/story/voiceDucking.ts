/*
 * Voice-priority ducking for the story soundscape. While an NPC speaks (including [R] replays and
 * 0.8× / 1.0× / 1.2× speeds) or the learner records with 🎙 Speak [G], the music bed drops to 15%
 * and the ambience to 10% of the learner's own level over a 110 ms exponential ramp, and the
 * 2.2 kHz speech-band notch deepens from −10 dB to −14 dB. When speech ends they come back over
 * 320 ms. The learner's slider levels are never touched: ducking runs on separate gain stages.
 */

export const DUCKING = {
  /** Attack, seconds (exponential ramp). */
  attack: 0.11,
  /** Release, seconds. */
  release: 0.32,
  /** Wait this long after speech stops before releasing, so the pause between clauses or a quick [R] replay doesn't pump. */
  hold: 0.15,
  music: 0.15,
  ambience: 0.1,
  /** Speech-band notch: centre, Q, depth at rest and while ducked (dB). */
  notchHz: 2200,
  notchQ: 1.1,
  notchIdleDb: -10,
  notchDuckedDb: -14,
} as const;

export interface DuckTargets {
  music: number;
  ambience: number;
  notchDb: number;
}

export function duckTargets(ducked: boolean): DuckTargets {
  return ducked
    ? { music: DUCKING.music, ambience: DUCKING.ambience, notchDb: DUCKING.notchDuckedDb }
    : { music: 1, ambience: 1, notchDb: DUCKING.notchIdleDb };
}

/** Whether the bed should be ducked right now. */
export const shouldDuck = (s: { enabled: boolean; npcSpeaking: boolean; micRecording: boolean }) => s.enabled && (s.npcSpeaking || s.micRecording);

export const toDb = (gain: number) => 20 * Math.log10(gain);

/** Glide an AudioParam from wherever it is now to `target`. Exponential for gains, linear for dB. */
export function glide(param: AudioParam, target: number, now: number, seconds: number, curve: "exp" | "linear") {
  param.cancelScheduledValues(now);
  param.setValueAtTime(param.value, now);
  if (curve === "exp") param.exponentialRampToValueAtTime(Math.max(0.0001, target), now + seconds);
  else param.linearRampToValueAtTime(target, now + seconds);
}

/**
 * Drives the duck stages. `set(true)` attacks at once; `set(false)` waits `hold` then releases.
 */
export class VoiceDuckingController {
  ducked = false;
  private releaseTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private ctx: BaseAudioContext,
    private stages: { music: AudioParam; ambience: AudioParam; notch: AudioParam },
    private onChange?: (ducked: boolean) => void,
  ) {}

  set(on: boolean) {
    if (on) {
      if (this.releaseTimer) clearTimeout(this.releaseTimer);
      this.releaseTimer = null;
      if (!this.ducked) this.apply(true);
    } else if (this.ducked && !this.releaseTimer) {
      this.releaseTimer = setTimeout(() => {
        this.releaseTimer = null;
        this.apply(false);
      }, DUCKING.hold * 1000);
    }
  }

  /** Jump straight to a state (e.g. when the bed starts mid-utterance). */
  snap(on: boolean) {
    if (this.releaseTimer) clearTimeout(this.releaseTimer);
    this.releaseTimer = null;
    this.ducked = on;
    const d = duckTargets(on);
    const now = this.ctx.currentTime;
    this.stages.music.cancelScheduledValues(now);
    this.stages.music.setValueAtTime(d.music, now);
    this.stages.ambience.cancelScheduledValues(now);
    this.stages.ambience.setValueAtTime(d.ambience, now);
    this.stages.notch.cancelScheduledValues(now);
    this.stages.notch.setValueAtTime(d.notchDb, now);
    this.onChange?.(on);
  }

  private apply(on: boolean) {
    this.ducked = on;
    const d = duckTargets(on);
    const now = this.ctx.currentTime;
    const time = on ? DUCKING.attack : DUCKING.release;
    glide(this.stages.music, d.music, now, time, "exp");
    glide(this.stages.ambience, d.ambience, now, time, "exp");
    glide(this.stages.notch, d.notchDb, now, time, "linear");
    this.onChange?.(on);
  }

  dispose() {
    if (this.releaseTimer) clearTimeout(this.releaseTimer);
    this.releaseTimer = null;
  }
}
