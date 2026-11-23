import { Download } from "lucide-react";
import type { ServiceAppointment } from "@/types/types";
import { formatStatus } from "@/lib/utils";

function cell(value: unknown) {
  const text = String(value ?? "");
  const safe = /^[\s\u0000-\u001f]*[=+@\-]/.test(text) ? `'${text}` : text;
  return `"${safe.replaceAll('"', '""')}"`;
}
export function ExportAppointments({ appointments, disabled }: { appointments: ServiceAppointment[]; disabled: boolean }) {
  function download() {
    const rows = [["Cliente", "Correo", "Servicio", "Descripción", "Dirección", "Fecha y hora", "Estado", "Identificador"], ...appointments.map(a => [[a.user?.firstName, a.user?.firstMiddleName].filter(Boolean).join(" ") || a.user?.username || "", a.user?.email, a.service?.name, a.description, a.address, new Date(a.requestedDate).toLocaleString("es-CO"), formatStatus(a.status), a.id])];
    const blob = new Blob(["\uFEFF", rows.map(row => row.map(cell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a"); link.href = url; link.download = "solicitudes.csv"; link.click(); URL.revokeObjectURL(url);
  }
  return <button type="button" aria-label="Exportar solicitudes visibles" disabled={disabled || appointments.length === 0} onClick={download} className="@container flex h-9 min-w-0 flex-1 items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-2 text-sm shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"><Download className="size-4" /><span className="hidden @[120px]:inline">Exportar</span></button>;
}
