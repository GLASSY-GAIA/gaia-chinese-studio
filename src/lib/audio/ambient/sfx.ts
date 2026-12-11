import { L } from "@/i18n/messages";
import type { BuiltinSfxId, SfxTrackId } from "../../types/domain";
import type { AudioEngine } from "../engine";
import { getUserAudio } from "../user-audio";
import { type AmbientLayer, type Factory, stage, SYNTH_SFX } from "./layers";

/**
 * Ambient sound layers. Each slot plays, in order of preference:
 *   1. the learner's own file for that slot (IndexedDB, ⤒) — or, for an added effect (`u:<id>`),
 *      the only source
 *   2. the bundled recording in /audio/sfx/<slot>.mp3 (see public/audio/sfx/CREDITS.md)
 *   3. the procedural synth version (also the fallback if a file fails to load)
 * Recordings loop with a short equal-power crossfade, so there is no seam or click.
 */

export interface SfxSlot {
  vi: string;
  emoji: string;
  /** Bundled recordings (several = picked at random for one-shots). */
  files?: string[];
  /** loop = continuous bed; oneshot = an occasional sound (a coffee being poured). */
  mode: "loop" | "oneshot";
  /** Procedural fallback / built-in sound. */
  synth?: BuiltinSfxId;
}

export const SFX_SLOTS: Record<BuiltinSfxId, SfxSlot> = {
  rain: { vi: L("Mưa rơi", "Rain"), emoji: "🌧", files: ["/audio/sfx/rain.mp3"], mode: "loop", synth: "rain" },
  fireplace: { vi: L("Lửa trại", "Campfire"), emoji: "🔥", files: ["/audio/sfx/fireplace.mp3"], mode: "loop", synth: "fireplace" },
  cafe: { vi: L("Quán cà phê", "Café"), emoji: "☕", files: ["/audio/sfx/cafe.mp3"], mode: "loop", synth: "cafe" },
  pour: { vi: L("Rót cà phê", "Pouring coffee"), emoji: "🫖", files: ["/audio/sfx/pour.mp3", "/audio/sfx/pour-2.mp3"], mode: "oneshot" },
  garden: { vi: L("Vườn nắng", "Sunny garden"), emoji: "🌼", files: ["/audio/sfx/garden.mp3"], mode: "loop", synth: "forest" },
  forest: { vi: L("Suối rừng", "Forest stream"), emoji: "🏞", mode: "loop", synth: "forest" },
  crickets: { vi: L("Tiếng dế đêm", "Night crickets"), emoji: "🦗", mode: "loop", synth: "crickets" },
  ocean: { vi: L("Sóng biển", "Ocean waves"), emoji: "🌊", mode: "loop", synth: "ocean" },
  pages: { vi: L("Lật sách & gõ phím", "Pages & typing"), emoji: "⌨", mode: "loop", synth: "pages" },
};

export const SFX_ORDER: BuiltinSfxId[] = ["rain", "cafe", "fireplace", "forest", "ocean", "pour", "garden", "crickets", "pages"];

export const isCustomSfx = (id: string): id is `u:${string}` => id.startsWith("u:");
const CUSTOM_SLOT: SfxSlot = { vi: L("Hiệu ứng của bạn", "Your sound"), emoji: "🎧", mode: "loop" };

const buffers = new Map<string, Promise<AudioBuffer>>();

export function decodeUrl(e: AudioEngine, url: string): Promise<AudioBuffer> {
  let p = buffers.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`${url}: ${r.status}`);
        return r.arrayBuffer();
      })
      .then((b) => e.ctx.decodeAudioData(b));
    p.catch(() => buffers.delete(url));
    buffers.set(url, p);
  }
  return p;
}

async function decodeBlob(e: AudioEngine, blob: Blob): Promise<AudioBuffer> {
  return e.ctx.decodeAudioData(await blob.arrayBuffer());
}

/** Plays `buf` back to back forever, each copy faded in/out and overlapped by `xf` seconds. */
export function crossfadeLoop(e: AudioEngine, dest: AudioNode, buf: AudioBuffer): () => void {
  const xf = Math.min(1.2, buf.duration / 4);
  const period = buf.duration - xf;
  let next = e.ctx.currentTime + 0.05;
  const live = new Set<AudioBufferSourceNode>();
  const schedule = () => {
    while (next < e.ctx.currentTime + 4) {
      const t = next;
      const src = e.ctx.createBufferSource();
      src.buffer = buf;
      const g = e.ctx.createGain();
      // Equal-power-ish curve: sine in, cosine out.
      const steps = 16;
      const up = new Float32Array(steps).map((_, i) => Math.sin(((i / (steps - 1)) * Math.PI) / 2));
      const down = new Float32Array(steps).map((_, i) => Math.cos(((i / (steps - 1)) * Math.PI) / 2));
      g.gain.value = 0;
      g.gain.setValueCurveAtTime(up, t, xf);
      g.gain.setValueCurveAtTime(down, t + buf.duration - xf, xf);
      src.connect(g).connect(dest);
      src.start(t);
      src.stop(t + buf.duration);
      live.add(src);
      src.onended = () => {
        live.delete(src);
        g.disconnect();
      };
      next += period;
    }
  };
  schedule();
  const timer = setInterval(schedule, 1000);
  return () => {
    clearInterval(timer);
    live.forEach((s) => {
      try {
        s.stop();
      } catch {
        /* already stopped */
      }
    });
  };
}

/** An occasional one-shot (e.g. a pour) every 25–70 s, first one soon after switching on. */
function occasional(e: AudioEngine, dest: AudioNode, bufs: AudioBuffer[]): () => void {
  let timer: ReturnType<typeof setTimeout>;
  let alive = true;
  const play = () => {
    if (!alive) return;
    const buf = bufs[Math.floor(Math.random() * bufs.length)];
    const src = e.ctx.createBufferSource();
    src.buffer = buf;
    const pan = e.ctx.createStereoPanner();
    pan.pan.value = Math.random() * 1.2 - 0.6;
    src.connect(pan).connect(dest);
    src.start();
    src.onended = () => pan.disconnect();
    timer = setTimeout(play, 25_000 + Math.random() * 45_000);
  };
  timer = setTimeout(play, 1500 + Math.random() * 2500);
  return () => {
    alive = false;
    clearTimeout(timer);
  };
}

export type SfxSource = "user" | "bundled" | "synth" | "none";

/** Starts a layer immediately (silent until its audio is ready); `onSource` reports what plays. */
export function createSfxLayer(e: AudioEngine, out: AudioNode, id: SfxTrackId, onSource?: (s: SfxSource) => void): AmbientLayer {
  const slot = isCustomSfx(id) ? CUSTOM_SLOT : SFX_SLOTS[id];
  const st = stage(e, out, 1200);
  let stopped = false;
  let inner: (() => void) | null = null;

  const useSynth = () => {
    const f: Factory | undefined = slot.synth ? SYNTH_SFX[slot.synth] : undefined;
    if (!f) {
      onSource?.("none");
      return;
    }
    const layer = f(e, st.node);
    inner = () => layer.stop(300);
    onSource?.("synth");
  };

  void (async () => {
    try {
      const user = await getUserAudio(`sfx:${id}`);
      if (stopped) return;
      if (user) {
        const buf = await decodeBlob(e, user.blob);
        if (stopped) return;
        inner = slot.mode === "oneshot" ? occasional(e, st.node, [buf]) : crossfadeLoop(e, st.node, buf);
        onSource?.("user");
        return;
      }
      if (slot.files?.length) {
        const bufs = await Promise.all(slot.files.map((u) => decodeUrl(e, u)));
        if (stopped) return;
        inner = slot.mode === "oneshot" ? occasional(e, st.node, bufs) : crossfadeLoop(e, st.node, bufs[0]);
        onSource?.("bundled");
        return;
      }
    } catch (err) {
      console.warn(`[ambient] ${id}: file unavailable, using the synth layer`, err);
    }
    if (!stopped) useSynth();
  })();

  st.onStop(() => {
    stopped = true;
    inner?.();
  });
  return st;
}
