import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { ServicePricingSectionProps } from "@/types/types";

export function ServicePricingSection({ form, pricingTypes, onChange, fieldClass }: ServicePricingSectionProps) {
  return (
    <section className="contents">
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        <span>Tipo de precio <span className="text-red-500">*</span></span>
        <Select items={pricingTypes} value={form.pricingType} onValueChange={(value) => {
          if (value === "FIXED" || value === "QUOTE") onChange("pricingType", value);
        }}>
          <SelectTrigger className={fieldClass}><SelectValue placeholder="Selecciona un tipo de precio" /></SelectTrigger>
          <SelectContent alignItemWithTrigger={false}><SelectGroup>
            {pricingTypes.map((item) => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}
          </SelectGroup></SelectContent>
        </Select>
      </label>
      {form.pricingType === "FIXED" && (
        <>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            <span>Precio <span className="text-red-500">*</span></span>
            <input className={fieldClass} required inputMode="decimal" pattern="[0-9]+(\.[0-9]{1,2})?"
              value={form.price} placeholder="120000.00" onChange={(event) => onChange("price", event.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">Moneda
            <input className={fieldClass} maxLength={3} value={form.currency}
              onChange={(event) => onChange("currency", event.target.value.toUpperCase())} />
          </label>
        </>
      )}
    </section>
  );
}
