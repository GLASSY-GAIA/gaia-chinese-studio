"use client";
import { L } from "@/i18n/messages";
import { useCallback, useEffect, useState } from "react";
import { getMicDeviceId, isVirtualMic, openMicStream, rankMics, setMicDeviceId } from "@/lib/audio/mic";
import { micError, useRecorder } from "@/lib/state/recorder";
import { cx, inputClass } from "../ui/primitives";

interface MicOption {
  id: string;
  label: string;
}

async function listMics(): Promise<MicOption[]> {
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) return [];
  const devices = await navigator.mediaDevices.enumerateDevices().catch(() => [] as MediaDeviceInfo[]);
  return devices
    .filter((d) => d.kind === "audioinput" && d.deviceId && d.deviceId !== "default" && d.deviceId !== "communications")
    .map((d, i) => ({ id: d.deviceId, label: d.label || L(`Micro ${i + 1}`, `Microphone ${i + 1}`) }));
}

/** Number of segments in the Test mic level bar. */
export const TEST_METER_SEGMENTS = 12;

/** −60 … −6 dBFS → 0 … 12 lit segments. */
export function testMeterSegments(db: number): number {
  if (!Number.isFinite(db)) return 0;
  return Math.max(0, Math.min(TEST_METER_SEGMENTS, Math.round(((db + 60) / 54) * TEST_METER_SEGMENTS)));
}

type TestState = { phase: "idle" } | { phase: "starting" } | { phase: "live"; db: number; signal: boolean; waited: boolean } | { phase: "error"; message: string };

/**
 * Microphone input picker (webcam mics, headsets and virtual audio drivers often grab the default)
 * with a "Test mic" live meter, so a learner can find a mic that works in two seconds without
 * starting a speaking attempt. The choice is remembered in localStorage and used by the next take.
 */
export function MicPicker() {
  const [mics, setMics] = useState<MicOption[]>([]);
  // The picker only renders inside a popover opened by the learner, so reading storage here is safe.
  const [value, setValue] = useState(() => (typeof window === "undefined" ? "" : getMicDeviceId()));
  const [testing, setTesting] = useState(false);
  useEffect(() => {
    let live = true;
    const refresh = () => void listMics().then((m) => live && setMics(rankMics(m)));
    refresh();
    navigator.mediaDevices?.addEventListener?.("devicechange", refresh);
    return () => {
      live = false;
      navigator.mediaDevices?.removeEventListener?.("devicechange", refresh);
    };
  }, []);
  const known = !value || mics.some((m) => m.id === value);
  const refreshMics = useCallback(() => void listMics().then((m) => setMics(rankMics(m))), []);
  return (
    <div className="flex flex-col gap-1.5">
      <select
        aria-label={L("Micro dùng để luyện nói", "Microphone for speaking practice")}
        data-testid="mic-picker"
        value={known ? value : ""}
        onChange={(e) => {
          setValue(e.target.value);
          setMicDeviceId(e.target.value);
        }}
        className={inputClass}
      >
        <option value="">{L("Micro mặc định của trình duyệt", "Browser default microphone")}</option>
        {mics.map((m) => (
          <option key={m.id} value={m.id}>
            {isVirtualMic(m.label) ? `${m.label} ${L("(ảo)", "(virtual)")}` : m.label}
          </option>
        ))}
      </select>
      <MicTester deviceId={known ? value : ""} testing={testing} setTesting={setTesting} onDevices={refreshMics} />
    </div>
  );
}

function MicTester({ deviceId, testing, setTesting, onDevices }: { deviceId: string; testing: boolean; setTesting: (v: boolean) => void; onDevices: () => void }) {
  const [raw, setState] = useState<TestState>({ phase: "idle" });
  const recording = useRecorder((s) => s.recording);
  // A speaking take needs the mic: the test pauses while one runs.
  const active = testing && !recording;
  const state: TestState = active ? raw : { phase: "idle" };
  useEffect(() => {
    if (!active) return;
    let stopped = false;
    let raf = 0;
    let stream: MediaStream | null = null;
    let ctx: AudioContext | null = null;
    void (async () => {
      try {
        // openMicStream (not a raw getUserMedia): the test hears exactly what a take would.
        stream = await openMicStream(deviceId);
        if (stopped) return stream.getTracks().forEach((t) => t.stop());
        onDevices(); // labels become readable once permission is granted
        const Ctor: typeof AudioContext = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        ctx = new Ctor();
        if (ctx.state !== "running") await Promise.race([ctx.resume().catch(() => undefined), new Promise((r) => setTimeout(r, 1000))]);
        const src = ctx.createMediaStreamSource(stream);
        const an = ctx.createAnalyser();
        an.fftSize = 512;
        src.connect(an);
        const buf = new Float32Array(an.fftSize);
        const startedAt = performance.now();
        let best = 0;
        let smooth = -Infinity;
        const tick = () => {
          if (stopped) return;
          an.getFloatTimeDomainData(buf);
          let sum = 0;
          let peak = 0;
          for (let i = 0; i < buf.length; i++) {
            sum += buf[i] * buf[i];
            const a = Math.abs(buf[i]);
            if (a > peak) peak = a;
          }
          if (peak > best) best = peak;
          const db = 20 * Math.log10(Math.sqrt(sum / buf.length) || 1e-9);
          smooth = Number.isFinite(smooth) ? Math.max(db, smooth - 1.5) : db;
          setState({ phase: "live", db: smooth, signal: best >= 0.001, waited: performance.now() - startedAt > 1500 });
          raf = requestAnimationFrame(tick);
        };
        tick();
      } catch (err) {
        if (!stopped) setState({ phase: "error", message: micError(err) ?? L("Không mở được micro", "Couldn't open the microphone") });
      }
    })();
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
      void ctx?.close().catch(() => undefined);
    };
  }, [active, deviceId, onDevices]);
  const lit = state.phase === "live" ? testMeterSegments(state.db) : 0;
  const status =
    state.phase === "live"
      ? state.signal
        ? L(`Có tín hiệu · ${Math.round(state.db)} dB`, `Signal detected · ${Math.round(state.db)} dB`)
        : state.waited
          ? L("Thiết bị này không có tín hiệu — hãy thử micro khác", "No signal on this device — try switching mic")
          : L("Đang nghe…", "Listening…")
      : state.phase === "starting"
        ? L("Đang mở micro…", "Opening the mic…")
        : state.phase === "error"
          ? state.message
          : L("Bấm Thử micro rồi nói thử", "Press Test mic and say something");
  return (
    <div className="flex items-center gap-2" data-testid="mic-tester">
      <button
        type="button"
        disabled={recording}
        aria-pressed={active}
        data-testid="mic-test-toggle"
        onClick={() => {
          setState({ phase: "starting" });
          setTesting(!testing);
        }}
        className={cx(
          "press shrink-0 rounded-md border-[1.5px] border-charcoal px-2 py-0.5 text-xs font-bold disabled:opacity-50",
          active ? "bg-accent text-on-accent" : "bg-paper hover:bg-blush-soft",
        )}
      >
        {active ? L("Dừng thử", "Stop test") : L("Thử micro", "Test mic")}
      </button>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex h-3 gap-[2px]" data-testid="mic-test-meter" data-lit={lit} aria-hidden="true">
          {Array.from({ length: TEST_METER_SEGMENTS }, (_, i) => (
            <span key={i} style={{ shapeRendering: "crispEdges" }} className={cx("flex-1 rounded-none border border-charcoal", i < lit ? "bg-strong" : "bg-paper")} />
          ))}
        </div>
        <span
          className={cx("truncate text-[11px] leading-tight", state.phase === "live" && !state.signal && state.waited ? "font-bold text-rose-deep" : "text-ink-soft")}
          data-testid="mic-test-status"
          role="status"
          title={status}
        >
          {status}
        </span>
      </div>
    </div>
  );
}
