"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getAllServiceAppointments } from "@/services/servicesAppointment";
import type { ServiceAppointment } from "@/types/types";
import type { AppointmentSort } from "./SortAppointments";

function useAppointmentsState() {
  const [appointments, setAppointments] = useState<ServiceAppointment[]>([]);
  const [query, setQuery] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [sort, setSort] = useState<AppointmentSort>("date-asc");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  const loadAppointments = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setAppointments(await getAllServiceAppointments());
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "No fue posible cargar las solicitudes.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    async function loadInitialAppointments() {
      await loadAppointments();
    }

    void loadInitialAppointments();
  }, [loadAppointments]);

  const services = useMemo(() => [...new Set(appointments.map(a => a.service?.name).filter((name): name is string => !!name))].sort((a, b) => a.localeCompare(b, "es")), [appointments]);
  const visibleAppointments = useMemo(() => {
    const search = query.trim().toLocaleLowerCase("es");
    return appointments.filter(a => {
      const localDate = new Date(a.requestedDate);
      const dateKey = `${localDate.getFullYear()}-${String(localDate.getMonth() + 1).padStart(2, "0")}-${String(localDate.getDate()).padStart(2, "0")}`;
      return (!service || a.service?.name === service) && (!date || dateKey === date) && (!search || [a.id, a.description, a.address, a.service?.name, a.user?.firstName, a.user?.firstMiddleName, a.user?.username, a.user?.email, [a.user?.firstName, a.user?.firstMiddleName].filter(Boolean).join(" ")].some(value => value?.toLocaleLowerCase("es").includes(search)));
    }).sort((a, b) => {
      if (sort === "date-asc" || sort === "date-desc") return (new Date(a.requestedDate).getTime() - new Date(b.requestedDate).getTime()) * (sort === "date-asc" ? 1 : -1);
      const text = (item: ServiceAppointment) => sort === "service" ? item.service?.name ?? "" : [item.user?.firstName, item.user?.firstMiddleName].filter(Boolean).join(" ") || item.user?.username || "";
      return text(a).localeCompare(text(b), "es");
    });
  }, [appointments, query, service, date, sort]);

  return { query, setQuery, service, setService, date, setDate, sort, setSort, isLoading, error, loadAppointments, services, visibleAppointments };
}
type AppointmentsState = ReturnType<typeof useAppointmentsState>;
const AppointmentsContext = createContext<AppointmentsState | null>(null);
export function AppointmentsProvider({ children }: { children: ReactNode }) {
  const state = useAppointmentsState();
  return <AppointmentsContext.Provider value={state}>{children}</AppointmentsContext.Provider>;
}
export function useAppointments() {
  const state = useContext(AppointmentsContext);
  if (!state) throw new Error("AppointmentsProvider is required");
  return state;
}