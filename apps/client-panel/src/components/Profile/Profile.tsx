"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { AuthUser } from "@soporte/types";
import { getAuthUserSnapshot } from "@soporte/auth";
import { formatStatus } from "@/lib/utils";

export function Profile() {
  const storedUser = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      return () => window.removeEventListener("storage", onStoreChange);
    },
    getAuthUserSnapshot,
    () => null,
  );

  const user = useMemo(() => {
    if (!storedUser) return null;
    try {
      return JSON.parse(storedUser) as AuthUser;
    } catch {
      return null;
    }
  }, [storedUser]);

  const fullName =
    [user?.firstName, user?.firstMiddleName].filter(Boolean).join(" ") ||
    user?.username ||
    "Usuario";
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  if (!user) {
    return (
      <section className="min-h-full bg-[#F1F5F9] p-6 pt-20">
        <div className="mx-auto w-full max-w-4xl animate-pulse space-y-6">
          <div className="h-8 w-24 rounded-md bg-slate-200" />
          <div className="h-36 rounded-xl bg-white" />
          <div className="h-48 rounded-xl bg-white" />
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-full bg-[#F1F5F9] p-6 pt-20">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0F172A]">Perfil</h1>
          <p className="mt-1 text-sm text-slate-500">Consulta la información de tu cuenta.</p>
        </div>

        <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#087BFF] text-xl font-bold text-white">
            {initials || "US"}
          </div>
          <div className="space-y-2">
            <div>
              <h2 className="text-xl font-semibold text-[#0F172A]">{fullName}</h2>
              <p className="text-sm text-slate-500">@{user.username}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-[#087BFF] px-3 py-1 text-xs font-medium text-white">
                {user.role?.name || "Sin rol"}
              </span>
              <span className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-600">
                {formatStatus(user.status)}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-5 sm:grid-cols-2">
            <InfoItem label="Correo electrónico" value={user.email} />
            <InfoItem label="Teléfono" value={`${user.codePhone || ""} ${user.phone || "No registrado"}`.trim()} />
            <InfoItem label="Usuario" value={user.username} />
            <InfoItem label="Estado" value={formatStatus(user.status)} />
          </div>
          <div className="my-6 h-px w-full bg-slate-200" />
          <InfoItem label="ID de usuario" value={user.id} />
        </div>
      </div>
    </section>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p className="break-words text-sm text-[#0F172A]">{value}</p>
    </div>
  );
}
