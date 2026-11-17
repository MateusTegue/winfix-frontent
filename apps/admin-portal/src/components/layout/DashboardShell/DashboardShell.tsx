"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import { Header } from "@/components/layout/Header/Header";
import { Sidebar } from "@/components/layout/Sidebar/Sidebar";

export const DashboardShell = ({ children }: { children: ReactNode }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#F1F5F9] text-[#0F172A]">
      <Sidebar
        isCollapsed={isCollapsed}
        onToggle={() => setIsCollapsed((collapsed) => !collapsed)}
      />
      <div className="flex min-w-0 flex-1 flex-col h-full overflow-hidden bg-[#F1F5F9]">
        <Header isSidebarCollapsed={isCollapsed} />
        <main className="flex min-h-0 w-full min-w-0 flex-1 flex-col p-0 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
