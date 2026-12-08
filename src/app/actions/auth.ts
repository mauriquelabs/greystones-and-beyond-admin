"use server";

import { redirect } from "next/navigation";

import { apiRequest, formatApiError } from "@/lib/api/client";
import { clearToken, setToken } from "@/lib/auth";
import { canPublish } from "@/lib/roles";
import { safeNextPath } from "@/lib/safe-next-path";
import type { TokenData } from "@/lib/types";

export type AuthState = {
  error?: string;
};

export async function loginAction(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = safeNextPath(String(formData.get("next") ?? ""));

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  let result;
  try {
    result = await apiRequest<TokenData>("/v1/auth/login", {
      method: "POST",
      body: { email, password },
    });
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "Could not reach the API. Check API_URL.",
    };
  }

  if (!result.ok) {
    return { error: formatApiError(result) };
  }

  if (!canPublish(result.data.user.roles)) {
    return {
      error: "This account cannot access the operator portal.",
    };
  }

  await setToken(result.data.access_token);
  redirect(next);
}

export async function logoutAction(): Promise<void> {
  await clearToken();
  redirect("/login");
}
