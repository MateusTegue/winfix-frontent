"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { showToast } from "nextjs-toast-notify";
import type {
  EditServiceFormProps,
  PricingTypeOption,
  ServiceFeedback,
  ServiceFormValues,
} from "@/types/types";
import { editService } from "@/services/services";

import { ServiceInfoSection } from "@/components/CreateServiceForm/ServiceInfoSection";
import { ServiceMediaSection } from "@/components/CreateServiceForm/ServiceMediaSection";
import { ServicePricingSection } from "@/components/CreateServiceForm/ServicePricingSection";
import { EditServiceButton } from "./EditServiceButton";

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

export function EditServiceForm({ service, onSuccess, onCancel }: EditServiceFormProps) {
  const [form, setForm] = useState<ServiceFormValues>({
    name: service.name,
    slug: service.slug,
    description: service.description,
    category: service.category,
    imageUrl: service.imageUrl ?? "",
    icon: service.icon ?? "",
    pricingType: service.pricingType,
    price: service.price ?? "",
    currency: service.currency,
  });
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<ServiceFeedback | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  function update<K extends keyof ServiceFormValues>(key: K, value: ServiceFormValues[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      await editService(service.id, {
        ...form,
        price: form.pricingType === "FIXED" ? form.price : undefined,
        imageUrl: form.imageUrl || undefined,
        icon: form.icon || undefined,
      });
      showToast.success("¡Servicio actualizado con éxito!", {
        duration: 4000,
        progress: false,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });
      setSubmitSuccess(true);
      window.setTimeout(() => onSuccess?.(), 600);
    } catch (error: unknown) {
      const response = error && typeof error === "object" && "response" in error
        ? (error as { response?: { data?: { errors?: unknown[]; message?: string } } }).response?.data
        : undefined;
      const details = response?.errors
        ?.filter((item): item is string => typeof item === "string")
        .join(" ");
      const message = details || response?.message || "No se pudo actualizar el servicio.";
      showToast.error(message, {
        duration: 4000,
        progress: false,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });
    } finally {
      setSaving(false);
    }
  }

  if (submitSuccess) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 className="size-8 text-emerald-500" />
        </div>
        <p className="text-base font-semibold text-[#0F172A]">¡Servicio actualizado!</p>
      </div>
    );
  }

  return (
    <form onSubmit={(event) => void submit(event)} className="flex flex-col gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <ServiceInfoSection
          form={form}
          categories={categories}
          fieldClass={fieldClass}
          onChange={update}
          onNameChange={(name) => update("name", name)}
        />
        <ServicePricingSection
          form={form}
          pricingTypes={pricingTypes}
          onChange={update}
          fieldClass={fieldClass}
        />
        <ServiceMediaSection form={form} onChange={update} fieldClass={fieldClass} />
      </div>
      {feedback && (
        <div role="status" className={`flex items-center gap-2 rounded-md px-3 py-2.5 text-sm ${
          feedback.ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
        }`}>
          {feedback.ok && <CheckCircle2 className="size-4" />}
          {feedback.text}
        </div>
      )}
      <EditServiceButton onCancel={onCancel} saving={saving} />
    </form>
  );
}
