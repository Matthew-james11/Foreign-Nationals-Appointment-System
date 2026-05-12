import { NextResponse } from "next/server";

import { backendUrl } from "@/lib/backend-api";

export async function POST(request: Request) {
  const response = await fetch(backendUrl("/api/reservations"), {
    method: "POST",
    headers: {
      "Content-Type": request.headers.get("content-type") ?? "application/json",
    },
    body: await request.text(),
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
