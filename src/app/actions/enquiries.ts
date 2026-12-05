"use server";

import { revalidatePath } from "next/cache";

import { updateEnquiry } from "@/lib/api/admin";
import { formatApiError } from "@/lib/api/client";
import { requireOperator } from "@/lib/auth";

export type EnquiryActionState = {
  error?: string;
  success?: string;
};

export async function setEnquiryStatusAction(
  enquiryId: string,
  status: "new" | "closed",
): Promise<EnquiryActionState> {
  const { token } = await requireOperator();
  const result = await updateEnquiry(token, enquiryId, status);
  if (!result.ok) return { error: formatApiError(result) };
  revalidatePath("/enquiries");
  return {
    success: status === "closed" ? "Enquiry closed." : "Enquiry reopened.",
  };
}
