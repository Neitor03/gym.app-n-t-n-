/**
 * Server-only auth utilities.
 * Uses next/headers and cookies(). Only import in Server Components, layouts, or Server Actions.
 */
import "server-only";
import { cookies } from "next/headers";
import type { Session, UserRole } from "@/types/user";
import type { MockStoredUser } from "./auth-client";

export const SESSION_COOKIE = "mock_session";
export const REGISTERED_COOKIE = "mock_registered_users";

const VALID_ROLES = ["admin", "secretary", "trainer", "member"] as const;

/**
 * Safely parses session from cookie value. Returns null for missing, invalid, or corrupted data.
 */
function sessionFromCookie(value: string | undefined): Session | null {
  if (!value || typeof value !== "string") return null;
  try {
    const parsed = JSON.parse(value) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    const p = parsed as Record<string, unknown>;
    const user = p?.user;
    if (!user || typeof user !== "object") return null;
    const u = user as Record<string, unknown>;
    if (!u.id || !u.email || !u.role) return null;
    if (!VALID_ROLES.includes(u.role as (typeof VALID_ROLES)[number])) return null;
    if (p.expiresAt && new Date(String(p.expiresAt)) < new Date()) return null;
    return {
      user: { id: String(u.id), email: String(u.email), name: String(u.name ?? ""), role: u.role as Session["user"]["role"] },
      expiresAt: String(p.expiresAt ?? ""),
    };
  } catch {
    return null;
  }
}

/**
 * Returns the current mock session from cookie, or null if unauthenticated.
 * Safe: invalid or corrupted cookie data returns null. Use in Server Components and layouts.
 */
export function getMockSession(): Session | null {
  const store = cookies();
  const value = store.get(SESSION_COOKIE)?.value;
  return sessionFromCookie(value);
}

/** Get registered users from cookie (used only in server actions). */
export function getMockRegisteredUsers(): MockStoredUser[] {
  const store = cookies();
  const value = store.get(REGISTERED_COOKIE)?.value;
  if (!value) return [];
  try {
    const parsed = JSON.parse(value) as MockStoredUser[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
