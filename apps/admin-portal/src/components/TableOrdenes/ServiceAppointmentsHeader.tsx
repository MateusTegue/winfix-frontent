import { ClipboardList } from "lucide-react";
import type { ServiceAppointmentsHeaderProps } from "@/types/types";

export function ServiceAppointmentsHeader({
  appointmentCount,
  isLoading,
  error,
}: ServiceAppointmentsHeaderProps) {
  return (
    <div className="flex shrink-0 items-center justify-between border-b border-slate-200/80 p-4">
      <div className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#087BFF]">
          <ClipboardList className="size-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-[#0F172A] sm:text-base">
              Solicitudes de servicio
            </h2>
            {!isLoading && !error && (
              <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {appointmentCount}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500">
            Consulta y gestiona las solicitudes pendientes
          </p>
        </div>
      </div>
    </div>
  );
}
