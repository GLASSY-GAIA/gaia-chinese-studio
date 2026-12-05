import { DictionaryLookup } from "./lookup";
import { getDictionaryStore } from "./store";

let lookup: DictionaryLookup | null = null;
export function getDictionaryLookup(): DictionaryLookup {
  if (!lookup) lookup = new DictionaryLookup(getDictionaryStore());
  return lookup;
}
export { getDictionaryStore };
