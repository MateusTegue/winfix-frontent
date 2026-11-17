import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const statusLabels: Record<string, string> = {
  ACTIVE: "Activo",
  Activo: "Activo",
  INACTIVE: "Inactivo",
  Inactivo: "Inactivo",
  PENDING: "Pendiente",
  APPROVED: "Aprobada",
  IN_PROGRESS: "En progreso",
  COMPLETED: "Completada",
  CANCELLED: "Cancelada",
};

export function formatStatus(status?: string | null) {
  if (!status) return "Sin estado";
  const formatted = statusLabels[status] ?? status.replaceAll("_", " ").toLowerCase();
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}
