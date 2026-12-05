import { pinyin as pinyinPro } from "pinyin-pro";
import type { Emotion, ReadingStyle, VoicePersonality } from "../../types/domain";
import { toneOf } from "../../nlp/pinyin-utils";
import { clampSpeed, type ITTSProvider, type TTSMark, type TTSRequest, type TTSResult, VOICES } from "./types";

/**
 * Deterministic "hummed prosody" synthesizer.
 *
 * It does not speak words — it renders each syllable as a short voiced tone
 * whose pitch contour follows the Mandarin tone (1 high-level, 2 rising,
 * 3 dipping, 4 falling, 5 light), with pauses at punctuation. Timing, speed,
 * personality (base pitch), emotion (range/tempo) and style (pauses) all behave
 * like a real provider, so the player, highlighting and caching pipeline are
 * fully exercised offline. Output: 16-bit mono PCM WAV.
 */

const SAMPLE_RATE = 22050;

const BASE_F0: Record<VoicePersonality, number> = {
  warm_female: 215,
  calm_male: 115,
  cheerful_narrator: 245,
  storyteller: 165,
};

const EMOTION: Record<Emotion, { range: number; tempo: number; energy: number }> = {
  neutral: { range: 1, tempo: 1, energy: 0.8 },
  happy: { range: 1.25, tempo: 1.08, energy: 0.95 },
  curious: { range: 1.15, tempo: 1.0, energy: 0.85 },
  sad: { range: 0.7, tempo: 0.88, energy: 0.6 },
  excited: { range: 1.4, tempo: 1.15, energy: 1 },
  soothing: { range: 0.8, tempo: 0.9, energy: 0.65 },
};

const STYLE: Record<ReadingStyle, { syllableMs: number; commaMs: number; stopMs: number }> = {
  audiobook: { syllableMs: 230, commaMs: 260, stopMs: 480 },
  podcast: { syllableMs: 210, commaMs: 200, stopMs: 380 },
  conversational: { syllableMs: 195, commaMs: 160, stopMs: 300 },
  news: { syllableMs: 185, commaMs: 180, stopMs: 340 },
};

/** Pitch contour (multiplier of base F0) at normalized time t ∈ [0,1]. */
function contour(tone: number, t: number, range: number): number {
  const r = (x: number) => 1 + (x - 1) * range;
  switch (tone) {
    case 1:
      return r(1.18);
    case 2:
      return r(0.92 + 0.32 * t);
    case 3:
      return r(t < 0.6 ? 0.9 - 0.22 * (t / 0.6) : 0.68 + 0.3 * ((t - 0.6) / 0.4));
    case 4:
      return r(1.3 - 0.55 * t);
    default:
      return r(0.95 - 0.08 * t);
  }
}

function writeWav(samples: Float32Array): ArrayBuffer {
  const buf = new ArrayBuffer(44 + samples.length * 2);
  const v = new DataView(buf);
  const str = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, "RIFF");
  v.setUint32(4, 36 + samples.length * 2, true);
  str(8, "WAVE");
  str(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, SAMPLE_RATE, true);
  v.setUint32(28, SAMPLE_RATE * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  str(36, "data");
  v.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return buf;
}

type Seg = { kind: "syl"; tone: number; charIndex: number } | { kind: "pause"; ms: number };

export class MockTTSProvider implements ITTSProvider {
  readonly id = "mock";

  listVoices() {
    return VOICES;
  }

  async synthesize(req: TTSRequest): Promise<TTSResult> {
    const { voice } = req;
    const speed = clampSpeed(voice.speed);
    const emo = EMOTION[voice.emotion] ?? EMOTION.neutral;
    const style = STYLE[voice.style] ?? STYLE.audiobook;
    const f0 = BASE_F0[voice.personality] ?? 200;
    const tempo = speed * emo.tempo;

    // Build segments from text (pinyin-pro for tones when syllables not supplied).
    const segs: Seg[] = [];
    const py = req.syllables;
    const all = pinyinPro(req.text, { type: "all", toneSandhi: true });
    let off = 0;
    let si = 0;
    for (const r of all) {
      if (r.isZh) {
        const syl = py?.[si] ?? r.pinyin;
        segs.push({ kind: "syl", tone: toneOf(syl), charIndex: off });
        si++;
      } else if (/[，、,；;：:]/.test(r.origin)) segs.push({ kind: "pause", ms: style.commaMs });
      else if (/[。！？!?…]/.test(r.origin)) segs.push({ kind: "pause", ms: style.stopMs });
      else if (/[A-Za-z0-9]/.test(r.origin)) segs.push({ kind: "syl", tone: 1, charIndex: off });
      off += r.origin.length;
    }
    // Apply 3rd-tone sandhi (3-3 -> 2-3) on consecutive syllables.
    for (let i = 0; i < segs.length - 1; i++) {
      const a = segs[i];
      const b = segs[i + 1];
      if (a.kind === "syl" && b.kind === "syl" && a.tone === 3 && b.tone === 3) a.tone = 2;
    }

    const marks: TTSMark[] = [];
    const chunks: Float32Array[] = [];
    let timeMs = 60;
    chunks.push(new Float32Array(Math.round((60 / 1000) * SAMPLE_RATE)));
    let phase = 0;
    const sylCount = segs.filter((s) => s.kind === "syl").length;
    let sylIdx = 0;

    for (const seg of segs) {
      if (seg.kind === "pause") {
        const ms = seg.ms / tempo;
        chunks.push(new Float32Array(Math.round((ms / 1000) * SAMPLE_RATE)));
        timeMs += ms;
        continue;
      }
      const baseMs = seg.tone === 5 ? style.syllableMs * 0.6 : style.syllableMs;
      // Phrase-final lengthening.
      const final = sylIdx === sylCount - 1 ? 1.25 : 1;
      const ms = (baseMs * final) / tempo;
      const n = Math.round((ms / 1000) * SAMPLE_RATE);
      const out = new Float32Array(n);
      // Gentle declination across the sentence.
      const declination = 1 - 0.12 * (sylIdx / Math.max(1, sylCount));
      for (let i = 0; i < n; i++) {
        const t = i / n;
        const freq = f0 * declination * contour(seg.tone, t, emo.range);
        phase += (2 * Math.PI * freq) / SAMPLE_RATE;
        // A few harmonics with a soft formant tilt -> voiced, "hummed" timbre.
        const s = Math.sin(phase) * 0.6 + Math.sin(2 * phase) * 0.25 + Math.sin(3 * phase) * 0.12 + Math.sin(4 * phase) * 0.05;
        const attack = Math.min(1, t / 0.12);
        const release = Math.min(1, (1 - t) / 0.2);
        out[i] = s * attack * release * 0.32 * emo.energy;
      }
      marks.push({ charIndex: seg.charIndex, timeMs: Math.round(timeMs) });
      chunks.push(out);
      // short inter-syllable gap
      const gapMs = 18 / tempo;
      chunks.push(new Float32Array(Math.round((gapMs / 1000) * SAMPLE_RATE)));
      timeMs += ms + gapMs;
      sylIdx++;
    }
    chunks.push(new Float32Array(Math.round(0.12 * SAMPLE_RATE)));
    timeMs += 120;

    const total = chunks.reduce((a, c) => a + c.length, 0);
    const pcm = new Float32Array(total);
    let p = 0;
    for (const c of chunks) {
      pcm.set(c, p);
      p += c.length;
    }
    return {
      audio: writeWav(pcm),
      mimeType: "audio/wav",
      durationMs: Math.round((total / SAMPLE_RATE) * 1000),
      marks,
      provider: this.id,
    };
  }
}
