import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { EditServiceButtonProps } from "@/types/types";

export function EditServiceButton({ onCancel, saving }: EditServiceButtonProps) {
  return (
    <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
      {onCancel && (
        <Button type="button" variant="outline" onClick={onCancel} disabled={saving}
          className="h-9 rounded-sm px-4 text-xs">
          Cancelar
        </Button>
      )}
      <Button type="submit" disabled={saving}
        className="h-9 rounded-sm bg-[#087BFF] px-5 text-xs text-white hover:bg-[#0668D8]">
        {saving ? <><Loader2 className="size-3.5 animate-spin" /> Guardando...</> : "Guardar cambios"}
      </Button>
    </div>
  );
}
