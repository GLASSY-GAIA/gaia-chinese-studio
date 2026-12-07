"use client";
import type { User } from "@supabase/supabase-js";
import { create } from "zustand";
import { LS } from "../storage/migrate";
import { getSupabase, isSupabaseConfigured } from "../supabase/client";

/*
 * Accounts, guest-first. Everything works signed out (local-first IndexedDB / localStorage).
 *  - Google (Supabase Auth) when the site has NEXT_PUBLIC_SUPABASE_URL / _ANON_KEY: adds cloud sync.
 *  - Local profile ("Đăng nhập nhanh trên máy này") otherwise: a name on this device, with JSON
 *    backup / restore for moving data, no server involved.
 */

export interface AccountInfo {
  id: string;
  name: string;
  email: string | null;
  avatarUrl: string | null;
  mode: "google" | "local";
}

export interface LocalProfile {
  id: string;
  name: string;
  email: string | null;
  createdAt: string;
}

interface AuthState {
  ready: boolean;
  configured: boolean;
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
  signInLocal(name: string, email?: string | null): void;
  signOut(): Promise<void>;
}

/** The account the top bar shows: Google first, then the local profile. */
export const currentAccount = (s: Pick<AuthState, "user" | "local">) => s.user ?? s.local;

export function accountFrom(u: Pick<User, "id" | "email" | "user_metadata"> | null | undefined): AccountInfo | null {
  if (!u) return null;
  const m = (u.user_metadata ?? {}) as Record<string, string | undefined>;
  const full = m.full_name || m.name || u.email?.split("@")[0] || "Bạn";
  return { id: u.id, name: full.split(/\s+/)[0] || full, email: u.email ?? null, avatarUrl: m.avatar_url || m.picture || null, mode: "google" };
}

const shortName = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  // Vietnamese names put the given name last ("Nguyễn Thị Lan" → "Lan").
  return parts.length > 1 && /[À-ỹ]/.test(name) ? parts[parts.length - 1] : (parts[0] ?? "Bạn");
};

export function localAccount(p: LocalProfile | null): AccountInfo | null {
  return p ? { id: p.id, name: shortName(p.name), email: p.email, avatarUrl: null, mode: "local" } : null;
}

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
  user: null,
  local: null,
  error: null,
  dialogOpen: false,
  init() {
    if (started) return;
    started = true;
    set({ local: localAccount(readProfile()) });
    const sb = getSupabase();
    // /auth/callback redirects back with ?auth_error=… when the exchange failed.
    const err = new URL(window.location.href).searchParams.get("auth_error");
    if (err) set({ error: err === "config" ? "Trang chưa kết nối Google Cloud Sync." : "Đăng nhập Google chưa thành công, thử lại nhé.", dialogOpen: true });
    if (!sb) return set({ ready: true });
    void sb.auth.getSession().then(({ data }) => set({ user: accountFrom(data.session?.user), ready: true }));
    sb.auth.onAuthStateChange((_event, session) => set({ user: accountFrom(session?.user), ready: true }));
  },
  openDialog(open) {
    set({ dialogOpen: open, ...(open ? {} : { error: null }) });
  },
  async signInWithGoogle() {
    const sb = getSupabase();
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
    if (error) set({ error: "Không mở được trang đăng nhập Google. Thử lại sau ít phút.", dialogOpen: true });
  },
  signInLocal(name, email) {
    const p: LocalProfile = {
      id: readProfile()?.id ?? (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `local-${Date.now()}`),
      name: name.trim() || "Bạn học",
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
    try {
      localStorage.removeItem(LS.profile);
    } catch {
      /* ignore */
    }
    set({ local: null });
  },
}));
