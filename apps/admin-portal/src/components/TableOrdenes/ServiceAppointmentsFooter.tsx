import type { ServiceAppointmentsFooterProps } from "@/types/types";

export function ServiceAppointmentsFooter({
  appointmentCount,
  isLoading,
  error,
}: ServiceAppointmentsFooterProps) {
  return (
    <div className="flex shrink-0 items-center border-t border-slate-200/80 bg-slate-50/75 px-4 py-3 text-xs font-medium text-slate-500">
      {!isLoading && !error && (
        <span>
          Total: {appointmentCount}{" "}
          {appointmentCount === 1
            ? "solicitud pendiente"
            : "solicitudes pendientes"}
        </span>
      )}
    </div>
  );
}
