"use client"

import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"
import { UserRole } from "@prisma/client"

import {
  getPermissions,
  getRoles,
  updateRolePermissions,
} from "@/lib/api/permissions"

export function usePermissions() {
  const [permissions, setPermissions] = useState<unknown[]>([])
  const [groupedPermissions, setGroupedPermissions] = useState<Record<string, unknown[]>>({})
  const [roles, setRoles] = useState<unknown[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const loadData = useCallback(async () => {
    try {
      setLoading(true)

      const [permissionsData, rolesData] = await Promise.all([
        getPermissions(),
        getRoles(),
      ])

      setPermissions(permissionsData.permissions || [])
      setGroupedPermissions(permissionsData.grouped || {})
      setRoles(rolesData.roles || [])
    } catch {
      toast.error("Failed to load permissions")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  async function saveRolePermissions(role: UserRole, permissionIds: string[]) {
    try {
      setSubmitting(true)
      await updateRolePermissions(role, permissionIds)
      toast.success("Role permissions updated")
      await loadData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update permissions")
    } finally {
      setSubmitting(false)
    }
  }

  return {
    permissions,
    groupedPermissions,
    roles,
    loading,
    submitting,
    refresh: loadData,
    saveRolePermissions,
  }
}