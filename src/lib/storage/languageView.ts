import type { ContentSentence, SavedItem, Token, TranslationsByLang } from "../types/domain";
import type { WorkspaceId } from "../workspace/workspace";

/*
 * Content, saved items, SRS, attempts and stats are shared by every workspace. Translations are
 * not: each sentence / saved item keeps one per language in translationsByLang. The rest of the
 * app keeps reading and writing the single viTranslation field; the repository maps it to and
 * from the active workspace's entry with the two functions below.
 *
 *   read  (view):  viTranslation ← translationsByLang[ws] (null when that language is missing, so
 *                  the usual background translation fills it in and caches it)
 *   write (store): translationsByLang[ws] ← viTranslation; other languages untouched
 *
 * A learner's own wording (source "user") is marked isUserEdited and never replaced by a machine
 * translation, in this language or after a reload.
 */

const clean = <T extends object>(o: T): T | undefined => (Object.keys(o).length ? o : undefined);

/** Stored sentence → what the active workspace sees. */
export function viewSentence(s: ContentSentence, ws: WorkspaceId): ContentSentence {
  const map = s.translationsByLang;
  if (!map) return s; // legacy record that was never migrated: its translation is the active one
  const vi = map[ws] ?? null;
  const source = vi ? s.translationSourcesByLang?.[ws] : undefined;
  const view: ContentSentence = { ...s, viTranslation: vi, viTranslationSource: source, isUserEdited: source === "user", viewLang: ws };
  if (!source) delete view.viTranslationSource;
  if (s.glossLang && s.glossLang !== ws) view.tokens = s.tokens.map(stripGloss);
  return view;
}

const stripGloss = (t: Token): Token => {
  if (!t.viGloss && !t.hanViet) return t;
  const { viGloss: _g, hanViet: _h, ...rest } = t;
  void _g;
  void _h;
  return rest as Token;
};

/**
 * What the app wrote (in the active workspace) → stored sentence. `prev` is the stored record, so
 * token glosses written in another language survive a write of a view that hid them.
 */
export function storeSentence(s: ContentSentence, ws: WorkspaceId, prev?: ContentSentence): ContentSentence {
  const map: TranslationsByLang = { ...(prev?.translationsByLang ?? {}), ...(s.translationsByLang ?? {}) };
  const src: Partial<Record<WorkspaceId, string>> = { ...(prev?.translationSourcesByLang ?? {}), ...(s.translationSourcesByLang ?? {}) };
  const prevUser = prev?.translationSourcesByLang?.[ws] === "user" && prev.translationsByLang?.[ws];
  const text = s.viTranslation?.trim() || null;
  // A stored record from elsewhere (backup, cloud) carries its maps; its viTranslation may be another language's.
  const foreign = Boolean(s.translationsByLang) && s.viewLang !== ws;
  if (foreign) {
    // Maps merged above; nothing to take from viTranslation.
  } else if (prevUser && s.viTranslationSource !== "user") {
    // The learner's wording stays; a machine result arriving late does not replace it.
  } else if (text) {
    map[ws] = text;
    src[ws] = s.viTranslationSource ?? "unknown";
  } else if (s.viTranslationSource === "user") {
    // Only the learner clears a translation; a stale copy without one never erases it.
    delete map[ws];
    delete src[ws];
  }
  const out: ContentSentence = { ...s, translationsByLang: clean(map) ?? {}, translationSourcesByLang: clean(src) };
  out.viTranslation = map[ws] ?? null;
  out.viTranslationSource = src[ws];
  if (!out.viTranslationSource) delete out.viTranslationSource;
  if (!out.translationSourcesByLang) delete out.translationSourcesByLang;
  delete out.isUserEdited;
  delete out.viewLang;
  // Tokens: a view from another language had its glosses hidden; keep the stored ones.
  if (s.glossLang && s.glossLang !== ws && prev && prev.tokens.length === s.tokens.length) {
    out.tokens = s.tokens.map((t, i) => (prev.tokens[i]?.text === t.text ? { ...t, viGloss: prev.tokens[i].viGloss, hanViet: prev.tokens[i].hanViet } : t));
    out.glossLang = prev.glossLang ?? s.glossLang;
  } else out.glossLang = s.glossLang ?? ws;
  if (!out.glossLang) delete out.glossLang;
  return out;
}

/** Stored saved item → the active workspace's view. */
export function viewSaved(item: SavedItem, ws: WorkspaceId): SavedItem {
  const map = item.translationsByLang;
  if (!map) return item;
  const vi = map[ws] ?? null;
  return { ...item, viTranslation: vi, isUserEdited: Boolean(vi && item.userEditedLangs?.includes(ws)), viewLang: ws };
}

/** A saved item written in the active workspace → stored item. */
export function storeSaved(item: SavedItem, ws: WorkspaceId, prev?: SavedItem): SavedItem {
  const map: TranslationsByLang = { ...(prev?.translationsByLang ?? {}), ...(item.translationsByLang ?? {}) };
  const edited = new Set([...(prev?.userEditedLangs ?? []), ...(item.userEditedLangs ?? [])]);
  const foreign = Boolean(item.translationsByLang) && item.viewLang !== ws;
  // A copy without this language's translation (stale, or from elsewhere) never erases it.
  const text = foreign ? (map[ws] ?? null) : item.viTranslation?.trim() || map[ws] || null;
  if (!foreign && text) {
    map[ws] = text;
    if (item.isUserEdited) edited.add(ws);
  }
  const out: SavedItem = { ...item, viTranslation: text, translationsByLang: map };
  delete out.viewLang;
  if (edited.size) out.userEditedLangs = [...edited];
  else delete out.userEditedLangs;
  delete out.isUserEdited;
  return out;
}
