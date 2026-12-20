import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = (
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://157.173.125.29:7000"
).replace(/\/$/, "");

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const upstream = await fetch(`${BACKEND_URL}/api/send-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await upstream.json().catch(() => ({
      success: false,
      error: "Invalid response from mail server.",
    }));

    return NextResponse.json(data, { status: upstream.status });
  } catch (error) {
    console.error("Contact proxy error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to reach mail server. Please email directly.",
      },
      { status: 502 }
    );
  }
}
