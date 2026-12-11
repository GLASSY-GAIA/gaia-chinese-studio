"use client";
import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Browser Supabase client, or null when the project isn't configured (local-first mode).
 * The URL / anon key come from the build (NEXT_PUBLIC_*) or, on Cloudflare, from the Worker's
 * variables via /api/auth/config (see lib/auth/session.ts → configureSupabase).
 */
let client: SupabaseClient | null | undefined;
let runtime: { url: string; key: string } | null = null;

const buildUrl = () => process.env.NEXT_PUBLIC_SUPABASE_URL;
const buildKey = () => process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function configureSupabase(url: string | null, key: string | null) {
  if (buildUrl() && buildKey()) return;
  if (url && key && (runtime?.url !== url || runtime?.key !== key)) {
    runtime = { url, key };
    client = undefined;
  }
}

export function getSupabase(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = buildUrl() || runtime?.url;
  const key = buildKey() || runtime?.key;
  client = url && key ? createBrowserClient(url, key) : null;
  return client;
}
export const isSupabaseConfigured = () => Boolean((buildUrl() && buildKey()) || runtime);
