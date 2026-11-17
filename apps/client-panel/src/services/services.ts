import type { Service, ServicesResponse } from "@/types/types";
import { api } from "@/services/api";



export async function getAllServices(): Promise<Service[]> {
  const { data: response } = await api.get<ServicesResponse>("/api/v1/services");

  if (!Array.isArray(response.data)) {
    throw new Error(response.message || "La respuesta de servicios no es válida.");
  }
  return response.data;
}