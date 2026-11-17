import { ChartsServicesAppointments } from "@/components/ChartServiceAppoiment/CahrtServiceAppoiment";
import { ServiceAppointmentManager } from "@/components/ServiceAppointment/ServiceAppointmentManager";

export default function AppointmentPage() {
  return (
    <div className="flex min-h-0 w-full flex-1 flex-col gap-2 rounded-xs bg-[#F1F5F9] px-2 pb-2 pt-20 text-[#0F172A] shadow-sm">
      <ChartsServicesAppointments />
      <ServiceAppointmentManager />
    </div>
  );
}
