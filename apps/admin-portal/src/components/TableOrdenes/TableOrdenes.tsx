"use client";

import { useState } from "react";
import { useAppointments } from "./AppointmentsContext";

import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";

import type { ServiceAppointment } from "@/types/types";
import { Pencil, X } from "lucide-react";
import { EditServiceAppointmentForm } from "@/components/EditServiceAppointmentForm/EditServiceAppointmentForm";
import { ServiceAppointmentsFooter } from "./ServiceAppointmentsFooter";
import { ServiceAppointmentsHeader } from "./ServiceAppointmentsHeader";
import { ServiceAppointmentsTable } from "./ServiceAppointmentsTable";
import { ServiceAppointmentsTableHeader } from "./ServiceAppointmentsTableHeader";

export const TableOrdenes = () => {
  const { visibleAppointments, isLoading, error, loadAppointments } = useAppointments();
  const [editingAppointment, setEditingAppointment] = useState<ServiceAppointment | null>(null);

  return (
    <>

    <Card className="min-h-0 flex-1 overflow-hidden rounded-xl border border-slate-200/80 bg-white py-0 shadow-sm">
      <ServiceAppointmentsHeader
        appointmentCount={visibleAppointments.length}
        isLoading={isLoading}
        error={error}
      />
      <div className="relative min-h-0 flex-1 overflow-auto">
        <Table className="min-w-[1100px] table-fixed">
          <ServiceAppointmentsTableHeader />
          <ServiceAppointmentsTable
            appointments={visibleAppointments}
            isLoading={isLoading}
            error={error}
            onEdit={setEditingAppointment}
          />
        </Table>
      </div>
      <ServiceAppointmentsFooter
        appointmentCount={visibleAppointments.length}
        isLoading={isLoading}
        error={error}
      />
      {editingAppointment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Editar cita"
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <div className="relative w-full max-w-2xl rounded-sm border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-sm bg-blue-50 text-[#087BFF]">
                  <Pencil className="size-4" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[#0F172A]">Editar cita</h2>
                  <p className="text-xs text-slate-500">Actualiza la información de la solicitud</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingAppointment(null)}
                aria-label="Cerrar"
                className="flex size-8 items-center justify-center rounded-sm text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-y-auto px-6 py-5">
              <EditServiceAppointmentForm
                appointment={editingAppointment}
                onSuccess={() => {
                  setEditingAppointment(null);
                  void loadAppointments();
                }}
                onCancel={() => setEditingAppointment(null)}
              />
            </div>
          </div>
        </div>
      )}
    </Card>
    </>
  );
};
