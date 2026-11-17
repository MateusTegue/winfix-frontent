
import { CalendarDays, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceAppointmentActions } from "@/components/ServiceAppointmentActions/ServiceAppointmentActions";
import type { GetAllAppointmentHistoryProps } from "@/types/types";
import { formatStatus } from "@/lib/utils";

export function GetAllAppointmentHistory({
  onCreate,
  appointments,
  isLoading,
  error,
}: GetAllAppointmentHistoryProps) {
  return (
    <div className="flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
      <div className="flex shrink-0 flex-col gap-3 border-b border-slate-200/80 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#087BFF]">
            <CalendarDays className="size-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-[#0F172A] sm:text-base">
                Historial de solicitudes
              </h2>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {appointments.length}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Consulta y administra tus solicitudes de servicio
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            onClick={onCreate}
            className="h-9 shrink-0 cursor-pointer rounded-sm bg-[#087BFF] px-4 text-xs text-white hover:bg-[#0668D8]"
          >
            <Plus className="size-3.5" />
            Solicitar cita
          </Button>
        </div>
      </div>

      <div className="relative min-h-0 flex-1 overflow-auto">
        <table className="w-full caption-bottom text-sm">
          <thead className="sticky top-0 z-10 bg-slate-50/95">
            <tr className="border-b border-slate-200/80">
              {["Servicio", "Descripción", "Dirección", "Fecha", "Estado", "Acciones"].map(
                (heading) => (
                  <th
                    key={heading}
                    className={`px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-600 ${
                      heading === "Acciones" ? "text-center" : "text-left"
                    }`}
                  >
                    {heading}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={6} className="h-44 px-4 text-center text-sm text-slate-500">
                  Cargando tus solicitudes...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={6} className="h-44 px-4 text-center text-sm text-red-600">
                  {error}
                </td>
              </tr>
            ) : appointments.length === 0 ? (
              <tr>
              <td colSpan={6} className="h-44 px-4 text-center">
                <div className="flex flex-col items-center justify-center py-6">
                  <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-slate-100">
                    <CalendarDays className="size-6 text-slate-400" />
                  </div>
                  <p className="text-sm font-semibold text-slate-800">
                    Aún no tienes solicitudes
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Tus citas aparecerán aquí después de solicitarlas.
                  </p>
                </div>
              </td>
              </tr>
            ) : (
              appointments.map((appointment) => (
                <tr key={appointment.id} className="border-b border-slate-100">
                  <td className="px-4 py-3 text-slate-700">
                    {appointment.service?.name || "Servicio"}
                  </td>
                  <td className="max-w-sm px-4 py-3 text-slate-600">
                    <span className="block truncate" title={appointment.description}>
                      {appointment.description}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{appointment.address}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {new Date(appointment.requestedDate).toLocaleString("es-CO")}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{formatStatus(appointment.status)}</td>
                  <td className="px-4 py-3 text-center">
                    <ServiceAppointmentActions appointmentId={appointment.id} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="flex shrink-0 items-center justify-between border-t border-slate-200/80 bg-slate-50/75 px-4 py-3 text-xs font-medium text-slate-500">
        <span>Mostrando {appointments.length} de {appointments.length} solicitudes</span>
      </div>
    </div>
  );
}
