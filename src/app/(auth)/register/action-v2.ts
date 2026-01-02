"use server";

import { RegisterState } from "@/features/tbv-auth/types";

export async function registerAction(
  prevState: RegisterState | null,
  formData: FormData,
): Promise<RegisterState> {
  console.log(`register action React Server Function`);
  const payload = Object.fromEntries(formData.entries());

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/register`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    },
  );

  console.log(`res in registerAction: `, res);

  const data = await res.json();

  if (!res.ok) {
    return {
      success: false,
      error: data?.message ?? "Register failed",
    };
  }
  return { success: true };
}
