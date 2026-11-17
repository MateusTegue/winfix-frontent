import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ServiceInfoSectionProps } from "@/types/types";

export function ServiceInfoSection({
  form,
  categories,
  fieldClass,
  onChange,
  onNameChange,
}: ServiceInfoSectionProps) {
  return (
    <section className="contents">
      <label className="flex flex-col gap-1.5 text-sm font-medium md:col-span-2">
        <span>
          Nombre <span className="text-red-500">*</span>
        </span>
        <input
          className={fieldClass}
          required
          minLength={3}
          maxLength={120}
          value={form.name}
          placeholder="Instalación de punto de red"
          onChange={(event) => onNameChange(event.target.value)}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium md:col-span-2">
        <span>
          Slug <span className="text-red-500">*</span>
        </span>
        <input
          className={fieldClass}
          required
          minLength={3}
          maxLength={140}
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          value={form.slug}
          placeholder="instalacion-punto-red"
          onChange={(event) => onChange("slug", event.target.value)}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium md:col-span-2">
        <span>
          Descripción <span className="text-red-500">*</span>
        </span>
        <textarea
          className={`${fieldClass} min-h-24 resize-y`}
          required
          minLength={10}
          maxLength={500}
          value={form.description}
          placeholder="Describe qué incluye el servicio..."
          onChange={(event) => onChange("description", event.target.value)}
        />
        <span className="text-right text-xs font-normal text-slate-400">
          {form.description.length}/500
        </span>
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium">
        <span>
          Categoría <span className="text-red-500">*</span>
        </span>
        <Select
          items={categories}
          value={form.category}
          onValueChange={(value) => {
            if (value) onChange("category", value);
          }}
        >
          <SelectTrigger className={fieldClass}>
            <SelectValue placeholder="Selecciona una categoría" />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              {categories.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </label>
    </section>
  );
}
