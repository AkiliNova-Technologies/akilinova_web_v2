"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { toast } from "sonner"

import {
  deleteNotification,
  getNotificationStats,
  getNotifications,
  markAllNotificationsAsRead,
  type NotificationItem,
  updateNotification,
} from "@/lib/api/notifications"

interface NotificationStats {
  total: number
  unread: number
  urgent: number
}

export function useNotifications() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [stats, setStats] = useState<NotificationStats>({
    total: 0,
    unread: 0,
    urgent: 0,
  })

  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  const loadNotifications = useCallback(async () => {
    try {
      setLoading(true)

      const [notificationsRes, statsRes] = await Promise.all([
        getNotifications(),
        getNotificationStats(),
      ])

      setNotifications(notificationsRes.notifications ?? [])
      setStats(statsRes)
    } catch (error) {
      console.error(error)
      toast.error("Failed to load notifications")
    } finally {
      setLoading(false)
    }
  }, [])

  const unreadNotifications = useMemo(() => {
    return notifications.filter((notification) => !notification.read)
  }, [notifications])

  const urgentNotifications = useMemo(() => {
    return notifications.filter(
      (notification) => !notification.read && notification.priority === "URGENT"
    )
  }, [notifications])

  const markAsRead = useCallback(async (id: string) => {
    try {
      setActionLoading(true)

      await updateNotification(id, { read: true })

      setNotifications((current) =>
        current.map((notification) =>
          notification.id === id
            ? { ...notification, read: true }
            : notification
        )
      )

      setStats((current) => ({
        ...current,
        unread: Math.max(current.unread - 1, 0),
      }))
    } catch (error) {
      console.error(error)
      toast.error("Failed to mark notification as read")
    } finally {
      setActionLoading(false)
    }
  }, [])

  const archiveNotification = useCallback(async (id: string) => {
    try {
      setActionLoading(true)

      await updateNotification(id, { archived: true })

      setNotifications((current) =>
        current.filter((notification) => notification.id !== id)
      )

      setStats((current) => ({
        ...current,
        total: Math.max(current.total - 1, 0),
      }))
    } catch (error) {
      console.error(error)
      toast.error("Failed to archive notification")
    } finally {
      setActionLoading(false)
    }
  }, [])

  const removeNotification = useCallback(async (id: string) => {
    try {
      setActionLoading(true)

      await deleteNotification(id)

      setNotifications((current) =>
        current.filter((notification) => notification.id !== id)
      )

      setStats((current) => ({
        ...current,
        total: Math.max(current.total - 1, 0),
      }))
    } catch (error) {
      console.error(error)
      toast.error("Failed to delete notification")
    } finally {
      setActionLoading(false)
    }
  }, [])

  const markAllAsRead = useCallback(async () => {
    try {
      setActionLoading(true)

      await markAllNotificationsAsRead()

      setNotifications((current) =>
        current.map((notification) => ({
          ...notification,
          read: true,
        }))
      )

      setStats((current) => ({
        ...current,
        unread: 0,
        urgent: 0,
      }))

      toast.success("All notifications marked as read")
    } catch (error) {
      console.error(error)
      toast.error("Failed to mark all as read")
    } finally {
      setActionLoading(false)
    }
  }, [])

  useEffect(() => {
    loadNotifications()
  }, [loadNotifications])

  return {
    notifications,
    unreadNotifications,
    urgentNotifications,
    stats,
    loading,
    actionLoading,
    loadNotifications,
    markAsRead,
    archiveNotification,
    removeNotification,
    markAllAsRead,
  }
}