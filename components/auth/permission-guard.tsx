"use client"

import * as React from "react"

import { usePermission } from "@/hooks/use-permission"

type PermissionGuardProps = {
  permission: string
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function PermissionGuard({
  permission,
  children,
  fallback = null,
}: PermissionGuardProps) {
  const allowed = usePermission(permission)

  if (!allowed) return <>{fallback}</>

  return <>{children}</>
}