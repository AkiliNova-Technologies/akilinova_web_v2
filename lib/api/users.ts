import { UserRole, UserStatus, AuthProvider } from "@prisma/client"

export type UsersQuery = {
  search?: string
  role?: UserRole | "ALL"
  status?: UserStatus | "ALL"
  provider?: AuthProvider | "ALL"
  departmentId?: string
}

function buildQuery(params?: UsersQuery) {
  const searchParams = new URLSearchParams()

  if (!params) return ""

  if (params.search) searchParams.set("search", params.search)
  if (params.role && params.role !== "ALL") searchParams.set("role", params.role)
  if (params.status && params.status !== "ALL") searchParams.set("status", params.status)
  if (params.provider && params.provider !== "ALL") searchParams.set("provider", params.provider)
  if (params.departmentId) searchParams.set("departmentId", params.departmentId)

  const query = searchParams.toString()
  return query ? `?${query}` : ""
}

export async function getUsers(params?: UsersQuery) {
  const response = await fetch(`/api/admin/users${buildQuery(params)}`)

  if (!response.ok) {
    throw new Error("Failed to fetch users")
  }

  return response.json()
}

export async function getUser(id: string) {
  const response = await fetch(`/api/admin/users/${id}`)

  if (!response.ok) {
    throw new Error("Failed to fetch user")
  }

  return response.json()
}

export async function createUser(data: {
  name: string
  email: string
  avatar?: string
  role?: UserRole
  status?: UserStatus
  provider?: AuthProvider
  departmentId?: string | null
}) {
  const response = await fetch("/api/admin/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to create user")
  }

  return response.json()
}

export async function updateUser(
  id: string,
  data: {
    name?: string
    email?: string
    avatar?: string | null
    role?: UserRole
    status?: UserStatus
    departmentId?: string | null
  }
) {
  const response = await fetch(`/api/admin/users/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to update user")
  }

  return response.json()
}

export async function deleteUser(id: string) {
  const response = await fetch(`/api/admin/users/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to delete user")
  }

  return response.json()
}

export async function updateUserStatus(id: string, status: UserStatus) {
  const response = await fetch(`/api/admin/users/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to update user status")
  }

  return response.json()
}

export async function updateUserRole(id: string, role: UserRole) {
  const response = await fetch(`/api/admin/users/${id}/role`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ role }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to update user role")
  }

  return response.json()
}