import { UserRole } from "@prisma/client"

export async function getPermissions() {
  const response = await fetch("/api/admin/team/permissions")

  if (!response.ok) {
    throw new Error("Failed to fetch permissions")
  }

  return response.json()
}

export async function getRoles() {
  const response = await fetch("/api/admin/team/roles")

  if (!response.ok) {
    throw new Error("Failed to fetch roles")
  }

  return response.json()
}

export async function updateRolePermissions(
  role: UserRole,
  permissionIds: string[]
) {
  const response = await fetch("/api/admin/team/roles", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      role,
      permissionIds,
    }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to update role permissions")
  }

  return response.json()
}