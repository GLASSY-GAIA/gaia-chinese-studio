import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { EDITIONS, type EditionId } from "@/config/editions";

const root = join(__dirname, "..");
const read = (p: string) => readFileSync(join(root, p), "utf8");
/** The repository's own edition (the test runner may switch EDITION to zh for the shared suite). */
const EDITION = EDITIONS[read("src/config/appEdition.ts").match(/const REPO_EDITION: EditionId = "(zh|ja|ko)"/)![1] as EditionId];

describe("edition theme", () => {
  it("has a dictionary for every workspace of the running edition", () => {
    // Korean: ar/es/fr/id arrive with the KRDICT builds; en is always bundled.
    if (EDITION.id === "ko") return;
    const dicts = readdirSync(join(root, "public/dictionaries"));
    for (const ws of EDITION.workspaces) {
      expect(dicts.some((d) => d.startsWith(`${EDITION.target}-${ws}-`)), `${EDITION.target}-${ws}`).toBe(true);
    }
  });

  it("draws the favicon in the edition's mascot colours", () => {
    const svg = read("public/icon.svg");
    expect(svg).toContain(`<title>${EDITION.appName}</title>`);
    expect(svg).toContain(`fill="${EDITION.mascot.light}"`);
    expect(svg).toContain(`fill="${EDITION.mascot.dark}"`);
    expect(svg).toContain('shape-rendering="crispEdges"');
  });

  it("keeps other editions' accents out of the shared UI", () => {
    // Accent colours belong in src/config/editions.ts (and the globals.css fallbacks); components use the tokens.
    const others = Object.values(EDITIONS)
      .filter((e) => e.id !== EDITION.id)
      .flatMap((e) => [e.palette.mid, e.palette.strong, e.palette.primaryHover, e.palette.deep]);
    const own = new Set(Object.values(EDITION.palette).map((c) => c.toUpperCase()));
    const leftovers = ["#FADCE4", "#9E5A6B", "#D66885", "#C25C78", "#DDD0D6", ...others].filter((c) => !own.has(c.toUpperCase()));
    const files = ["src/components/sentence/InteractiveChineseSentence.tsx", "src/components/sentence/DictionaryPanel.tsx", "src/components/ui/SaveHeart.tsx", "src/components/library/LibraryView.tsx", "src/components/garden/GaiaWorld.tsx", "src/app/manifest.ts", "src/app/layout.tsx"];
    for (const f of files) {
      const src = read(f).toUpperCase();
      for (const c of leftovers) expect(src.includes(c.toUpperCase()), `${c} in ${f}`).toBe(false);
    }
  });
});
