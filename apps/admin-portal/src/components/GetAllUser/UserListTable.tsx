"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Pencil, Plus } from "lucide-react";
import { cn } from "cn";
import type { AuthUser } from "@soporte/types";

import { Table } from "@/components/ui/table";
import { getAllUsers } from "@/services/user";
import { CreateUserForm } from "@/components/CreateUserForm/CreateUserForm";
import { EditUserForm } from "@/components/EditUserForm/EditUserForm";
import { DeleteUserDialog } from "@/components/DeleteUserDialog/DeleteUserDialog";

import { UserFooterTable } from "@/components/GetAllUser/UserFooterTable";
import { UserHeaderTable } from "@/components/GetAllUser/UserHeaderTable";
import { UserItemsTable } from "@/components/GetAllUser/UserItemsTable";
import { UserFormModal } from "@/components/GetAllUser/UserFormModal";
import { UserToolbar } from "@/components/GetAllUser/UserToolbar";
import type { GetAllUserProps } from "@/types/types";

export const GetAllUser = ({
  className,
  onEdit,
  onView,
  onDelete,
  onToggleStatus,
}: GetAllUserProps = {}) => {
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AuthUser | null>(null);
  const [deletingUser, setDeletingUser] = useState<AuthUser | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow =
      isCreateOpen || editingUser || deletingUser ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isCreateOpen, editingUser, deletingUser]);

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      setUsers(await getAllUsers());
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "No fue posible cargar los usuarios.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    const query = searchQuery.toLowerCase().trim();

    return users.filter((u) => {
      const fullName = [u.firstName, u.firstMiddleName]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const username = (u.username ?? "").toLowerCase();
      const email = (u.email ?? "").toLowerCase();
      const phone = [u.codePhone, u.phone].filter(Boolean).join(" ").toLowerCase();
      const role = (u.role?.name ?? "").toLowerCase();

      return (
        fullName.includes(query) ||
        username.includes(query) ||
        email.includes(query) ||
        phone.includes(query) ||
        role.includes(query)
      );
    });
  }, [users, searchQuery]);

  return (
    <div
      className={cn(
        "flex min-h-0 flex-1 w-full flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm",
        className,
      )}
    >
      <UserToolbar
        userCount={users.length}
        isLoading={isLoading}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onRefresh={() => void loadUsers()}
        onCreate={() => setIsCreateOpen(true)}
      />

      {/* Scrollable Table Area (expands downwards and takes all remaining free space) */}
      <div className="relative min-h-0 flex-1 overflow-auto">
        <Table>
          <UserHeaderTable />
          <UserItemsTable
            users={filteredUsers}
            isLoading={isLoading}
            error={error}
            onEdit={(user) => {
              onEdit?.(user);
              if (!onEdit) setEditingUser(user);
            }}
            onView={onView}
            onDelete={(user) => {
              onDelete?.(user);
              if (!onDelete) setDeletingUser(user);
            }}
            onToggleStatus={onToggleStatus}
          />
        </Table>
      </div>

      <UserFooterTable
        totalUsers={users.length}
        filteredCount={filteredUsers.length}
        isLoading={isLoading}
        error={error}
      />

      {isCreateOpen && (
        <UserFormModal
          title="Crear nuevo usuario"
          description="Completa los campos para registrar un usuario"
          icon={<Plus className="size-4" />}
          onClose={() => setIsCreateOpen(false)}
        >
          <CreateUserForm
            onSuccess={() => {
              setIsCreateOpen(false);
              void loadUsers();
            }}
            onCancel={() => setIsCreateOpen(false)}
          />
        </UserFormModal>
      )}

      {editingUser && (
        <UserFormModal
          title="Editar usuario"
          description="Actualiza la información del usuario"
          icon={<Pencil className="size-4" />}
          onClose={() => setEditingUser(null)}
        >
          <EditUserForm
            user={editingUser}
            onSuccess={() => {
              setEditingUser(null);
              void loadUsers();
            }}
            onCancel={() => setEditingUser(null)}
          />
        </UserFormModal>
      )}

      {deletingUser && (
        <div
          role="presentation"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
        >
          <DeleteUserDialog
            user={deletingUser}
            onSuccess={() => {
              setDeletingUser(null);
              void loadUsers();
            }}
            onCancel={() => setDeletingUser(null)}
          />
        </div>
      )}
    </div>
  );
};

export const UserListTable = GetAllUser;

export { UserFooterTable } from "@/components/GetAllUser/UserFooterTable";
export { UserHeaderTable } from "@/components/GetAllUser/UserHeaderTable";
export { UserItemRow, UserItemsTable, UserRowActions } from "@/components/GetAllUser/UserItemsTable";
export { UserTableSkeleton } from "@/components/GetAllUser/UserTableSkeleton";
