"use client";

import { Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { ServiceAppointmentActionsProps } from "@/types/types";

export function ServiceAppointmentActions({
  appointment,
  onView,
  onEdit,
  onDelete,
}: ServiceAppointmentActionsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, right: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  function toggleMenu() {
    if (!isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const menuHeight = 128;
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
      if (
        !menuRef.current?.contains(event.target as Node) &&
        !buttonRef.current?.contains(event.target as Node)
      ) {
        closeMenu();
      }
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

  return (
    <div className="relative inline-flex items-center justify-center">
      <Button
        ref={buttonRef}
        type="button"
        variant="ghost"
        size="icon"
        onClick={toggleMenu}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`Acciones para la cita ${appointment.id}`}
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
              onView?.(appointment);
            }}
            className={menuItemClass}
          >
            <Eye className="size-3.5 text-slate-400" />
            <span>Ver detalles</span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onEdit?.(appointment);
            }}
            className={menuItemClass}
          >
            <Pencil className="size-3.5 text-slate-400" />
            <span>Editar cita</span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onDelete?.(appointment);
            }}
            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left font-medium text-red-600 transition-colors hover:bg-red-50"
          >
            <Trash2 className="size-3.5" />
            <span>Eliminar</span>
          </button>
        </div>
      )}
    </div>
  );
}
