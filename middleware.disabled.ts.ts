import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(req: NextRequest) {
  const token =
    req.cookies.get("token")?.value;

  const protectedRoutes = [
    "/dashboard",
    "/customers",
    "/analytics",
  ];

  const isProtected =
    protectedRoutes.some((route) =>
      req.nextUrl.pathname.startsWith(route)
    );

  if (!isProtected) {
    return NextResponse.next();
  }

  if (!token) {
    return NextResponse.redirect(
      new URL("/login", req.url)
    );
  }

  try {
    jwt.verify(
      token,
      process.env.JWT_SECRET!
    );

    return NextResponse.next();

  } catch {

    return NextResponse.redirect(
      new URL("/login", req.url)
    );
  }
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/customers/:path*",
    "/analytics/:path*",
  ],
};