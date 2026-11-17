import type { ReactNode } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell/DashboardShell";

export const metadata = {
  title: "Portal de clientes | Wanfix",
  description: "Panel de clientes de Wanfix",
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
