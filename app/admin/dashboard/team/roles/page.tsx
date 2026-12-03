"use client"

import { Shield, ShieldCheck, Users, KeyRound } from "lucide-react"
import { UserRole } from "@prisma/client"

import { DataTable, type TableAction, type TableField } from "@/components/data-table"
import { SectionCards } from "@/components/section-cards"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { usePermissions } from "@/hooks/use-permissions"
import { RolePermissionManager } from "@/components/team/role-permission-manager"
import { PermissionGuard } from "@/components/auth/permission-guard"

type RoleRow = {
  id: string
  role: UserRole
  usersCount: number
  permissionsCount: number
  permissions: unknown[]
}

export default function RolesPage() {
  const {
  roles,
  permissions,
  groupedPermissions,
  loading,
  submitting,
  saveRolePermissions,
} = usePermissions()

  const totalAssignedUsers = roles.reduce(
    (total, role) => total + (role.usersCount ?? 0),
    0
  )

  const superAdminPermissions =
    roles.find((item) => item.role === "SUPER_ADMIN")?.permissionsCount ?? 0

  const rows: RoleRow[] = roles.map((role) => ({
    id: role.role,
    ...role,
  }))

  const cards = [
    {
      title: "System Roles",
      value: roles.length,
      footer: {
        primary: "Predefined access levels",
      },
      icon: <Shield className="size-4" />,
    },
    {
      title: "Permissions",
      value: permissions.length,
      footer: {
        primary: "Available access rules",
      },
      icon: <KeyRound className="size-4" />,
    },
    {
      title: "Assigned Users",
      value: totalAssignedUsers,
      footer: {
        primary: "Users mapped to roles",
      },
      icon: <Users className="size-4" />,
    },
    {
      title: "Super Admin Access",
      value: superAdminPermissions,
      footer: {
        primary: "Permissions granted",
      },
      icon: <ShieldCheck className="size-4" />,
    },
  ]

  const fields: TableField<RoleRow>[] = [
    {
      key: "role",
      header: "Role",
      cell: (value) => (
        <div>
          <p className="font-medium">
            {String(value).replace("_", " ").toLowerCase()}
          </p>
          <p className="text-xs text-muted-foreground">
            System-level role preset
          </p>
        </div>
      ),
    },
    {
      key: "usersCount",
      header: "Users",
      cell: (value) => <Badge variant="outline">{String(value)} users</Badge>,
    },
    {
      key: "permissionsCount",
      header: "Permissions",
      cell: (value) => (
        <Badge variant="secondary">{String(value)} permissions</Badge>
      ),
    },
    {
      key: "permissions",
      header: "Modules",
      cell: (_value, row) => {
        const modules = Array.from(
          new Set(row.permissions.map((permission) => permission.moduleName))
        )

        return modules.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {modules.slice(0, 3).map((moduleName) => (
              <Badge key={moduleName} variant="outline">
                {moduleName}
              </Badge>
            ))}

            {modules.length > 3 && (
              <Badge variant="secondary">+{modules.length - 3}</Badge>
            )}
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">
            No permissions assigned
          </span>
        )
      },
    },
  ]

const actions: TableAction<RoleRow>[] = [
  {
    type: "custom",
    label: "Manage Permissions",
    icon: null,
    onClick: () => {},
    render: (role) => (
      <PermissionGuard permission="team.manage">
        <RolePermissionManager
          role={role.role}
          permissions={permissions}
          assignedPermissions={role.permissions}
          groupedPermissions={groupedPermissions}
          submitting={submitting}
          onSave={saveRolePermissions}
        />
      </PermissionGuard>
    ),
  },
]

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Roles & Permissions</CardTitle>
          <p className="text-sm text-muted-foreground">
            Review system roles, assigned users, and permission coverage across
            dashboard modules.
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          <SectionCards cards={cards} />

          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                  Role Directory
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Manage role-based access foundations for users, CMS, calendar,
                  notifications, and team workflows.
                </p>
              </div>
            </div>

            <DataTable
              data={rows}
              fields={fields}
              actions={actions}
              loading={loading}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}