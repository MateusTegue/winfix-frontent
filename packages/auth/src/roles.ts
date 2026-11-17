export type PortalRole = "admin" | "client";

export function getPortalRole(roleName?: string): PortalRole | null {
  const normalizedRole = roleName
    ?.trim()
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (normalizedRole === "administrador" || normalizedRole === "super administrador") {
    return "admin";
  }
  if (normalizedRole === "usuario") return "client";
  return null;
}
