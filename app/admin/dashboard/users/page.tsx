"use client";

import { ShieldCheck, Trash2, UserPlus, Users, UserX } from "lucide-react";
import { AuthProvider, UserRole, UserStatus } from "@prisma/client";

import {
  DataTable,
  type TableAction,
  type TableField,
} from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import { Badge } from "@/components/ui/badge";
import { UserRoleBadge } from "@/components/users/user-role-badge";
import { UserStatusBadge } from "@/components/users/user-status-badge";
import { useUsers } from "@/hooks/use-users";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserForm } from "@/components/users/user-form";
import { useDepartments } from "@/hooks/use-departments";
import { UserDetailsDrawer } from "@/components/users/user-details-drawer";
import { Button } from "@/components/ui/button";
import { ConfirmActionDialog } from "@/components/confirm-action-dialog";
import { PermissionGuard } from "@/components/auth/permission-guard";

type UserRow = {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
  role: UserRole;
  status: UserStatus;
  provider: AuthProvider;
  departmentId?: string | null;
  department?: {
    id: string;
    name: string;
  } | null;
  lastLoginAt?: string | null;
};

export default function UsersPage() {
  const {
    users,
    stats,
    loading,
    submitting,
    addUser,
    editUser,
    changeUserStatus,
    removeUser,
  } = useUsers();

  const { departments } = useDepartments();

  const activeUsers =
    stats?.byStatus?.find((item: unknown) => item.status === "ACTIVE")?._count
      ?.id ?? 0;

  const invitedUsers =
    stats?.byStatus?.find((item: unknown) => item.status === "INVITED")?._count
      ?.id ?? 0;

  const suspendedUsers =
    stats?.byStatus?.find((item: unknown) => item.status === "SUSPENDED")?._count
      ?.id ?? 0;

  const superAdmins =
    stats?.byRole?.find((item: unknown) => item.role === "SUPER_ADMIN")?._count
      ?.id ?? 0;

  const cards = [
    {
      title: "Total Users",
      value: stats?.total ?? 0,
      footer: {
        primary: "Registered admin users",
      },
      icon: <Users className="size-4" />,
    },
    {
      title: "Active Users",
      value: activeUsers,
      footer: {
        primary: "Can access the dashboard",
      },
      icon: <ShieldCheck className="size-4" />,
    },
    {
      title: "Invited Users",
      value: invitedUsers,
      footer: {
        primary: "Pending access setup",
      },
      icon: <UserPlus className="size-4" />,
    },
    {
      title: "Suspended Users",
      value: suspendedUsers,
      footer: {
        primary: `${superAdmins} super admin(s) available`,
      },
      icon: <UserX className="size-4" />,
    },
  ];

  const fields: TableField<UserRow>[] = [
    {
      key: "name",
      header: "User",
      cell: (_value, row) => (
        <div>
          <p className="font-medium">{row.name}</p>
          <p className="text-xs text-muted-foreground">{row.email}</p>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      cell: (value) => <UserRoleBadge role={value as UserRole} />,
    },
    {
      key: "status",
      header: "Status",
      cell: (value) => <UserStatusBadge status={value as UserStatus} />,
    },
    {
      key: "department",
      header: "Department",
      cell: (_value, row) =>
        row.department ? (
          <Badge variant="outline">{row.department.name}</Badge>
        ) : (
          <span className="text-xs text-muted-foreground">Not assigned</span>
        ),
    },
    {
      key: "provider",
      header: "Provider",
      cell: (value) => <Badge variant="secondary">{String(value)}</Badge>,
    },
    {
      key: "lastLoginAt",
      header: "Last Login",
      cell: (value) =>
        value ? (
          <span>{new Date(String(value)).toLocaleDateString()}</span>
        ) : (
          <span className="text-xs text-muted-foreground">Never</span>
        ),
    },
  ];

  const actions: TableAction<UserRow>[] = [
    {
      type: "custom",
      label: "View",
      icon: null,
      onClick: () => {},
      render: (user) => (
        <PermissionGuard permission="users.view">
          <UserDetailsDrawer user={user} />
        </PermissionGuard>
      ),
    },
    {
      type: "custom",
      label: "Edit",
      icon: null,
      onClick: () => {},
      render: (user) => (
        <PermissionGuard permission="users.update">
          <UserForm
            user={user}
            departments={departments}
            submitting={submitting}
            onSubmit={(data) => editUser(user.id, data)}
          />
        </PermissionGuard>
      ),
    },
    {
      type: "custom",
      label: "Activate",
      icon: null,
      onClick: () => {},
      render: (user) => (
        <PermissionGuard permission="users.update">
          <Button
            variant="ghost"
            size="icon"
            title="Activate user"
            disabled={user.status === "ACTIVE"}
            onClick={() => changeUserStatus(user.id, "ACTIVE")}
          >
            <ShieldCheck className="size-4" />
          </Button>
        </PermissionGuard>
      ),
    },
    {
      type: "custom",
      label: "Suspend",
      icon: null,
      onClick: () => {},
      render: (user) => (
        <PermissionGuard permission="users.update">
          <Button
            variant="ghost"
            size="icon"
            title="Suspend user"
            disabled={user.status === "SUSPENDED"}
            onClick={() => changeUserStatus(user.id, "SUSPENDED")}
          >
            <UserX className="size-4" />
          </Button>
        </PermissionGuard>
      ),
    },
    {
      type: "custom",
      label: "Delete",
      icon: null,
      onClick: () => {},
      render: (user) => (
        <PermissionGuard permission="users.delete">
          <ConfirmActionDialog
            title="Delete user?"
            description={`This will permanently delete ${user.name}. This action cannot be undone.`}
            confirmLabel="Delete User"
            destructive
            trigger={
              <Button variant="ghost" size="icon" title="Delete user">
                <Trash2 className="size-4" />
              </Button>
            }
            onConfirm={() => removeUser(user.id)}
          />
        </PermissionGuard>
      ),
    },
  ];

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Users</CardTitle>
          <p className="text-sm text-muted-foreground">
            Manage admin users, access status, roles, departments, and team
            membership.
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          <SectionCards cards={cards} />

          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">
                  Team Members
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Manage team members, their roles, and access permissions
                </p>
              </div>

              <PermissionGuard permission="users.create">
                <UserForm
                  departments={departments}
                  submitting={submitting}
                  onSubmit={addUser}
                />
              </PermissionGuard>
            </div>

            <DataTable
              data={users}
              fields={fields}
              actions={actions}
              loading={loading}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
