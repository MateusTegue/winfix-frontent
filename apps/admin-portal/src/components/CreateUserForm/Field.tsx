import type React from "react";

export const FIELD_CLASS =
  "h-9 rounded-sm border-[#CBD5E1] bg-white text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus-visible:border-[#087BFF] focus-visible:ring-1 focus-visible:ring-[#087BFF]/30";

export function SectionLabel({
  icon: Icon,
  label,
}: {
  icon: React.ElementType;
  label: string;
}) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <Icon className="size-4 text-[#087BFF]" />
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </h3>
    </div>
  );
}

export function Field({
  label,
  required,
  htmlFor,
  children,
}: {
  label: string;
  required?: boolean;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="select-none text-xs font-semibold text-[#0F172A]">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}
