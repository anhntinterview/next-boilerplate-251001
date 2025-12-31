import { NextRequest, NextResponse } from "next/server";
import { registerSchema } from "@/lib/validators/register";
import { api } from "@/services/api/client";

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();

    const parsed = registerSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ message: "Invalid input" }, { status: 400 });
    }

    const result = await api.POST("/api/auth/register", {
      body: parsed.data,
    });

    if (result.error) {
      return NextResponse.json(
        {
          message:
            typeof result.error === "object" &&
            result.error &&
            "message" in result.error
              ? String(result.error.message)
              : "Register failed",
        },
        { status: 400 },
      );
    }
  } catch {
    return NextResponse.json(
      { messages: "Internal server error" },
      { status: 500 },
    );
  }
}
