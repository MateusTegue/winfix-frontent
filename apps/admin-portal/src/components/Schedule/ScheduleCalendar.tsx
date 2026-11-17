"use client";

import { useEffect, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { getServiceAppointmentsByDate } from "@/services/servicesAppointment";
import type { ServiceAppointment } from "@/types/types";
import { formatStatus } from "@/lib/utils";

const statusClass: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-700",
  APPROVED: "bg-blue-50 text-blue-700",
  IN_PROGRESS: "bg-blue-50 text-blue-700",
  COMPLETED: "bg-emerald-50 text-emerald-700",
  CANCELLED: "bg-red-50 text-red-700",
};

function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getClientName(appointment: ServiceAppointment) {
  return (
    [appointment.user?.firstName, appointment.user?.firstMiddleName]
      .filter(Boolean)
      .join(" ") ||
    appointment.user?.username ||
    "Cliente"
  );
}

export function ScheduleCalendar() {
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [selectedAppointments, setSelectedAppointments] = useState<ServiceAppointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    async function loadAppointments() {
      setIsLoading(true);
      setError(null);
      try {
        const appointments = await getServiceAppointmentsByDate(formatDate(selectedDate));
        if (isCurrent) setSelectedAppointments(appointments);
      } catch (requestError) {
        if (isCurrent) {
          setSelectedAppointments([]);
          setError(
            requestError instanceof Error
              ? requestError.message
              : "No fue posible cargar las solicitudes.",
          );
        }
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    }

    void loadAppointments();
    return () => {
      isCurrent = false;
    };
  }, [selectedDate]);

  return (
    <div className="grid min-h-0 flex-1 gap-4 overflow-hidden lg:grid-cols-[minmax(0,1.6fr)_minmax(280px,0.7fr)]">
      <section className="min-h-0 overflow-hidden rounded-none border border-slate-200/80 bg-white shadow-sm">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={(date) => {
            if (date) setSelectedDate(date);
          }}
          className="rounded-none"
        />
        <div className="border-t border-slate-100 px-5 py-4">
          <p className="text-xs font-medium text-slate-500">Solicitudes registradas</p>
          <p className="mt-1 text-2xl font-semibold text-[#0F172A]">
            {isLoading ? "—" : selectedAppointments.length}
          </p>
        </div>
      </section>

      <section className="min-h-0 overflow-hidden rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
        <div className="mb-5">
          <p className="text-xs font-medium uppercase tracking-wide text-[#087BFF]">Agenda</p>
          <h1 className="mt-1 text-lg font-semibold text-[#0F172A]">
            Solicitudes del {selectedDate.toLocaleDateString("es-CO", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </h1>
        </div>

        {isLoading ? (
          <div className="flex min-h-48 items-center justify-center rounded-lg border border-dashed border-slate-200 text-sm text-slate-400">
            Cargando solicitudes...
          </div>
        ) : error ? (
          <div className="flex min-h-48 items-center justify-center rounded-lg border border-dashed border-red-200 text-center text-sm text-red-600">
            {error}
          </div>
        ) : selectedAppointments.length === 0 ? (
          <div className="flex min-h-48 items-center justify-center rounded-lg border border-dashed border-slate-200 text-sm text-slate-400">
            No hay solicitudes para esta fecha.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {selectedAppointments.map((appointment) => (
              <article key={appointment.id} className="rounded-lg border border-slate-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {appointment.service?.name ?? "Servicio"}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{getClientName(appointment)}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${statusClass[appointment.status] ?? "bg-slate-100 text-slate-600"}`}>
                    {formatStatus(appointment.status)}
                  </span>
                </div>
                <p className="mt-3 text-xs font-medium text-slate-500">
                  {new Date(appointment.requestedDate).toLocaleTimeString("es-CO", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}{" "}
                  · {appointment.id}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
