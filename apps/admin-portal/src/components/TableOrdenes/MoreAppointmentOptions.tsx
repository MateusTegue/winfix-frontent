import { MoreHorizontal } from "lucide-react";
export function MoreAppointmentOptions({ onRefresh, onReset, isLoading }: { onRefresh: () => void; onReset: () => void; isLoading: boolean }) {
  return <details className="relative min-w-0 flex-1 @container">
    <summary aria-label="Más opciones de solicitudes" className="flex h-9 cursor-pointer list-none items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-2 text-sm shadow-sm hover:bg-slate-50 [&::-webkit-details-marker]:hidden"><MoreHorizontal className="size-4" /><span className="hidden @[120px]:inline">Más opciones</span></summary>
    <div className="absolute right-0 z-30 mt-2 w-48 rounded-lg border border-slate-200 bg-white p-1 shadow-lg"><button type="button" disabled={isLoading} onClick={onRefresh} className="w-full rounded px-3 py-2 text-left text-sm hover:bg-slate-50 disabled:opacity-50">Recargar solicitudes</button><button type="button" onClick={onReset} className="w-full rounded px-3 py-2 text-left text-sm hover:bg-slate-50">Limpiar criterios</button></div>
  </details>;
}
