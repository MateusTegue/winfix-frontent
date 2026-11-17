"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Layers3, Pencil, Plus, RotateCw, Search, X } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CreateServiceForm } from "@/components/CreateServiceForm/CreateServiceForm";
import { EditServiceForm } from "@/components/EditServiceForm/EditServiceForm";
import { DeleteServiceDialog } from "@/components/DeleteServiceDialog/DeleteServiceDialog";
import { ServiceItemsTable } from "@/components/GetAllServices/ServiceItemsTable";
import { getAllServices } from "@/services/services";
import type { Service } from "@/types/types";

export function GetAllServices({ className }: { className?: string }) {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [deletingService, setDeletingService] = useState<Service | null>(null);

  useEffect(() => {
    document.body.style.overflow =
      isCreateOpen || editingService || deletingService ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isCreateOpen, editingService, deletingService]);

  const loadServices = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setServices(await getAllServices());
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "No fue posible cargar los servicios.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { void loadServices(); }, [loadServices]);

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return services;
    return services.filter((service) =>
      [service.name, service.slug, service.description, service.category, service.status]
        .some((value) => value?.toLowerCase().includes(query)),
    );
  }, [services, searchQuery]);

  return <div className={cn("flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm", className)}>
    <div className="flex shrink-0 flex-col gap-3 border-b border-slate-200/80 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#087BFF]"><Layers3 className="size-5" /></div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-[#0F172A] sm:text-base">Catálogo de servicios</h2>
            {!isLoading && !error && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">{services.length}</span>}
          </div>
          <p className="text-xs text-slate-500">Consulta y administra los servicios disponibles</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <Input value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Buscar servicios..." aria-label="Buscar servicios"
            className="h-9 min-w-0 rounded-sm border border-[#CBD5E1] bg-white pl-9 pr-8 text-sm shadow-sm" />
          {searchQuery && <button type="button" onClick={() => setSearchQuery("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600" aria-label="Limpiar búsqueda"><X className="size-3.5" /></button>}
        </div>
        <Button type="button" variant="outline" size="icon" onClick={() => void loadServices()} disabled={isLoading}
          title="Recargar servicios" className="size-9 shrink-0 rounded-lg border-slate-200 text-slate-600 hover:text-[#087BFF]">
          <RotateCw className={cn("size-4", isLoading && "animate-spin")} />
        </Button>
        <Button type="button" onClick={() => setIsCreateOpen(true)}
          className="h-9 shrink-0 cursor-pointer rounded-sm bg-[#087BFF] px-4 text-xs text-white hover:bg-[#0668D8]">
          <Plus className="size-3.5" /> Crear servicio
        </Button>
      </div>
    </div>

    <div className="relative min-h-0 flex-1 overflow-auto">
      <Table>
        <TableHeader className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur-xs">
          <TableRow className="border-b border-slate-200/80 bg-slate-50/95 hover:bg-slate-50/95">
            {["Servicio", "Descripción", "Categoría", "Precio", "Estado", "Acciones"].map((heading) =>
              <TableHead key={heading} className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-600">{heading}</TableHead>)}
          </TableRow>
        </TableHeader>
        <ServiceItemsTable
          services={filteredServices}
          isLoading={isLoading}
          error={error}
          onEdit={(service) => setEditingService(service)}
          onDelete={(service) => setDeletingService(service)}
        />
      </Table>
    </div>

    <div className="flex shrink-0 items-center justify-between border-t border-slate-200/80 bg-slate-50/75 px-4 py-3 text-xs font-medium text-slate-500">
      {!isLoading && !error && <span>Mostrando {filteredServices.length} de {services.length} servicios</span>}
    </div>

    {isCreateOpen && <div role="dialog" aria-modal="true" aria-label="Crear nuevo servicio"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="relative w-full max-w-2xl rounded-sm border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-sm bg-blue-50 text-[#087BFF]"><Plus className="size-4" /></div>
            <div><h2 className="text-sm font-semibold text-[#0F172A]">Crear nuevo servicio</h2>
              <p className="text-xs text-slate-500">Completa los campos para agregarlo al catálogo</p></div>
          </div>
          <button type="button" onClick={() => setIsCreateOpen(false)} aria-label="Cerrar"
            className="flex size-8 items-center justify-center rounded-sm text-slate-400 hover:bg-slate-100 hover:text-slate-700"><X className="size-4" /></button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto px-6 py-5">
          <CreateServiceForm onSuccess={() => { setIsCreateOpen(false); void loadServices(); }}
            onCancel={() => setIsCreateOpen(false)} />
        </div>
      </div>
    </div>}

    {editingService && <div role="dialog" aria-modal="true" aria-label="Editar servicio"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="relative w-full max-w-2xl rounded-sm border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-sm bg-blue-50 text-[#087BFF]">
              <Pencil className="size-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#0F172A]">Editar servicio</h2>
              <p className="text-xs text-slate-500">Actualiza la información del servicio</p>
            </div>
          </div>
          <button type="button" onClick={() => setEditingService(null)} aria-label="Cerrar"
            className="flex size-8 items-center justify-center rounded-sm text-slate-400 hover:bg-slate-100 hover:text-slate-700">
            <X className="size-4" />
          </button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto px-6 py-5">
          <EditServiceForm
            service={editingService}
            onSuccess={() => { setEditingService(null); void loadServices(); }}
            onCancel={() => setEditingService(null)}
          />
        </div>
      </div>
    </div>}

    {deletingService && <div
      role="presentation"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
    >
      <DeleteServiceDialog
        service={deletingService}
        onSuccess={() => { setDeletingService(null); void loadServices(); }}
        onCancel={() => setDeletingService(null)}
      />
    </div>}
  </div>;
}
