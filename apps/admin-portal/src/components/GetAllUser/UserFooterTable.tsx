import { Users } from "lucide-react";
import { cn } from "cn";
import type { UserFooterTableProps } from "@/types/types";

export function UserFooterTable({
  totalUsers,
  filteredCount,
  isLoading = false,
  error = null,
  className,
  children,
}: UserFooterTableProps) {
  if (isLoading || error || (!children && totalUsers === undefined)) {
    return null;
  }

  const isFiltered =
    filteredCount !== undefined &&
    totalUsers !== undefined &&
    filteredCount !== totalUsers;

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-between border-t border-slate-200/80 bg-slate-50/75 px-4 py-3 text-xs font-medium text-slate-500",
        className,
      )}
    >
      {children ?? (
        <div className="flex items-center gap-2">
          <Users className="size-4 text-slate-400" />
          <span>
            {isFiltered
              ? `Mostrando ${filteredCount} de ${totalUsers} usuarios`
              : `Total: ${totalUsers} ${totalUsers === 1 ? "usuario registrado" : "usuarios registrados"}`}
          </span>
        </div>
      )}
    </div>
  );
}
