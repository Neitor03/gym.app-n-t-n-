import type { UserRole } from "./user";

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

/**
 * Navigation configuration per role.
 * Each role sees only the items included in its array.
 */
export type NavConfig = Record<UserRole, NavItem[]>;
