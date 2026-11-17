import { jwtVerify } from "jose";
import { getPortalRole, type PortalRole } from "./roles";

type TokenRole = { id?: unknown; name?: unknown };

export type PortalTokenValidation =
  | { status: "valid"; role: PortalRole }
  | { status: "wrong-role"; role: PortalRole }
  | { status: "invalid" };

export async function validatePortalToken(
  token: string | undefined,
  secret: string,
  requiredRole: PortalRole,
): Promise<PortalTokenValidation> {
  if (!token || !secret) return { status: "invalid" };

  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret), {
      algorithms: ["HS256"],
    });
    const tokenRole = payload.role as TokenRole | undefined;
    const role = getPortalRole(typeof tokenRole?.name === "string" ? tokenRole.name : undefined);

    if (
      typeof payload.id !== "string" ||
      typeof payload.identifier !== "string" ||
      typeof payload.username !== "string" ||
      !role
    ) {
      return { status: "invalid" };
    }

    return role === requiredRole
      ? { status: "valid", role }
      : { status: "wrong-role", role };
  } catch {
    return { status: "invalid" };
  }
}
