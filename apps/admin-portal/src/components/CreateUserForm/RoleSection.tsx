import { useState } from "react";
import { Shield, ChevronDown, Loader2, AlertCircle } from "lucide-react";
import type { RoleSectionProps } from "@/types/types";
import { Field } from "./Field";

export function RoleSection({
  id,
  roleId,
  roles,
  rolesLoading,
  rolesError,
  fetchRoles,
  onChange,
}: RoleSectionProps) {
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const selectedRole = roles.find((r) => r.id === roleId);

  return (
    <section>
      <Field label="Rol del usuario" required htmlFor={`${id}-roleId`}>
        <div className="relative">
          <button
            id={`${id}-roleId`}
            type="button"
            onClick={() => {
              void fetchRoles();
              setShowRoleMenu((prev) => !prev);
            }}
            aria-expanded={showRoleMenu}
            className={`flex h-9 w-full items-center justify-between gap-2 rounded-sm border bg-white px-3 text-sm transition-colors focus-visible:border-[#087BFF] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#087BFF]/30 ${selectedRole
                ? "border-[#CBD5E1] text-[#0F172A]"
                : "border-[#CBD5E1] text-[#94A3B8]"
              }`}
          >
            <span className="flex items-center gap-2">
              {rolesLoading ? (
                <Loader2 className="size-3.5 animate-spin text-slate-400" />
              ) : (
                <Shield className="size-3.5 text-slate-400" />
              )}
              {rolesLoading ? "Cargando roles..." : selectedRole?.name ?? "Selecciona un rol"}
            </span>
            <ChevronDown
              className={`size-3.5 shrink-0 text-slate-400 transition-transform ${showRoleMenu ? "rotate-180" : ""
                }`}
            />
          </button>

          {showRoleMenu && !rolesLoading && (
            <div className="absolute top-full z-50 mt-1 w-full overflow-hidden rounded-sm border border-slate-200 bg-white shadow-xl">
              {rolesError ? (
                <div className="flex items-center gap-2 px-3 py-2.5 text-xs text-red-500">
                  <AlertCircle className="size-3.5 shrink-0" />
                  {rolesError}
                </div>
              ) : roles.length === 0 ? (
                <p className="px-3 py-2.5 text-xs italic text-slate-400">Sin roles disponibles</p>
              ) : (
                roles.map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => {
                      onChange(role.id);
                      setShowRoleMenu(false);
                    }}
                    className={`flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-xs transition-colors hover:bg-blue-50 hover:text-[#087BFF] ${roleId === role.id
                        ? "bg-blue-50 font-semibold text-[#087BFF]"
                        : "text-slate-700"
                      }`}
                  >
                    <Shield className="size-3.5 shrink-0 text-indigo-400" />
                    {role.name}
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </Field>
    </section>
  );
}
