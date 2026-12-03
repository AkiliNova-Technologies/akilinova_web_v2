const BASE_URL = "/api/admin/crm/messages"

export async function getCrmMessages(params?: {
  search?: string
  status?: string
  direction?: string
  leadId?: string
  clientId?: string
}) {
  const query = new URLSearchParams()

  if (params?.search) query.set("search", params.search)
  if (params?.status) query.set("status", params.status)
  if (params?.direction) query.set("direction", params.direction)
  if (params?.leadId) query.set("leadId", params.leadId)
  if (params?.clientId) query.set("clientId", params.clientId)

  const res = await fetch(`${BASE_URL}?${query.toString()}`)
  if (!res.ok) throw new Error("Failed to fetch CRM messages")

  return res.json()
}

export async function createCrmMessage(payload: unknown) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) throw new Error("Failed to create CRM message")

  return res.json()
}

export async function updateCrmMessage(id: string, payload: unknown) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) throw new Error("Failed to update CRM message")

  return res.json()
}

export async function deleteCrmMessage(id: string) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  })

  if (!res.ok) throw new Error("Failed to delete CRM message")

  return res.json()
}