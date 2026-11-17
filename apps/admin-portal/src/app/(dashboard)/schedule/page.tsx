import { ScheduleCalendar } from "@/components/Schedule/ScheduleCalendar";

export const instant = false;

export default function SchedulePage() {
  return (
    <main className="flex min-h-0 h-full w-full flex-col gap-4 overflow-hidden rounded-xs bg-[#F1F5F9] px-2 pb-2 pt-20 text-[#0F172A] shadow-sm">
      <div>
        <h1 className="text-xl font-semibold text-[#0F172A]">Agenda</h1>
        <p className="mt-1 text-sm text-slate-500">
          Consulta las solicitudes programadas por fecha.
        </p>
      </div>
      <ScheduleCalendar />
    </main>
  );
}