import crypto from "crypto";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "aegis_admin_session";
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILED_ATTEMPTS = 5;

const failedLoginAttempts = new Map();

function getSessionSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_ACCESS_KEY ||
    "aegis-dev-ephemeral-secret-change-in-production"
  );
}

export function getConfiguredPasscode() {
  if (process.env.ADMIN_ACCESS_KEY) {
    return process.env.ADMIN_ACCESS_KEY;
  }
  // Never fall back to a default passcode in production
  if (process.env.NODE_ENV === "production") {
    return null;
  }
  return "aegis-intel-2026";
}

export function verifyPasscodeTimingSafe(input) {
  const expected = getConfiguredPasscode();
  if (!expected || typeof input !== "string") return false;

  const inputHash = crypto.createHash("sha256").update(input).digest();
  const expectedHash = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(inputHash, expectedHash);
}

export function checkLoginRateLimit(ip) {
  const now = Date.now();
  const entries = (failedLoginAttempts.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  failedLoginAttempts.set(ip, entries);
  return entries.length < MAX_FAILED_ATTEMPTS;
}

export function recordFailedLogin(ip) {
  const now = Date.now();
  const entries = (failedLoginAttempts.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  entries.push(now);
  failedLoginAttempts.set(ip, entries);
}

export function clearFailedLogins(ip) {
  failedLoginAttempts.delete(ip);
}

export function createSessionToken(actor = "admin") {
  const payload = {
    actor,
    nonce: crypto.randomBytes(12).toString("hex"),
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export function requireAdminAuth(request) {
  const cookie = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const session = verifySessionToken(cookie);
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, message: "Unauthorized. Please sign in to the Ops Console." },
        { status: 401 }
      ),
    };
  }
  return { ok: true, session };
}

export function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
