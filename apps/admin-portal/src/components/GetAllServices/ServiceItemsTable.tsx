"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Eye,
  MoreHorizontal,
  Pencil,
  Trash2,
  UserCheck,
  UserX,
  Layers3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TableBody, TableCell, TableRow } from "@/components/ui/table";
import { formatStatus } from "@/lib/utils";
import type {
  ServiceItemsTableProps,
  ServiceRowActionsProps,
} from "@/types/types";

const categoryLabels: Record<string, string> = {
  INTERNET_WIFI: "Internet y Wi-Fi",
  NETWORK_CABLING: "Cableado de red",
  TV_COAXIAL: "Televisión coaxial",
  DEVICE_CONFIGURATION: "Configuración de dispositivos",
  GENERAL_SUPPORT: "Soporte general",
};

function ServiceRowActions({ service, onEdit, onDelete }: ServiceRowActionsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, right: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const isActive = service.status === "ACTIVE" || service.status === "Activo";

  function toggleMenu() {
    if (!isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const menuHeight = 160;
      const openUpwards = rect.bottom + menuHeight > window.innerHeight;
      setCoords({
        top: openUpwards ? Math.max(8, rect.top - menuHeight - 4) : rect.bottom + 4,
        right: Math.max(8, window.innerWidth - rect.right),
      });
    }
    setIsOpen((current) => !current);
  }

  useEffect(() => {
    if (!isOpen) return;
    const closeMenu = () => setIsOpen(false);
    const onOutsideClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node) &&
          !buttonRef.current?.contains(event.target as Node)) closeMenu();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", closeMenu, true);
    window.addEventListener("resize", closeMenu);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", closeMenu, true);
      window.removeEventListener("resize", closeMenu);
    };
  }, [isOpen]);

  const menuItemClass =
    "flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600";

  return <div className="relative inline-flex items-center justify-center">
    <Button ref={buttonRef} type="button" variant="ghost" size="icon" onClick={toggleMenu}
      aria-expanded={isOpen} aria-haspopup="true" aria-label={"Acciones para " + service.name}
      className="size-8 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-1 focus-visible:ring-blue-500">
      <MoreHorizontal className="size-4" />
    </Button>
    {isOpen && <div ref={menuRef} role="menu" aria-orientation="vertical"
      style={{ position: "fixed", top: coords.top, right: coords.right, zIndex: 9999 }}
      className="w-44 rounded-lg border border-slate-200 bg-white p-1 text-xs text-slate-700 shadow-xl ring-1 ring-black/5">
      <button type="button" role="menuitem" onClick={() => setIsOpen(false)} className={menuItemClass}>
        <Eye className="size-3.5 text-slate-400" /><span>Ver detalles</span>
      </button>
      <button type="button" role="menuitem" onClick={() => { setIsOpen(false); onEdit?.(service); }} className={menuItemClass}>
        <Pencil className="size-3.5 text-slate-400" /><span>Editar servicio</span>
      </button>
      <button type="button" role="menuitem" onClick={() => setIsOpen(false)} className={menuItemClass}>
        {isActive ? <UserX className="size-3.5 text-slate-400" /> : <UserCheck className="size-3.5 text-slate-400" />}
        <span>{isActive ? "Desactivar" : "Activar"}</span>
      </button>
      <div className="my-1 border-t border-slate-100" />
      <button type="button" role="menuitem" onClick={() => { setIsOpen(false); onDelete?.(service); }}
        className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left font-medium text-destructive transition-colors hover:bg-red-50">
        <Trash2 className="size-3.5" /><span>Eliminar</span>
      </button>
    </div>}
  </div>;
}

function LoadingRows() {
  return <>{Array.from({ length: 5 }, (_, row) => <TableRow key={row}>
    {Array.from({ length: 6 }, (_, cell) => <TableCell key={cell} className="px-4 py-4">
      <div className="h-4 animate-pulse rounded bg-slate-100" />
    </TableCell>)}
  </TableRow>)}</>;
}

export function ServiceItemsTable({
  services,
  isLoading,
  error,
  onEdit,
  onDelete,
}: ServiceItemsTableProps) {
  if (isLoading) return <TableBody><LoadingRows /></TableBody>;

  if (error || services.length === 0) return <TableBody><TableRow>
    <TableCell colSpan={6} className="h-44 text-center">
      <div className={"flex flex-col items-center justify-center py-6 " + (error ? "text-red-600" : "text-slate-500")}
        role={error ? "alert" : undefined}>
        <div className={"mb-3 flex size-12 items-center justify-center rounded-full " + (error ? "bg-red-50" : "bg-slate-100")}>
          {error ? <AlertCircle className="size-6" /> : <Layers3 className="size-6 text-slate-400" />}
        </div>
        <p className="text-sm font-semibold text-slate-800">{error ? "Error al cargar servicios" : "Aún no hay servicios"}</p>
        <p className="mt-1 max-w-sm text-xs text-slate-500">{error || "Registra el primer servicio para verlo en este listado."}</p>
      </div>
    </TableCell>
  </TableRow></TableBody>;

  return <TableBody>{services.map((service) => {
    const active = service.status === "Activo" || service.status === "ACTIVE";
    const price = service.pricingType === "QUOTE" || service.price == null
      ? "Cotizar"
      : new Intl.NumberFormat("es-CO", { style: "currency", currency: service.currency || "COP", maximumFractionDigits: 2 }).format(Number(service.price));
    return <TableRow key={service.id} className="group border-b border-slate-100 transition-colors hover:bg-blue-50/30">
      <TableCell className="max-w-64 px-4 py-3.5">
        <div className="font-semibold text-slate-900 group-hover:text-blue-600">{service.name}</div>
        <div className="mt-0.5 truncate font-mono text-xs text-slate-400">{service.slug}</div>
      </TableCell>
      <TableCell className="max-w-sm px-4 py-3.5">
        <p className="truncate text-sm text-slate-600" title={service.description}>{service.description}</p>
      </TableCell>
      <TableCell className="px-4 py-3.5"><span className="inline-flex rounded-md border border-indigo-100 bg-indigo-50/70 px-2.5 py-1 text-xs font-medium text-indigo-700">
        {categoryLabels[service.category] ?? service.category}
      </span></TableCell>
      <TableCell className="px-4 py-3.5 text-sm font-medium text-slate-700">{price}</TableCell>
      <TableCell className="px-4 py-3.5"><span className={"inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium " +
        (active ? "border-emerald-200/60 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-slate-100 text-slate-600")}>
        <span className={"size-1.5 rounded-full " + (active ? "bg-emerald-500" : "bg-slate-400")} />
        {formatStatus(service.status)}
      </span></TableCell>
      <TableCell className="px-4 py-3.5 text-center">
        <ServiceRowActions service={service} onEdit={onEdit} onDelete={onDelete} />
      </TableCell>
    </TableRow>;
  })}</TableBody>;
}
