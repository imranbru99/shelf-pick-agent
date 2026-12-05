import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { SESSION_COOKIE } from "@/lib/constants";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const secret = process.env.JWT_SECRET;
  let valid = false;
  if (token && secret && secret.length >= 32) {
    try {
      await jwtVerify(token, new TextEncoder().encode(secret), { algorithms: ["HS256"] });
      valid = true;
    } catch {
      valid = false;
    }
  }

  if (!valid) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    url.searchParams.set("next", request.nextUrl.pathname);
    const response = NextResponse.redirect(url);
    if (token) response.cookies.delete(SESSION_COOKIE);
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/desk",
    "/desk/:path*",
    "/spines",
    "/spines/:path*",
    "/picks",
    "/picks/:path*",
    "/shelf",
    "/shelf/:path*",
    "/export",
    "/export/:path*",
    "/notices",
    "/notices/:path*",
    "/guide",
    "/guide/:path*",
    "/profile",
    "/profile/:path*",
    "/account",
    "/account/:path*",
    "/admin",
    "/admin/:path*",
    "/api/spines/:path*",
    "/api/filings/:path*",
  ],
};
