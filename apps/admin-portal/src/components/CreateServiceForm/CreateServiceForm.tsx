"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { createService } from "@/services/services";
import type {
  CreateServiceFormProps,
  PricingTypeOption,
  ServiceFeedback,
  ServiceFormValues,
} from "@/types/types";
import { CreateServiceButton } from "./CreateServiceButton";
import { ServiceInfoSection } from "./ServiceInfoSection";
import { ServiceMediaSection } from "./ServiceMediaSection";
import { ServicePricingSection } from "./ServicePricingSection";

const initialValues: ServiceFormValues = {
  name: "", slug: "", description: "", category: "NETWORK_CABLING",
  imageUrl: "", icon: "", pricingType: "FIXED", price: "", currency: "COP",
};

const categories = [
  { value: "INTERNET_WIFI", label: "Internet y Wi-Fi" },
  { value: "NETWORK_CABLING", label: "Cableado de red" },
  { value: "TV_COAXIAL", label: "Televisión coaxial" },
  { value: "DEVICE_CONFIGURATION", label: "Configuración de dispositivos" },
  { value: "GENERAL_SUPPORT", label: "Soporte general" },
];

const pricingTypes: PricingTypeOption[] = [
  { value: "FIXED", label: "Precio fijo" },
  { value: "QUOTE", label: "Cotizar" },
];

const fieldClass = "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-[#087BFF] focus:ring-2 focus:ring-[#087BFF]/15 disabled:bg-slate-100";

function slugify(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function CreateServiceForm({ onSuccess, onCancel }: CreateServiceFormProps) {
  const [form, setForm] = useState(initialValues);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<ServiceFeedback | null>(null);

  function update<K extends keyof ServiceFormValues>(key: K, value: ServiceFormValues[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      await createService({
        ...form,
        price: form.pricingType === "FIXED" ? form.price : undefined,
        imageUrl: form.imageUrl || undefined,
        icon: form.icon || undefined,
      });
      setFeedback({ ok: true, text: "Servicio registrado correctamente." });
      window.setTimeout(() => onSuccess?.(), 600);
    } catch (error: unknown) {
      const response = error && typeof error === "object" && "response" in error
        ? (error as { response?: { data?: { errors?: unknown[]; message?: string } } }).response?.data
        : undefined;
      const details = response?.errors?.filter((item): item is string => typeof item === "string").join(" ");
      setFeedback({ ok: false, text: details || response?.message || "No se pudo registrar el servicio." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={(event) => void submit(event)} className="flex flex-col gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <ServiceInfoSection
          form={form}
          categories={categories}
          fieldClass={fieldClass}
          onChange={update}
          onNameChange={(name) =>
            setForm((current) => ({
              ...current,
              name,
              slug:
                !current.slug || current.slug === slugify(current.name)
                  ? slugify(name)
                  : current.slug,
            }))
          }
        />
        <ServicePricingSection
          form={form}
          pricingTypes={pricingTypes}
          onChange={update}
          fieldClass={fieldClass}
        />
        <ServiceMediaSection form={form} onChange={update} fieldClass={fieldClass} />
      </div>
      {feedback && <div role="status" className={`flex items-center gap-2 rounded-md px-3 py-2.5 text-sm ${feedback.ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
        {feedback.ok && <CheckCircle2 className="size-4" />}{feedback.text}
      </div>}
      <CreateServiceButton onCancel={onCancel} saving={saving} />
    </form>
  );
}
