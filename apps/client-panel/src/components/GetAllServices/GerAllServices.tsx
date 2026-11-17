"use client";

import { useEffect, useState } from "react";
import { getAllServices } from "@/services/services";
import type { GerAllServicesProps, Service } from "@/types/types";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue, } from "@/components/ui/select";

export function GerAllServices({ value, onChange }: GerAllServicesProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadServices() {
      try {
        const result = await getAllServices();
        if (isMounted) {
          setServices(result);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "No fue posible cargar los servicios.",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadServices();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-slate-700">Servicio</span>
      <Select
        items={services.map((service) => ({
          label: service.name,
          value: service.id,
        }))}
        value={value}
        onValueChange={(serviceId) => {
          if (serviceId) onChange(serviceId);
        }}
        disabled={isLoading || Boolean(error)}
      >
        <SelectTrigger className="w-full">
          <SelectValue
            placeholder={
              isLoading ? "Cargando servicios..." : "Selecciona un servicio"
            }
          />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          <SelectGroup>
            <SelectLabel>Servicios disponibles</SelectLabel>
            {services.map((service) => (
              <SelectItem key={service.id} value={service.id}>
                {service.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      {error && <span className="text-sm text-red-600">{error}</span>}
    </label>
  );
}