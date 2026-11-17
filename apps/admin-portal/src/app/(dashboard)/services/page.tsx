import { GetAllServices } from "@/components/GetAllServices/GetAllServices";
import { ChartsServices } from "@/components/chartServices/ChartServices";

export const instant = false;

export default function ServicesPage() {
  return (
    <div className="flex min-h-0 flex-1 w-full flex-col gap-2 rounded-xs bg-[#F1F5F9] px-2 pb-2 pt-20 text-[#0F172A] shadow-sm">
      <ChartsServices />
      <GetAllServices />
    </div>
  );
}
