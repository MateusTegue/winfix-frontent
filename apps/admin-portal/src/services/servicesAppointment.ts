import { api } from "@/services/api";
import type { ServiceAppointment, ServiceAppointmentsResponse, } from "@/types/types";

// NO borrar estos comentarios
// app.register(createServiceAppointmentRouter, { prefix: '/service-appointment' })
// app.register(getAllServiceAppointmentPendingRouter, { prefix: '/service-appointment/pending' })
// app.register(getByIdServiceAppointmentRouter, { prefix: '/service-appointment' })
// app.register(getServiceAppointmenByUserRouter, { prefix: '/service-appointment/user' })
// app.register(updateServiceAppointmentStatusRouter, { prefix: '/service-appointment' })
// app.register(deleteServiceAppointmentRouter, { prefix: '/service-appointment' })
// app.register(getServiceAppointmentByDateRouter, { prefix: '/service-appointment/date' })

export async function createServiceAppointment(appointment: ServiceAppointment): Promise<ServiceAppointment> {
  const { data: response } = await api.post<ServiceAppointment>("/api/v1/service-appointment", appointment);
  if (!response) {
    throw new Error("La respuesta de la cita de servicio no es válida.");
  }
  return response;
}

export async function getAllServiceAppointments(): Promise<ServiceAppointment[]> {
  const { data: response } = await api.get<ServiceAppointmentsResponse>("/api/v1/service-appointment/pending");
  if (!Array.isArray(response.data)) {
    throw new Error(response.message || "La respuesta de citas de servicio no es válida.");
  }
  return response.data;
}

export async function getServiceAppointmentById(id: string): Promise<ServiceAppointment> {
  const { data: response } = await api.get<ServiceAppointment>(`/api/v1/service-appointment/${id}`);
  if (!response) {
    throw new Error("La respuesta de la cita de servicio no es válida.");
  }
  return response;
}

export async function getServiceAppointmentsByUser(userId: string): Promise<ServiceAppointment[]> {
  const { data: response } = await api.get<ServiceAppointmentsResponse>(`/api/v1/service-appointment/user/${userId}`);
  if (!Array.isArray(response.data)) {
    throw new Error(response.message || "La respuesta de citas de servicio del usuario no es válida.");
  }
  return response.data;
}

export async function updateServiceAppointmentStatus(id: string, status: string): Promise<ServiceAppointment> {
  const { data: response } = await api.put<ServiceAppointment>(`/api/v1/service-appointment/${id}`, { status });  
  if (!response) {
    throw new Error("La respuesta de la cita de servicio no es válida.");
  }
  return response;
}

export type UpdateServiceAppointmentPayload = {
  description: string;
  address: string;
  requestedDate: string;
  status: string;
  adminNotes: string | null;
};

export async function updateServiceAppointment(
  id: string,
  payload: UpdateServiceAppointmentPayload,
): Promise<ServiceAppointment> {
  const { data: response } = await api.put<{ data?: ServiceAppointment; message?: string }>(
    `/api/v1/service-appointment/${id}`,
    payload,
  );
  const appointment = response.data;
  if (!appointment) {
    throw new Error(response.message || "La respuesta de actualización de la cita no es válida.");
  }
  return appointment;
}

export async function getServiceAppointmentsByDate(date: string): Promise<ServiceAppointment[]> {
  const { data: response } = await api.get<ServiceAppointmentsResponse>(`/api/v1/service-appointment/date?date=${date}`);
  if (!Array.isArray(response.data)) {
    throw new Error(response.message || "La respuesta de citas de servicio por fecha no es válida.");
  }

  return response.data;
}


export async function deleteServiceAppointment(id: string): Promise<void> {
  await api.delete(`/api/v1/service-appointment/${id}`);
}




export const serviceAppointmentService = {
  getAll: getAllServiceAppointments,
  getById: getServiceAppointmentById,
  getByUser: getServiceAppointmentsByUser,
  create: createServiceAppointment,
  updateStatus: updateServiceAppointmentStatus,
  update: updateServiceAppointment,
  delete: deleteServiceAppointment,
  getByDate: getServiceAppointmentsByDate,
};