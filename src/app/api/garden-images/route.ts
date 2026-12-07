import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

/**
 * Which garden preset images exist in public/images/garden (preset id → URL), read once at build
 * time (synchronous fs keeps this handler prerendered). The client asks here instead of probing
 * for files, so a missing image never shows up as a 404. Order of preference: .jpg, .png, .webp.
 */
const IDS = [
  "default-meadow",
  "sunset-lakeside",
  "starry-night",
  "zen-courtyard",
  "coral-cove",
  "sakura-courtyard",
  "lakeside-picnic",
  "pixel-tea-shop",
  "classical-pavilion",
];
const EXT = [".jpg", ".png", ".webp"];

export function GET() {
  const dir = path.join(process.cwd(), "public", "images", "garden");
  const names = existsSync(dir) ? new Set(readdirSync(dir)) : new Set<string>();
  const files: Record<string, string> = {};
  for (const id of IDS) {
    const ext = EXT.find((e) => names.has(id + e));
    if (ext) files[id] = `/images/garden/${id}${ext}`;
  }
  return Response.json(files);
}
