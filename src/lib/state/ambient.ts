"use client";
import { L } from "@/i18n/messages";
import { create } from "zustand";
import { createSfxLayer, isCustomSfx, type SfxSource } from "../audio/ambient/sfx";
import type { AmbientLayer } from "../audio/ambient/layers";
import { BUILTIN_SOUNDTRACKS, type YtSoundtrack } from "../audio/bgm-catalog";
import { type CustomFile, type CustomYt, deleteBgmFile, loadCustomFiles, loadCustomYt, putBgmFile, saveCustomFiles, saveCustomYt } from "../audio/bgm-custom";
import { getAudioEngine, peekAudioEngine } from "../audio/engine";
import { putUserAudio, removeUserAudio } from "../audio/user-audio";
import { type AmbientMix, BUILTIN_MUSIC_IDS, type CustomSfxId, DEFAULT_AMBIENT, type MusicTrackId, type SfxTrackId } from "../types/domain";
import { useSettings } from "./settings";

/**
 * Ambient Music & Multi-SFX studio.
 *
 *   music: a YouTube soundtrack (components/shell/YouTubeBgm) or the learner's audio file
 *          (components/shell/FileBgm), outside the Web Audio graph ─┐
 *   sfx layer A ─ gain A ─┐                                │
 *   sfx layer B ─ gain B ─┼─ sfx bus ───────────────────── ambient (duck) ─ master
 *
 * One music track at a time; any number of SFX layers, each with its own 0–100 volume. Opening the
 * microphone ducks the whole ambient stage (AudioEngine.duck/unduck).
 */

interface AmbientState {
  mix: AmbientMix;
  /** Whether ambient playback is running (the ▶ / ❚❚ toggle). */
  playing: boolean;
  ducked: boolean;
  /** What each running SFX layer actually plays (user file, bundled recording, synth). */
  sfxSources: Partial<Record<SfxTrackId, SfxSource>>;
  hydrate(): void;
  togglePlay(): Promise<void>;
  setMusic(id: MusicTrackId | null): Promise<void>;
  setMusicVolume(v: number): void;
  /** Jump to chapter `i` of the current YouTube soundtrack; remembered for next time. */
  setYtTrack(i: number): Promise<void>;
  /** "Nhạc của bạn": the learner's YouTube links and audio files. */
  customYt: CustomYt[];
  customFiles: CustomFile[];
  /** Adds a YouTube link (title + chapters fetched from the video) and starts it. */
  addYouTube(url: string, title?: string): Promise<CustomYt>;
  /** Stores an audio file (IndexedDB) and starts it. */
  addFile(file: File, title?: string): Promise<CustomFile>;
  removeCustom(id: MusicTrackId): Promise<void>;
  toggleSfx(id: SfxTrackId): Promise<void>;
  setSfxVolume(id: SfxTrackId, v: number): void;
  uploadSfx(id: SfxTrackId, file: File): Promise<void>;
  resetSfx(id: SfxTrackId): Promise<void>;
  /** "+ Thêm hiệu ứng": a new layer from the learner's file (switched on at once). */
  addCustomSfx(file: File): Promise<void>;
  deleteCustomSfx(id: CustomSfxId): Promise<void>;
  duck(level?: number): void;
  unduck(): void;
  /** Bumped on every explicit piece choice, so the YouTube player seeks even to the same piece. */
  ytSeek?: number;
  noteYtTrack(i: number): void;
  /** Why the music is ducked right now (mic recording, TTS speaking); any reason → 25%. */
  setDuckReason(reason: "mic" | "voice", on: boolean): void;
  /** Number of SFX layers switched on. */
  activeSfxCount(): number;
}

/** A built-in soundtrack or one of the learner's own; anything else (old synth tracks) maps to the default. */
export function isMusicTrack(id: unknown, st?: Pick<AmbientState, "customYt" | "customFiles">): id is MusicTrackId {
  if (typeof id !== "string") return false;
  if ((BUILTIN_MUSIC_IDS as readonly string[]).includes(id)) return true;
  if (!st) return /^(yt|mp3):/.test(id);
  return st.customYt.some((x) => x.id === id) || st.customFiles.some((x) => x.id === id);
}

/** The YouTube soundtrack behind a music id (built-in or the learner's link), if it is one. */
export function soundtrackFor(id: MusicTrackId | null, customYt: CustomYt[]): YtSoundtrack | undefined {
  if (!id) return undefined;
  const b = BUILTIN_SOUNDTRACKS.find((x) => x.id === id);
  if (b) return b;
  const c = customYt.find((x) => x.id === id);
  return c ? { id: c.id, videoId: c.videoId, title: () => c.title, short: c.title.toUpperCase().slice(0, 22), chapters: c.chapters } : undefined;
}

/** Music and effects glide to 25% of the learner's own volume while Mandarin is spoken or recorded. */
export const DUCK_LEVEL = 0.25;
const duckReasons = new Set<"mic" | "voice">();

const sfxLayers = new Map<SfxTrackId, { layer: AmbientLayer; gain: GainNode }>();

const curve = (v: number) => Math.pow(Math.max(0, Math.min(100, v)) / 100, 1.6);

function persist(mix: AmbientMix) {
  useSettings.getState().update({ ambient: mix });
}

export const useAmbient = create<AmbientState>((set, get) => {
  function startSfx(id: SfxTrackId, volume: number) {
    const e = getAudioEngine();
    if (sfxLayers.has(id)) return;
    const gain = e.ctx.createGain();
    gain.gain.value = curve(volume);
    gain.connect(e.sfx);
    const layer = createSfxLayer(e, gain, id, (src) => set({ sfxSources: { ...get().sfxSources, [id]: src } }));
    sfxLayers.set(id, { layer, gain });
  }
  function stopSfx(id: SfxTrackId) {
    const cur = sfxLayers.get(id);
    if (!cur) return;
    sfxLayers.delete(id);
    cur.layer.stop(600);
    setTimeout(() => cur.gain.disconnect(), 900);
  }
  // Music plays outside the Web Audio graph (YouTube IFrame player / <audio> element), driven by this store.
  function startMusic(_id: MusicTrackId | null, _volume: number) {}
  const cleanMusic = (id: unknown): MusicTrackId | null => (id == null ? null : isMusicTrack(id, get()) ? id : DEFAULT_AMBIENT.music);

  return {
    mix: DEFAULT_AMBIENT,
    playing: false,
    ducked: false,
    sfxSources: {},
    customYt: [],
    customFiles: [],
    hydrate() {
      set({ customYt: loadCustomYt(), customFiles: loadCustomFiles() });
      const stored = useSettings.getState().settings.ambient;
      const music = cleanMusic(stored.music);
      const mix = music === stored.music ? stored : { ...stored, music };
      set({ mix });
      if (mix !== stored) {
        persist(mix);
        // Background-music files from the removed BGM list: free the browser storage once.
        void (async () => {
          for (const slot of ["bgm", ...Array.from({ length: 19 }, (_, i) => `bgm:t:${i}`)]) await removeUserAudio(slot).catch(() => {});
        })();
      }
    },
    async togglePlay() {
      const e = getAudioEngine();
      await e.resume();
      if (get().playing) {
        startMusic(null, 0);
        for (const id of [...sfxLayers.keys()]) stopSfx(id);
        set({ playing: false });
        return;
      }
      const { mix } = get();
      // Nothing selected yet: start the default pastoral piano so ▶ always makes sound.
      const music = mix.music ?? (Object.values(mix.sfx).some((s) => s?.on) ? null : DEFAULT_AMBIENT.music);
      if (music !== mix.music) {
        const next = { ...mix, music };
        set({ mix: next });
        persist(next);
      }
      startMusic(music, mix.musicVolume);
      for (const [id, s] of Object.entries(mix.sfx) as Array<[SfxTrackId, { on: boolean; volume: number }]>) if (s.on) startSfx(id, s.volume);
      set({ playing: true });
    },
    async setMusic(raw) {
      const id = cleanMusic(raw);
      const mix = { ...get().mix, music: id, ytTrack: id === get().mix.music ? get().mix.ytTrack : 0 };
      set({ mix });
      persist(mix);
      if (!get().playing && id) {
        await get().togglePlay();
        return;
      }
      if (get().playing) {
        await getAudioEngine().resume();
        startMusic(id, mix.musicVolume);
      }
    },
    async setYtTrack(i) {
      const st = soundtrackFor(get().mix.music, get().customYt);
      const n = Math.max(1, st?.chapters.length ?? 1);
      const mix = { ...get().mix, ytTrack: Math.max(0, Math.min(n - 1, i)) } as AmbientMix;
      set({ mix, ytSeek: (get().ytSeek ?? 0) + 1 });
      persist(mix);
      if (!get().playing) await get().togglePlay();
    },
    /** The YouTube player reports the piece it reached by itself (no seek). */
    noteYtTrack(i) {
      if (get().mix.ytTrack === i) return;
      const mix = { ...get().mix, ytTrack: i };
      set({ mix });
      persist(mix);
    },
    async addYouTube(url, title) {
      const res = await fetch(`/api/youtube/meta?url=${encodeURIComponent(url)}`);
      const body = (await res.json().catch(() => ({}))) as { videoId?: string; title?: string | null; chapters?: CustomYt["chapters"]; error?: string };
      if (!res.ok || !body.videoId) throw new Error(L("Link YouTube chưa đúng.", "That YouTube link doesn't look right."));
      const item: CustomYt = {
        id: `yt:${body.videoId}`,
        videoId: body.videoId,
        title: title?.trim() || body.title || `YouTube ${body.videoId}`,
        chapters: body.chapters ?? [],
      };
      const customYt = [...get().customYt.filter((x) => x.id !== item.id), item];
      saveCustomYt(customYt);
      set({ customYt });
      await get().setMusic(item.id);
      return item;
    },
    async addFile(file, title) {
      const id = `mp3:${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}` as const;
      await putBgmFile(id, file);
      const item: CustomFile = { id, title: title?.trim() || file.name.replace(/\.[a-z0-9]+$/i, "").slice(0, 60) || L("Nhạc của bạn", "Your music"), mime: file.type, size: file.size };
      const customFiles = [...get().customFiles, item];
      saveCustomFiles(customFiles);
      set({ customFiles });
      await get().setMusic(id);
      return item;
    },
    async removeCustom(id) {
      const customYt = get().customYt.filter((x) => x.id !== id);
      const customFiles = get().customFiles.filter((x) => x.id !== id);
      saveCustomYt(customYt);
      saveCustomFiles(customFiles);
      set({ customYt, customFiles });
      if (id.startsWith("mp3:")) await deleteBgmFile(id).catch(() => undefined);
      if (get().mix.music === id) await get().setMusic(DEFAULT_AMBIENT.music);
    },
    setMusicVolume(v) {
      const mix = { ...get().mix, musicVolume: v };
      set({ mix });
      persist(mix);
      peekAudioEngine()?.setBusVolume("music", v / 100);
    },
    async toggleSfx(id) {
      const cur = get().mix.sfx[id];
      if (!cur) return;
      const mix = { ...get().mix, sfx: { ...get().mix.sfx, [id]: { ...cur, on: !cur.on } } };
      set({ mix });
      persist(mix);
      if (cur.on) {
        stopSfx(id);
        return;
      }
      await getAudioEngine().resume();
      if (!get().playing) {
        // Turning on an effect starts the studio (music stays as chosen).
        for (const [k, s] of Object.entries(mix.sfx) as Array<[SfxTrackId, { on: boolean; volume: number }]>) if (s.on) startSfx(k, s.volume);
        startMusic(mix.music, mix.musicVolume);
        set({ playing: true });
      } else startSfx(id, (mix.sfx as Partial<Record<SfxTrackId, { volume: number }>>)[id]?.volume ?? 60);
    },
    setSfxVolume(id, v) {
      if (!get().mix.sfx[id]) return;
      const mix = { ...get().mix, sfx: { ...get().mix.sfx, [id]: { ...get().mix.sfx[id], volume: v } } };
      set({ mix });
      persist(mix);
      const ch = sfxLayers.get(id);
      const e = peekAudioEngine();
      if (ch && e) {
        const now = e.ctx.currentTime;
        ch.gain.gain.cancelScheduledValues(now);
        ch.gain.gain.setValueAtTime(ch.gain.gain.value, now);
        ch.gain.gain.linearRampToValueAtTime(curve(v), now + 0.1);
      }
    },
    async uploadSfx(id, file) {
      await putUserAudio(`sfx:${id}`, file);
      if (sfxLayers.has(id)) {
        stopSfx(id);
        startSfx(id, get().mix.sfx[id]?.volume ?? 60);
      } else if (!get().mix.sfx[id]?.on) await get().toggleSfx(id);
    },
    async resetSfx(id) {
      await removeUserAudio(`sfx:${id}`);
      if (sfxLayers.has(id)) {
        stopSfx(id);
        if (!isCustomSfx(id)) startSfx(id, get().mix.sfx[id]?.volume ?? 50);
        else await get().toggleSfx(id);
      }
      set({ sfxSources: { ...get().sfxSources, [id]: undefined } });
    },
    async addCustomSfx(file) {
      const id: CustomSfxId = `u:${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
      await putUserAudio(`sfx:${id}`, file);
      const name = file.name.replace(/\.[a-z0-9]+$/i, "").slice(0, 40) || L("Hiệu ứng của bạn", "Your sound");
      const mix: AmbientMix = { ...get().mix, custom: [...get().mix.custom, { id, name }], sfx: { ...get().mix.sfx, [id]: { on: false, volume: 60 } } };
      set({ mix });
      persist(mix);
      await get().toggleSfx(id);
    },
    async deleteCustomSfx(id) {
      stopSfx(id);
      await removeUserAudio(`sfx:${id}`);
      const sfx = { ...get().mix.sfx };
      delete sfx[id];
      const mix: AmbientMix = { ...get().mix, custom: get().mix.custom.filter((c) => c.id !== id), sfx };
      const sources = { ...get().sfxSources };
      delete sources[id];
      set({ mix, sfxSources: sources });
      persist(mix);
    },
    duck(level = DUCK_LEVEL) {
      peekAudioEngine()?.duck(level, 220);
      set({ ducked: true });
    },
    unduck() {
      peekAudioEngine()?.unduck(550);
      set({ ducked: false });
    },
    setDuckReason(reason, on) {
      if (on) duckReasons.add(reason);
      else duckReasons.delete(reason);
      if (duckReasons.size && !get().ducked) get().duck();
      else if (!duckReasons.size && get().ducked) get().unduck();
    },
    activeSfxCount() {
      return Object.values(get().mix.sfx).filter((s) => s?.on).length;
    },
  };
});
