import { NextResponse } from "next/server";

const adminTokenCookie = "ohmeal-admin-token";

export async function POST() {
  const response = NextResponse.json({ code: 1, msg: "success", data: null });
  response.cookies.delete("ohmeal-admin");
  response.cookies.delete(adminTokenCookie);
  return response;
}
