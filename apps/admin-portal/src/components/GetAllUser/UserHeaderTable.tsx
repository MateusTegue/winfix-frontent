import { cn } from "cn";
import {
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { UserHeaderTableProps } from "@/types/types";

export function UserHeaderTable({ className }: UserHeaderTableProps) {
  return (
    <TableHeader
      className={cn(
        "sticky top-0 z-10 bg-slate-50/95 backdrop-blur-xs",
        className,
      )}
    >
      <TableRow className="border-b border-slate-200/80 bg-slate-50/95 hover:bg-slate-50/95">
        <TableHead className="px-4 py-3.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Nombre
        </TableHead>
        <TableHead className="px-4 py-3.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Usuario
        </TableHead>
        <TableHead className="px-4 py-3.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Correo
        </TableHead>
        <TableHead className="px-4 py-3.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Teléfono
        </TableHead>
        <TableHead className="px-4 py-3.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Estado
        </TableHead>
        <TableHead className="px-4 py-3.5 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Rol
        </TableHead>
        <TableHead className="px-4 py-3.5 text-center text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Acciones
        </TableHead>
      </TableRow>
    </TableHeader>
  );
}
