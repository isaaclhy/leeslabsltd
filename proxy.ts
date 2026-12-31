import { NextRequest, NextResponse } from "next/server";

const AUTH_COOKIE = "app_auth";

function studioPath(pathname: string): string | null {
  if (pathname === "/studio") return "/studio/copycat";
  if (pathname.startsWith("/studio/")) return pathname;
  if (pathname === "/copycat" || pathname.startsWith("/copycat/")) {
    return "/studio/copycat";
  }
  if (pathname === "/library" || pathname.startsWith("/library/")) {
    return "/studio/library";
  }
  return null;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const nextStudioPath = studioPath(pathname);
  if (!nextStudioPath) {
    return NextResponse.next();
  }

  const hasAuth = request.cookies.get(AUTH_COOKIE)?.value === "1";
  if (!hasAuth) {
    const url = new URL("/password", request.url);
    url.searchParams.set("redirect", nextStudioPath);
    return NextResponse.redirect(url);
  }

  if (nextStudioPath !== pathname) {
    return NextResponse.redirect(new URL(nextStudioPath, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/studio",
    "/studio/:path*",
    "/copycat",
    "/copycat/:path*",
    "/library",
    "/library/:path*",
  ],
};
