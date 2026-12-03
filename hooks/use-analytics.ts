"use client"

import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

import {
  getHistoricalAnalytics,
  getRealtimeAnalytics,
  type HistoricalDeviceData,
  type RealtimePageRow,
} from "@/lib/api/analytics"

export function useAnalytics() {
  const [liveUsers, setLiveUsers] = useState(0)
  const [mobileLive, setMobileLive] = useState(0)
  const [desktopLive, setDesktopLive] = useState(0)
  const [pagesTableData, setPagesTableData] = useState<RealtimePageRow[]>([])
  const [chartHistory, setChartHistory] = useState<HistoricalDeviceData[]>([])
  const [totalViewsPeriod, setTotalViewsPeriod] = useState(0)

  const [loadingRealtime, setLoadingRealtime] = useState(true)
  const [loadingHistory, setLoadingHistory] = useState(true)

  const fetchRealtimeMetrics = useCallback(async () => {
    try {
      const data = await getRealtimeAnalytics()

      setLiveUsers(data.totalLiveUsers || 0)
      setMobileLive(data.deviceBreakdown?.mobile || 0)
      setDesktopLive(data.deviceBreakdown?.desktop || 0)
      setPagesTableData(data.pageBreakdown || [])
    } catch {
      toast.error("Failed to load realtime analytics")
    } finally {
      setLoadingRealtime(false)
    }
  }, [])

  const fetchHistoricalMetrics = useCallback(async () => {
    try {
      const data = await getHistoricalAnalytics()

      setChartHistory(data.timelineData || [])
      setTotalViewsPeriod(data.aggregateViews || 0)
    } catch {
      toast.error("Failed to load historical analytics")
    } finally {
      setLoadingHistory(false)
    }
  }, [])

  useEffect(() => {
    fetchRealtimeMetrics()
    fetchHistoricalMetrics()

    const realtimeInterval = setInterval(fetchRealtimeMetrics, 300000)
    const historyInterval = setInterval(fetchHistoricalMetrics, 300000)

    return () => {
      clearInterval(realtimeInterval)
      clearInterval(historyInterval)
    }
  }, [fetchRealtimeMetrics, fetchHistoricalMetrics])

  return {
    liveUsers,
    mobileLive,
    desktopLive,
    pagesTableData,
    chartHistory,
    totalViewsPeriod,
    loadingRealtime,
    loadingHistory,
  }
}