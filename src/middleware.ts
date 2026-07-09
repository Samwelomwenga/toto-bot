import { getSessionCookie } from "better-auth/cookies";
import { NextResponse } from "next/server";

import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const sessionCookie = getSessionCookie(req);
  const { pathname } = req.nextUrl;
  const isPublicAuthPath =
    pathname.startsWith("/signup") ||
    pathname.startsWith("/recover") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/api/auth");

  if (sessionCookie && isPublicAuthPath && !pathname.startsWith("/api/auth")) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (!sessionCookie && !isPublicAuthPath) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

// Ensure the middleware is only called for relevant paths.
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
