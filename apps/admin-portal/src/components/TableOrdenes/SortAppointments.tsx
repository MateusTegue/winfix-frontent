import { ArrowUpDown } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export type AppointmentSort = "date-asc" | "date-desc" | "client" | "service";
const options = [
  { value: "date-asc", label: "Fecha más próxima" },
  { value: "date-desc", label: "Fecha más lejana" },
  { value: "client", label: "Cliente (A–Z)" },
  { value: "service", label: "Servicio (A–Z)" },
];

export function SortAppointments({ value, onChange }: { value: AppointmentSort; onChange: (value: AppointmentSort) => void }) {
  return <details className="relative min-w-0 flex-1 @container">
    <summary aria-label="Ordenar solicitudes" className="flex h-9 cursor-pointer list-none items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-2 text-sm shadow-sm hover:bg-slate-50 [&::-webkit-details-marker]:hidden"><ArrowUpDown className="size-4" /><span className="hidden @[120px]:inline">Ordenar</span></summary>
    <div className="absolute right-0 z-30 mt-2 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
      <div className="border-b border-slate-100 px-4 py-3"><p className="text-sm font-semibold text-slate-900">Ordenar solicitudes</p><p className="mt-0.5 text-xs text-slate-500">Elige cómo organizar los resultados</p></div>
      <div className="space-y-1.5 p-4"><label id="appointment-sort-label" className="text-xs font-semibold text-slate-600">Ordenar por</label>
        <Select items={options} value={value} onValueChange={selected => { if (selected) onChange(selected as AppointmentSort); }}>
          <SelectTrigger aria-labelledby="appointment-sort-label" className="!h-10 w-full border-slate-200 bg-slate-50 px-3 text-slate-700 hover:border-blue-300 focus-visible:border-blue-500 focus-visible:ring-blue-100"><SelectValue /></SelectTrigger>
          <SelectContent alignItemWithTrigger={false} className="p-1">{options.map(option => <SelectItem key={option.value} value={option.value} className="rounded-md px-3 py-2 focus:bg-blue-50 focus:text-blue-700">{option.label}</SelectItem>)}</SelectContent>
        </Select>
      </div>
    </div>
  </details>;
}
