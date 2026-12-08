// The edition this repository builds, for Node build scripts (pack-extension, make-app-icon).
// Reads REPO_EDITION from src/config/appEdition.ts (or NEXT_PUBLIC_GAIA_EDITION) and the matching
// entry of src/config/editions.ts, without a TypeScript toolchain.
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");

export function editionId() {
  const env = process.env.NEXT_PUBLIC_GAIA_EDITION;
  if (env === "zh" || env === "ja" || env === "ko") return env;
  const m = read("src/config/appEdition.ts").match(/const REPO_EDITION: EditionId = "(zh|ja|ko)"/);
  if (!m) throw new Error("REPO_EDITION not found in src/config/appEdition.ts");
  return m[1];
}

export function edition(id = editionId()) {
  const src = read("src/config/editions.ts");
  const start = src.indexOf(`\n  ${id}: {\n    id: "${id}",`);
  if (start < 0) throw new Error(`edition ${id} not found in src/config/editions.ts`);
  const block = src.slice(start, src.indexOf("\n  },", src.indexOf("mascot:", start)));
  const str = (key) => block.match(new RegExp(`\\b${key}: "([^"]*)"`))?.[1];
  const pal = block.match(/palette: \{([\s\S]*?)\}/)[1];
  const color = (key) => pal.match(new RegExp(`\\b${key}: "(#[0-9A-Fa-f]{6})"`))[1];
  const mascot = block.match(/mascot: \{ light: "(#[0-9A-Fa-f]{6})", dark: "(#[0-9A-Fa-f]{6})" \}/);
  return {
    id,
    appName: str("appName"),
    shortName: str("shortName"),
    slug: str("slug"),
    palette: { soft: color("soft"), mid: color("mid"), strong: color("strong"), deep: color("deep") },
    mascot: { light: mascot[1], dark: mascot[2] },
  };
}

if (import.meta.url === `file://${process.argv[1]}`) console.log(JSON.stringify(edition(), null, 2));
