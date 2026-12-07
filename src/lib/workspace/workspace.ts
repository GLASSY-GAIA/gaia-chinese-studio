/**
 * Workspaces. GAIA STUDIO has two fully separate learning spaces:
 *   vi  🇻🇳 Hoa – Việt         Chinese explained in Vietnamese (the original workspace)
 *   en  🇬🇧 Chinese – English  Chinese explained in English (CC-CEDICT, Tatoeba cmn–eng)
 *
 * Every workspace-scoped store (content, folders, saved items, SRS, attempts, stats, weekly
 * gardens, garden scenery, settings, imported dictionaries, sync bookkeeping) is namespaced by the
 * active workspace. The vi workspace keeps the storage names it always had, so nothing written
 * before workspaces existed moves or is lost; the en workspace lives under gaia_studio_en_*.
 *
 * The choice is stored in localStorage (gaia_studio_active_workspace) and mirrored in a cookie so
 * the server renders the right language. Switching reloads the page: every store then hydrates
 * from the other namespace, so nothing from one workspace can leak into the other.
 */
export type WorkspaceId = "vi" | "en";
export const WORKSPACES: WorkspaceId[] = ["vi", "en"];
export const WORKSPACE_KEY = "gaia_studio_active_workspace";
export const WORKSPACE_COOKIE = "gaia_ws";

export const WORKSPACE_LABEL: Record<WorkspaceId, { flag: string; name: string; short: string }> = {
  vi: { flag: "🇻🇳", name: "Hoa – Việt", short: "VI" },
  en: { flag: "🇬🇧", name: "Chinese – English", short: "EN" },
};

export const isWorkspace = (v: unknown): v is WorkspaceId => v === "vi" || v === "en";

function readCookie(): string | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(/(?:^|;\s*)gaia_ws=(vi|en)/);
  return m ? m[1] : null;
}

/** The active workspace in the browser (localStorage, else cookie, else vi). Server: vi. */
export function readWorkspace(): WorkspaceId {
  if (typeof window === "undefined") return "vi";
  try {
    const v = localStorage.getItem(WORKSPACE_KEY);
    if (isWorkspace(v)) return v;
  } catch {
    /* private mode */
  }
  const c = readCookie();
  return isWorkspace(c) ? c : "vi";
}

/** Fixed for the life of the page: switching reloads. */
let active: WorkspaceId = readWorkspace();

/** The workspace this page runs in. During server rendering it is whatever the request's cookie said. */
export function activeWorkspace(): WorkspaceId {
  return active;
}

/** Server rendering: adopt the request's workspace (set by the root layout from the cookie). */
export function setRenderWorkspace(ws: WorkspaceId) {
  if (typeof window === "undefined") active = ws;
}

/** Workspace-scoped storage name: unchanged in vi, gaia_studio_en_* in en. */
export function scoped(name: string, ws: WorkspaceId = active): string {
  if (ws === "vi") return name;
  return name.startsWith("gaia_studio_") ? `gaia_studio_${ws}_${name.slice("gaia_studio_".length)}` : `${ws}:${name}`;
}

export function rememberWorkspace(ws: WorkspaceId) {
  try {
    localStorage.setItem(WORKSPACE_KEY, ws);
  } catch {
    /* private mode */
  }
  document.cookie = `${WORKSPACE_COOKIE}=${ws}; path=/; max-age=31536000; samesite=lax`;
}

/** Switch workspaces: remember the choice, then reload so every store hydrates from its namespace. */
export function switchWorkspace(ws: WorkspaceId) {
  if (typeof window === "undefined" || ws === active) return;
  rememberWorkspace(ws);
  window.location.reload();
}
