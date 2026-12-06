/**
 * Non-destructive clipping. A saved video snippet is only a timestamp range over the original
 * media (start/end + pre/post-roll). Physical files are produced on request by ./export.
 */

export const DEFAULT_PRE_ROLL_MS = 1500;
export const DEFAULT_POST_ROLL_MS = 2000;

export interface ClipRange {
  /** The subtitle line itself. */
  startMs: number;
  endMs: number;
  preRollMs: number;
  postRollMs: number;
}

/** The playable window, clamped to the media. */
export function clipWindow(c: ClipRange, durationMs: number | null): { fromMs: number; toMs: number } {
  const fromMs = Math.max(0, c.startMs - Math.max(0, c.preRollMs));
  const raw = c.endMs + Math.max(0, c.postRollMs);
  const toMs = durationMs && durationMs > 0 ? Math.min(durationMs, raw) : raw;
  return { fromMs, toMs: Math.max(fromMs + 100, toMs) };
}

export function clipFileName(title: string, startMs: number, ext = "mp4"): string {
  // Letters (any script), digits, "-" and "_" only: browsers silently rename downloads with odd punctuation.
  const safe =
    title
      .normalize("NFC")
      .replace(/[^\p{L}\p{M}\p{N}_-]+/gu, "_")
      .replace(/_+/g, "_")
      .replace(/^_|_$/g, "")
      .slice(0, 40) || "clip";
  const s = Math.floor(startMs / 1000);
  return `${safe}_${Math.floor(s / 60)}m${String(s % 60).padStart(2, "0")}s.${ext}`;
}

/** Grab a small JPEG data-URL frame from a playing <video> (null if the frame is tainted/unavailable). */
export function captureFrame(video: HTMLVideoElement, maxWidth = 240): string | null {
  if (!video.videoWidth || !video.videoHeight) return null;
  const scale = Math.min(1, maxWidth / video.videoWidth);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(video.videoWidth * scale);
  canvas.height = Math.round(video.videoHeight * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  try {
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.72);
  } catch {
    return null;
  }
}

/** Seek a throwaway <video> on the same source to `ms` and grab that frame. */
export function captureFrameAt(src: string, ms: number, maxWidth = 240): Promise<string | null> {
  return new Promise((resolve) => {
    const v = document.createElement("video");
    v.muted = true;
    v.preload = "auto";
    v.playsInline = true;
    v.crossOrigin = "anonymous";
    const timer = setTimeout(() => finish(null), 6000);
    const finish = (r: string | null) => {
      clearTimeout(timer);
      v.removeAttribute("src");
      v.load();
      resolve(r);
    };
    v.onloadedmetadata = () => {
      v.currentTime = Math.min(ms / 1000, Math.max(0, v.duration - 0.05));
    };
    v.onseeked = () => finish(captureFrame(v, maxWidth));
    v.onerror = () => finish(null);
    v.src = src;
  });
}
