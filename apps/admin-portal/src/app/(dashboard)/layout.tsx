import type { ReactNode } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell/DashboardShell";

export const instant = false;

export const metadata = {
  title: "Dashboard | Wanfix",
  description: "Panel de soporte técnico y telecomunicaciones de Wanfix",
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
