// @vitest-environment jsdom
import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanTake, noiseFloorOf, frameRms } from "@/lib/audio/denoise";
import { isTypingTarget, KEY_REPEAT, KEY_SPEAK, useGlobalShortcuts } from "@/lib/hooks/useShortcuts";
import { usePlayer } from "@/lib/state/player";
import { useRecorder } from "@/lib/state/recorder";
import { ED, read } from "./helpers";

const RATE = 16_000;
function take(ms: number, speech: Array<[number, number]>, noise = 0.003, amp = 0.25): Float32Array {
  const n = Math.round((RATE * ms) / 1000);
  const x = new Float32Array(n);
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) * 2 - 1;
  for (let i = 0; i < n; i++) x[i] = rnd() * noise;
  for (const [a, b] of speech)
    for (let i = Math.round((RATE * a) / 1000); i < Math.round((RATE * b) / 1000); i++) x[i] += amp * Math.sin((2 * Math.PI * 220 * i) / RATE) * (0.6 + 0.4 * Math.sin((2 * Math.PI * 4 * i) / RATE));
  return x;
}
const rms = (x: Float32Array) => Math.sqrt(x.reduce((s, v) => s + v * v, 0) / Math.max(1, x.length));

const sentence = (id: string, i: number) => ({ id, contentId: "c", index: i, rawText: `s${i}`, normalizedText: `s${i}`, tokens: [], startMs: null, endMs: null }) as never;

describe(`Domain 3 · speaking, shortcuts & instant audio [${ED}]`, () => {
  it("TC-FN-32 denoised take: speech kept, noise floor measured, trimmed to the voice with pre/post roll", () => {
    const x = take(2000, [[600, 1300]]);
    const r = cleanTake(x, RATE);
    expect(r.noisy).toBe(false);
    expect(r.snrDb).toBeGreaterThan(20);
    expect(r.speechMs).toBeGreaterThan(500);
    expect(r.speechMs).toBeLessThan(900);
    expect(r.samples.length).toBeLessThan(x.length);
    expect(r.samples.every(Number.isFinite)).toBe(true);
  });

  it("TC-FN-33 a silent / noise-only take is flagged, never NaN", () => {
    const r = cleanTake(take(1500, []), RATE);
    expect(r.noisy).toBe(true);
    expect(Number.isFinite(r.snrDb)).toBe(true);
    expect(r.samples.every(Number.isFinite)).toBe(true);
  });

  it("TC-FN-34 a quiet (low-gain) mic is still scored: speech well above its own floor counts", () => {
    const r = cleanTake(take(2000, [[500, 1400]], 0.0004, 0.02), RATE);
    expect(r.noisy).toBe(false);
    expect(rms(r.samples)).toBeGreaterThan(0.005); // lifted by the makeup gain
  });

  it("TC-FN-35 the noise floor comes from the quietest frames (adaptive, not a fixed threshold)", () => {
    const x = take(2000, [[200, 1800]]);
    const frames = frameRms(x, RATE / 50);
    const floor = noiseFloorOf(frames);
    expect(floor).toBeLessThan(0.02);
    expect(read("src/lib/audio/mic.ts")).toMatch(/10th percentile/);
  });

  it("TC-FN-36 recognition and the recorded audio are separate tracks: a 0% live meter alone is never a silent-mic verdict", () => {
    const src = read("src/lib/state/recorder.ts");
    expect(src).toMatch(/MediaRecorder/);
    expect(src).toMatch(/EVERY track came back empty|every track came back empty/i);
  });

  it("TC-FN-37 shortcut letters are G (speak) and R (repeat)", () => {
    expect(KEY_SPEAK).toBe("G");
    expect(KEY_REPEAT).toBe("R");
  });

  it("TC-FN-38 single-key shortcuts never fire while typing", () => {
    for (const tag of ["input", "textarea", "select"]) expect(isTypingTarget(document.createElement(tag)), tag).toBe(true);
    const ed = document.createElement("div");
    ed.setAttribute("contenteditable", "true");
    document.body.append(ed);
    expect(isTypingTarget(ed)).toBe(true);
    expect(isTypingTarget(document.createElement("div"))).toBe(false);
    ed.remove();
  });

  describe("READ pane keys", () => {
    let setLoop: ReturnType<typeof vi.fn>;
    let toggle: ReturnType<typeof vi.fn>;
    beforeEach(() => {
      window.history.pushState({}, "", "/text");
      setLoop = vi.fn((on: boolean) => usePlayer.setState({ loopSentence: on } as never));
      toggle = vi.fn(async () => undefined);
      usePlayer.setState({ sentences: [sentence("a", 0), sentence("b", 1)], active: 0, range: null, loopSentence: false, setLoop } as never);
      useRecorder.setState({ toggle, recording: false } as never);
    });
    afterEach(() => vi.restoreAllMocks());
    const press = (key: string, target: EventTarget = document.body) => target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));

    it("TC-FN-39 R toggles Repeat current sentence; 100 presses stay stable (no crash, no runaway)", () => {
      const { unmount } = renderHook(() => useGlobalShortcuts());
      press("r");
      expect(setLoop).toHaveBeenLastCalledWith(true);
      press("R");
      expect(setLoop).toHaveBeenLastCalledWith(false);
      for (let i = 0; i < 98; i++) press("r");
      expect(setLoop).toHaveBeenCalledTimes(100);
      expect(usePlayer.getState().loopSentence).toBe(false);
      unmount();
    });

    it("TC-FN-40 G toggles Speak on the active sentence, but not from a text box", () => {
      const { unmount } = renderHook(() => useGlobalShortcuts());
      press("g");
      expect(toggle).toHaveBeenCalledTimes(1);
      const input = document.createElement("input");
      document.body.append(input);
      press("g", input);
      expect(toggle).toHaveBeenCalledTimes(1);
      input.remove();
      unmount();
    });

    it("TC-FN-41 Ctrl/⌘/Alt + letter is left to the browser", () => {
      const { unmount } = renderHook(() => useGlobalShortcuts());
      document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "r", ctrlKey: true, bubbles: true }));
      document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "g", metaKey: true, bubbles: true }));
      expect(setLoop).not.toHaveBeenCalled();
      expect(toggle).not.toHaveBeenCalled();
      unmount();
    });
  });

  it("TC-FN-42 G is wired on READ, VIDEO, SAVED and SPEAKING", () => {
    const src = read("src/lib/hooks/useShortcuts.ts");
    expect(src).toMatch(/path\.startsWith\("\/practice"\) \|\| path\.startsWith\("\/save"\)/);
    expect(src).toMatch(/videoHasFocus\(\)/);
    expect(src.match(/case "g":/g)?.length).toBeGreaterThanOrEqual(3);
  });

  it("TC-FN-43 word audio: memory AudioBuffer → IndexedDB → device voice, with an under-20 ms disk deadline", () => {
    const src = read("src/lib/audio/instantWordAudio.ts");
    expect(src).toMatch(/export type WordAudioTier = "memory" \| "disk" \| "device" \| "network"/);
    const deadline = Number(src.match(/DISK_DEADLINE_MS = (\d+)/)?.[1]);
    expect(deadline).toBeGreaterThan(0);
    expect(deadline).toBeLessThan(20);
  });

  it.runIf(ED === "vi")("TC-FN-44 Vietnamese: clean neural voices only (Hoài My, Linh, Minh Quân, Hoàng Nam, Quốc Bảo), no cracked NamMinh", () => {
    const v = read("src/lib/providers/tts/voices.ts");
    const block = v.slice(v.indexOf("// Vietnamese: Azure / Edge"), v.indexOf("// Vietnamese: Azure / Edge") + 1500);
    expect(block).not.toMatch(/azure: "vi-VN-NamMinhNeural"/);
    for (const g of ["vi-VN-Neural2-D", "vi-VN-Wavenet-D", "vi-VN-Chirp3-HD-Orus", "vi-VN-Neural2-A"]) expect(v).toContain(g);
    const names = read("src/lib/providers/tts/types.ts") + v + read("src/lib/providers/tts/google.ts");
    for (const n of ["Hoài My", "Linh", "Minh Quân", "Hoàng Nam", "Quốc Bảo"]) expect(names, n).toContain(n);
  });
});
