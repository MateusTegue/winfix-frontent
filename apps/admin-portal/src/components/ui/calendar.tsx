"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { CalendarProps } from "@/types/types";

const WEEK_DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const MONTHS = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

function isSameDay(first: Date | undefined, second: Date) {
  return Boolean(
    first &&
      first.getFullYear() === second.getFullYear() &&
      first.getMonth() === second.getMonth() &&
      first.getDate() === second.getDate(),
  );
}

export function Calendar({ selected, onSelect, className }: CalendarProps) {
  const [month, setMonth] = useState(() => {
    const initialDate = selected ?? new Date();
    return new Date(initialDate.getFullYear(), initialDate.getMonth(), 1);
  });
  const days = useMemo(() => {
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const previousMonthDays = new Date(month.getFullYear(), month.getMonth(), 0).getDate();

    return Array.from({ length: 42 }, (_, index) => {
      const dayNumber = index - startOffset + 1;
      if (dayNumber < 1) {
        return new Date(month.getFullYear(), month.getMonth() - 1, previousMonthDays + dayNumber);
      }
      if (dayNumber > daysInMonth) {
        return new Date(month.getFullYear(), month.getMonth() + 1, dayNumber - daysInMonth);
      }
      return new Date(month.getFullYear(), month.getMonth(), dayNumber);
    });
  }, [month]);

  function changeMonth(offset: number) {
    setMonth((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1));
  }

  return (
    <div className={cn("w-full overflow-hidden rounded-none border border-slate-200 bg-white", className)}>
      <div className="flex items-center justify-between px-4 py-3">
        <button
          type="button"
          onClick={() => changeMonth(-1)}
          aria-label="Mes anterior"
          className="flex size-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-blue-50 hover:text-[#087BFF]"
        >
          <ChevronLeft className="size-4" />
        </button>
        <p className="text-sm font-semibold text-[#0F172A]">
          {MONTHS[month.getMonth()]} {month.getFullYear()}
        </p>
        <button
          type="button"
          onClick={() => changeMonth(1)}
          aria-label="Mes siguiente"
          className="flex size-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-blue-50 hover:text-[#087BFF]"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 border-y border-slate-200">
        {WEEK_DAYS.map((day) => (
          <span
            key={day}
            className="border-r border-white/30 bg-[#087BFF] py-2.5 text-center text-[11px] font-semibold text-white last:border-r-0"
          >
            {day}
          </span>
        ))}
        {days.map((day) => {
          const isCurrentMonth = day.getMonth() === month.getMonth();
          const isSelected = isSameDay(selected, day);
          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => onSelect?.(day)}
              className={cn(
                "flex h-12 min-h-0 items-center justify-center border-b border-r border-slate-200 text-sm transition-colors last:border-r-0 sm:h-14 md:h-16 lg:h-[92px]",
                isCurrentMonth
                  ? "text-slate-700 hover:bg-blue-50"
                  : "bg-slate-50 text-slate-300 hover:bg-slate-100",
                isSelected && "bg-[#087BFF] font-semibold text-white hover:bg-[#0668D8]",
              )}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
