"use client";
import { STORAGE_NS as NS } from "@/config/storageNs";
import { L } from "@/i18n/messages";
import type { User } from "@supabase/supabase-js";
import { create } from "zustand";
import { LS } from "../storage/migrate";
import { configureSupabase, getSupabase, isSupabaseConfigured } from "../supabase/client";
import type { GoogleProfile } from "./google-token";
import { initGis } from "./gis";

/*
 * Accounts, guest-first. Everything works signed out (local-first IndexedDB / localStorage).
 *  - Google (Supabase Auth) when the site has NEXT_PUBLIC_SUPABASE_URL / _ANON_KEY: adds cloud sync.
 *  - Google Identity Services when only NEXT_PUBLIC_GOOGLE_CLIENT_ID is set: a real Google sign-in
 *    (token verified by /api/auth/google), with data kept on this device + JSON backup.
 *  The values come from the build or, on Cloudflare Workers, from /api/auth/config at runtime.
 *  - Local profile ("Đăng nhập nhanh trên máy này") otherwise: a name on this device, with JSON
 *    backup / restore for moving data, no server involved.
 */

export interface AccountInfo {
  id: string;
  name: string;
  email: string | null;
  avatarUrl: string | null;
  /** google = Supabase account with cloud sync · gis = Google account on this device · local = local profile. */
  mode: "google" | "gis" | "local";
}

const GIS_KEY = `${NS}_google_profile`;

export interface LocalProfile {
  id: string;
  name: string;
  email: string | null;
  createdAt: string;
}

interface AuthState {
  ready: boolean;
  /** Supabase (Google + cloud sync) is available. */
  configured: boolean;
  /** Google Identity Services client ID (Google sign-in without Supabase). */
  googleClientId: string | null;
  /** Signed-in Google account (cloud sync runs only for this one). */
  user: AccountInfo | null;
  /** Local profile on this device (used when there is no Google account). */
  local: AccountInfo | null;
  error: string | null;
  /** "TÀI KHOẢN & ĐỒNG BỘ" dialog. */
  dialogOpen: boolean;
  init(): void;
  openDialog(open: boolean): void;
  signInWithGoogle(): Promise<void>;
  /** Google Identity Services: verify an ID token and keep the profile on this device. */
  signInWithGoogleCredential(credential: string): Promise<void>;
  signInLocal(name: string, email?: string | null): void;
  signOut(): Promise<void>;
}

/** The account the top bar shows: Google first, then the local profile. */
export const currentAccount = (s: Pick<AuthState, "user" | "local">) => s.user ?? s.local;

export function accountFrom(u: Pick<User, "id" | "email" | "user_metadata"> | null | undefined): AccountInfo | null {
  if (!u) return null;
  const m = (u.user_metadata ?? {}) as Record<string, string | undefined>;
  const full = m.full_name || m.name || u.email?.split("@")[0] || L("Bạn", "Friend");
  return { id: u.id, name: full.split(/\s+/)[0] || full, email: u.email ?? null, avatarUrl: m.avatar_url || m.picture || null, mode: "google" };
}

const shortName = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  // Vietnamese names put the given name last ("Nguyễn Thị Lan" → "Lan").
  return parts.length > 1 && /[À-ỹ]/.test(name) ? parts[parts.length - 1] : (parts[0] ?? L("Bạn", "Friend"));
};

export function localAccount(p: LocalProfile | null): AccountInfo | null {
  return p ? { id: p.id, name: shortName(p.name), email: p.email, avatarUrl: null, mode: "local" } : null;
}

export function gisAccount(p: GoogleProfile | null): AccountInfo | null {
  return p ? { id: `google:${p.sub}`, name: shortName(p.name), email: p.email, avatarUrl: p.picture, mode: "gis" } : null;
}

function readGis(): GoogleProfile | null {
  try {
    const p = JSON.parse(localStorage.getItem(GIS_KEY) ?? "null") as GoogleProfile | null;
    return p?.sub ? p : null;
  } catch {
    return null;
  }
}

/** The device account: a Google (GIS) profile first, then the local profile. */
const deviceAccount = () => gisAccount(readGis()) ?? localAccount(readProfile());

function readProfile(): LocalProfile | null {
  try {
    const p = JSON.parse(localStorage.getItem(LS.profile) ?? "null") as LocalProfile | null;
    return p?.name ? p : null;
  } catch {
    return null;
  }
}

let started = false;

export const useAuth = create<AuthState>((set, get) => ({
  ready: false,
  configured: isSupabaseConfigured(),
  googleClientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || null,
  user: null,
  local: null,
  error: null,
  dialogOpen: false,
  init() {
    if (started) return;
    started = true;
    set({ local: deviceAccount() });
    // /auth/callback redirects back with ?auth_error=… when the exchange failed.
    const err = new URL(window.location.href).searchParams.get("auth_error");
    if (err) set({ error: err === "config" ? L("Trang chưa kết nối Google Cloud Sync.", "This site isn't connected to Google Cloud Sync yet.") : L("Đăng nhập Google chưa thành công, thử lại nhé.", "Google sign-in didn't go through. Please try again."), dialogOpen: true });
    const attach = () => {
      const sb = getSupabase();
      set({ configured: isSupabaseConfigured() });
      if (!sb) return set({ ready: true });
      void sb.auth.getSession().then(({ data }) => set({ user: accountFrom(data.session?.user), ready: true }));
      sb.auth.onAuthStateChange((_event, session) => set({ user: accountFrom(session?.user), ready: true }));
    };
    // Built with the variables: start right away. Otherwise ask the Worker (runtime variables).
    if (isSupabaseConfigured()) return attach();
    void fetch("/api/auth/config", { cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<{ supabaseUrl: string | null; supabaseAnonKey: string | null; googleClientId: string | null }>) : null))
      .catch(() => null)
      .then((cfg) => {
        if (cfg) {
          configureSupabase(cfg.supabaseUrl, cfg.supabaseAnonKey);
          if (cfg.googleClientId && !get().googleClientId) set({ googleClientId: cfg.googleClientId });
        }
        attach();
      });
  },
  openDialog(open) {
    set({ dialogOpen: open, ...(open ? {} : { error: null }) });
  },
  async signInWithGoogle() {
    const sb = getSupabase();
    // Google without Supabase: One Tap / FedCM prompt, and the dialog with Google's own button.
    const gid = get().googleClientId;
    if (!sb && gid) {
      set({ dialogOpen: true });
      void initGis(gid, (c) => void get().signInWithGoogleCredential(c))
        .then((g) => g.prompt())
        .catch(() => set({ error: L("Không tải được Google Sign-In. Kiểm tra kết nối mạng rồi thử lại.", "Couldn't load Google Sign-In. Check your connection and try again.") }));
      return;
    }
    // Not configured yet: the account dialog (local profile + setup note), never a raw error.
    if (!sb) return set({ dialogOpen: true });
    const next = window.location.pathname + window.location.search;
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        queryParams: { access_type: "offline", prompt: "select_account" },
      },
    });
    if (error) set({ error: L("Không mở được trang đăng nhập Google. Thử lại sau ít phút.", "Couldn't open the Google sign-in page. Try again in a few minutes."), dialogOpen: true });
  },
  async signInWithGoogleCredential(credential) {
    const res = await fetch("/api/auth/google", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ credential }) }).catch(() => null);
    if (!res?.ok) return set({ error: L("Google chưa xác minh được tài khoản này, thử lại nhé.", "Google couldn't verify this account. Please try again."), dialogOpen: true });
    const p = (await res.json()) as GoogleProfile;
    try {
      localStorage.setItem(GIS_KEY, JSON.stringify({ ...p, verifiedAt: new Date().toISOString() }));
    } catch {
      /* private mode */
    }
    set({ local: gisAccount(p), dialogOpen: false, error: null });
  },
  signInLocal(name, email) {
    const p: LocalProfile = {
      id: readProfile()?.id ?? (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `local-${Date.now()}`),
      name: name.trim() || L("Bạn học", "Learner"),
      email: email?.trim() || null,
      createdAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(LS.profile, JSON.stringify(p));
    } catch {
      /* private mode */
    }
    set({ local: localAccount(p), dialogOpen: false, error: null });
  },
  async signOut() {
    if (get().user) {
      await getSupabase()?.auth.signOut();
      set({ user: null });
      return;
    }
    const wasGis = get().local?.mode === "gis";
    try {
      localStorage.removeItem(wasGis ? GIS_KEY : LS.profile);
    } catch {
      /* ignore */
    }
    if (wasGis) window.google?.accounts?.id?.disableAutoSelect();
    set({ local: deviceAccount() });
  },
}));
