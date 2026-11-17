import type { AuthUser } from "@soporte/types";
import type { ComponentProps, ReactNode } from "react";
import { Input } from "@/components/ui/input";


export type UsersResponse = {
  data?: AuthUser[];
  message?: string;
};

export type UserStatus = AuthUser["status"];

export type UserStatusConfig = {
  label: string;
  variant: "default" | "secondary";
};

export const userStatusConfig: Record<string, UserStatusConfig> = {
  ACTIVE: { label: "Activo", variant: "default" },
  INACTIVE: { label: "Inactivo", variant: "secondary" },
  Activo: { label: "Activo", variant: "default" },
  Inactivo: { label: "Inactivo", variant: "secondary" },
};

export type SearchBarProps = ComponentProps<typeof Input> & {
  onFilter?: () => void;
  onSearch?: () => void;
};

export type Role = {
  id: string;
  name: string;
};

export type CreateUserPayload = {
  firstName: string;
  firstMiddleName: string;
  email: string;
  codePhone: string;
  phone: string;
  username: string;
  password: string;
  roleId: string;
};

export type UpdateUserPayload = Omit<CreateUserPayload, "password">;

export interface RolesResponse {
  data: Role[];
  code?: number;
  success?: boolean;
  message?: string;
  errors?: string[];
}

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

export type ServiceAppointment = {
  id: string;
  userId?: string;
  serviceId?: string;
  description: string;
  address: string;
  requestedDate: string;
  status: string;
  adminNotes: string | null;
  user?: AuthUser | null;
  service?: Service | null;
};

export type ServiceAppointmentsResponse = {
  data?: ServiceAppointment[];
  message?: string;
};

export type ServiceAppointmentsTableProps = {
  appointments: ServiceAppointment[];
  isLoading: boolean;
  error: string | null;
  onEdit?: (appointment: ServiceAppointment) => void;
};

export type ServiceAppointmentActionsProps = {
  appointment: ServiceAppointment;
  onView?: (appointment: ServiceAppointment) => void;
  onEdit?: (appointment: ServiceAppointment) => void;
  onDelete?: (appointment: ServiceAppointment) => void;
};

export type ServiceAppointmentsHeaderProps = {
  appointmentCount: number;
  isLoading: boolean;
  error: string | null;
};

export type ServiceAppointmentsFooterProps = {
  appointmentCount: number;
  isLoading: boolean;
  error: string | null;
};

export type CreateServicePayload = Omit<Service, "id" | "status" | "price"> & {
  imageUrl?: string;
  icon?: string;
  price?: string;
};

export type NavItem = {
  label: string;
  href: string;
  icon: import("react").ComponentType<{ className?: string }>;
  badge?: string;
};

export type RequestItem = {
  id: string;
  date: string;
  time: string;
  client: string;
  service: string;
  status: "Pendiente" | "Confirmada" | "Completada";
};

export type CreateUserFormProps = {
  onSuccess?: () => void;
  onCancel?: () => void;
};

export type CreateUserButtonProps = {
  onCancel?: () => void;
  isSubmitting: boolean;
};

export type EditUserFormProps = {
  user: AuthUser;
  onSuccess?: () => void;
  onCancel?: () => void;
};

export type EditUserButtonProps = CreateUserButtonProps;

export type RoleSectionProps = {
  id: string;
  roleId: string;
  roles: Role[];
  rolesLoading: boolean;
  rolesError: string | null;
  fetchRoles: () => Promise<void>;
  onChange: (roleId: string) => void;
};

export type ContactSectionProps = {
  id: string;
  email: string;
  codePhone: string;
  phone: string;
  onChange: (key: "email" | "codePhone" | "phone", value: string) => void;
};

export type CredentialsSectionProps = {
  id: string;
  username: string;
  passcode?: string;
  showPassword?: boolean;
  onChange: (key: "username" | "password", value: string) => void;
};

export type PersonalInfoSectionProps = {
  id: string;
  firstName: string;
  firstMiddleName: string;
  onChange: (key: "firstName" | "firstMiddleName", value: string) => void;
};

export type ServiceFormValues = {
  name: string;
  slug: string;
  description: string;
  category: string;
  imageUrl: string;
  icon: string;
  pricingType: "FIXED" | "QUOTE";
  price: string;
  currency: string;
};

export type ServiceOption = {
  value: string;
  label: string;
};

export type PricingTypeOption = {
  value: "FIXED" | "QUOTE";
  label: string;
};

export type ServiceFeedback = {
  ok: boolean;
  text: string;
};

export type CreateServiceFormProps = {
  onSuccess?: () => void;
  onCancel?: () => void;
};

export type EditServiceFormProps = {
  service: Service;
  onSuccess?: () => void;
  onCancel?: () => void;
};

export type EditServiceButtonProps = {
  onCancel?: () => void;
  saving: boolean;
};

export type CreateServiceButtonProps = EditServiceButtonProps;

export type ServiceInfoSectionProps = {
  form: ServiceFormValues;
  categories: ServiceOption[];
  fieldClass: string;
  onChange: <K extends keyof ServiceFormValues>(
    key: K,
    value: ServiceFormValues[K],
  ) => void;
  onNameChange: (name: string) => void;
};

export type ServicePricingSectionProps = {
  form: ServiceFormValues;
  pricingTypes: PricingTypeOption[];
  onChange: <K extends keyof ServiceFormValues>(
    key: K,
    value: ServiceFormValues[K],
  ) => void;
  fieldClass: string;
};

export type ServiceMediaSectionProps = {
  form: ServiceFormValues;
  onChange: <K extends keyof ServiceFormValues>(
    key: K,
    value: ServiceFormValues[K],
  ) => void;
  fieldClass: string;
};

export type ServiceRowActionsProps = {
  service: Service;
  onEdit?: (service: Service) => void;
  onDelete?: (service: Service) => void;
};

export type ServiceItemsTableProps = {
  services: Service[];
  isLoading: boolean;
  error: string | null;
  onEdit?: (service: Service) => void;
  onDelete?: (service: Service) => void;
};

export type DeleteUserDialogProps = {
  user: AuthUser;
  onSuccess?: () => void;
  onCancel?: () => void;
};

export type DeleteServiceDialogProps = {
  service: Service;
  onSuccess?: () => void;
  onCancel?: () => void;
};

export type UserHeaderTableProps = {
  className?: string;
};

export type UserToolbarProps = {
  userCount: number;
  isLoading: boolean;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onRefresh: () => void;
  onCreate: () => void;
};

export type UserFormModalProps = {
  title: string;
  description: string;
  children: ReactNode;
  onClose: () => void;
  icon: ReactNode;
};

export type UserTableSkeletonProps = {
  rows?: number;
};

export type UserFooterTableProps = {
  totalUsers?: number;
  filteredCount?: number;
  isLoading?: boolean;
  error?: string | null;
  className?: string;
  children?: ReactNode;
};

export type GetAllUserProps = {
  className?: string;
  onEdit?: (user: AuthUser) => void;
  onView?: (user: AuthUser) => void;
  onDelete?: (user: AuthUser) => void;
  onToggleStatus?: (user: AuthUser) => void;
};

export type UserRowActionsProps = {
  user: AuthUser;
  onEdit?: (user: AuthUser) => void;
  onView?: (user: AuthUser) => void;
  onDelete?: (user: AuthUser) => void;
  onToggleStatus?: (user: AuthUser) => void;
};

export type UserItemRowProps = UserRowActionsProps;

export type UserItemsTableProps = {
  users: AuthUser[];
  isLoading: boolean;
  error: string | null;
  colSpan?: number;
  className?: string;
  onEdit?: (user: AuthUser) => void;
  onView?: (user: AuthUser) => void;
  onDelete?: (user: AuthUser) => void;
  onToggleStatus?: (user: AuthUser) => void;
};

export type CalendarProps = {
  mode?: "single";
  selected?: Date;
  onSelect?: (date: Date | undefined) => void;
  className?: string;
};

export type SidebarProps = {
  isCollapsed: boolean;
  onToggle: () => void;
};
