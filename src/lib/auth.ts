import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const cookieName = "ohmeal-admin";
export const adminSessionMaxAgeSeconds = 60 * 60 * 8;

function getAdminPassword() {
  return process.env.ADMIN_DASHBOARD_PASSWORD ?? "ohmeal-admin";
}

function getSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET ?? getAdminPassword();
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

function signSessionPayload(payload: string) {
  return createHmac("sha256", getSessionSecret()).update(payload).digest("base64url");
}

function verifyAdminSessionToken(token: string | undefined) {
  if (!token) {
    return false;
  }

  const [createdAt, nonce, signature] = token.split(".");
  if (!createdAt || !nonce || !signature) {
    return false;
  }

  const issuedAt = Number(createdAt);
  if (!Number.isFinite(issuedAt) || Date.now() - issuedAt > adminSessionMaxAgeSeconds * 1000) {
    return false;
  }

  const expectedSignature = signSessionPayload(`${createdAt}.${nonce}`);
  return safeEqual(signature, expectedSignature);
}

export async function createAdminSession(password: string) {
  const expected = process.env.ADMIN_DASHBOARD_PASSWORD ?? "ohmeal-admin";
  if (!safeEqual(password, expected)) {
    return null;
  }

  const payload = `${Date.now()}.${randomBytes(18).toString("base64url")}`;
  return `${payload}.${signSessionPayload(payload)}`;
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(cookieName);
}

export async function requireAdminSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get(cookieName)?.value;
  if (!verifyAdminSessionToken(session)) {
    redirect("/admin");
  }
}
