import { NextResponse } from "next/server";

export function middleware(req: any) {
  const auth = req.cookies.get("auth")?.value;

  const isLoginPage = req.nextUrl.pathname === "/";

  if (!auth && !isLoginPage) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (auth && isLoginPage) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*"],
};
