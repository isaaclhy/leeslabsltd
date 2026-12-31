import { NextRequest, NextResponse } from "next/server";

const AUTH_COOKIE = "app_auth";

function isProtectedPath(pathname: string): boolean {
  return (
    pathname === "/copycat" ||
    pathname.startsWith("/copycat/") ||
    pathname === "/library" ||
    pathname.startsWith("/library/")
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!isProtectedPath(pathname)) {
    return NextResponse.next();
  }

  const hasAuth = request.cookies.get(AUTH_COOKIE)?.value === "1";
  if (!hasAuth) {
    const url = new URL("/password", request.url);
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/copycat", "/copycat/:path*", "/library", "/library/:path*"],
};
