import { LayoutDashboard, LogOut, UserRound } from "lucide-react";
import type { NavItem } from "@/types/types";

export const navItems: NavItem[] = [
  { label: "Perfil", href: "/profile", icon: UserRound },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Agenda de servicios", href: "/service-appointment", icon: LayoutDashboard },
];

export const secondaryNavItems: NavItem[] = [
  { label: "Cerrar sesión", href: "/", icon: LogOut },
];
