"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { showToast } from "nextjs-toast-notify";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateServiceAppointment } from "@/services/servicesAppointment";
import type { ServiceAppointment } from "@/types/types";

type Props = {
  appointment: ServiceAppointment;
  onSuccess?: () => void;
  onCancel?: () => void;
};

const fieldClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-[#087BFF] focus:ring-2 focus:ring-[#087BFF]/15 disabled:bg-slate-100";

const statusOptions = [
  ["PENDING", "Pendiente"],
  ["APPROVED", "Aprobada"],
  ["IN_PROGRESS", "En progreso"],
  ["COMPLETED", "Completada"],
  ["CANCELLED", "Cancelada"],
] as const;
const statusItems = statusOptions.map(([value, label]) => ({ value, label }));

function getLocalDateTime(value: string) {
  const date = new Date(value);
  const pad = (part: number) => String(part).padStart(2, "0");
  return {
    date: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    time: `${pad(date.getHours())}:${pad(date.getMinutes())}`,
  };
}

export function EditServiceAppointmentForm({ appointment, onSuccess, onCancel }: Props) {
  const initialDateTime = getLocalDateTime(appointment.requestedDate);
  const [form, setForm] = useState({
    description: appointment.description,
    address: appointment.address,
    date: initialDateTime.date,
    time: initialDateTime.time,
    status: appointment.status,
    adminNotes: appointment.adminNotes ?? "",
  });
  const [saving, setSaving] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await updateServiceAppointment(appointment.id, {
        description: form.description,
        address: form.address,
        requestedDate: new Date(`${form.date}T${form.time}`).toISOString(),
        status: form.status,
        adminNotes: form.adminNotes.trim() || null,
      });
      showToast.success("¡Cita actualizada con éxito!", {
        duration: 4000,
        progress: false,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });
      setSubmitSuccess(true);
      window.setTimeout(() => onSuccess?.(), 600);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "No se pudo actualizar la cita.",
      );
    } finally {
      setSaving(false);
    }
  }

  if (submitSuccess) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 className="size-8 text-emerald-500" />
        </div>
        <p className="text-base font-semibold text-[#0F172A]">¡Cita actualizada!</p>
      </div>
    );
  }

  return (
    <form onSubmit={(event) => void submit(event)} className="flex flex-col gap-5">
      <label className="block space-y-1.5 text-sm font-medium text-slate-700">
        <span>Descripción</span>
        <textarea
          required
          minLength={10}
          maxLength={1000}
          value={form.description}
          onChange={(event) => update("description", event.target.value)}
          className={`${fieldClass} min-h-28`}
        />
      </label>
      <label className="block space-y-1.5 text-sm font-medium text-slate-700">
        <span>Dirección</span>
        <input
          required
          minLength={5}
          maxLength={255}
          value={form.address}
          onChange={(event) => update("address", event.target.value)}
          className={fieldClass}
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block space-y-1.5 text-sm font-medium text-slate-700">
          <span>Fecha</span>
          <input type="date" required value={form.date} onChange={(event) => update("date", event.target.value)} className={fieldClass} />
        </label>
        <label className="block space-y-1.5 text-sm font-medium text-slate-700">
          <span>Hora</span>
          <input type="time" required value={form.time} onChange={(event) => update("time", event.target.value)} className={fieldClass} />
        </label>
        <label className="block space-y-1.5 text-sm font-medium text-slate-700">
          <span>Estado</span>
          <Select
            items={statusItems}
            value={form.status}
            onValueChange={(value) => {
              if (value) update("status", value);
            }}
          >
            <SelectTrigger className={`${fieldClass} !h-10 !py-2`}>
              <SelectValue placeholder="Selecciona un estado" />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectGroup>
                {statusOptions.map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </label>
      </div>
      <label className="block space-y-1.5 text-sm font-medium text-slate-700">
        <span>Notas administrativas</span>
        <textarea
          maxLength={2000}
          value={form.adminNotes}
          onChange={(event) => update("adminNotes", event.target.value)}
          className={`${fieldClass} min-h-24`}
          placeholder="Notas internas para esta cita"
        />
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
        <Button type="button" variant="outline" onClick={onCancel} disabled={saving} className="h-9 rounded-sm px-4 text-xs">
          Cancelar
        </Button>
        <Button type="submit" disabled={saving} className="h-9 rounded-sm bg-[#087BFF] px-5 text-xs text-white hover:bg-[#0668D8]">
          {saving ? "Guardando..." : "Guardar cambios"}
        </Button>
      </div>
    </form>
  );
}
