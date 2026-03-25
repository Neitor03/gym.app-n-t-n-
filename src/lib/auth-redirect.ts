import type { UserRole } from "@/types/user";

/**
 * Redirect destination after login (and when opening app while authenticated).
 * - member -> /dashboard
 * - trainer -> /trainer
 * - secretary / admin -> /dashboard
 */
export function getRedirectAfterAuth(role: UserRole): string {
  switch (role) {
    case "member":
      return "/dashboard";
    case "trainer":
      return "/trainer";
    case "secretary":
      return "/dashboard";
    case "admin":
      return "/dashboard";
    default:
      return "/dashboard";
  }
}
