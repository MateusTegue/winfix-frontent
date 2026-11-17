import { useState } from "react";
import { AtSign, Lock, Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Field, FIELD_CLASS } from "./Field";
import type { CredentialsSectionProps } from "@/types/types";

export function CredentialsSection({
  id,
  username,
  passcode,
  showPassword = true,
  onChange,
}: CredentialsSectionProps) {
  const [showPwd, setShowPwd] = useState(false);

  return (
    <section>
      <div className="flex flex-col gap-3">
        <Field label="Nombre de usuario" required htmlFor={`${id}-username`}>
          <div className="relative">
            <AtSign className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              id={`${id}-username`}
              value={username}
              onChange={(e) => onChange("username", e.target.value)}
              placeholder="carlos_rodriguez"
              autoComplete="username"
              maxLength={20}
              className={`${FIELD_CLASS} pl-8`}
            />
            {username && (
              <span className="tabular-nums absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                {username.length}/20
              </span>
            )}
          </div>
        </Field>

        {showPassword && (
        <Field label="Contraseña" required htmlFor={`${id}-password`}>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              id={`${id}-password`}
              type={showPwd ? "text" : "password"}
              value={passcode}
              onChange={(e) => onChange("password", e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
              className={`${FIELD_CLASS} pl-8 pr-9`}
            />
            <button
              type="button"
              onClick={() => setShowPwd((prev) => !prev)}
              aria-label={showPwd ? "Ocultar contraseña" : "Mostrar contraseña"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPwd ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </Field>
        )}
      </div>
    </section>
  );
}
