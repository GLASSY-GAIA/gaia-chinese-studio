import { describe, expect, it, vi } from "vitest";
import { MicCapture } from "@/lib/audio/mic";

/** Drives MicCapture's VAD with synthetic 100 ms blocks (no real microphone). */
function harness(opts: ConstructorParameters<typeof MicCapture>[0]) {
  const mic = new MicCapture(opts) as unknown as { ctx: { sampleRate: number }; startedAt: number; lastVoiceAt: number; onBlock(b: Float32Array): void };
  let t = 0;
  vi.spyOn(performance, "now").mockImplementation(() => t);
  mic.ctx = { sampleRate: 1000 };
  mic.startedAt = 0;
  mic.lastVoiceAt = 0;
  const block = (amp: number) => new Float32Array(100).map((_, i) => (i % 2 ? amp : -amp));
  return {
    feed(ms: number, amp: number) {
      for (let k = 0; k < ms / 100; k++) {
        t += 100;
        mic.onBlock(block(amp));
      }
    },
  };
}

describe("speaking VAD", () => {
  it("never stops mid-sentence: short pauses inside speech are fine, 3 s of silence ends the take", () => {
    const onSilence = vi.fn();
    const h = harness({ onSilence });
    h.feed(1500, 0.002); // reading the sentence first
    h.feed(1200, 0.2); // speaking
    h.feed(1500, 0.002); // a pause between phrases
    h.feed(1500, 0.2); // speaking again
    expect(onSilence).not.toHaveBeenCalled();
    h.feed(2800, 0.002);
    expect(onSilence).not.toHaveBeenCalled();
    h.feed(300, 0.002);
    expect(onSilence).toHaveBeenCalledTimes(1);
  });

  it("a click or breath does not arm auto-stop; no speech within 6 s reports onNoSpeech", () => {
    const onSilence = vi.fn();
    const onNoSpeech = vi.fn();
    const h = harness({ onSilence, onNoSpeech });
    h.feed(100, 0.3); // a click
    h.feed(4000, 0.002);
    expect(onSilence).not.toHaveBeenCalled();
    expect(onNoSpeech).not.toHaveBeenCalled();
    h.feed(2000, 0.002);
    expect(onNoSpeech).toHaveBeenCalledTimes(1);
    expect(onSilence).not.toHaveBeenCalled();
  });
});
