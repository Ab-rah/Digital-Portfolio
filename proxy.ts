import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Gates /admin/* pages and /api/projects/* (the admin's data endpoints)
 * behind a single shared-password cookie. This is intentionally simple —
 * there's no user database, just one admin. Set ADMIN_PASSWORD in your
 * environment before deploying; see .env.example.
 */
const COOKIE_NAME = "portfolio_admin";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isPublic = pathname === "/admin/login" || pathname === "/api/admin/login";
  if (isPublic) return NextResponse.next();

  const authed = req.cookies.get(COOKIE_NAME)?.value === "1";
  if (authed) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const loginUrl = req.nextUrl.clone();
  loginUrl.pathname = "/admin/login";
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/projects/:path*"],
};
