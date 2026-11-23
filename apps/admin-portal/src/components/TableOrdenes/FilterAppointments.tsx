import { CalendarDays, SlidersHorizontal, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Props = { services: string[]; service: string; date: string; onServiceChange: (value: string) => void; onDateChange: (value: string) => void };

export function FilterAppointments({ services, service, date, onServiceChange, onDateChange }: Props) {
  const options = [{ value: "__all__", label: "Todos los servicios" }, ...services.map(name => ({ value: name, label: name }))];
  return <details className="relative min-w-0 flex-1 @container">
    <summary aria-label="Filtrar solicitudes" className="flex h-9 cursor-pointer list-none items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-2 text-sm shadow-sm hover:bg-slate-50 [&::-webkit-details-marker]:hidden"><SlidersHorizontal className="size-4" /><span className="hidden @[120px]:inline">Filtrar{service || date ? " •" : ""}</span></summary>
    <div className="absolute right-0 z-30 mt-2 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
      <div className="border-b border-slate-100 px-4 py-3"><p className="text-sm font-semibold text-slate-900">Filtrar solicitudes</p><p className="mt-0.5 text-xs text-slate-500">Selecciona los criterios de búsqueda</p></div>
      <div className="space-y-4 p-4">
        <div className="space-y-1.5"><label id="filter-service-label" className="text-xs font-semibold text-slate-600">Servicio</label>
          <Select items={options} value={service || "__all__"} onValueChange={value => onServiceChange(value === "__all__" || value == null ? "" : value)}>
            <SelectTrigger aria-labelledby="filter-service-label" className="!h-10 w-full border-slate-200 bg-slate-50 px-3 text-slate-700 hover:border-blue-300 focus-visible:border-blue-500 focus-visible:ring-blue-100"><SelectValue /></SelectTrigger>
            <SelectContent alignItemWithTrigger={false} className="p-1">{options.map(option => <SelectItem key={option.value} value={option.value} className="rounded-md px-3 py-2 focus:bg-blue-50 focus:text-blue-700">{option.label}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5"><label htmlFor="filter-appointment-date" className="text-xs font-semibold text-slate-600">Fecha</label><div className="relative"><CalendarDays aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-blue-500" /><input id="filter-appointment-date" type="date" value={date} onChange={e => onDateChange(e.target.value)} className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm text-slate-700 outline-none transition-colors hover:border-blue-300 focus:border-blue-500 focus:ring-3 focus:ring-blue-100" /></div></div>
        {(service || date) && <button type="button" onClick={() => { onServiceChange(""); onDateChange(""); }} className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800"><X className="size-3.5" /> Limpiar filtros</button>}
      </div>
    </div>
  </details>;
}
