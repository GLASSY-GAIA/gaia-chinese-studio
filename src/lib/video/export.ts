"use client";
import type { FFFSType, FFmpeg } from "@ffmpeg/ffmpeg";

/**
 * On-demand clip export with FFmpeg (ffmpeg.wasm, self-hosted under /ffmpeg/ by the postinstall
 * script, loaded only when the learner asks for a file). The original media is read in place
 * (WORKERFS mount, no copy) and never modified; only the requested range is encoded.
 *
 * If FFmpeg can't start (old browser, memory), a real-time MediaRecorder capture produces a .webm.
 */

export interface ExportProgress {
  phase: "loading" | "encoding" | "recording" | "done";
  /** 0–1 */
  ratio: number;
}

export interface ExportedClip {
  blob: Blob;
  ext: "mp4" | "webm";
  via: "ffmpeg" | "mediarecorder";
}

let ffmpegP: Promise<FFmpeg> | null = null;

/**
 * Same file as public/ffmpeg/ffmpeg-core.wasm, from jsDelivr (keep the version in step with
 * @ffmpeg/core in package.json). Cloudflare Workers can't serve a static file over 25 MiB, so that
 * deploy leaves the 31 MiB wasm out (public/.assetsignore) and the browser falls back to this copy.
 */
const CDN_WASM = "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm/ffmpeg-core.wasm";

async function pickWasmUrl(local: string): Promise<string> {
  const ok = await fetch(local, { method: "HEAD" })
    .then((r) => r.ok)
    .catch(() => false);
  return ok ? local : CDN_WASM;
}

async function getFFmpeg(): Promise<FFmpeg> {
  if (!ffmpegP)
    ffmpegP = (async () => {
      const base = `${window.location.origin}/ffmpeg`;
      // Served from public/ (see scripts/copy-wasm.mjs), deliberately outside the bundle.
      const mod: { FFmpeg: new () => FFmpeg } = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ `${base}/lib/index.js`);
      const ff = new mod.FFmpeg();
      await ff.load({ coreURL: `${base}/ffmpeg-core.js`, wasmURL: await pickWasmUrl(`${base}/ffmpeg-core.wasm`) });
      return ff;
    })().catch((err) => {
      ffmpegP = null;
      throw err;
    });
  return ffmpegP;
}

const secs = (ms: number) => (ms / 1000).toFixed(3);

async function exportWithFFmpeg(media: Blob, fromMs: number, toMs: number, onProgress?: (p: ExportProgress) => void): Promise<ExportedClip> {
  onProgress?.({ phase: "loading", ratio: 0 });
  const ff = await getFFmpeg();
  const progress = ({ progress }: { progress: number }) => onProgress?.({ phase: "encoding", ratio: Math.max(0, Math.min(1, progress)) });
  ff.on("progress", progress);
  const dir = `/in-${Date.now()}`;
  const file = media instanceof File ? media : new File([media], "media", { type: media.type });
  let input = `${dir}/${file.name}`;
  let mounted = false;
  try {
    await ff.createDir(dir);
    try {
      await ff.mount("WORKERFS" as FFFSType, { files: [file] }, dir);
      mounted = true;
    } catch {
      input = `${dir}/media`;
      await ff.writeFile(input, new Uint8Array(await file.arrayBuffer()));
    }
    // Input-side seek is fast; re-encoding makes the cut frame-accurate (stream copy snaps to keyframes).
    const args = ["-ss", secs(fromMs), "-i", input, "-t", secs(toMs - fromMs), "-map", "0:v:0?", "-map", "0:a:0?",
      "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p",
      "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", "out.mp4"];
    const code = await ff.exec(args);
    if (code !== 0) throw new Error(`ffmpeg exited with ${code}`);
    const data = await ff.readFile("out.mp4");
    await ff.deleteFile("out.mp4").catch(() => undefined);
    if (typeof data === "string" || !data.byteLength) throw new Error("empty clip");
    onProgress?.({ phase: "done", ratio: 1 });
    return { blob: new Blob([data as Uint8Array<ArrayBuffer>], { type: "video/mp4" }), ext: "mp4", via: "ffmpeg" };
  } finally {
    ff.off("progress", progress);
    if (mounted) await ff.unmount(dir).catch(() => undefined);
    else await ff.deleteFile(input).catch(() => undefined);
    await ff.deleteDir(dir).catch(() => undefined);
  }
}

/** Fallback: play the range on a hidden muted-to-speakers element and record its stream. */
async function exportWithRecorder(media: Blob, fromMs: number, toMs: number, onProgress?: (p: ExportProgress) => void): Promise<ExportedClip> {
  const url = URL.createObjectURL(media);
  const v = document.createElement("video");
  v.src = url;
  v.playsInline = true;
  v.preload = "auto";
  try {
    await new Promise<void>((res, rej) => {
      v.onloadedmetadata = () => res();
      v.onerror = () => rej(new Error("cannot load media"));
    });
    v.currentTime = fromMs / 1000;
    await new Promise<void>((res) => (v.onseeked = () => res()));
    const stream = (v as HTMLVideoElement & { captureStream(): MediaStream }).captureStream();
    const mime = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"].find((m) => MediaRecorder.isTypeSupported(m));
    const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    const done = new Promise<void>((res) => (rec.onstop = () => res()));
    rec.start(250);
    await v.play();
    await new Promise<void>((res) => {
      const tick = () => {
        const t = v.currentTime * 1000;
        onProgress?.({ phase: "recording", ratio: Math.min(1, (t - fromMs) / (toMs - fromMs)) });
        if (t >= toMs || v.ended) res();
        else requestAnimationFrame(tick);
      };
      tick();
    });
    v.pause();
    rec.stop();
    await done;
    onProgress?.({ phase: "done", ratio: 1 });
    return { blob: new Blob(chunks, { type: "video/webm" }), ext: "webm", via: "mediarecorder" };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function exportClip(media: Blob, fromMs: number, toMs: number, onProgress?: (p: ExportProgress) => void): Promise<ExportedClip> {
  try {
    return await exportWithFFmpeg(media, fromMs, toMs, onProgress);
  } catch (err) {
    console.warn("[clip] ffmpeg.wasm unavailable, recording in real time instead", err);
    return exportWithRecorder(media, fromMs, toMs, onProgress);
  }
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
