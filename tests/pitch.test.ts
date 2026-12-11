import { describe, expect, it } from "vitest";
import { classifyTone, speakerRange, trackPitch } from "@/lib/speech/pitch";
import { concat, TONES, voicedSyllable } from "./audio-helpers";

const SR = 16000;
const gap = () => new Float32Array(Math.round(SR * 0.08));

describe("acoustic tone classifier", () => {
  it("tracks F0 of a steady voice within 3%", () => {
    const f0 = trackPitch(voicedSyllable(300, () => 200), SR);
    const voiced = [...f0].filter((x) => x > 0);
    expect(voiced.length).toBeGreaterThan(15);
    const median = voiced.sort((a, b) => a - b)[Math.floor(voiced.length / 2)];
    expect(Math.abs(median - 200) / 200).toBeLessThan(0.03);
  });

  it("returns 0 Hz in silence", () => {
    expect([...trackPitch(new Float32Array(SR / 2), SR)].every((x) => x === 0)).toBe(true);
  });

  it("recognises the four tones in a take", () => {
    const order = [1, 2, 3, 4, 2, 1, 4, 3] as const;
    const syl = order.map((t) => voicedSyllable(320, TONES[t]));
    const audio = concat(syl.flatMap((s) => [s, gap()]));
    const f0 = trackPitch(audio, SR);
    const range = speakerRange(f0);
    let t = 0;
    const got = order.map(() => {
      const g = classifyTone(f0, range, t, t + 320);
      t += 400;
      return g.tone;
    });
    expect(got).toEqual([...order]);
  });

  it("says nothing for unvoiced or very short spans", () => {
    const f0 = trackPitch(concat([voicedSyllable(300, TONES[1]), new Float32Array(SR / 2)]), SR);
    const range = speakerRange(f0);
    expect(classifyTone(f0, range, 400, 700).tone).toBeNull();
    expect(classifyTone(f0, range, 0, 40).tone).toBeNull();
    expect(classifyTone(f0, null, 0, 300).tone).toBeNull();
  });
});
