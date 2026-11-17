"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";

const Popover = PopoverPrimitive.Root;
const PopoverTrigger = PopoverPrimitive.Trigger;

function PopoverContent({
  className = "",
  children,
  ...props
}: PopoverPrimitive.Popup.Props) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        side="bottom"
        align="start"
        sideOffset={4}
        className="z-50"
      >
        <PopoverPrimitive.Popup
          {...props}
          className={`rounded-md border border-slate-200 bg-white shadow-md ${className}`}
        >
          {children}
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

export { Popover, PopoverContent, PopoverTrigger };
