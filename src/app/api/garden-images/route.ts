import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { publicFileExists } from "@/lib/server/public-file";

/**
 * Which garden preset images exist in public/images/garden (preset id → URL). The client asks here
 * instead of probing for files, so a missing image never shows up as a 404. Order of preference:
 * .jpg, .png, .webp.
 *
 * Node / Vercel: read once at build time (synchronous fs keeps this handler prerendered).
 * Cloudflare Workers: there's no filesystem, so the files are probed in the static-asset binding.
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

function fromDisk(): Record<string, string> | null {
  try {
    const dir = path.join(process.cwd(), "public", "images", "garden");
    if (!existsSync(dir)) return null;
    const names = new Set(readdirSync(dir));
    const files: Record<string, string> = {};
    for (const id of IDS) {
      const ext = EXT.find((e) => names.has(id + e));
      if (ext) files[id] = `/images/garden/${id}${ext}`;
    }
    return files;
  } catch {
    return null;
  }
}

async function fromAssets(): Promise<Record<string, string>> {
  const files: Record<string, string> = {};
  await Promise.all(
    IDS.map(async (id) => {
      for (const ext of EXT)
        if (await publicFileExists(`images/garden/${id}${ext}`)) {
          files[id] = `/images/garden/${id}${ext}`;
          return;
        }
    }),
  );
  return files;
}

export function GET() {
  const files = fromDisk();
  return files ? Response.json(files) : fromAssets().then((f) => Response.json(f));
}
