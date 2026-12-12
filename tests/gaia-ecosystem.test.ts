import { describe, expect, it } from "vitest";
import { CURRENT_STUDIO_ID, filterStudios, GAIA_ECOSYSTEM_APPS } from "@/config/gaiaEcosystem";
import pkg from "../package.json";

describe("Gaia ecosystem registry", () => {
  it("lists the ten studios once each, with 4 swatches and an https URL", () => {
    expect(GAIA_ECOSYSTEM_APPS).toHaveLength(10);
    expect(new Set(GAIA_ECOSYSTEM_APPS.map((a) => a.id)).size).toBe(10);
    for (const a of GAIA_ECOSYSTEM_APPS) {
      expect(a.palette).toHaveLength(4);
      expect(a.url).toMatch(/^https:\/\//);
    }
  });

  it("detects this repository's studio from package.json", () => {
    expect(CURRENT_STUDIO_ID).toBe(pkg.name);
  });

  it.each([
    ["中文", "gaia-chinese-studio"],
    ["粵語", "gaia-cantonese-studio"],
    ["日本語", "gaia-japanese-studio"],
    ["한국어", "gaia-korean-studio"],
    ["Español", "gaia-spanish-studio"],
    ["Français", "gaia-french-studio"],
    ["Deutsch", "gaia-german-studio"],
    ["Italiano", "gaia-italian-studio"],
    ["Tiếng Việt", "gaia-vietnamese-studio"],
    ["tieng viet", "gaia-vietnamese-studio"],
    ["Quảng Đông", "gaia-cantonese-studio"],
    ["Tây Ban Nha", "gaia-spanish-studio"],
    ["Hàn", "gaia-korean-studio"],
    ["Đức", "gaia-german-studio"],
    ["english", "gaia-english-studio"],
    ["FR", "gaia-french-studio"],
  ])("search %s finds %s", (q, id) => {
    expect(filterStudios(q).map((a) => a.id)).toContain(id);
  });

  it("returns every studio for an empty query", () => {
    expect(filterStudios("  ")).toHaveLength(10);
  });
});
