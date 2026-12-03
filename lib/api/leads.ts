import { LeadPayload } from "@/types/crm"

const BASE_URL = "/api/admin/crm/leads"

export async function getLeads(params?: {
  search?: string
  status?: string
  priority?: string
  source?: string
}) {
  const query = new URLSearchParams()

  if (params?.search) query.set("search", params.search)
  if (params?.status) query.set("status", params.status)
  if (params?.priority) query.set("priority", params.priority)
  if (params?.source) query.set("source", params.source)

  const res = await fetch(`${BASE_URL}?${query.toString()}`)

  if (!res.ok) {
    throw new Error("Failed to fetch leads")
  }

  return res.json()
}

export async function createLead(payload: LeadPayload) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    throw new Error("Failed to create lead")
  }

  return res.json()
}

export async function updateLead(id: string, payload: Partial<LeadPayload>) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    throw new Error("Failed to update lead")
  }

  return res.json()
}

export async function deleteLead(id: string) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  })

  if (!res.ok) {
    throw new Error("Failed to delete lead")
  }

  return res.json()
}