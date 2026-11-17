import { Button as ButtonPrimitive } from "@base-ui/react/button";
import type { ButtonProps } from "@/types/types";

export function Button({
  className = "",
  variant = "default",
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      {...props}
      className={`inline-flex items-center justify-center rounded-md text-sm font-medium outline-none transition-colors disabled:pointer-events-none disabled:opacity-50 ${
        variant === "outline"
          ? "border border-slate-300 bg-white hover:bg-slate-50"
          : "bg-[#087BFF] text-white hover:bg-blue-600"
      } ${className}`}
    />
  );
}
