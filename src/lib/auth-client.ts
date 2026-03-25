/**
 * Client-safe auth utilities.
 * Do NOT import next/headers, cookies, or any server-only API.
 * Safe to use in Client Components.
 */
import type { Session, User, UserRole } from "@/types/user";

/** Demo password for all predefined mock users (admin, secretary, trainer, member). */
export const MOCK_DEMO_PASSWORD = "demo123";

/**
 * Predefined mock users for development and demo login.
 * Replace with real auth (e.g. NextAuth, Clerk) later.
 */
export const MOCK_USERS: Record<UserRole, User> = {
  admin: {
    id: "mock-admin-1",
    email: "admin@gym.demo",
    name: "Admin Demo",
    role: "admin",
  },
  secretary: {
    id: "mock-secretary-1",
    email: "secretary@gym.demo",
    name: "Secretary Demo",
    role: "secretary",
  },
  trainer: {
    id: "mock-trainer-1",
    email: "trainer@gym.demo",
    name: "Trainer Demo",
    role: "trainer",
  },
  member: {
    id: "mock-member-1",
    email: "member@gym.demo",
    name: "Member Demo",
    role: "member",
  },
};

/** Stored user with password for mock registry (cookie). */
export interface MockStoredUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  password: string;
}

/**
 * Returns session for a specific role (for dev/testing). Does not read cookie.
 * Client-safe: no server APIs.
 */
export function getMockSessionForRole(role: UserRole): Session {
  const user = MOCK_USERS[role];
  return {
    user,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  };
}
