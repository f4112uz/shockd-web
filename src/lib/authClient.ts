"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

/** Browser Supabase client used only for Google sign-in sessions. */
export function getAuthClient(): SupabaseClient | null {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
  if (!url || !key) return null;
  client = createClient(url, key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce" },
  });
  return client;
}

export async function getAccessToken(): Promise<string | null> {
  const c = getAuthClient();
  if (!c) return null;
  const { data } = await c.auth.getSession();
  return data.session?.access_token ?? null;
}

/** Headers for API calls that create content: JSON + the signed-in user's token. */
export async function authJsonHeaders(): Promise<Record<string, string>> {
  const token = await getAccessToken();
  return token
    ? { "Content-Type": "application/json", Authorization: `Bearer ${token}` }
    : { "Content-Type": "application/json" };
}

export async function signInWithGoogle(): Promise<string | null> {
  const c = getAuthClient();
  if (!c) return "Login belum tersedia.";
  const { error } = await c.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: window.location.origin + window.location.pathname },
  });
  return error ? error.message : null;
}

export async function signOutAuth(): Promise<void> {
  const c = getAuthClient();
  if (c) await c.auth.signOut();
}
