import { api } from "@/services/api";
import type { Role, RolesResponse } from "@/types/types";


export async function getAllRoles(): Promise<Role[]> {
  try {
    const { data: result } = await api.get<RolesResponse>("/api/v1/role");
    return Array.isArray(result.data) ? result.data : [];
  } catch (error) {
    console.error("Error al obtener los roles:", error);
    throw error;
  }
}

export const roleService = {
  getAll: getAllRoles,
};
