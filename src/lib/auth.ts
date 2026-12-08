import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { apiRequest } from "@/lib/api/client";
import { AUTH_COOKIE } from "@/lib/constants";
import { canManageAccounts, canPublish } from "@/lib/roles";
import type { User } from "@/lib/types";

export { AUTH_COOKIE } from "@/lib/constants";
export { canManageAccounts, canPublish } from "@/lib/roles";

export async function getToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(AUTH_COOKIE)?.value ?? null;
}

export async function setToken(token: string): Promise<void> {
  const store = await cookies();
  store.set(AUTH_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
}

export async function clearToken(): Promise<void> {
  const store = await cookies();
  store.delete(AUTH_COOKIE);
}

export async function getCurrentUser(): Promise<User | null> {
  const token = await getToken();
  if (!token) return null;

  const result = await apiRequest<User>("/v1/me", { token });
  if (!result.ok) return null;
  if (!canPublish(result.data.roles)) return null;
  return result.data;
}

export async function requireOperator(): Promise<{ user: User; token: string }> {
  const token = await getToken();
  if (!token) redirect("/login");

  const result = await apiRequest<User>("/v1/me", { token });
  if (!result.ok || !canPublish(result.data.roles)) {
    await clearToken();
    redirect("/login");
  }

  return { user: result.data, token };
}

export async function requireAdmin(): Promise<{ user: User; token: string }> {
  const session = await requireOperator();
  if (!canManageAccounts(session.user.roles)) {
    redirect("/events");
  }
  return session;
}
