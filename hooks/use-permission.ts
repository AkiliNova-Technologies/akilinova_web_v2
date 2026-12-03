"use client"

import { UserRole } from "@prisma/client"

import { useCurrentAdmin } from "@/hooks/use-current-admin"
import { hasPermission } from "@/lib/permissions"

export function usePermission(permission: string) {
  const { user } = useCurrentAdmin()

  return hasPermission(user?.role as UserRole | undefined, permission)
}