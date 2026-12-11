"use client";

/** Minimal Google Identity Services (accounts.google.com/gsi/client) bindings. */
interface GisId {
  initialize(o: { client_id: string; callback: (r: { credential?: string }) => void; auto_select?: boolean; cancel_on_tap_outside?: boolean; use_fedcm_for_prompt?: boolean; ux_mode?: "popup" | "redirect" }): void;
  prompt(): void;
  renderButton(el: HTMLElement, o: Record<string, unknown>): void;
  disableAutoSelect(): void;
}
declare global {
  interface Window {
    google?: { accounts?: { id?: GisId } };
  }
}

let loading: Promise<GisId> | null = null;
let initialisedFor: string | null = null;
let onCredential: ((credential: string) => void) | null = null;

/** Load the GIS script once. */
export function loadGis(): Promise<GisId> {
  if (window.google?.accounts?.id) return Promise.resolve(window.google.accounts.id);
  loading ??= new Promise<GisId>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.async = true;
    s.defer = true;
    s.onload = () => (window.google?.accounts?.id ? resolve(window.google.accounts.id) : reject(new Error("gis")));
    s.onerror = () => {
      loading = null;
      reject(new Error("gis"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

/** Initialise GIS for a client ID; every credential goes to `cb` (the latest one registered). */
export async function initGis(clientId: string, cb: (credential: string) => void): Promise<GisId> {
  const id = await loadGis();
  onCredential = cb;
  if (initialisedFor !== clientId) {
    id.initialize({
      client_id: clientId,
      callback: (r) => r.credential && onCredential?.(r.credential),
      cancel_on_tap_outside: true,
      use_fedcm_for_prompt: true,
      ux_mode: "popup",
    });
    initialisedFor = clientId;
  }
  return id;
}
