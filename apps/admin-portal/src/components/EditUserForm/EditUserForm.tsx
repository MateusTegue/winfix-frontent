"use client";

import { useId, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { showToast } from "nextjs-toast-notify";
import { editUser } from "@/services/user";
import { getAllRoles } from "@/services/role";
import type { EditUserFormProps, Role, UpdateUserPayload } from "@/types/types";

import { ContactSection } from "../CreateUserForm/ContactSection";
import { CredentialsSection } from "../CreateUserForm/CredentialsSection";
import { PersonalInfoSection } from "../CreateUserForm/PersonalInfoSection";
import { RoleSection } from "../CreateUserForm/RoleSection";
import { EditUserButton } from "./EditUserButton";

export function EditUserForm({ user, onSuccess, onCancel }: EditUserFormProps) {
  const formId = useId();
  const [form, setForm] = useState<UpdateUserPayload>({
    firstName: user.firstName,
    firstMiddleName: user.firstMiddleName ?? "",
    email: user.email,
    codePhone: user.codePhone ?? "+57",
    phone: user.phone ?? "",
    username: user.username,
    roleId: user.role?.id ?? "",
  });
  const [roles, setRoles] = useState<Role[]>([]);
  const [rolesLoading, setRolesLoading] = useState(false);
  const [rolesError, setRolesError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  function set<K extends keyof UpdateUserPayload>(key: K, value: UpdateUserPayload[K]) {
    setForm((previous) => ({ ...previous, [key]: value }));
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

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      await editUser(user.id, form);
      showToast.success("¡Usuario actualizado con éxito!", {
        duration: 4000,
        progress: false,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });
      setSubmitSuccess(true);
      setTimeout(() => onSuccess?.(), 1500);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Error al actualizar el usuario.";
      showToast.error(message, {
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

  if (submitSuccess) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 className="size-8 text-emerald-500" />
        </div>
        <p className="text-base font-semibold text-[#0F172A]">¡Usuario actualizado!</p>
      </div>
    );
  }

  return (
    <form id={formId} onSubmit={(event) => void handleSubmit(event)} className="flex flex-col gap-6">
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
        showPassword={false}
        onChange={(key, value) => {
          if (key === "username") set("username", value);
        }}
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
      <EditUserButton onCancel={onCancel} isSubmitting={isSubmitting} />
    </form>
  );
}
