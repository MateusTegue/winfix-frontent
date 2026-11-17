import {
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function ServiceAppointmentsTableHeader() {
  return (
    <TableHeader className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur-xs">
      <TableRow className="border-b border-slate-200/80 bg-slate-50/95 hover:bg-slate-50/95">
        <TableHead className="w-[14%] px-4 py-3.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Cliente
        </TableHead>
        <TableHead className="w-[14%] px-4 py-3.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Servicio
        </TableHead>
        <TableHead className="w-[22%] px-4 py-3.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Descripción
        </TableHead>
        <TableHead className="w-[17%] px-4 py-3.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Dirección
        </TableHead>
        <TableHead className="w-[14%] px-4 py-3.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Fecha
        </TableHead>
        <TableHead className="w-[9%] px-4 py-3.5 text-center text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Estado
        </TableHead>
        <TableHead className="w-[8%] px-4 py-3.5 text-center text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Acciones
        </TableHead>
      </TableRow>
    </TableHeader>
  );
}
