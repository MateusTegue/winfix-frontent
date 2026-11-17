import { Input } from "@/components/ui/input";
import { Field, FIELD_CLASS } from "./Field";
import type { PersonalInfoSectionProps } from "@/types/types";

export function PersonalInfoSection({
  id,
  firstName,
  firstMiddleName,
  onChange,
}: PersonalInfoSectionProps) {
  return (
    <section>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Primer nombre" required htmlFor={`${id}-firstName`}>
          <Input
            id={`${id}-firstName`}
            value={firstName}
            onChange={(e) => onChange("firstName", e.target.value)}
            placeholder="ej. Carlos"
            autoComplete="given-name"
            className={FIELD_CLASS}
          />
        </Field>

        <Field label="Primer apellido" required htmlFor={`${id}-firstMiddleName`}>
          <Input
            id={`${id}-firstMiddleName`}
            value={firstMiddleName}
            onChange={(e) => onChange("firstMiddleName", e.target.value)}
            placeholder="ej. Rodríguez"
            autoComplete="family-name"
            className={FIELD_CLASS}
          />
        </Field>
      </div>
    </section>
  );
}
