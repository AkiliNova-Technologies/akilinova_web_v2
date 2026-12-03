export type RealtimePageRow = {
  id: string
  pageTitle: string
  activeUsers: number
}

export type HistoricalDeviceData = {
  date: string
  desktop: number
  mobile: number
}

export async function getRealtimeAnalytics() {
  const res = await fetch("/api/admin/analytics/realtime")

  if (res.status === 429) {
    return {
      totalLiveUsers: 0,
      deviceBreakdown: { mobile: 0, desktop: 0 },
      pageBreakdown: [],
      rateLimited: true,
    }
  }

  if (!res.ok) {
    throw new Error("Failed to fetch realtime analytics")
  }

  return res.json()
}

export async function getHistoricalAnalytics() {
  const res = await fetch("/api/admin/analytics/historical")

  if (res.status === 429) {
    return {
      timelineData: [],
      aggregateViews: 0,
      rateLimited: true,
    }
  }

  if (!res.ok) {
    throw new Error("Failed to fetch historical analytics")
  }

  return res.json()
}