"use client";

import { X, Plus } from "lucide-react";
import type { ServiceAppointmentModalProps } from "@/types/types";
import { CreateServiceAppointmentForm } from "./CreateServiceAppointmentForm";

export function ServiceAppointmentModal({
  userId,
  onSuccess,
  onClose,
}: ServiceAppointmentModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Solicitar cita de servicio"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-sm sm:items-center sm:p-6"
    >
      <div className="relative w-full max-w-xl rounded-sm border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-sm bg-blue-50 text-[#087BFF]">
              <Plus className="size-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#0F172A]">
                Solicitar cita
              </h2>
              <p className="text-xs text-slate-500">
                Completa la información del servicio
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex size-8 items-center justify-center rounded-sm text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto px-6 py-5">
          <CreateServiceAppointmentForm
            userId={userId}
            onSuccess={onSuccess}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  );
}
