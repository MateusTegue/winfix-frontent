import { type NextRequest, NextResponse } from "next/server";
import { validatePortalToken } from "@soporte/auth/server";

const PROTECTED_PATHS = [
  "/dashboard",
  "/clients",
  "/billing",
  "/inventory",
  "/profile",
  "/schedule",
  "/services",
  "/work-orders",
];

function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PATHS.some(
    (segment) => pathname === segment || pathname.startsWith(`${segment}/`),
  );
}

export async function proxy(request: NextRequest) {
  if (!isProtectedPath(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get("auth_token")?.value;
  const validation = await validatePortalToken(
    token,
    process.env.JWT_SECRET || "",
    "admin",
  );

  if (validation.status === "valid") {
    return NextResponse.next();
  }

  if (validation.status === "wrong-role" && validation.role === "client") {
    const clientPanelUrl = process.env.NEXT_PUBLIC_CLIENT_PANEL_URL || "http://localhost:3002";
    return NextResponse.redirect(new URL("/dashboard", clientPanelUrl));
  }

  const response = NextResponse.redirect(new URL("/", request.url));
  response.cookies.delete("auth_token");
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/).*)",
  ],
};
