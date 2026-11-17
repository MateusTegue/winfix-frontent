import type { ServiceMediaSectionProps } from "@/types/types";

export function ServiceMediaSection({ form, onChange, fieldClass }: ServiceMediaSectionProps) {
  return (
    <section className="contents">
      <label className="flex flex-col gap-1.5 text-sm font-medium">URL de imagen
        <input className={fieldClass} type="url" maxLength={255} value={form.imageUrl}
          placeholder="https://ejemplo.com/servicio.jpg" onChange={(event) => onChange("imageUrl", event.target.value)} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">Icono
        <input className={fieldClass} maxLength={255} value={form.icon} placeholder="network"
          onChange={(event) => onChange("icon", event.target.value)} />
      </label>
    </section>
  );
}
