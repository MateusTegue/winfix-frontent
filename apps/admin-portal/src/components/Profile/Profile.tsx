"use client";

import { useMemo, useSyncExternalStore } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { AuthUser } from "@soporte/types";
import { getAuthUserSnapshot } from "@soporte/auth";
import { formatStatus } from "@/lib/utils";

export const Profile = () => {
  const storedUser = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      return () => window.removeEventListener("storage", onStoreChange);
    },
    getAuthUserSnapshot,
    () => null
  );
  const user = useMemo(() => {
    if (!storedUser) {
      return null;
    }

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
    return <ProfileSkeleton />;
  }

  return (
    <main className="min-h-full bg-[#F1F5F9] p-6 pt-20">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0F172A]">Perfil</h1>
          <p className="mt-1 text-sm text-slate-500">
            Consulta la información de tu cuenta.
          </p>
        </div>

        <Card>
          <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
            <Avatar className="h-20 w-20 bg-[#087BFF] text-xl font-bold text-white">
              <AvatarFallback className="bg-transparent text-inherit">
                {initials || "US"}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-2">
              <div>
                <h2 className="text-xl font-semibold text-[#0F172A]">{fullName}</h2>
                <p className="text-sm text-slate-500">@{user.username}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-[#087BFF] text-white hover:bg-[#087BFF]">
                  {user.role?.name || "Sin rol"}
                </Badge>
                <Badge variant="outline">{formatStatus(user.status)}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
          </CardHeader>
          <CardContent>
            <div className="grid gap-5 sm:grid-cols-2">
              <InfoItem label="Correo electrónico" value={user.email} />
              <InfoItem
                label="Teléfono"
                value={`${user.codePhone || ""} ${user.phone || "No registrado"}`.trim()}
              />
              <InfoItem label="Usuario" value={user.username} />
              <InfoItem label="Estado" value={formatStatus(user.status)} />
            </div>
            <Separator className="my-6" />
            <InfoItem label="ID de usuario" value={user.id} />
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="break-words text-sm text-[#0F172A]">{value}</p>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <main className="min-h-full bg-[#F1F5F9] p-6 pt-20">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <div className="animate-pulse space-y-2">
          <div className="h-8 w-24 rounded-md bg-slate-200" />
          <div className="h-4 w-64 rounded-md bg-slate-200" />
        </div>

        <Card>
          <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
            <div className="h-20 w-20 shrink-0 animate-pulse rounded-full bg-slate-200" />
            <div className="w-full animate-pulse space-y-3">
              <div className="h-6 w-48 rounded-md bg-slate-200" />
              <div className="h-4 w-32 rounded-md bg-slate-200" />
              <div className="flex gap-2">
                <div className="h-6 w-20 rounded-full bg-slate-200" />
                <div className="h-6 w-24 rounded-full bg-slate-200" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="h-5 w-40 animate-pulse rounded-md bg-slate-200" />
          </CardHeader>
          <CardContent>
            <div className="grid gap-5 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div className="animate-pulse space-y-2" key={index}>
                  <div className="h-3 w-28 rounded-md bg-slate-200" />
                  <div className="h-4 w-44 rounded-md bg-slate-200" />
                </div>
              ))}
            </div>
            <Separator className="my-6" />
            <div className="animate-pulse space-y-2">
              <div className="h-3 w-24 rounded-md bg-slate-200" />
              <div className="h-4 w-56 rounded-md bg-slate-200" />
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
