import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  const isLoggedIn = !!token;

  const { pathname } = request.nextUrl;

  const isOnDashboard =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/cv") ||
    pathname.startsWith("/apply") ||
    pathname.startsWith("/trash") ||
    pathname.startsWith("/settings");

  const isOnAuth = pathname.startsWith("/login") || pathname.startsWith("/register");

  if (isOnDashboard && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isOnAuth && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/cv/:path*",
    "/apply/:path*",
    "/trash/:path*",
    "/settings/:path*",
    "/login",
    "/register",
  ],
};
