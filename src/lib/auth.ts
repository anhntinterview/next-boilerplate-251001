import { cookies } from "next/headers";
import { AuthUser } from "@/types";

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/me`, {
    headers: {
      cookie: cookieStore.toString(),
    },
    credentials: "include",
    cache: "no-store",
  });

  console.log(`res in getCurrentUser: `, res);

  if (!res.ok) return null;
  return res.json();
}
