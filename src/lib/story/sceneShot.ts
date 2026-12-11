"use client";

/*
 * A screenshot of the story scene for saved snippets (like a video snippet's frame): the stage
 * <svg> is serialized, drawn to a canvas and kept as a small JPEG data URL (~15–30 KB) on the
 * saved item, so SAVED and SPEAKING review show where the line was said.
 */

const W = 480;
const H = 270;

/** The current scene as a JPEG data URL, or null when it can't be drawn. */
export async function captureStoryScene(root: ParentNode = document): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const svg = root.querySelector<SVGSVGElement>('[data-testid="story-stage"] svg');
  if (!svg) return null;
  try {
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", String(W * 2));
    clone.setAttribute("height", String(H * 2));
    // Freeze animations at their resting pose.
    clone.querySelectorAll("[class]").forEach((el) => el.removeAttribute("class"));
    const xml = new XMLSerializer().serializeToString(clone);
    const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
    try {
      const img = new Image();
      img.decoding = "async";
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("scene image failed"));
        img.src = url;
      });
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;
      ctx.fillStyle = "#2B1A12";
      ctx.fillRect(0, 0, W, H);
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, W, H);
      return canvas.toDataURL("image/jpeg", 0.82);
    } finally {
      URL.revokeObjectURL(url);
    }
  } catch {
    return null;
  }
}
