import { NextResponse } from "next/server";

import { adminSessionMaxAgeSeconds, createAdminSession } from "@/lib/auth";

export async function POST(request: Request) {
  const formData = await request.formData();
  const password = String(formData.get("password") ?? "");
  const sessionToken = await createAdminSession(password);

  if (!sessionToken) {
    return NextResponse.redirect(new URL("/admin?error=1", request.url));
  }

  const response = NextResponse.redirect(new URL("/admin/reservations", request.url));
  response.cookies.set("ohmeal-admin", sessionToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: adminSessionMaxAgeSeconds,
  });
  return response;
}
