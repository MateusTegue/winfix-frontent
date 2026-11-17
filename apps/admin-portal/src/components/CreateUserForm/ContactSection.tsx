import { useState } from "react";
import { Mail, Phone, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Field, FIELD_CLASS } from "./Field";
import type { ContactSectionProps } from "@/types/types";

const PHONE_CODES = [
  { code: "+57", country: "Colombia", flag: "🇨🇴" },
  { code: "+1", country: "Estados Unidos", flag: "🇺🇸" },
  { code: "+34", country: "España", flag: "🇪🇸" },
  { code: "+52", country: "México", flag: "🇲🇽" },
  { code: "+54", country: "Argentina", flag: "🇦🇷" },
  { code: "+56", country: "Chile", flag: "🇨🇱" },
  { code: "+51", country: "Perú", flag: "🇵🇪" },
  { code: "+58", country: "Venezuela", flag: "🇻🇪" },
  { code: "+593", country: "Ecuador", flag: "🇪🇨" },
];

export function ContactSection({
  id,
  email,
  codePhone,
  phone,
  onChange,
}: ContactSectionProps) {
  const [showCodeMenu, setShowCodeMenu] = useState(false);
  const selectedCode = PHONE_CODES.find((c) => c.code === codePhone) ?? PHONE_CODES[0];

  return (
    <section>
      <div className="flex flex-col gap-3">
        <Field label="Correo electrónico" required htmlFor={`${id}-email`}>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              id={`${id}-email`}
              type="email"
              value={email}
              onChange={(e) => onChange("email", e.target.value)}
              placeholder="usuario@gmail.com"
              autoComplete="email"
              className={`${FIELD_CLASS} pl-8`}
            />
          </div>
        </Field>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[148px_1fr]">
          <Field label="Código de país" required htmlFor={`${id}-codePhone`}>
            <div className="relative">
              <button
                id={`${id}-codePhone`}
                type="button"
                onClick={() => setShowCodeMenu((prev) => !prev)}
                className="flex h-9 w-full items-center justify-between gap-1.5 rounded-sm border border-[#CBD5E1] bg-white px-2.5 text-sm text-[#0F172A] focus-visible:border-[#087BFF] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#087BFF]/30"
              >
                <span className="flex items-center gap-1.5">
                  <span className="text-base leading-none">{selectedCode.flag}</span>
                  <span className="font-medium text-slate-700">{selectedCode.code}</span>
                </span>
                <ChevronDown
                  className={`size-3.5 shrink-0 text-slate-400 transition-transform ${showCodeMenu ? "rotate-180" : ""
                    }`}
                />
              </button>

              {showCodeMenu && (
                <div className="absolute left-0 top-full z-50 mt-1 max-h-56 w-52 overflow-y-auto rounded-sm border border-slate-200 bg-white shadow-lg">
                  {PHONE_CODES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        onChange("codePhone", item.code);
                        setShowCodeMenu(false);
                      }}
                      className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs transition-colors hover:bg-blue-50 ${codePhone === item.code
                          ? "bg-blue-50 font-semibold text-[#087BFF]"
                          : "text-slate-700"
                        }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{item.flag}</span>
                        <span>{item.country}</span>
                      </span>
                      <span className="text-slate-400">{item.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Field>

          <Field label="Número de teléfono" required htmlFor={`${id}-phone`}>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                id={`${id}-phone`}
                type="tel"
                value={phone}
                onChange={(e) => onChange("phone", e.target.value.replace(/\D/g, ""))}
                placeholder="3001234567"
                autoComplete="tel-national"
                maxLength={15}
                className={`${FIELD_CLASS} pl-8`}
              />
            </div>
          </Field>
        </div>
      </div>
    </section>
  );
}
