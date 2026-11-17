"use client";

import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { showToast } from "nextjs-toast-notify";
import { deleteUser } from "@/services/user";
import { Button } from "@/components/ui/button";
import type { DeleteUserDialogProps } from "@/types/types";

export function DeleteUserDialog({
  user,
  onSuccess,
  onCancel,
}: DeleteUserDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    setIsDeleting(true);
    try {
      await deleteUser(user.id);
      showToast.success("¡Usuario eliminado con éxito!", {
        duration: 4000,
        progress: false,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });
      onSuccess?.();
    } catch (error: unknown) {
      const response =
        error && typeof error === "object" && "response" in error
          ? (error as { response?: { data?: { errors?: unknown[]; message?: string } } })
              .response?.data
          : undefined;
      const details = response?.errors
        ?.filter((item): item is string => typeof item === "string")
        .join(" ");
      const message =
        details ||
        response?.message ||
        (error instanceof Error ? error.message : "No se pudo eliminar el usuario.");

      showToast.error(message, {
        duration: 4000,
        progress: false,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });
    } finally {
      setIsDeleting(false);
    }
  }

  const displayName =
    [user.firstName, user.firstMiddleName].filter(Boolean).join(" ") ||
    user.username ||
    "este usuario";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-user-title"
      className="w-full max-w-md rounded-sm border border-slate-200 bg-white p-6 shadow-2xl"
    >
      <div className="flex size-11 items-center justify-center rounded-full bg-red-50 text-red-600">
        <Trash2 className="size-5" />
      </div>
      <h2 id="delete-user-title" className="mt-4 text-base font-semibold text-[#0F172A]">
        ¿Eliminar usuario?
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        Esta acción eliminará a <span className="font-medium text-slate-700">{displayName}</span>{" "}
        y no se puede deshacer.
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isDeleting}>
          Cancelar
        </Button>
        <Button
          type="button"
          onClick={() => void handleDelete()}
          disabled={isDeleting}
          className="bg-red-600 text-white hover:bg-red-700"
        >
          {isDeleting ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Eliminando...
            </>
          ) : (
            "Eliminar"
          )}
        </Button>
      </div>
    </div>
  );
}
