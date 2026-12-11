import { EDITIONS, type Edition, type EditionId } from "./editions";

/**
 * Which app this repository builds. The three Gaia Studio repositories share every line of code
 * except this constant (and the bundled dictionaries under public/):
 *
 *   gaia-chinese-studio   "zh"   Red / warm coral
 *   gaia-japanese-studio  "ja"   Purple / orchid-violet
 *   gaia-korean-studio    "ko"   Pink / rose
 *
 * NEXT_PUBLIC_GAIA_EDITION overrides it at build time (local previews of another edition).
 */
const REPO_EDITION: EditionId = "zh";

const fromEnv = process.env.NEXT_PUBLIC_GAIA_EDITION;
export const EDITION_ID: EditionId = fromEnv === "zh" || fromEnv === "ja" || fromEnv === "ko" ? fromEnv : REPO_EDITION;
export const EDITION: Edition = EDITIONS[EDITION_ID];
export const IS_ZH = EDITION_ID === "zh";
export const IS_JA = EDITION_ID === "ja";
export const IS_KO = EDITION_ID === "ko";
export type { Edition, EditionId };
