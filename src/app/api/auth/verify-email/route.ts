import { NextRequest, NextResponse } from "next/server";
import { verifyEmailSchema } from "@/lib/validators/verify-email";
import { api } from "@/services/api/client";

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();

    const parsed = verifyEmailSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ message: "Invalid input" }, { status: 400 });
    }

    const result = await api.POST("/api/auth/verify-email", {
      body: parsed.data,
    });

    if (result.error) {
      return NextResponse.json(
        { message: result.error.message ?? "Verification failed" },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        success: true,
      },
      { status: 200 },
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
