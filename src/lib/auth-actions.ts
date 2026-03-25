"use server";

import { cookies } from "next/headers";
import type { Session, User, UserRole } from "@/types/user";
import { MOCK_USERS, MOCK_DEMO_PASSWORD, type MockStoredUser } from "@/lib/auth-client";
import { getMockRegisteredUsers, SESSION_COOKIE, REGISTERED_COOKIE } from "@/lib/auth-server";
import { getRedirectAfterAuth } from "@/lib/auth-redirect";

const SESSION_MAX_AGE = 60 * 60 * 24; // 24 hours

export type AuthActionResult = {
  success: boolean;
  error?: string;
  redirectTo?: string;
};

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

function setSessionCookie(session: Session) {
  const store = cookies();
  store.set(SESSION_COOKIE, JSON.stringify(session), {
    ...COOKIE_OPTIONS,
    maxAge: SESSION_MAX_AGE,
  });
}

/** Clears the session cookie by setting empty value and maxAge 0 (same path as set). */
function clearSessionCookie() {
  const store = cookies();
  store.set(SESSION_COOKIE, "", {
    ...COOKIE_OPTIONS,
    maxAge: 0,
  });
}

function userToSessionUser(u: MockStoredUser): User {
  return { id: u.id, email: u.email, name: u.name, role: u.role };
}

/**
 * Mock login: validates against predefined users (password: demo123) or registered users.
 * Always returns a consistent AuthActionResult (no redirect throw).
 */
export async function loginAction(formData: FormData): Promise<AuthActionResult> {
  const email = (formData.get("email") as string)?.trim();
  const password = (formData.get("password") as string) ?? "";

  if (!email || !password) {
    return { success: false, error: "Correo y contraseña son obligatorios." };
  }

  // Predefined users
  for (const role of Object.keys(MOCK_USERS) as UserRole[]) {
    const u = MOCK_USERS[role];
    if (u.email.toLowerCase() === email.toLowerCase() && password === MOCK_DEMO_PASSWORD) {
      const session: Session = {
        user: u,
        expiresAt: new Date(Date.now() + SESSION_MAX_AGE * 1000).toISOString(),
      };
      setSessionCookie(session);
      return { success: true, redirectTo: getRedirectAfterAuth(u.role) };
    }
  }

  // Registered users (from cookie)
  const registered = getMockRegisteredUsers();
  const found = registered.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (found) {
    const session: Session = {
      user: userToSessionUser(found),
      expiresAt: new Date(Date.now() + SESSION_MAX_AGE * 1000).toISOString(),
    };
    setSessionCookie(session);
    return { success: true, redirectTo: getRedirectAfterAuth(found.role) };
  }

  return { success: false, error: "Correo o contraseña incorrectos." };
}

/** Public self-registration is only allowed as member. */
const PUBLIC_REGISTRATION_ROLE: UserRole = "member";

/**
 * Mock register: creates a new user (member only) and logs them in.
 * Always returns a consistent AuthActionResult (no redirect throw).
 */
export async function registerAction(formData: FormData): Promise<AuthActionResult> {
  const firstName = (formData.get("firstName") as string)?.trim();
  const lastName = (formData.get("lastName") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const password = (formData.get("password") as string) ?? "";
  const confirmPassword = (formData.get("confirmPassword") as string) ?? "";

  if (!firstName || !lastName) {
    return { success: false, error: "Nombre y apellidos son obligatorios." };
  }
  if (!email) {
    return { success: false, error: "El correo es obligatorio." };
  }
  if (password.length < 6) {
    return { success: false, error: "La contraseña debe tener al menos 6 caracteres." };
  }
  if (password !== confirmPassword) {
    return { success: false, error: "Las contraseñas no coinciden." };
  }

  const registered = getMockRegisteredUsers();
  if (registered.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, error: "Ya existe una cuenta con este correo." };
  }

  const name = `${firstName} ${lastName}`.trim();
  const id = `mock-reg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  const newUser: MockStoredUser = {
    id,
    email,
    name,
    role: PUBLIC_REGISTRATION_ROLE,
    password,
  };
  const nextList = [...registered, newUser];
  const store = cookies();
  store.set(REGISTERED_COOKIE, JSON.stringify(nextList), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365, // 1 year
    path: "/",
  });

  const session: Session = {
    user: userToSessionUser(newUser),
    expiresAt: new Date(Date.now() + SESSION_MAX_AGE * 1000).toISOString(),
  };
  setSessionCookie(session);
  return { success: true, redirectTo: getRedirectAfterAuth(PUBLIC_REGISTRATION_ROLE) };
}

/**
 * Mock logout: fully clears session cookie. Returns AuthActionResult for consistency.
 * Client must redirect using the returned redirectTo (e.g. full page navigation).
 */
export async function logoutAction(): Promise<AuthActionResult> {
  clearSessionCookie();
  return { success: true, redirectTo: "/" };
}
