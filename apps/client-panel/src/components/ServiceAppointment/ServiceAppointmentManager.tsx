"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { getAuthUserSnapshot } from "@soporte/auth";
import { GetAllAppointmentHistory } from "@/components/ServiceAppoinmentHistory/ServiceAppoinmentHistory";
import { ServiceAppointmentModal } from "./ServiceAppointmentModal";
import {
  getServiceAppointmentsByUser,
} from "@/services/serviceAppointment";
import type { ServiceAppointment } from "@/types/types";

export function ServiceAppointmentManager() {
  const storedUser = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      return () => window.removeEventListener("storage", onStoreChange);
    },
    getAuthUserSnapshot,
    () => null,
  );
  const userId = useMemo(() => {
    if (!storedUser) return null;
    try {
      return JSON.parse(storedUser).id as string;
    } catch {
      return null;
    }
  }, [storedUser]);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [appointments, setAppointments] = useState<ServiceAppointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAppointments = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setAppointments(await getServiceAppointmentsByUser());
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "No fue posible cargar las citas.",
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

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col">
      <GetAllAppointmentHistory
        onCreate={() => setIsCreateOpen(true)}
        appointments={appointments}
        isLoading={isLoading}
        error={error}
      />
      {isCreateOpen && userId && (
        <ServiceAppointmentModal
          userId={userId}
          onSuccess={() => {
            setIsCreateOpen(false);
            void loadAppointments();
          }}
          onClose={() => setIsCreateOpen(false)}
        />
      )}
    </div>
  );
}
