import { NextResponse } from "next/server";
import { recordAuditEvent } from "../../../../lib/audit";
import {
  ADMIN_COOKIE_NAME,
  checkLoginRateLimit,
  clearFailedLogins,
  createSessionToken,
  getConfiguredPasscode,
  recordFailedLogin,
  requireAdminAuth,
  verifyPasscodeTimingSafe,
} from "../../../../lib/admin-auth";

export async function GET(request) {
  const auth = requireAdminAuth(request);
  if (!auth.ok) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, actor: auth.session.actor });
}

export async function POST(request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";

    if (!checkLoginRateLimit(ip)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many failed attempts. Please wait 15 minutes before trying again.",
        },
        { status: 429 }
      );
    }

    if (!getConfiguredPasscode()) {
      return NextResponse.json(
        {
          success: false,
          message: "ADMIN_ACCESS_KEY is not configured in server environment variables.",
        },
        { status: 503 }
      );
    }

    const { passcode, actor = "admin" } = await request.json();

    if (!verifyPasscodeTimingSafe(passcode)) {
      recordFailedLogin(ip);
      recordAuditEvent({
        event_type: "ADMIN_LOGIN_FAILED",
        actor,
        ip,
        details: { reason: "Invalid passcode" },
      });
      return NextResponse.json(
        { success: false, message: "Invalid administrative credentials." },
        { status: 401 }
      );
    }

    clearFailedLogins(ip);
    recordAuditEvent({
      event_type: "ADMIN_LOGIN_SUCCESS",
      actor,
      ip,
      details: { timestamp: new Date().toISOString() },
    });

    const token = createSessionToken(actor);
    const response = NextResponse.json({
      success: true,
      message: "Administrative session authenticated.",
      actor,
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    });

    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: "Authentication failed." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: "Session terminated." });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
