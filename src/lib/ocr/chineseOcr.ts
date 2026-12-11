"use client";
import { EDITION } from "@/config/appEdition";
import { formatChineseParagraphs } from "../chinese/formatChineseParagraphs";

/**
 * 📷 Nhập từ ảnh: Mandarin OCR in the browser.
 *
 * 1. The image is redrawn on an offscreen canvas: small screenshots are upscaled 1.5–2×, colours
 *    become high-contrast grayscale, and light-on-dark frames (video subtitles, dark mode) are
 *    inverted so the text is always dark on light.
 * 2. tesseract.js reads it with chi_sim + chi_tra. tesseract.js keeps the downloaded traineddata in
 *    IndexedDB, so later runs start fast and work offline.
 * 3. If tesseract can't run, /api/ocr is tried (when a deployment provides one).
 * 4. The text goes through normalizeChineseText: Traditional → Simplified, Kangxi look-alikes fixed,
 *    and the stray spaces OCR puts between Chinese characters removed. Line breaks are kept.
 */

export const OCR_ACCEPT = ".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp";
export const isOcrImage = (f: { type: string; name?: string }) => /^image\/(png|jpe?g|webp)$/.test(f.type) || /\.(png|jpe?g|webp)$/i.test(f.name ?? "");

export type OcrProgress = (fraction: number) => void;

const MAX_SIDE = 3200;

/** Upscale + high-contrast grayscale (+ invert when the background is dark). */
export async function preprocessImage(img: Blob): Promise<HTMLCanvasElement> {
  const bmp = await createImageBitmap(img);
  const longest = Math.max(bmp.width, bmp.height);
  const scale = Math.min(longest < 900 ? 2 : longest < 1600 ? 1.5 : 1, MAX_SIDE / longest);
  const w = Math.max(1, Math.round(bmp.width * scale));
  const h = Math.max(1, Math.round(bmp.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bmp, 0, 0, w, h);
  bmp.close?.();
  const im = ctx.getImageData(0, 0, w, h);
  const px = im.data;
  const hist = new Uint32Array(256);
  const gray = new Uint8ClampedArray(w * h);
  let sum = 0;
  for (let i = 0, j = 0; i < px.length; i += 4, j++) {
    const g = Math.round(0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]);
    gray[j] = g;
    hist[g]++;
    sum += g;
  }
  // Contrast stretch between the 2nd and 98th percentiles.
  const n = w * h;
  let lo = 0;
  let hi = 255;
  for (let acc = 0, k = 0; k < 256; k++) if ((acc += hist[k]) >= n * 0.02) { lo = k; break; }
  for (let acc = 0, k = 255; k >= 0; k--) if ((acc += hist[k]) >= n * 0.02) { hi = k; break; }
  const span = Math.max(1, hi - lo);
  const invert = sum / n < 110;
  for (let i = 0, j = 0; i < px.length; i += 4, j++) {
    let v = ((gray[j] - lo) * 255) / span;
    if (invert) v = 255 - v;
    px[i] = px[i + 1] = px[i + 2] = v;
    px[i + 3] = 255;
  }
  ctx.putImageData(im, 0, 0);
  return canvas;
}

type TWorker = Awaited<ReturnType<typeof import("tesseract.js")["createWorker"]>>;
let workerP: Promise<TWorker> | null = null;
let report: OcrProgress | null = null;

function getWorker(): Promise<TWorker> {
  if (!workerP) {
    workerP = import("tesseract.js")
      .then(({ createWorker }) =>
        createWorker(EDITION.target === "zh" ? ["chi_sim", "chi_tra"] : EDITION.target === "ja" ? ["jpn", "jpn_vert"] : ["kor"], 1, {
          logger: (m) => {
            // Loading the models is the first ~30%, recognition the rest.
            if (m.status === "recognizing text") report?.(0.3 + 0.7 * m.progress);
            else if (/load|initializ/i.test(m.status)) report?.(Math.min(0.3, 0.3 * m.progress));
          },
        }),
      )
      .catch((e) => {
        workerP = null;
        throw e;
      });
  }
  return workerP;
}

async function serverOcr(img: Blob): Promise<string> {
  const fd = new FormData();
  fd.append("image", img);
  const res = await fetch("/api/ocr", { method: "POST", body: fd });
  if (!res.ok) throw new Error(`ocr ${res.status}`);
  const j = (await res.json()) as { text?: string };
  return j.text ?? "";
}

/**
 * Clean OCR output: Simplified, standard code points, no spaces between Chinese characters, and
 * the page's layout line breaks rebuilt into real paragraphs.
 */
export function cleanOcrText(raw: string): string {
  return formatChineseParagraphs(raw, { joinHanSpaces: true, simplify: "always" });
}

export async function recognizeChinese(img: Blob, onProgress?: OcrProgress): Promise<string> {
  onProgress?.(0);
  let raw: string;
  try {
    const canvas = await preprocessImage(img);
    report = onProgress ?? null;
    const w = await getWorker();
    const { data } = await w.recognize(canvas);
    raw = data.text;
  } catch (e) {
    try {
      raw = await serverOcr(img);
    } catch {
      throw e;
    }
  } finally {
    report = null;
  }
  onProgress?.(1);
  return cleanOcrText(raw);
}
