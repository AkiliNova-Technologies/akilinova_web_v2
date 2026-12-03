export async function getTeams() {
  const response = await fetch("/api/admin/teams")

  if (!response.ok) {
    throw new Error("Failed to fetch teams")
  }

  return response.json()
}

export async function getTeam(id: string) {
  const response = await fetch(`/api/admin/teams/${id}`)

  if (!response.ok) {
    throw new Error("Failed to fetch team")
  }

  return response.json()
}

export async function createTeam(data: {
  name: string
  description?: string
  color?: string
  icon?: string
}) {
  const response = await fetch("/api/admin/teams", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to create team")
  }

  return response.json()
}

export async function updateTeam(
  id: string,
  data: {
    name?: string
    description?: string | null
    color?: string | null
    icon?: string | null
  }
) {
  const response = await fetch(`/api/admin/teams/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to update team")
  }

  return response.json()
}

export async function deleteTeam(id: string) {
  const response = await fetch(`/api/admin/teams/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to delete team")
  }

  return response.json()
}

export async function addTeamMember(teamId: string, userId: string) {
  const response = await fetch(`/api/admin/teams/${teamId}/members`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to add team member")
  }

  return response.json()
}

export async function removeTeamMember(teamId: string, userId: string) {
  const response = await fetch(
    `/api/admin/teams/${teamId}/members?userId=${userId}`,
    {
      method: "DELETE",
    }
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to remove team member")
  }

  return response.json()
}