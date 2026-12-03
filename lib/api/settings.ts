export async function getSettingsGroup<T>(group: string): Promise<T> {
  const res = await fetch(`/api/admin/settings/${group}`)

  if (!res.ok) {
    throw new Error("Failed to fetch settings")
  }

  const data = await res.json()
  return data.settings as T
}

export async function updateSettingsGroup<T extends Record<string, unknown>>(
  group: string,
  payload: T
) {
  const res = await fetch(`/api/admin/settings/${group}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    throw new Error("Failed to update settings")
  }

  return res.json()
}