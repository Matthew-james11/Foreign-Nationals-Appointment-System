import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { backendUrl } from "@/lib/backend-api";

const adminTokenCookie = "ohmeal-admin-token";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(adminTokenCookie)?.value;

  if (!token) {
    return NextResponse.json({ code: 0, msg: "Missing admin token", data: null }, { status: 401 });
  }

  const response = await fetch(backendUrl("/api/admin/reservations"), {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const body = await response.text();

  return new NextResponse(body, {
    status: response.status,
    headers: {
      "Content-Type": response.headers.get("content-type") ?? "application/json",
    },
  });
}
