export type ActivityLogUser = {
  id: string
  name: string
  email: string
  avatar?: string | null
  role?: string
}

export type ActivityLog = {
  id: string
  action: string
  module?: string
  entityType: string
  entityId?: string | null
  description?: string | null
  metadata?: unknown
  userId?: string | null
  user?: ActivityLogUser | null
  createdAt: string
}

export type ActivityLogsQuery = {
  page?: number
  limit?: number
  search?: string
  module?: string
  action?: string
}

export type ActivityLogsResponse = {
  logs: ActivityLog[]
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export async function getActivityLogs(
  query?: ActivityLogsQuery
): Promise<ActivityLogsResponse> {
  const params = new URLSearchParams()

  if (query?.page) params.set("page", String(query.page))
  if (query?.limit) params.set("limit", String(query.limit))
  if (query?.search) params.set("search", query.search)
  if (query?.moduleName) params.set("module", query.moduleName)
  if (query?.action) params.set("action", query.action)

  const response = await fetch(`/api/admin/activity-logs?${params.toString()}`)

  if (!response.ok) {
    throw new Error("Failed to fetch activity logs")
  }

  return response.json()
}