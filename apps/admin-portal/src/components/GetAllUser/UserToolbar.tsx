import { Plus, RotateCw, Users, X } from "lucide-react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { UserToolbarProps } from "@/types/types";

export function UserToolbar({
  userCount,
  isLoading,
  searchQuery,
  onSearchChange,
  onRefresh,
  onCreate,
}: UserToolbarProps) {
  return (
    <div className="flex shrink-0 flex-col gap-3 border-b border-slate-200/80 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#087BFF]">
          <Users className="size-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-[#0F172A] sm:text-base">
              Directorio de Usuarios
            </h2>
            {!isLoading && (
              <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {userCount}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500">
            Consulta y gestiona las credenciales y roles de los usuarios
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative w-full sm:w-64">
          <Input
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Buscar por nombre, correo..."
            className="h-9 min-w-0 rounded-sm border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] shadow-sm placeholder:text-[#94A3B8] focus-visible:border-[#CBD5E1] focus-visible:outline-none focus-visible:ring-0"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label="Limpiar búsqueda"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={onRefresh}
          disabled={isLoading}
          title="Recargar usuarios"
          className="size-9 shrink-0 rounded-lg border-slate-200 text-slate-600 hover:bg-white hover:text-[#087BFF]"
        >
          <RotateCw className={cn("size-4", isLoading && "animate-spin")} />
        </Button>
        <Button
          type="button"
          onClick={onCreate}
          className="h-9 shrink-0 cursor-pointer rounded-sm bg-[#087BFF] px-4 text-xs text-white hover:bg-[#0668D8]"
        >
          <Plus className="size-3.5" />
          Crear usuario
        </Button>
      </div>
    </div>
  );
}
