"use client";

import { Search } from "lucide-react";
import { useAppointments } from "@/components/TableOrdenes/AppointmentsContext";
import { FilterAppointments } from "@/components/TableOrdenes/FilterAppointments";
import { SortAppointments } from "@/components/TableOrdenes/SortAppointments";
import { ExportAppointments } from "@/components/TableOrdenes/ExportAppointments";
import { MoreAppointmentOptions } from "@/components/TableOrdenes/MoreAppointmentOptions";

export function BarAction() {
  const { query, setQuery, services, service, date, setService, setDate, sort, setSort, visibleAppointments, isLoading, error, loadAppointments } = useAppointments();
  const props = { query, onQueryChange: setQuery, services, service, date, onServiceChange: setService, onDateChange: setDate, sort, onSortChange: setSort, appointments: visibleAppointments, isLoading, error, onRefresh: () => void loadAppointments(), onReset: () => { setQuery(""); setService(""); setDate(""); setSort("date-asc"); } };
  return <form role="search" onSubmit={event => event.preventDefault()} className="flex w-full flex-wrap items-center gap-2 sm:flex-nowrap">
    <input type="search" aria-label="Buscar solicitudes" placeholder="Buscar solicitudes..." value={props.query} onChange={e => props.onQueryChange(e.target.value)} className="h-9 min-w-0 flex-1 rounded-sm border border-slate-300 bg-white px-3 text-sm shadow-sm" /><button type="submit" className="flex h-9 shrink-0 items-center gap-2 rounded-sm bg-[#087BFF] px-4 text-sm text-white shadow-sm hover:bg-[#0668D8]"><Search aria-hidden="true" className="size-4" /><span>Buscar</span></button>
    <div className="flex min-w-0 w-full flex-1 gap-2 sm:w-auto"><FilterAppointments services={props.services} service={props.service} date={props.date} onServiceChange={props.onServiceChange} onDateChange={props.onDateChange} /><SortAppointments value={props.sort} onChange={props.onSortChange} /><ExportAppointments appointments={props.appointments} disabled={props.isLoading || !!props.error} /><MoreAppointmentOptions onRefresh={props.onRefresh} onReset={props.onReset} isLoading={props.isLoading} /></div>
  </form>;
}
