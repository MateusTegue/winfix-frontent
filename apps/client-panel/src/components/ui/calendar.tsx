"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import type { CalendarProps } from "@/types/types";

const WEEK_DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const MONTHS = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

function isSameDay(first: Date | undefined, second: Date) {
  return Boolean(
    first &&
      first.getFullYear() === second.getFullYear() &&
      first.getMonth() === second.getMonth() &&
      first.getDate() === second.getDate(),
  );
}

export function Calendar({
  selected,
  onSelect,
  className = "",
  defaultMonth,
}: CalendarProps) {
  const [month, setMonth] = useState(
    () => defaultMonth || new Date(2026, 9, 1),
  );
  const days = useMemo(() => {
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(
      month.getFullYear(),
      month.getMonth() + 1,
      0,
    ).getDate();
    const previousMonthDays = new Date(
      month.getFullYear(),
      month.getMonth(),
      0,
    ).getDate();

    return Array.from({ length: 42 }, (_, index) => {
      const dayNumber = index - startOffset + 1;
      if (dayNumber < 1) {
        return new Date(
          month.getFullYear(),
          month.getMonth() - 1,
          previousMonthDays + dayNumber,
        );
      }
      if (dayNumber > daysInMonth) {
        return new Date(
          month.getFullYear(),
          month.getMonth() + 1,
          dayNumber - daysInMonth,
        );
      }
      return new Date(month.getFullYear(), month.getMonth(), dayNumber);
    });
  }, [month]);

  return (
    <div className={`w-fit rounded-lg bg-white p-2 ${className}`}>
      <div className="mb-2 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() =>
            setMonth(
              (current) =>
                new Date(current.getFullYear(), current.getMonth() - 1, 1),
            )
          }
          aria-label="Mes anterior"
          className="flex size-7 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
        >
          <ChevronLeft className="size-4" />
        </button>
        <p className="text-sm font-semibold text-slate-800">
          {MONTHS[month.getMonth()]} {month.getFullYear()}
        </p>
        <button
          type="button"
          onClick={() =>
            setMonth(
              (current) =>
                new Date(current.getFullYear(), current.getMonth() + 1, 1),
            )
          }
          aria-label="Mes siguiente"
          className="flex size-7 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {WEEK_DAYS.map((day) => (
          <span
            key={day}
            className="w-8 py-1 text-center text-[10px] font-medium text-slate-400"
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
              className={`flex size-8 items-center justify-center rounded-md text-xs transition-colors ${
                isCurrentMonth
                  ? "text-slate-700 hover:bg-blue-50"
                  : "text-slate-300"
              } ${isSelected ? "bg-[#087BFF] font-semibold text-white hover:bg-[#0668D8]" : ""}`}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
