import { CalendarDays } from "lucide-react";
import {
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import type {
  ServiceAppointment,
  ServiceAppointmentsTableProps,
} from "@/types/types";
import { ServiceAppointmentActions } from "./ServiceAppointmentActions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatStatus } from "@/lib/utils";

function getClientName(appointment: ServiceAppointment) {
  const user = appointment.user;
  return (
    [user?.firstName, user?.firstMiddleName].filter(Boolean).join(" ") ||
    user?.username ||
    "Cliente"
  );
}

function getClientInitial(appointment: ServiceAppointment) {
  const firstName = appointment.user?.firstName?.trim();
  return firstName?.charAt(0).toUpperCase() || "C";
}

function formatRequestedDate(value: string) {
  return new Date(value).toLocaleString("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function ServiceAppointmentsTable({
  appointments,
  isLoading,
  error,
  onEdit,
}: ServiceAppointmentsTableProps) {
  if (isLoading) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={7} className="h-44 text-center text-sm text-slate-500">
            Cargando solicitudes...
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  if (error) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={7} className="h-44 text-center text-sm text-red-600">
            {error}
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  if (appointments.length === 0) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={7} className="h-44 text-center">
            <div className="flex flex-col items-center justify-center py-6">
              <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-slate-100">
                <CalendarDays className="size-6 text-slate-400" />
              </div>
              <p className="text-sm font-semibold text-slate-800">
                No hay solicitudes para mostrar
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Prueba ajustando los criterios de búsqueda o filtro.
              </p>
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  return (
    <TableBody>
      {appointments.map((appointment) => (
        <TableRow
          key={appointment.id}
          className="group border-b border-slate-100 transition-colors hover:bg-blue-50/30"
        >
          <TableCell className="w-[14%] px-4 py-3.5 text-left align-middle">
            <div className="flex items-center gap-3">
              <Avatar size="lg" className="bg-blue-50 text-blue-600">
                {appointment.user?.imageUrl && (
                  <AvatarImage
                    src={appointment.user.imageUrl}
                    alt={`Foto de ${getClientName(appointment)}`}
                  />
                )}
                <AvatarFallback className="border border-blue-200 bg-blue-50 text-xs font-semibold text-blue-600">
                  {getClientInitial(appointment)}
                </AvatarFallback>
              </Avatar>
              <span className="font-semibold text-slate-900 group-hover:text-blue-600">
                {getClientName(appointment)}
              </span>
            </div>
          </TableCell>
          <TableCell className="px-4 py-3.5 font-medium text-slate-700">
            {appointment.service?.name || "Servicio"}
          </TableCell>
          <TableCell className="max-w-sm px-4 py-3.5">
            <span
              className="block truncate text-sm text-slate-600"
              title={appointment.description}
            >
              {appointment.description}
            </span>
          </TableCell>
          <TableCell className="px-4 py-3.5 text-sm text-slate-600">
            {appointment.address}
          </TableCell>
          <TableCell className="px-4 py-3.5 text-sm text-slate-600">
            {formatRequestedDate(appointment.requestedDate)}
          </TableCell>
          <TableCell className="px-4 py-3.5 text-center align-middle">
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/60 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                <span className="size-1.5 rounded-full bg-amber-500" />
                {formatStatus(appointment.status)}
              </span>
            </div>
          </TableCell>
          <TableCell className="px-4 py-3.5 text-center">
            <ServiceAppointmentActions appointment={appointment} onEdit={onEdit} />
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
}
