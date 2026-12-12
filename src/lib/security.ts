import { NextRequest } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";

interface RateEntry {
  count: number;
  resetAt: number;
}

const rateStore = new Map<string, RateEntry>();

export function getClientIp(req: NextRequest): string {
  const vercelFwd = req.headers.get("x-vercel-forwarded-for");
  if (vercelFwd) return vercelFwd.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return "unknown-ip";
}

function checkMemoryRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (rateStore.size > 2000) {
    for (const [k, v] of rateStore.entries()) {
      if (v.resetAt <= now) rateStore.delete(k);
    }
  }

  const existing = rateStore.get(key);
  if (!existing || existing.resetAt <= now) {
    rateStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

type RateLimitResult = { allowed: boolean; retryAfterSec: number };

async function hashKey(key: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Rate limiter bersama lintas instance serverless (disimpan di Supabase via RPC
 * `check_rate_limit`). Jika RPC belum dipasang / Supabase tidak terjangkau,
 * otomatis kembali ke limiter in-memory agar situs tetap berjalan.
 */
export async function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1000
): Promise<RateLimitResult> {
  try {
    const supabase = getAdminSupabase();
    const { data, error } = await supabase
      .rpc("check_rate_limit", {
        p_key: await hashKey(key),
        p_max: maxRequests,
        p_window_seconds: Math.ceil(windowMs / 1000),
      })
      .abortSignal(AbortSignal.timeout(2500));
    if (!error && typeof data === "number") {
      return data > 0 ? { allowed: false, retryAfterSec: data } : { allowed: true, retryAfterSec: 0 };
    }
  } catch {
    // fallback di bawah
  }
  return checkMemoryRateLimit(key, maxRequests, windowMs);
}

export function isAllowedPostOrigin(req: NextRequest): boolean {
  const host = req.headers.get("host") || "";
  const allowedSite = process.env.NEXT_PUBLIC_SITE_URL || "";
  const sourceHeader = req.headers.get("origin") || req.headers.get("referer");

  // Wajib ada Origin atau Referer yang cocok dengan host situs pada request POST
  if (!sourceHeader) return false;

  try {
    const sourceHost = new URL(sourceHeader).host;
    if (host && sourceHost === host) return true;
    if (allowedSite && new URL(allowedSite).host === sourceHost) return true;
    return false;
  } catch {
    return false;
  }
}

export async function readBoundedJson(
  req: NextRequest,
  maxBytes: number
): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; status: number; error: string }> {
  const contentLength = Number(req.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    return { ok: false, status: 413, error: "Ukuran data terlalu besar." };
  }

  try {
    const raw = await req.text();
    if (Buffer.byteLength(raw, "utf8") > maxBytes) {
      return { ok: false, status: 413, error: "Ukuran data terlalu besar." };
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, status: 400, error: "Format data tidak valid." };
    }
    return { ok: true, data: parsed as Record<string, unknown> };
  } catch {
    return { ok: false, status: 400, error: "Format JSON tidak valid." };
  }
}

export function isBotHoneypotTriggered(payload: Record<string, unknown>): boolean {
  const trap = payload?.website_url;
  return typeof trap === "string" && trap.trim().length > 0;
}

export async function verifyTurnstileIfConfigured(
  token: string,
  ip: string
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY || "";
  if (!secret) return true;
  if (!token) return false;

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      }
    );
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}
