"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen, RadioTower } from "lucide-react";
import { navItems, secondaryNavItems } from "@/components/Options/SidebarOptions";
import { logout } from "@/services/auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { SidebarProps } from "@/types/types";

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

export const Sidebar = ({ isCollapsed, onToggle }: SidebarProps) => {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <aside
      className={cn(
        "sticky top-0 z-40 flex h-screen flex-col justify-between border-r border-slate-300 bg-white py-5 text-slate-900 select-text selection:bg-[#087BFF]/30 selection:text-slate-900 transition-[width] duration-300",
        isCollapsed ? "w-20 px-2" : "w-64 px-3"
      )}
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <div
          className={cn(
            "mb-2 flex px-1",
            isCollapsed ? "justify-center" : "justify-end"
          )}
        >
          <Button
            aria-label={isCollapsed ? "Expandir menú" : "Contraer menú"}
            className="h-7 w-7 rounded-md p-0 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            onClick={onToggle}
            title={isCollapsed ? "Expandir menú" : "Contraer menú"}
            variant="ghost"
          >
            {isCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </Button>
        </div>
        <div
          className={cn(
            "relative mx-1 mb-8 flex items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm",
            isCollapsed ? "h-16" : "h-40 p-5"
          )}
        >
          <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-[#087BFF]/10 blur-2xl" />
          <Link
            href="/dashboard"
            className={cn(
              "group relative flex items-center justify-center",
              isCollapsed ? "h-full w-full" : "flex-col gap-3"
            )}
          >
            {isCollapsed ? (
              <span className="text-2xl font-extrabold leading-none text-[#087BFF]">
                W
              </span>
            ) : (
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#087BFF] p-[2px] shadow-lg shadow-blue-500/25 transition-all duration-300 group-hover:scale-105 group-hover:shadow-blue-500/40">
                <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-slate-50">
                  <RadioTower className="h-8 w-8 text-[#087BFF] transition-transform duration-300 group-hover:scale-110" />
                </div>
              </div>
            )}
            {!isCollapsed && (
              <span className="text-lg font-extrabold leading-none tracking-tight text-slate-900">
                Wanfix
              </span>
            )}
          </Link>
        </div>

        <div className="space-y-2">
          {!isCollapsed && (
            <p className="px-3 text-[10px] font-medium uppercase tracking-wide text-slate-500">
              General
            </p>
          )}
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/" &&
                item.href !== "/dashboard" &&
                pathname.startsWith(`${item.href}/`)) ||
              (item.href === "/dashboard" &&
                (pathname === "/dashboard" ||
                  pathname.startsWith("/dashboard/")));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-3 rounded-lg py-2.5 text-xs font-medium transition-all duration-200",
                  isCollapsed ? "justify-center px-2" : "px-3",
                  isActive
                    ? "bg-[#087BFF] text-white font-semibold shadow-md shadow-blue-950/30"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 transition-colors",
                    isActive ? "text-white" : "text-slate-500 group-hover:text-slate-900"
                  )}
                />
                {!isCollapsed && <span>{item.label}</span>}
                {!isCollapsed && item.badge && (
                  <Badge className="ml-auto rounded-full bg-white/20 px-1.5 py-0.5 text-[9px] font-bold text-white hover:bg-white/20">
                    {item.badge}
                  </Badge>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      <div className={cn("space-y-2", isCollapsed ? "p-1" : "p-3")}>
        <Separator className="mb-3 bg-slate-200" />
        {secondaryNavItems.map((item) => {
          const Icon = item.icon;

          if (item.label === "Cerrar sesión") {
            return (
              <Button
                key={item.href}
                onClick={() => {
                  logout();
                  router.push("/");
                }}
                className="h-auto w-full cursor-pointer justify-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                title={item.label}
                variant="ghost"
              >
                <Icon className="h-4 w-4 text-slate-500" />
                {!isCollapsed && <span>{item.label}</span>}
              </Button>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              title={item.label}
            >
              <Icon className="h-4 w-4 text-slate-500" />
              {!isCollapsed && <span>{item.label}</span>}
            </Link>
          );
        })}

      </div>

    </aside>
  );
};