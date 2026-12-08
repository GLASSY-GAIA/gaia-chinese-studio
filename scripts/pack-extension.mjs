// Packs /extension into public/gaia-extension.zip (the download on /extension), named for this
// repository's edition: "Gaia Chinese Studio Helper", "Gaia Japanese Studio Helper" or
// "Gaia Korean Studio Helper", with that edition's pixel-cat icons (scripts/make-app-icon.py).
// Usage: node scripts/pack-extension.mjs
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import JSZip from "jszip";
import { edition } from "./edition.mjs";

const ed = edition();
const dir = new URL("../extension/", import.meta.url).pathname;
const zip = new JSZip();
const folder = zip.folder(`${ed.slug}-helper`);
const date = new Date("2026-12-08T00:00:00Z");
for (const name of readdirSync(dir).sort()) {
  if (name !== "manifest.json") {
    folder.file(name, readFileSync(join(dir, name)), { date });
    continue;
  }
  const m = JSON.parse(readFileSync(join(dir, name), "utf8"));
  m.name = `${ed.appName} Helper`;
  m.description = `Lets ${ed.appName} read YouTube and Bilibili subtitles through your own browser, the way subtitle tools like asbplayer do.`;
  m.browser_specific_settings.gecko.id = `helper@${ed.slug}`;
  folder.file(name, `${JSON.stringify(m, null, 2)}\n`, { date });
}
const out = new URL("../public/gaia-extension.zip", import.meta.url).pathname;
writeFileSync(out, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
console.log("wrote", out, `(${ed.appName} Helper)`);
