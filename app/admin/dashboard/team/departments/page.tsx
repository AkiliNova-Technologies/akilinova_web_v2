"use client";

import {
  Building2,
  FolderTree,
  Users,
  Workflow,
  Pencil,
  Trash2,
} from "lucide-react";

import {
  DataTable,
  type TableAction,
  type TableField,
} from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDepartments } from "@/hooks/use-departments";
import { DepartmentForm } from "@/components/team/department-form";
import { ConfirmActionDialog } from "@/components/confirm-action-dialog";
import Button from "@/components/ui/button";
import { PermissionGuard } from "@/components/auth/permission-guard";

type DepartmentRow = {
  id: string;
  name: string;
  description?: string | null;
  color?: string | null;
  icon?: string | null;
  _count?: {
    users: number;
  };
  createdAt: string;
};

export default function DepartmentsPage() {
  const {
    departments,
    loading,
    submitting,
    addDepartment,
    editDepartment,
    removeDepartment,
  } = useDepartments();

  const totalUsers = departments.reduce(
    (total, department) => total + (department._count?.users ?? 0),
    0,
  );

  const cards = [
    {
      title: "Departments",
      value: departments.length,
      footer: {
        primary: "Organizational groups",
      },
      icon: <Building2 className="size-4" />,
    },
    {
      title: "Assigned Users",
      value: totalUsers,
      footer: {
        primary: "Users linked to departments",
      },
      icon: <Users className="size-4" />,
    },
    {
      title: "Structure",
      value: "MVP",
      footer: {
        primary: "Flat department model",
      },
      icon: <FolderTree className="size-4" />,
    },
    {
      title: "Workflow Ready",
      value: "Yes",
      footer: {
        primary: "Useful for filters and reporting",
      },
      icon: <Workflow className="size-4" />,
    },
  ];

  const fields: TableField<DepartmentRow>[] = [
    {
      key: "name",
      header: "Department",
      cell: (_value, row) => (
        <div>
          <p className="font-medium">{row.name}</p>
          <p className="text-xs text-muted-foreground">
            {row.description || "No description provided"}
          </p>
        </div>
      ),
    },
    {
      key: "_count",
      header: "Users",
      cell: (_value, row) => (
        <Badge variant="outline">{row._count?.users ?? 0} users</Badge>
      ),
    },
    {
      key: "color",
      header: "Color",
      cell: (value) =>
        value ? (
          <Badge variant="secondary">{String(value)}</Badge>
        ) : (
          <span className="text-xs text-muted-foreground">Default</span>
        ),
    },
    {
      key: "icon",
      header: "Icon",
      cell: (value) =>
        value ? (
          <span>{String(value)}</span>
        ) : (
          <span className="text-xs text-muted-foreground">None</span>
        ),
    },
    {
      key: "createdAt",
      header: "Created",
      cell: (value) => new Date(String(value)).toLocaleDateString(),
    },
  ];

  const actions: TableAction<DepartmentRow>[] = [
  {
    type: "custom",
    label: "Edit",
    icon: null,
    onClick: () => {},
    render: (department) => (
      <PermissionGuard permission="team.manage">
        <DepartmentForm
          department={department}
          submitting={submitting}
          onSubmit={(data) => editDepartment(department.id, data)}
        />
      </PermissionGuard>
    ),
  },
  {
    type: "custom",
    label: "Delete",
    icon: null,
    onClick: () => {},
    render: (department) => (
      <PermissionGuard permission="team.manage">
        <ConfirmActionDialog
          title="Delete department?"
          description={`This will permanently delete ${department.name}. This action cannot be undone.`}
          confirmLabel="Delete Department"
          destructive
          trigger={
            <Button variant="ghost" size="icon" title="Delete department">
              <Trash2 className="size-4" />
            </Button>
          }
          onConfirm={() => removeDepartment(department.id)}
        />
      </PermissionGuard>
    ),
  },
]

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Departments</CardTitle>
          <p className="text-sm text-muted-foreground">
            Organize users by business function, ownership area, and internal
            responsibility.
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          <SectionCards cards={cards} />

          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                  Department Directory
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Use departments to group users for reporting, filtering,
                  permissions, and workflow ownership.
                </p>
              </div>

              <PermissionGuard permission="team.manage">
  <DepartmentForm submitting={submitting} onSubmit={addDepartment} />
</PermissionGuard>
            </div>

            <DataTable
              data={departments}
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
