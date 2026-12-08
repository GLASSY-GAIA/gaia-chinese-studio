import { EDITION } from "@/config/appEdition";

/**
 * Japanese / Korean apps: which bundled dictionary a workspace reads. Workspaces with their own
 * Yomitan build (Japanese: Jitendex for English, Wiktionary for vi / zh(+Cantonese) / ko / fr / de / it)
 * use it; the rest read the English core (JMdict / KRDict + Kengdic), auto-translated in the app.
 */
const OWN: Record<"ja" | "ko", readonly string[]> = {
  ja: ["en", "vi", "zh", "ko", "fr", "de", "it"],
  ko: [],
};

export function editionCoreId(ws: string | null | undefined): string {
  const t = EDITION.target === "ko" ? "ko" : "ja";
  return ws && OWN[t].includes(ws) ? `${t}-${ws}-yomitan` : `${t}-en-core`;
}
