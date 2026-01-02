"use server";

export type VerifyEmailState =
  | { success: true }
  | { success: false; error: string };

export async function verifyEmailAction(
  prevState: VerifyEmailState | null,
  formData: FormData,
): Promise<VerifyEmailState> {
  const payload = Object.fromEntries(formData.entries());

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/verify-email`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    },
  );

  const data = await res.json();

  if (!res.ok) {
    return {
      success: false,
      error: data?.message ?? "Verification failed",
    };
  }

  return { success: true };
}
