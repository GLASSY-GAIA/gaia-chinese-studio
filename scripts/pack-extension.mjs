// Packs /extension into public/gaia-extension.zip (the download on /extension).
// Usage: node scripts/pack-extension.mjs
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import JSZip from "jszip";

const dir = new URL("../extension/", import.meta.url).pathname;
const zip = new JSZip();
const folder = zip.folder("gaia-chinese-studio-helper");
for (const name of readdirSync(dir).sort()) folder.file(name, readFileSync(join(dir, name)), { date: new Date("2026-12-08T00:00:00Z") });
const out = new URL("../public/gaia-extension.zip", import.meta.url).pathname;
writeFileSync(out, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
console.log("wrote", out);
