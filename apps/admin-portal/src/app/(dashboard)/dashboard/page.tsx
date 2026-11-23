import { AppointmentsProvider } from "@/components/TableOrdenes/AppointmentsContext";
import { Charts } from "@/components/Charts/Charts";
import { BarAction } from "@/components/layout/BarActions/BarActions";
import { TableOrdenes } from "@/components/TableOrdenes/TableOrdenes";

export const instant = false;

export default function DashboardPage() {
  return (
    <main className="flex min-h-0 h-full w-full flex-col gap-2 rounded-xs bg-[#F1F5F9] px-2 pb-2 pt-20 text-[#0F172A] shadow-sm">
      <Charts />
      <AppointmentsProvider>
      <BarAction />
      <TableOrdenes />
      </AppointmentsProvider>
    </main>
  );
}