"use client";

import { FormEvent, useState } from "react";
import { format } from "date-fns";
import { ChevronDownIcon, Loader2 } from "lucide-react";
import { showToast } from "nextjs-toast-notify";
import {
  createServiceAppointment,
} from "@/services/serviceAppointment";
import type {
  CreateServiceAppointmentFormProps,
  CreateServiceAppointmentPayload,
} from "@/types/types";
import { GerAllServices } from "@/components/GetAllServices/GerAllServices";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const emptyForm = {
  serviceId: "",
  description: "",
  address: "",
};

const appointmentTimes = Array.from({ length: 48 }, (_, index) => {
  const hour = String(Math.floor(index / 2)).padStart(2, "0");
  const minute = index % 2 === 0 ? "00" : "30";
  return `${hour}:${minute}`;
});

export function CreateServiceAppointmentForm({
  userId,
  onSuccess,
  onCancel,
}: CreateServiceAppointmentFormProps) {
  const [form, setForm] = useState(emptyForm);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [appointmentTime, setAppointmentTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!selectedDate || !appointmentTime) {
      setError("Selecciona la fecha y hora de la cita.");
      return;
    }

    const [hours, minutes] = appointmentTime.split(":").map(Number);
    const requestedDate = new Date(selectedDate);
    requestedDate.setHours(hours, minutes, 0, 0);
    const payload: CreateServiceAppointmentPayload = {
      ...form,
      userId,
      requestedDate: requestedDate.toISOString(),
    };

    setIsSubmitting(true);
    try {
      const appointment = await createServiceAppointment(payload);
      showToast.success("¡Cita creada con éxito!", {
        duration: 4000,
        progress: false,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });
      onSuccess(appointment);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "No fue posible crear la cita.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <GerAllServices
        value={form.serviceId}
        onChange={(serviceId) =>
          setForm((current) => ({ ...current, serviceId }))
        }
      />
      <label className="block space-y-1.5 text-sm font-medium text-slate-700">
        <span>Descripción</span>
        <textarea
          required
          minLength={10}
          maxLength={1000}
          value={form.description}
          onChange={(event) =>
            setForm((current) => ({
              ...current,
              description: event.target.value,
            }))
          }
          className="min-h-28 w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-[#087BFF]"
          placeholder="Describe el servicio que necesitas"
        />
      </label>
      <label className="block space-y-1.5 text-sm font-medium text-slate-700">
        <span>Dirección</span>
        <input
          required
          minLength={5}
          maxLength={255}
          value={form.address}
          onChange={(event) =>
            setForm((current) => ({ ...current, address: event.target.value }))
          }
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-normal outline-none focus:border-[#087BFF]"
          placeholder="Dirección donde se realizará el servicio"
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-sm font-medium text-slate-700">
          <span>Fecha</span>
          <Popover>
            <PopoverTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  className="h-10 w-full !justify-start px-3 text-left font-normal"
                />
              }
            >
              {selectedDate ? (
                format(selectedDate, "PPP")
              ) : (
                <span className="text-slate-400">Selecciona una fecha</span>
              )}
              <ChevronDownIcon className="ml-auto size-4" />
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                defaultMonth={selectedDate}
              />
            </PopoverContent>
          </Popover>
        </label>
        <label className="block space-y-1.5 text-sm font-medium text-slate-700">
          <span>Hora</span>
          <Select
            value={appointmentTime}
            onValueChange={(time) => {
              if (time) setAppointmentTime(time);
            }}
            required
          >
            <SelectTrigger className="h-10 w-full">
              <SelectValue placeholder="Selecciona una hora" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Horas disponibles</SelectLabel>
                {appointmentTimes.map((time) => (
                  <SelectItem key={time} value={time}>
                    {time}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </label>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
          className="h-9 rounded-sm px-4 text-xs"
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-9 rounded-sm bg-[#087BFF] px-5 text-xs text-white hover:bg-[#0668D8]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-3.5 animate-spin" />
              Enviando...
            </>
          ) : (
            "Solicitar cita"
          )}
        </Button>
      </div>
    </form>
  );
}
