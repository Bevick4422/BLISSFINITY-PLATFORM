import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { detail: "Authentication required" },
        { status: 401 },
      );
    }

    const allowedUsers = (
      process.env.FUTURES_DASHBOARD_ALLOWED_USER_IDS ?? ""
    )
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean);

    if (allowedUsers.length === 0) {
      return NextResponse.json(
        { detail: "Futures dashboard access is not configured" },
        { status: 503 },
      );
    }

    if (!allowedUsers.includes(user.id)) {
      return NextResponse.json(
        { detail: "Not authorized to view the internal Futures account" },
        { status: 403 },
      );
    }

    const dashboardKey = process.env.FUTURES_DASHBOARD_API_KEY;

    if (!dashboardKey) {
      return NextResponse.json(
        { detail: "Futures dashboard API key is not configured" },
        { status: 503 },
      );
    }

    const baseUrl = (
      process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000"
    ).replace(/\/+$/, "");

    const response = await fetch(
      `${baseUrl}/v1/futures-paper/dashboard`,
      {
        method: "GET",
        headers: {
          "X-Futures-Dashboard-Key": dashboardKey,
          Accept: "application/json",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      },
    );

    const body = await response.json().catch(() => ({
      detail: "Invalid response from Infrastructure API",
    }));

    return NextResponse.json(body, {
      status: response.status,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch {
    return NextResponse.json(
      { detail: "Unable to connect to Infrastructure Futures dashboard" },
      { status: 502 },
    );
  }
}
