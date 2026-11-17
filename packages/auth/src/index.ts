import axios from "axios";
import type { AuthUser, LoginResponse } from "@soporte/types";
import { getPortalRole } from "./roles";

export { LoginForm } from "./login-form";
export { getPortalRole } from "./roles";
export type { PortalRole } from "./roles";

type TokenPayload = {
  id?: string;
  identifier?: string;
  username?: string;
  firstName?: string;
  firstMiddleName?: string;
  codePhone?: string;
  phone?: string;
  status?: string;
  role?: AuthUser["role"];
  exp?: number;
};

function readTokenPayload(token: string): TokenPayload | null {
  try {
    const encoded = token.split(".")[1];
    if (!encoded) return null;
    const base64 = encoded
      .replace(/-/g, "+")
      .replace(/_/g, "/")
      .padEnd(Math.ceil(encoded.length / 4) * 4, "=");
    return JSON.parse(window.atob(base64)) as TokenPayload;
  } catch {
    return null;
  }
}

function readAuthCookie(): string | null {
  const cookie = document.cookie
    .split(";")
    .map((value) => value.trim())
    .find((value) => value.startsWith("auth_token="));
  if (!cookie) return null;
  try {
    return decodeURIComponent(cookie.slice("auth_token=".length));
  } catch {
    return null;
  }
}

function isCurrentPayload(payload: TokenPayload): payload is TokenPayload & {
  id: string;
  identifier: string;
  username: string;
  role: NonNullable<AuthUser["role"]>;
  exp: number;
} {
  return Boolean(
    payload.id &&
      payload.identifier &&
      payload.username &&
      payload.role?.id &&
      payload.role?.name &&
      getPortalRole(payload.role.name) &&
      typeof payload.exp === "number" &&
      payload.exp > Math.floor(Date.now() / 1000),
  );
}

export function getAuthUserSnapshot(): string | null {
  if (typeof window === "undefined") return null;

  const token = readAuthCookie();
  if (!token) return null;
  const payload = readTokenPayload(token);
  if (!payload || !isCurrentPayload(payload)) return null;

  if (window.localStorage.getItem("auth_token") === token) {
    const storedUser = window.localStorage.getItem("auth_user");
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser) as AuthUser;
        if (
          user.id === payload.id &&
          user.email === payload.identifier &&
          user.username === payload.username &&
          user.role?.id === payload.role.id &&
          user.role?.name === payload.role.name
        ) {
          return storedUser;
        }
      } catch {
        // Ignore malformed or stale local data and use the current token claims.
      }
    }
  }

  return JSON.stringify({
    id: payload.id,
    email: payload.identifier,
    username: payload.username,
    firstName: payload.firstName || payload.username,
    firstMiddleName: payload.firstMiddleName,
    codePhone: payload.codePhone,
    phone: payload.phone,
    status: payload.status || "Activo",
    role: payload.role,
  } satisfies AuthUser);
}

export function getCurrentAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  const token = readAuthCookie();
  if (!token) return null;
  const payload = readTokenPayload(token);
  return payload && isCurrentPayload(payload) ? token : null;
}

export function clearAuthSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem("auth_token");
  window.localStorage.removeItem("auth_user");
  document.cookie = "auth_token=; Path=/; Max-Age=0; SameSite=Lax";
  window.dispatchEvent(new StorageEvent("storage", { key: "auth_user" }));
}

export async function login(email: string, password: string, apiUrl?: string) {
  clearAuthSession();

  try {
    if (!apiUrl) throw new Error("La URL de la API no está configurada.");

    const { data: result } = await axios.post<LoginResponse>(
      `${apiUrl.replace(/\/$/, "")}/api/v1/auth`,
      { email, password },
      { headers: { "Content-Type": "application/json" } },
    );

    if (!result.success || !result.data?.token) {
      throw new Error(result.message || "No fue posible iniciar sesión.");
    }

    if (!result.data.user) {
      throw new Error("La respuesta de autenticacion no incluye el usuario.");
    }

    const token = result.data.token;
    const user = result.data.user;
    const payload = readTokenPayload(token);
    const roleMatches =
      payload?.role?.id === user.role?.id && payload?.role?.name === user.role?.name;

    if (
      !payload ||
      !isCurrentPayload(payload) ||
      !roleMatches ||
      !getPortalRole(user.role?.name) ||
      user.status !== "Activo" ||
      payload.id !== user.id ||
      payload.identifier !== user.email ||
      payload.username !== user.username
    ) {
      throw new Error("La sesion recibida no coincide con la cuenta autenticada.");
    }

    window.localStorage.setItem("auth_token", token);
    document.cookie = `auth_token=${encodeURIComponent(token)}; Path=/; Max-Age=3600; SameSite=Lax`;

    if (result.data.user) {
      window.localStorage.setItem("auth_user", JSON.stringify(result.data.user));
    }

    return result.data;
  } catch (error) {
    if (axios.isAxiosError<LoginResponse>(error)) {
      const responseData = error.response?.data;
      const apiError = responseData?.errors
        ?.map((item) => (typeof item === "string" ? item : JSON.stringify(item)))
        .filter(Boolean)
        .join(" ");

      throw new Error(
        apiError ||
          responseData?.message ||
          (error.response
            ? "Las credenciales no son válidas."
            : "No se pudo conectar con el servidor."),
      );
    }

    throw new Error(
      error instanceof Error
        ? error.message
        : "No fue posible iniciar sesión. Intenta nuevamente.",
    );
  }
}

export function logout() {
  clearAuthSession();
}
