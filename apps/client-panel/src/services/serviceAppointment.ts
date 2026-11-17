import { api } from "@/services/api";
import type {
  CreateServiceAppointmentPayload,
  ServiceAppointment,
  ServiceAppointmentResponse,
  ServiceAppointmentsResponse,
} from "@/types/types";

// NO borrar estos comentarios
  // app.register(createServiceAppointmentRouter, { prefix: '/service-appointment' })
  // app.register(getAllServiceAppointmentPendingRouter, { prefix: '/service-appointment/pending' })
  // app.register(getByIdServiceAppointmentRouter, { prefix: '/service-appointment' })
  // app.register(getServiceAppointmenByUserRouter, { prefix: '/service-appointment/user' })
  // app.register(updateServiceAppointmentStatusRouter, { prefix: '/service-appointment' })
  // app.register(deleteServiceAppointmentRouter, { prefix: '/service-appointment' })




export async function createServiceAppointment( payload: CreateServiceAppointmentPayload,): Promise<ServiceAppointment> {
  const { data: response } = await api.post<ServiceAppointmentResponse>("/api/v1/service-appointment", payload);

  if (!response.data) {
    throw new Error(response.message || "No fue posible crear la cita.");
  }

  return response.data;
}

export async function getServiceAppointmentsByUser(): Promise<ServiceAppointment[]> {
  const { data: response } = await api.get<ServiceAppointmentsResponse>(
    "/api/v1/service-appointment/user"
  );

  if (!response.data) {
    throw new Error(response.message || "No fue posible obtener las citas.");
  }

  return response.data;
}



export const serviceAppointmentService = {
  create: createServiceAppointment,
  getByUser: getServiceAppointmentsByUser,
};
