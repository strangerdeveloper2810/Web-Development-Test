import { NextResponse, NextRequest } from "next/server";
export function middleware(req: NextRequest) {
  const token = req.cookies.get("accessToken")?.value;
  if (!token && req.nextUrl.pathname.startsWith("/posts")) {
    const url = new URL("/login", req.url);
    url.searchParams.set("redirect", req.nextUrl.pathname + req.nextUrl.search);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
export const config = { matcher: ["/posts/:path*"] };
