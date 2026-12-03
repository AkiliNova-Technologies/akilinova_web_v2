"use client"

import * as React from "react"
import { Shield } from "lucide-react"
import { UserRole } from "@prisma/client"

import Button from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

type Permission = {
  id: string
  name: string
  code: string
  module: string
  action: string
  description?: string | null
}

type RolePermissionManagerProps = {
  role: UserRole
  permissions: Permission[]
  assignedPermissions: Permission[]
  groupedPermissions: Record<string, Permission[]>
  submitting?: boolean
  onSave: (role: UserRole, permissionIds: string[]) => Promise<void> | void
}

export function RolePermissionManager({
  role,
  assignedPermissions,
  groupedPermissions,
  submitting,
  onSave,
}: RolePermissionManagerProps) {
  const [open, setOpen] = React.useState(false)

  const [selectedPermissionIds, setSelectedPermissionIds] = React.useState<
    string[]
  >(assignedPermissions.map((permission) => permission.id))

  React.useEffect(() => {
    setSelectedPermissionIds(assignedPermissions.map((permission) => permission.id))
  }, [assignedPermissions])

  function togglePermission(permissionId: string) {
    setSelectedPermissionIds((current) =>
      current.includes(permissionId)
        ? current.filter((id) => id !== permissionId)
        : [...current, permissionId]
    )
  }

  async function handleSave() {
    await onSave(role, selectedPermissionIds)
    setOpen(false)
  }

  const formattedRole = role.replace("_", " ").toLowerCase()

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" title="Manage permissions">
          <Shield className="size-4" />
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Manage {formattedRole} permissions</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {Object.entries(groupedPermissions).map(([moduleName, permissions]) => (
  <div key={moduleName} className="rounded-2xl border">
              <div className="flex items-center justify-between border-b p-4">
                <div>
                  <h3 className="text-sm font-semibold capitalize">{moduleName}</h3>
                  <p className="text-xs text-muted-foreground">
                    {permissions.length} permission(s)
                  </p>
                </div>

                <Badge variant="outline" className="capitalize">
                  {moduleName}
                </Badge>
              </div>

              <div className="grid gap-3 p-4 sm:grid-cols-2">
                {permissions.map((permission) => {
                  const checked = selectedPermissionIds.includes(permission.id)

                  return (
                    <label
                      key={permission.id}
                      className="flex cursor-pointer items-start gap-3 rounded-xl border p-3 hover:bg-muted/50"
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={() => togglePermission(permission.id)}
                      />

                      <div className="space-y-1">
                        <p className="text-sm font-medium">{permission.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {permission.code}
                        </p>
                      </div>
                    </label>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <DialogFooter>
          <Button onClick={handleSave} disabled={submitting}>
            {submitting ? "Saving..." : "Save Permissions"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}