"use server";

import { RegisterState } from "@/features/tbv-auth/types";

export async function registerAction(
  prevState: RegisterState | null,
  formData: FormData,
): Promise<RegisterState> {
  const payload = Object.fromEntries(formData.entries());

  const res = await fetch(`/api/auth/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    return {
      success: false,
      error: data?.message ?? "Register failed",
    };
  }
  return { success: true };
}
