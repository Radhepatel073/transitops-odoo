import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "./auth.config";

// Modules each role has NO access to (mirrors the seeded permissions matrix).
// Enforced here at the edge so a role can never even load a blocked page.
// Every role now has at least "view" access to every module (see Settings → RBAC),
// so nothing is blocked by default — fine-grained edit/view control happens in-page.
const BLOCKED_PREFIXES: Record<string, string[]> = {
  fleet_manager: [],
  dispatcher: [],
  safety_officer: [],
  financial_analyst: [],
};

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const isPublicAuthPage = nextUrl.pathname === "/login" || nextUrl.pathname === "/signup";

  if (!isLoggedIn && !isPublicAuthPage) {
    return NextResponse.redirect(new URL("/login", nextUrl));
  }

  if (isLoggedIn && isPublicAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl));
  }

  if (isLoggedIn) {
    const role = (req.auth?.user as any)?.role as string | undefined;
    const blocked = role ? BLOCKED_PREFIXES[role] ?? [] : [];
    if (blocked.some((p) => nextUrl.pathname.startsWith(p))) {
      const url = new URL("/dashboard", nextUrl);
      url.searchParams.set("denied", nextUrl.pathname);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
