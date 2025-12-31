"use server";

import { RegisterState } from "@/features/tbv-auth/types";
import { registerSchema } from "@/lib/validators/register";
import { api } from "@/services/api/client";

export async function registerAction(
  _: RegisterState | null,
  formData: FormData,
): Promise<RegisterState> {
  const raw = Object.fromEntries(formData.entries());

  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: "Invalid input" };
  }

  const result = await api.POST("/api/auth/register", {
    body: parsed.data,
  });

  if (result.error) {
    return {
      success: false,
      error:
        typeof result.error === "object" && "message" in result.error
          ? String(result.error.message)
          : "Register failed",
    };
  }

  return { success: true };
}
