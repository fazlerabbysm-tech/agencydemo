import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "kd_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

// SHA-256 digest of the .env-safe strong temporary password (never stored in plaintext in source)
const TEMP_ADMIN_PASSWORD_HASH =
  "da83d1f0c326fae1235e71d0b4264bc4f155c844240e4afa8fd5c9ea8134cd11";

function getExpectedPasswordHash(): Buffer {
  const customPassword = process.env.ADMIN_PASSWORD?.trim();
  if (customPassword) {
    return crypto.createHash("sha256").update(customPassword).digest();
  }
  return Buffer.from(TEMP_ADMIN_PASSWORD_HASH, "hex");
}

function getSigningSecret(): string {
  const explicitSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicitSecret) return explicitSecret;
  const seed = process.env.ADMIN_PASSWORD?.trim() || TEMP_ADMIN_PASSWORD_HASH;
  return crypto
    .createHash("sha256")
    .update(`katella-digital-session:${seed}`)
    .digest("hex");
}

export function isDefaultPasswordActive(): boolean {
  return !process.env.ADMIN_PASSWORD?.trim();
}

export function verifyAdminPassword(candidate: string): boolean {
  const normalized = candidate.trim();
  if (!normalized) return false;
  const a = crypto.createHash("sha256").update(normalized).digest();
  const b = getExpectedPasswordHash();
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createAdminSessionToken(): string {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS;
  const payload = `admin.${expiresAt}`;
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expStr, providedSig] = parts;
  if (role !== "admin") return false;

  const expiresAt = Number(expStr);
  if (!Number.isFinite(expiresAt) || expiresAt < Math.floor(Date.now() / 1000)) {
    return false;
  }

  const payload = `${role}.${expStr}`;
  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");

  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export function createUnsubscribeToken(email: string): string {
  const normalized = email.trim().toLowerCase();
  return crypto
    .createHmac("sha256", getSigningSecret())
    .update(`unsub:${normalized}`)
    .digest("hex")
    .slice(0, 32);
}

export function verifyUnsubscribeToken(email: string, token: string): boolean {
  const expected = createUnsubscribeToken(email);
  const a = Buffer.from(token, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
