"use client";
import { bilibiliEmbedUrl } from "./bilibili";
import type { MediaLike } from "./youtube-player";

/*
 * Bilibili's official embed player (player.bilibili.com) wrapped as a MediaLike, like YouTubeMedia.
 * The embed has no JavaScript time API, so the adapter keeps its own clock: play / seek load the
 * player at `&t=<seconds>&autoplay=1`, pause reloads it parked at the current second
 * (`autoplay=0`), and timeupdate ticks every 250 ms from the clock. The clock starts once the
 * reloaded player has had a moment to buffer, so chunk loops, auto-pause, lookups and speaking
 * clips line up with the picture to within about a second. Playback speed isn't controllable in
 * the embed; the clock always runs at 1×.
 */

/** Time the embed needs after `load` before the picture actually moves (buffering, the play button fading). */
const START_LAG_MS = 900;

export class BilibiliMedia extends EventTarget implements MediaLike {
  readonly currentSrc = "";
  private iframe: HTMLIFrameElement;
  private base = 0;
  private startedAt: number | null = null;
  private wantPaused = true;
  private tick: ReturnType<typeof setInterval> | null = null;
  private startTimer: ReturnType<typeof setTimeout> | null = null;
  private reload: ReturnType<typeof setTimeout> | null = null;
  private loaded = false;
  private durationS: number;

  constructor(
    host: HTMLElement,
    readonly ref: { bvid: string; cid: number | null; page: number | null },
    opts: { start?: number; durationMs?: number | null; title?: string } = {},
  ) {
    super();
    this.base = Math.max(0, Math.floor(opts.start ?? 0));
    this.durationS = opts.durationMs ? opts.durationMs / 1000 : Number.NaN;
    const f = document.createElement("iframe");
    f.title = opts.title ? `Bilibili: ${opts.title}` : "Bilibili";
    f.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
    f.allowFullscreen = true;
    f.referrerPolicy = "no-referrer-when-downgrade";
    f.setAttribute("scrolling", "no");
    f.setAttribute("frameborder", "0");
    f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups allow-presentation");
    f.className = "h-full w-full";
    f.addEventListener("load", () => this.onLoad());
    f.src = bilibiliEmbedUrl(ref, { t: this.base, autoplay: false });
    host.appendChild(f);
    this.iframe = f;
  }

  /** The URL the iframe shows now (tests and QA). */
  get src() {
    return this.iframe.src;
  }

  private emit(type: string) {
    this.dispatchEvent(new Event(type));
  }

  private onLoad() {
    if (!this.loaded) {
      this.loaded = true;
      this.emit("loadedmetadata");
    }
    if (!this.wantPaused) {
      if (this.startTimer) clearTimeout(this.startTimer);
      this.startTimer = setTimeout(() => {
        this.startTimer = null;
        if (this.wantPaused) return;
        this.startedAt = performance.now();
        this.startTick();
      }, START_LAG_MS);
    }
  }

  private load(autoplay: boolean) {
    this.startedAt = null;
    this.stopTick();
    // A burst of seeks (loop + auto-pause in one tick) becomes one reload.
    if (this.reload) clearTimeout(this.reload);
    this.reload = setTimeout(() => {
      this.reload = null;
      this.iframe.src = bilibiliEmbedUrl(this.ref, { t: this.base, autoplay });
    }, 0);
  }

  private startTick() {
    if (this.tick) return;
    this.tick = setInterval(() => {
      if (Number.isFinite(this.durationS) && this.currentTime >= this.durationS) {
        this.base = this.durationS;
        this.wantPaused = true;
        this.startedAt = null;
        this.stopTick();
        this.emit("pause");
        return;
      }
      this.emit("timeupdate");
    }, 250);
  }
  private stopTick() {
    if (this.tick) clearInterval(this.tick);
    this.tick = null;
  }

  get currentTime() {
    return this.startedAt == null ? this.base : this.base + (performance.now() - this.startedAt) / 1000;
  }
  set currentTime(s: number) {
    if (!Number.isFinite(s) || s < 0) return;
    // The embed only starts on whole seconds.
    this.base = Math.max(0, Math.floor(s));
    this.load(!this.wantPaused);
    queueMicrotask(() => this.emit("seeked"));
  }
  get paused() {
    return this.wantPaused;
  }
  get duration() {
    return this.durationS;
  }
  get playbackRate() {
    return 1;
  }
  set playbackRate(_r: number) {
    /* the embed has no speed control */
  }
  play() {
    if (!this.wantPaused) return Promise.resolve();
    this.wantPaused = false;
    this.base = Math.floor(this.base);
    this.load(true);
    this.emit("play");
    return Promise.resolve();
  }
  pause() {
    if (this.wantPaused) return;
    this.base = Math.floor(this.currentTime);
    this.wantPaused = true;
    this.load(false);
    this.emit("pause");
  }
  destroy() {
    this.stopTick();
    if (this.startTimer) clearTimeout(this.startTimer);
    if (this.reload) clearTimeout(this.reload);
    this.iframe.remove();
  }
}
