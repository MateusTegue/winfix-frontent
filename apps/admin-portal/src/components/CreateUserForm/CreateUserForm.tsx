"use client";

import { useId, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { showToast } from "nextjs-toast-notify";
import { createUser } from "@/services/user";
import { getAllRoles } from "@/services/role";
import type {
  CreateUserFormProps,
  CreateUserPayload,
  Role,
} from "@/types/types";

import { ContactSection } from "./ContactSection";
import { CreateUserButton } from "./CreateUserButton";
import { CredentialsSection } from "./CredentialsSection";
import { PersonalInfoSection } from "./PersonalInfoSection";
import { RoleSection } from "./RoleSection";

const INITIAL_FORM: CreateUserPayload = {
  firstName: "",
  firstMiddleName: "",
  email: "",
  codePhone: "+57",
  phone: "",
  username: "",
  password: "",
  roleId: "",
};

export function CreateUserForm({ onSuccess, onCancel }: CreateUserFormProps) {
  const formId = useId();
  const [form, setForm] = useState<CreateUserPayload>(INITIAL_FORM);
  const [roles, setRoles] = useState<Role[]>([]);
  const [rolesLoading, setRolesLoading] = useState(false);
  const [rolesError, setRolesError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  function set<K extends keyof CreateUserPayload>(key: K, value: CreateUserPayload[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function fetchRoles() {
    if (roles.length > 0) return;
    setRolesLoading(true);
    setRolesError(null);
    try {
      setRoles(await getAllRoles());
    } catch {
      setRolesError("No se pudieron cargar los roles. Intenta de nuevo.");
    } finally {
      setRolesLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await createUser(form);
      showToast.success("¡Usuario creado con éxito!", {
        duration: 4000,
        progress: false,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });
      setSubmitSuccess(true);
      setTimeout(() => onSuccess?.(), 1500);
    } catch (err: unknown) {
      const msg =
        err && typeof err === "object" && "response" in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : err instanceof Error
            ? err.message
            : "Error al crear el usuario.";

      showToast.error(msg || "Error al crear el usuario.", {
        duration: 4000,
        progress: false,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const passcode = form.password;

  if (submitSuccess) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 className="size-8 text-emerald-500" />
        </div>
        <div>
          <p className="text-base font-semibold text-[#0F172A]">¡Usuario creado!</p>
          <p className="mt-1 text-sm text-slate-500">
            El usuario <span className="font-medium text-[#087BFF]">@{form.username}</span> fue
            registrado correctamente.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form id={formId} onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-6">
      <PersonalInfoSection
        id={formId}
        firstName={form.firstName}
        firstMiddleName={form.firstMiddleName}
        onChange={set}
      />
      <ContactSection
        id={formId}
        email={form.email}
        codePhone={form.codePhone}
        phone={form.phone}
        onChange={set}
      />
      <CredentialsSection
        id={formId}
        username={form.username}
        passcode={passcode}
        onChange={set}
      />
      <RoleSection
        id={formId}
        roleId={form.roleId}
        roles={roles}
        rolesLoading={rolesLoading}
        rolesError={rolesError}
        fetchRoles={fetchRoles}
        onChange={(roleId) => set("roleId", roleId)}
      />
      <CreateUserButton onCancel={onCancel} isSubmitting={isSubmitting} />
    </form>
  );
}
