import { NextResponse } from "next/server";

import { backendUrl, type ApiResult } from "@/lib/backend-api";

const adminTokenCookie = "ohmeal-admin-token";

type LoginPayload = {
  token: string;
  expiresInSeconds: number;
};

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";

  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      {
        code: 0,
        msg: "Admin login is handled by the Spring Boot API. Send JSON credentials to /api/admin/login on the backend.",
        data: null,
      },
      { status: 410 }
    );
  }

  const response = await fetch(backendUrl("/api/admin/login"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: await request.text(),
    cache: "no-store",
  });
  const body = await response.text();
  const nextResponse = new NextResponse(body, {
    status: response.status,
    headers: {
      "Content-Type": response.headers.get("content-type") ?? "application/json",
    },
  });

  if (response.ok) {
    try {
      const result = JSON.parse(body) as ApiResult<LoginPayload>;
      if (result.code === 1 && result.data?.token) {
        nextResponse.cookies.set(adminTokenCookie, result.data.token, {
          httpOnly: true,
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
          path: "/",
          maxAge: result.data.expiresInSeconds,
        });
      }
    } catch {
      return NextResponse.json(
        { code: 0, msg: "Invalid admin login response", data: null },
        { status: 502 }
      );
    }
  }

  return nextResponse;
}
