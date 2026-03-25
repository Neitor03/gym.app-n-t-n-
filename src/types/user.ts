/**
 * User roles supported by the gym SaaS.
 * Used for role-based navigation and UI rendering.
 */
export type UserRole = "admin" | "secretary" | "trainer" | "member";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface Session {
  user: User;
  expiresAt: string;
}

/** Trainer entity (user with role trainer). Used for trainer–member relationship. */
export interface Trainer {
  id: string;
  name: string;
  email: string;
}
