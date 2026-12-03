const BASE_URL = "/api/admin/crm/clients"

export async function getClients(params?: {
  search?: string
  type?: string
  status?: string
}) {
  const query = new URLSearchParams()

  if (params?.search) query.set("search", params.search)
  if (params?.type) query.set("type", params.type)
  if (params?.status) query.set("status", params.status)

  const res = await fetch(`${BASE_URL}?${query.toString()}`)
  if (!res.ok) throw new Error("Failed to fetch clients")

  return res.json()
}

export async function createClient(payload: unknown) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) throw new Error("Failed to create client")

  return res.json()
}

export async function updateClient(id: string, payload: unknown) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) throw new Error("Failed to update client")

  return res.json()
}

export async function deleteClient(id: string) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  })

  if (!res.ok) throw new Error("Failed to delete client")

  return res.json()
}