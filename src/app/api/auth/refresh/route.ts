import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const res = await fetch(`${process.env.API_URL}/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: { cookie: req.headers.get("cookie") ?? "" },
  });

  if (!res.ok) return NextResponse.json({}, { status: 401 });
  return NextResponse.json({ ok: true });
}
