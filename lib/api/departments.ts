export async function getDepartments() {
  const response = await fetch("/api/admin/departments")

  if (!response.ok) {
    throw new Error("Failed to fetch departments")
  }

  return response.json()
}

export async function getDepartment(id: string) {
  const response = await fetch(`/api/admin/departments/${id}`)

  if (!response.ok) {
    throw new Error("Failed to fetch department")
  }

  return response.json()
}

export async function createDepartment(data: {
  name: string
  description?: string
  color?: string
  icon?: string
}) {
  const response = await fetch("/api/admin/departments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to create department")
  }

  return response.json()
}

export async function updateDepartment(
  id: string,
  data: {
    name?: string
    description?: string | null
    color?: string | null
    icon?: string | null
  }
) {
  const response = await fetch(`/api/admin/departments/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to update department")
  }

  return response.json()
}

export async function deleteDepartment(id: string) {
  const response = await fetch(`/api/admin/departments/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to delete department")
  }

  return response.json()
}