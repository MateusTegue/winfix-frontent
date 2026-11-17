import { type NextRequest, NextResponse } from "next/server";
import { validatePortalToken } from "@soporte/auth/server";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("auth_token")?.value;
  const validation = await validatePortalToken(
    token,
    process.env.JWT_SECRET || "",
    "client",
  );

  if (validation.status === "valid") {
    return NextResponse.next();
  }

  if (validation.status === "wrong-role" && validation.role === "admin") {
    const adminPortalUrl = process.env.NEXT_PUBLIC_ADMIN_PORTAL_URL || "http://localhost:3000";
    return NextResponse.redirect(new URL("/dashboard", adminPortalUrl));
  }

  const response = NextResponse.redirect(new URL("/", request.url));
  response.cookies.delete("auth_token");
  return response;
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/profile/:path*",
    "/service-appointment/:path*",
  ],
};
