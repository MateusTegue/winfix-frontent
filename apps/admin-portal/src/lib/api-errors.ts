import axios from "axios";
import type { LoginResponse } from "@soporte/types";

export function getApiErrorMessage(error: unknown) {
  if (!axios.isAxiosError<LoginResponse>(error)) {
    return error instanceof Error
      ? error.message
      : "No fue posible iniciar sesión. Intenta nuevamente.";
  }

  const responseData = error.response?.data;
  const apiError = responseData?.errors
    ?.map((item) => (typeof item === "string" ? item : JSON.stringify(item)))
    .filter(Boolean)
    .join(" ");

  return (
    apiError ||
    responseData?.message ||
    (error.response
      ? "Las credenciales no son válidas."
      : "No se pudo conectar con el servidor.")
  );
}
