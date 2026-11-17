"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Eye,
  Mail,
  MoreHorizontal,
  Pencil,
  Phone,
  Shield,
  Trash2,
  UserCheck,
  UserX,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { UserTableSkeleton } from "@/components/GetAllUser/UserTableSkeleton";
import { formatStatus } from "@/lib/utils";
import type {
  UserItemRowProps,
  UserItemsTableProps,
  UserRowActionsProps,
} from "@/types/types";

export function UserRowActions({
  user,
  onEdit,
  onView,
  onDelete,
  onToggleStatus,
}: UserRowActionsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; right: number }>({
    top: 0,
    right: 0,
  });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleToggle = () => {
    if (!isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const menuHeight = 160;
      const openUpwards = rect.bottom + menuHeight > window.innerHeight;

      setCoords({
        top: openUpwards
          ? Math.max(8, rect.top - menuHeight - 4)
          : rect.bottom + 4,
        right: Math.max(8, window.innerWidth - rect.right),
      });
    }
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleScrollOrResize() {
      setIsOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
      window.addEventListener("scroll", handleScrollOrResize, true);
      window.addEventListener("resize", handleScrollOrResize);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [isOpen]);

  const isActive = user.status === "ACTIVE" || user.status === "Activo";

  return (
    <div className="relative inline-flex items-center justify-center">
      <Button
        ref={buttonRef}
        type="button"
        variant="ghost"
        size="icon"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`Acciones para ${user.firstName || user.username}`}
        className="size-8 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-1 focus-visible:ring-blue-500"
      >
        <MoreHorizontal className="size-4" />
      </Button>

      {isOpen && (
        <div
          ref={menuRef}
          role="menu"
          aria-orientation="vertical"
          style={{
            position: "fixed",
            top: `${coords.top}px`,
            right: `${coords.right}px`,
            zIndex: 9999,
          }}
          className="w-44 rounded-lg border border-slate-200 bg-white p-1 text-xs text-slate-700 shadow-xl ring-1 ring-black/5"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onView?.(user);
            }}
            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600"
          >
            <Eye className="size-3.5 text-slate-400" />
            <span>Ver detalles</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onEdit?.(user);
            }}
            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600"
          >
            <Pencil className="size-3.5 text-slate-400" />
            <span>Editar usuario</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onToggleStatus?.(user);
            }}
            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600"
          >
            {isActive ? (
              <>
                <UserX className="size-3.5 text-slate-400" />
                <span>Desactivar</span>
              </>
            ) : (
              <>
                <UserCheck className="size-3.5 text-slate-400" />
                <span>Activar</span>
              </>
            )}
          </button>

          <div className="my-1 border-t border-slate-100" />

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onDelete?.(user);
            }}
            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left font-medium text-destructive transition-colors hover:bg-red-50"
          >
            <Trash2 className="size-3.5" />
            <span>Eliminar</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function UserItemRow({
  user,
  onEdit,
  onView,
  onDelete,
  onToggleStatus,
}: UserItemRowProps) {
  const displayName =
    [user.firstName, user.firstMiddleName].filter(Boolean).join(" ") ||
    user.username ||
    "Usuario";

  const initials = (displayName || "US")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  const fullPhone = [user.codePhone, user.phone].filter(Boolean).join(" ");
  const isActive = user.status === "ACTIVE" || user.status === "Activo";

  return (
    <TableRow
      key={user.id}
      className="group border-b border-slate-100 transition-colors duration-150 hover:bg-blue-50/30"
    >
      {/* Nombre */}
      <TableCell className="px-4 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-xs font-semibold text-white shadow-xs">
            {initials}
          </div>
          <span className="truncate font-semibold text-slate-900 transition-colors group-hover:text-blue-600">
            {displayName}
          </span>
        </div>
      </TableCell>

      {/* Usuario */}
      <TableCell className="px-4 py-3.5">
        <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-medium text-slate-600">
          @{user.username}
        </span>
      </TableCell>

      {/* Correo */}
      <TableCell className="px-4 py-3.5">
        <div className="flex items-center gap-1.5 text-sm text-slate-600">
          <Mail className="size-3.5 shrink-0 text-slate-400" />
          <span className="truncate">{user.email}</span>
        </div>
      </TableCell>

      {/* Teléfono */}
      <TableCell className="px-4 py-3.5">
        {fullPhone ? (
          <div className="flex items-center gap-1.5 text-sm text-slate-600">
            <Phone className="size-3.5 shrink-0 text-slate-400" />
            <span>{fullPhone}</span>
          </div>
        ) : (
          <span className="text-xs italic text-slate-400">Sin teléfono</span>
        )}
      </TableCell>

      {/* Estado */}
      <TableCell className="px-4 py-3.5">
        {isActive ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/60 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 shadow-2xs">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
            Activo
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 shadow-2xs">
            <span className="size-1.5 rounded-full bg-slate-400" />
            {formatStatus(user.status)}
          </span>
        )}
      </TableCell>

      {/* Rol */}
      <TableCell className="px-4 py-3.5">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-100 bg-indigo-50/70 px-2.5 py-1 text-xs font-medium text-indigo-700">
          <Shield className="size-3.5 shrink-0 text-indigo-500" />
          {user.role?.name ?? "Sin rol"}
        </span>
      </TableCell>

      {/* Acciones */}
      <TableCell className="px-4 py-3.5 text-center">
        <div className="flex items-center justify-center">
          <UserRowActions
            user={user}
            onEdit={onEdit}
            onView={onView}
            onDelete={onDelete}
            onToggleStatus={onToggleStatus}
          />
        </div>
      </TableCell>
    </TableRow>
  );
}

export function UserItemsTable({
  users,
  isLoading,
  error,
  colSpan = 7,
  className,
  onEdit,
  onView,
  onDelete,
  onToggleStatus,
}: UserItemsTableProps) {
  if (isLoading) {
    return (
      <TableBody className={className}>
        <UserTableSkeleton />
      </TableBody>
    );
  }

  if (error) {
    return (
      <TableBody className={className}>
        <TableRow>
          <TableCell
            colSpan={colSpan}
            className="h-44 text-center"
            role="alert"
          >
            <div className="flex flex-col items-center justify-center py-6 text-destructive">
              <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-red-50 text-destructive">
                <AlertCircle className="size-6" />
              </div>
              <p className="text-sm font-semibold">Error al cargar usuarios</p>
              <p className="mt-1 max-w-sm text-xs text-muted-foreground">{error}</p>
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  if (users.length === 0) {
    return (
      <TableBody className={className}>
        <TableRow>
          <TableCell colSpan={colSpan} className="h-44 text-center">
            <div className="flex flex-col items-center justify-center py-6 text-slate-500">
              <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <UserX className="size-6" />
              </div>
              <p className="text-sm font-semibold text-slate-800">
                No se encontraron usuarios
              </p>
              <p className="mt-1 max-w-sm text-xs text-slate-400">
                No hay usuarios para mostrar con los criterios actuales.
              </p>
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  return (
    <TableBody className={className}>
      {users.map((user) => (
        <UserItemRow
          key={user.id}
          user={user}
          onEdit={onEdit}
          onView={onView}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </TableBody>
  );
}

export { UserItemsTable as UserTableBody };
