import { GetAllUser } from "@/components/GetAllUser/UserListTable";
import { ChartsClients } from "@/components/chartClients/ChartClients";

export const instant = false;

export default function DashboardPage() {
  return (
    <div className="flex min-h-0 flex-1 w-full flex-col gap-2 rounded-xs bg-[#F1F5F9] px-2 pb-2 pt-20 text-[#0F172A] shadow-sm">
      <ChartsClients />
      <GetAllUser />
    </div>
  );
}