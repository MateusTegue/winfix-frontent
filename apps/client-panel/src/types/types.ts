import type { Button as ButtonPrimitive } from "@base-ui/react/button";
import type { LucideIcon } from "lucide-react";

export type Service = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  imageUrl?: string | null;
  icon?: string | null;
  pricingType: "FIXED" | "QUOTE";
  price: string | null;
  currency: string;
  status: string;
};

export type ServicesResponse = {
  data?: Service[];
  message?: string;
};

export type CreateServiceAppointmentPayload = {
  userId: string;
  serviceId: string;
  description: string;
  address: string;
  requestedDate: string;
};

export type ServiceAppointment = CreateServiceAppointmentPayload & {
  id: string;
  status: string;
  adminNotes: string | null;
  service?: {
    name: string;
  } | null;
};

export type ServiceAppointmentResponse = {
  data?: ServiceAppointment;
  message?: string;
};

export type ServiceAppointmentsResponse = {
  data?: ServiceAppointment[];
  message?: string;
};

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type GerAllServicesProps = {
  value: string;
  onChange: (serviceId: string) => void;
};

export type GetAllAppointmentHistoryProps = {
  onCreate: () => void;
  appointments: ServiceAppointment[];
  isLoading: boolean;
  error: string | null;
};

export type ServiceAppointmentModalProps = {
  userId: string;
  onSuccess: (appointment: ServiceAppointment) => void;
  onClose: () => void;
};

export type CreateServiceAppointmentFormProps = {
  userId: string;
  onSuccess: (appointment: ServiceAppointment) => void;
  onCancel: () => void;
};

export type SidebarProps = {
  isCollapsed: boolean;
  onToggle: () => void;
};

export type ButtonProps = ButtonPrimitive.Props & {
  variant?: "default" | "outline";
};

export type CalendarProps = {
  mode?: "single";
  selected?: Date;
  onSelect?: (date: Date | undefined) => void;
  className?: string;
  captionLayout?: "dropdown";
  defaultMonth?: Date;
};

export type ServiceAppointmentActionsProps = {
  appointmentId: string;
  onView?: (appointmentId: string) => void;
  onEdit?: (appointmentId: string) => void;
  onCancel?: (appointmentId: string) => void;
  onDelete?: (appointmentId: string) => void;
};