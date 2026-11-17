"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { AuthUser } from "@soporte/types";
import { getAuthUserSnapshot } from "@soporte/auth";

export function Header({ isSidebarCollapsed }: { isSidebarCollapsed: boolean }) {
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

  const displayName =
    [user?.firstName, user?.firstMiddleName].filter(Boolean).join(" ") ||
    user?.username ||
    "Usuario";
  const roleName = user?.role?.name || "Usuario";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  return (
    <header
      className={`fixed inset-y-0 right-0 top-0 z-30 flex h-16 items-center justify-end bg-white px-6 transition-[left] duration-300 md:px-8 ${
        isSidebarCollapsed ? "left-20" : "left-64"
      }`}
    >
      {!user ? (
        <div className="flex animate-pulse items-center gap-3">
          <div className="space-y-2 text-right">
            <div className="ml-auto h-4 w-28 rounded-md bg-slate-200" />
            <div className="ml-auto h-3 w-20 rounded-md bg-slate-200" />
          </div>
          <div className="h-10 w-10 rounded-full bg-slate-200" />
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold text-[#0F172A]">{displayName}</p>
            <p className="text-xs text-[#64748B]">{roleName}</p>
          </div>
          <div
            aria-label={`Perfil de ${displayName}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#087BFF] text-sm font-bold text-white shadow-lg shadow-blue-500/20"
          >
            {initials || "US"}
          </div>
        </div>
      )}
    </header>
  );
}
