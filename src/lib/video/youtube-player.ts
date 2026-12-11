"use client";
import { L } from "@/i18n/messages";

/*
 * The official YouTube IFrame Player wrapped to look like the bits of HTMLVideoElement the VIDEO
 * store and clip players use (currentTime, paused, playbackRate, duration, play/pause and the
 * play / pause / loadedmetadata / seeked / timeupdate events). With it, seek, rate, auto-pause,
 * loops, merged ranges and pause-while-recording work the same for an uploaded file and a
 * YouTube link. The video is streamed by YouTube's player; nothing is downloaded.
 */

/** The subset of a media element the app relies on. HTMLVideoElement satisfies it as is. */
export interface MediaLike {
  currentTime: number;
  readonly paused: boolean;
  playbackRate: number;
  readonly duration: number;
  readonly currentSrc: string;
  play(): Promise<void>;
  pause(): void;
  addEventListener(type: string, fn: () => void): void;
  removeEventListener(type: string, fn: () => void): void;
}

interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(s: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  getPlayerState(): number;
  setPlaybackRate(r: number): void;
  setVolume?(v: number): void;
  getAvailablePlaybackRates?(): number[];
  destroy(): void;
}
interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: { onReady?: () => void; onStateChange?: (e: { data: number }) => void; onError?: (e: { data: number }) => void };
    },
  ) => YTPlayer;
}
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const STATE = { ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3, CUED: 5 } as const;

let apiP: Promise<YTNamespace> | null = null;
/** Load https://www.youtube.com/iframe_api once. */
export function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.YT?.Player) return Promise.resolve(window.YT);
  return (apiP ??= new Promise<YTNamespace>((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      if (window.YT) resolve(window.YT);
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => {
      apiP = null;
      reject(new Error(L("Không tải được trình phát YouTube", "Couldn't load the YouTube player")));
    };
    document.head.appendChild(s);
  }));
}

export const YT_ERRORS: Record<number, string> = {
  2: L("Mã video không hợp lệ.", "Invalid video ID."),
  5: L("Trình phát YouTube gặp lỗi HTML5.", "The YouTube player hit an HTML5 error."),
  100: L("Video đã bị xoá hoặc để riêng tư.", "The video was deleted or made private."),
  101: L("Chủ video không cho phép phát nhúng.", "The owner doesn't allow embedded playback."),
  150: L("Chủ video không cho phép phát nhúng.", "The owner doesn't allow embedded playback."),
};

export class YouTubeMedia extends EventTarget implements MediaLike {
  readonly currentSrc = "";
  private player: YTPlayer | null = null;
  private ready = false;
  private wantPaused = true;
  private state = -1;
  private rate = 1;
  private reported = 0;
  private reportedAt = 0;
  private tick: ReturnType<typeof setInterval> | null = null;
  private pendingSeek: number | null = null;
  /** Where the last seek went and when: YouTube keeps reporting the old time for a moment after it. */
  private seekTarget: number | null = null;
  private seekAt = 0;
  error: string | null = null;

  constructor(
    host: HTMLElement,
    readonly videoId: string,
    /** clean: saved-clip playback with no YouTube chrome (no controls, no fullscreen, no keyboard). */
    opts: { start?: number; onError?: (msg: string) => void; clean?: boolean } = {},
  ) {
    super();
    void loadYouTubeApi()
      .then((YT) => {
        if (!host.isConnected) return;
        this.player = new YT.Player(host, {
          videoId,
          width: "100%",
          height: "100%",
          playerVars: {
            enablejsapi: 1,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            cc_load_policy: 0,
            iv_load_policy: 3,
            disablekb: 1,
            origin: location.origin,
            ...(opts.clean ? { controls: 0, fs: 0 } : {}),
            ...(opts.start ? { start: Math.floor(opts.start) } : {}),
          },
          events: {
            onReady: () => {
              this.ready = true;
              this.player?.setPlaybackRate(this.rate);
              this.player?.setVolume?.(this.vol);
              if (this.pendingSeek != null) this.currentTime = this.pendingSeek;
              this.emit("loadedmetadata");
            },
            onStateChange: (e) => this.onState(e.data),
            onError: (e) => {
              this.error = YT_ERRORS[e.data] ?? L(`Lỗi YouTube (${e.data}).`, `YouTube error (${e.data}).`);
              opts.onError?.(this.error);
              this.emit("error");
            },
          },
        });
      })
      .catch((err: Error) => {
        this.error = err.message;
        opts.onError?.(err.message);
      });
  }

  private emit(type: string) {
    this.dispatchEvent(new Event(type));
  }

  private onState(s: number) {
    const was = this.state;
    this.state = s;
    this.sample();
    if (s === STATE.PLAYING) {
      this.wantPaused = false;
      if (was !== STATE.PLAYING) this.emit("play");
      this.startTick();
    } else if (s === STATE.PAUSED || s === STATE.ENDED) {
      this.wantPaused = true;
      this.stopTick();
      this.emit("pause");
    }
  }

  private startTick() {
    if (this.tick) return;
    this.tick = setInterval(() => {
      this.sample();
      this.emit("timeupdate");
    }, 250);
  }
  private stopTick() {
    if (this.tick) clearInterval(this.tick);
    this.tick = null;
  }
  private sample() {
    const p = this.player;
    const raw = p && this.ready && typeof p.getCurrentTime === "function" ? p.getCurrentTime() : this.reported;
    let t = Number.isFinite(raw) ? raw : this.reported;
    // Right after a seek, a stale report from before it would pull the clock back past the line end
    // and re-trigger the loop seek; ignore far-off reports until the player catches up.
    if (this.seekTarget != null) {
      if (Math.abs(t - this.seekTarget) < 1.5 || performance.now() - this.seekAt > 1500) this.seekTarget = null;
      else t = this.reported;
    }
    if (t !== this.reported) {
      this.reported = t;
      this.reportedAt = performance.now();
    }
  }

  /** Interpolated between YouTube's ~4 Hz reports, so auto-pause and loops land on the line edge. */
  get currentTime() {
    this.sample();
    if (this.state !== STATE.PLAYING || this.wantPaused) return this.reported;
    const extra = Math.min(0.5, (performance.now() - this.reportedAt) / 1000) * this.rate;
    return this.reported + extra;
  }
  set currentTime(s: number) {
    if (!Number.isFinite(s) || s < 0) return;
    if (!this.player || !this.ready || typeof this.player.seekTo !== "function") {
      this.pendingSeek = s;
      return;
    }
    this.pendingSeek = null;
    try {
      this.player.seekTo(s, true);
    } catch {
      return; // the iframe is going away
    }
    this.reported = s;
    this.reportedAt = performance.now();
    this.seekTarget = s;
    this.seekAt = performance.now();
    queueMicrotask(() => this.emit("seeked"));
  }
  get paused() {
    return this.wantPaused;
  }
  get duration() {
    const d = this.ready ? this.player?.getDuration() : 0;
    return d && d > 0 ? d : Number.NaN;
  }
  get playbackRate() {
    return this.rate;
  }
  set playbackRate(r: number) {
    this.rate = r;
    if (this.ready) this.player?.setPlaybackRate(r);
  }
  play() {
    this.wantPaused = false;
    if (this.ready) this.player?.playVideo();
    return Promise.resolve();
  }
  pause() {
    this.wantPaused = true;
    if (this.ready) this.player?.pauseVideo();
  }
  private vol = 100;
  /** 0–100, YouTube's own player volume (its audio can't be routed through Web Audio). */
  set volume(v: number) {
    this.vol = Math.max(0, Math.min(100, Math.round(v)));
    if (this.ready) this.player?.setVolume?.(this.vol);
  }
  get volume() {
    return this.vol;
  }
  destroy() {
    this.stopTick();
    try {
      this.player?.destroy();
    } catch {
      /* already gone */
    }
    this.player = null;
  }
}
