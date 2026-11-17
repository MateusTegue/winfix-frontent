import { api } from "@/services/api";
import type { CreateServicePayload, Service, ServicesResponse,} from "@/types/types";

export async function getAllServices(): Promise<Service[]> {
  const { data: response } = await api.get<ServicesResponse>("/api/v1/services");

  if (!Array.isArray(response.data)) {
    throw new Error(response.message || "La respuesta de servicios no es válida.");
  }
  return response.data;
}

export async function getServiceById(serviceId: string): Promise<Service> {
  const { data: response } = await api.get<{ data: Service; message?: string }>(`/api/v1/services/${serviceId}`);
  if (!response.data) {
    throw new Error(response.message || "No se encontró el servicio.");
  }
  return response.data;
}

export async function createService(payload: CreateServicePayload): Promise<void> {
  await api.post("/api/v1/services", payload);
}

export async function editService(serviceId: string, payload: CreateServicePayload): Promise<void> {
  await api.put(`/api/v1/services/${serviceId}`, payload);
}

export async function deleteService(serviceId: string): Promise<void> {
  await api.delete(`/api/v1/services/${serviceId}`);
}

export const servicesService = {
  getAll: getAllServices,
  getById: getServiceById,
  create: createService,
  edit: editService,
  delete: deleteService,
};
