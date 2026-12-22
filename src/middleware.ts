import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Public routes that do not require auth
const PUBLIC_ROUTES = [
  "/",
  "/courses",
  "/courses/",
  "/about",
  "/contact",
  "/login",
  "/register",
  "/forgot-password",
];

// Route prefixes by role
const ROLE_ROUTES: Record<string, string[]> = {
  STUDENT: ["/student"],
  INSTRUCTOR: ["/instructor"],
  ADMIN: ["/admin"],
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow static assets and api
  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.startsWith("/favicon")) {
    return NextResponse.next();
  }

  // Check public routes
  const isPublic = PUBLIC_ROUTES.includes(pathname) || pathname.startsWith("/courses/");
  if (isPublic) {
    return NextResponse.next();
  }

  // Check auth via HttpOnly cookie
  const token = request.cookies.get("token")?.value;

  // If no token and trying to access protected route -> redirect to login
  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Token present - enforce role-based dashboard access
  // We cannot read role from HttpOnly cookie on middleware, so we allow access
  // and let the page/components handle role checks. Redirect login/register if token exists.
  if (pathname === "/login" || pathname === "/register") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
