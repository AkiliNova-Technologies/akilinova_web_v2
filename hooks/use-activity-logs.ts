"use client"

import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

import {
  getActivityLogs,
  type ActivityLog,
  type ActivityLogsQuery,
  type ActivityLogsResponse,
} from "@/lib/api/activity-logs"

export function useActivityLogs(initialQuery?: ActivityLogsQuery) {
  const [logs, setLogs] = useState<ActivityLog[]>([])
  const [query, setQuery] = useState<ActivityLogsQuery>(initialQuery || {})
  const [pagination, setPagination] =
    useState<ActivityLogsResponse["pagination"]>()
  const [loading, setLoading] = useState(true)

  const loadLogs = useCallback(async () => {
    try {
      setLoading(true)

      const data = await getActivityLogs(query)

      setLogs(data.logs || [])
      setPagination(data.pagination)
    } catch {
      toast.error("Failed to load activity logs")
    } finally {
      setLoading(false)
    }
  }, [query])

  useEffect(() => {
    loadLogs()
  }, [loadLogs])

  return {
    logs,
    query,
    pagination,
    loading,
    setQuery,
    refresh: loadLogs,
  }
}