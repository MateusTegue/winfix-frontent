import { api } from "@/services/api";
import type {
  CreateUserPayload,
  UpdateUserPayload,
  UsersResponse,
} from "@/types/types";
import type { AuthUser } from "@soporte/types";

export async function getAllUsers(): Promise<AuthUser[]> {
  const { data: response } = await api.get<UsersResponse>("/api/v1/user");

  if (!Array.isArray(response.data)) {
    throw new Error(response.message || "La respuesta de usuarios no es válida.");
  }
  return response.data;
}

export async function getUserById(userId: string): Promise<AuthUser> {
  const { data: response } = await api.get<{ data: AuthUser; message?: string }>(`/api/v1/user/${userId}`);
  if (!response.data) {
    throw new Error(response.message || "No se encontró el usuario.");
  }
  return response.data;
}

export async function createUser(payload: CreateUserPayload): Promise<void> {
  await api.post("/api/v1/user", payload);
}

export async function editUser(userId: string, payload: UpdateUserPayload): Promise<void> {
  await api.put(`/api/v1/user/${userId}`, payload);
}

export async function deleteUser(userId: string): Promise<void> {
  await api.delete(`/api/v1/user/${userId}`);
}


export const userService = {
  getAll: getAllUsers,
  create: createUser,
  edit: editUser,
  delete: deleteUser,
};
