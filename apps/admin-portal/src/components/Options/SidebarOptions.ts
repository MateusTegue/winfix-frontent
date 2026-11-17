import {
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  LogIn,
  Package,
  ReceiptText,
  Users,
  Wrench,
} from "lucide-react";
import type { NavItem } from "@/types/types";

export const navItems: NavItem[] = [
  { label: "Perfil", href: "/profile", icon: Users },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Clientes", href: "/clients", icon: Users },
  { label: "Servicios", href: "/services", icon: Wrench },
  { label: "Agenda", href: "/schedule", icon: CalendarDays },
  { label: "Inventario", href: "/inventory", icon: Package },
  { label: "Órdenes de trabajo", href: "/work-orders", icon: ClipboardList },
  { label: "Facturación", href: "/billing", icon: ReceiptText },
];

export const secondaryNavItems: NavItem[] = [
  { label: "Cerrar sesión", href: "/login", icon: LogIn },
];
