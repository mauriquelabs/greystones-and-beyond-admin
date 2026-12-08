"use server";

import { revalidatePath } from "next/cache";

import { createOperatorAccount } from "@/lib/api/admin";
import { formatApiError } from "@/lib/api/client";
import { requireAdmin } from "@/lib/auth";

export type OperatorActionState = {
  error?: string;
  success?: string;
  createdEmail?: string;
};

export async function createOperatorAction(
  _prev: OperatorActionState,
  formData: FormData,
): Promise<OperatorActionState> {
  const { token } = await requireAdmin();

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const name = String(formData.get("name") ?? "").trim() || null;

  if (!email || !password) {
    return { error: "Email and password are required." };
  }
  if (password.length < 8) {
    return { error: "Use a password with at least 8 characters." };
  }

  const result = await createOperatorAccount(token, {
    email,
    password,
    name,
  });
  if (!result.ok) return { error: formatApiError(result) };

  revalidatePath("/operators");
  return {
    success: `Operator account created for ${result.data.email}.`,
    createdEmail: result.data.email,
  };
}
