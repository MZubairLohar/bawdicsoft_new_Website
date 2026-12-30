import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/auth";
import { ADMIN_PORTAL_ROLES, hasRole } from "@/lib/roles";

export const ADMIN_COOKIE = "admin_session";
const MAX_AGE_SECONDS = 60 * 60 * 24;

/* The key is AUTH_SECRET when set. Otherwise it is derived from the database
   address, which is already a server-only secret, so sessions can never be
   signed with a value that appears in the source code. */
function key() {
  const secret = process.env.AUTH_SECRET || process.env.MONGODB_URI;
  if (!secret) throw new Error("Set AUTH_SECRET to sign admin sessions.");
  return crypto.createHash("sha256").update(`admin-session:${secret}`).digest();
}

const sign = (value: string) => crypto.createHmac("sha256", key()).update(value).digest("base64url");

export function createAdminSession() {
  const expires = String(Date.now() + MAX_AGE_SECONDS * 1000);
  return { value: `${expires}.${sign(expires)}`, maxAge: MAX_AGE_SECONDS };
}

export function isAdminSession(value: string | undefined) {
  const [expires, signature] = (value ?? "").split(".");
  if (!expires || !signature || !(Number(expires) > Date.now())) return false;
  const expected = Buffer.from(sign(expires));
  const given = Buffer.from(signature);
  return expected.length === given.length && crypto.timingSafeEqual(expected, given);
}

export async function isAdmin() {
  const store = await cookies();
  if (isAdminSession(store.get(ADMIN_COOKIE)?.value)) return true;
  // Role sessions are trusted only when signed with a private secret.
  if (!process.env.AUTH_SECRET) return false;
  const token = store.get("session")?.value;
  return hasRole(token ? verifySessionToken(token)?.role : undefined, ADMIN_PORTAL_ROLES);
}

/** Returns a 401 response for visitors, or null for administrators. */
export async function requireAdmin() {
  return (await isAdmin()) ? null : NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
}
