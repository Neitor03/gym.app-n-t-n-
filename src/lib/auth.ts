/**
 * Re-exports client-safe auth utilities only.
 * For getMockSession, getMockRegisteredUsers, SESSION_COOKIE, REGISTERED_COOKIE
 * import from @/lib/auth-server (Server Components, layouts, Server Actions only).
 */
export {
  MOCK_DEMO_PASSWORD,
  MOCK_USERS,
  getMockSessionForRole,
  type MockStoredUser,
} from "./auth-client";
