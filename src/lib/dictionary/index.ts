import { getCoreDictionary } from "./core";
import { DictionaryLookup } from "./lookup";
import { getDictionaryStore } from "./store";

/**
 * DictionaryService entry point: one lookup engine over the bundled zh-vi-core shards plus any
 * Yomitan dictionaries the learner imported. Call `initDictionaryService()` once on app load.
 */
let lookup: DictionaryLookup | null = null;
export function getDictionaryLookup(): DictionaryLookup {
  if (!lookup) lookup = new DictionaryLookup(getDictionaryStore(), typeof window !== "undefined" ? getCoreDictionary() : null);
  return lookup;
}

let initP: Promise<void> | null = null;
/** Register zh-vi-core, prune old shard versions, and warm the most common shards in idle time. */
export function initDictionaryService(): Promise<void> {
  if (initP) return initP;
  initP = (async () => {
    await getDictionaryLookup().ready();
    const core = getCoreDictionary();
    void core.pruneCache().catch(() => undefined);
    // Function words and the commonest characters: hovering them is instant from the first second.
    await core.warmForText("的一是不了人我在有他这中大来上个们到说就也和你都要会着过才对没那就能而好").catch(() => undefined);
  })();
  return initP;
}

export { getCoreDictionary, getDictionaryStore };
