"use client";
import type { User } from "@supabase/supabase-js";
import { create } from "zustand";
import { getSupabase, isSupabaseConfigured } from "../supabase/client";

/*
 * Google sign-in through Supabase Auth. Guest mode is the default: everything works signed out
 * (local-first IndexedDB / localStorage). Signing in only adds cloud sync (lib/sync/CloudSyncEngine).
 */

export interface AccountInfo {
  id: string;
  name: string;
  email: string | null;
  avatarUrl: string | null;
}

interface AuthState {
  ready: boolean;
  configured: boolean;
  user: AccountInfo | null;
  error: string | null;
  init(): void;
  signInWithGoogle(): Promise<void>;
  signOut(opts?: { clearLocal?: boolean }): Promise<void>;
}

export function accountFrom(u: Pick<User, "id" | "email" | "user_metadata"> | null | undefined): AccountInfo | null {
  if (!u) return null;
  const m = (u.user_metadata ?? {}) as Record<string, string | undefined>;
  const full = m.full_name || m.name || u.email?.split("@")[0] || "Bạn";
  return { id: u.id, name: full.split(/\s+/)[0] || full, email: u.email ?? null, avatarUrl: m.avatar_url || m.picture || null };
}

let started = false;

export const useAuth = create<AuthState>((set) => ({
  ready: false,
  configured: isSupabaseConfigured(),
  user: null,
  error: null,
  init() {
    if (started) return;
    started = true;
    const sb = getSupabase();
    if (!sb) return set({ ready: true });
    void sb.auth.getSession().then(({ data }) => set({ user: accountFrom(data.session?.user), ready: true }));
    sb.auth.onAuthStateChange((_event, session) => set({ user: accountFrom(session?.user), ready: true }));
    // /auth/callback redirects back with ?auth_error=… when the exchange failed.
    const err = new URL(window.location.href).searchParams.get("auth_error");
    if (err) set({ error: err === "config" ? "Trang chưa được cấu hình đăng nhập (thiếu biến môi trường Supabase)." : "Đăng nhập Google chưa thành công, thử lại nhé." });
  },
  async signInWithGoogle() {
    const sb = getSupabase();
    if (!sb) return set({ error: "Trang chưa được cấu hình đăng nhập: cần NEXT_PUBLIC_SUPABASE_URL và NEXT_PUBLIC_SUPABASE_ANON_KEY." });
    const next = window.location.pathname + window.location.search;
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        queryParams: { access_type: "offline", prompt: "select_account" },
      },
    });
    if (error) set({ error: "Không mở được trang đăng nhập Google. Thử lại sau ít phút." });
  },
  async signOut() {
    await getSupabase()?.auth.signOut();
    set({ user: null });
  },
}));
