import { EDITION } from "./appEdition";

/**
 * Prefix of every localStorage key and IndexedDB name: gaia_ja_studio_* in the Japanese app,
 * gaia_ko_studio_* in the Korean app. The Chinese app keeps the gaia_studio_* names its learners'
 * data already lives under (each app runs on its own origin, so they never collide anyway).
 */
export const STORAGE_NS = EDITION.storageNs;
