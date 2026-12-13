import { NextRequest } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";

/**
 * Returns the verified email of the signed-in user (Google sign-in via Supabase Auth),
 * or null if the request has no valid session token. Never trust an email sent in the body.
 */
export async function getVerifiedEmail(req: NextRequest): Promise<string | null> {
  const header = req.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token || token.length > 4096) return null;
  try {
    const { data, error } = await getAdminSupabase().auth.getUser(token);
    if (error || !data.user?.email || !data.user.email_confirmed_at) return null;
    return data.user.email.toLowerCase();
  } catch {
    return null;
  }
}
