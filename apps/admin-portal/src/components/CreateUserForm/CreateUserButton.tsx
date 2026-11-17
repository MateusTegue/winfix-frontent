import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CreateUserButtonProps } from "@/types/types";

export function CreateUserButton({ onCancel, isSubmitting }: CreateUserButtonProps) {
  return (
    <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
      {onCancel && (
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
          className="h-9 rounded-sm border-[#CBD5E1] px-4 text-xs text-slate-600 hover:bg-slate-50"
        >
          Cancelar
        </Button>
      )}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-9 cursor-pointer rounded-sm bg-[#087BFF] px-6 text-xs text-white hover:bg-[#0668D8] disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-3.5 animate-spin" /> Creando usuario...
          </>
        ) : (
          "Crear usuario"
        )}
      </Button>
    </div>
  );
}