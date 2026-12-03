export type NotificationType =
  | "INFO"
  | "SUCCESS"
  | "WARNING"
  | "ERROR"
  | "EVENT"
  | "APPOINTMENT"
  | "SYSTEM"
  | "ACTIVITY"

export type NotificationPriority = "LOW" | "NORMAL" | "HIGH" | "URGENT"

export interface NotificationItem {
  id: string
  title: string
  message: string
  type: NotificationType
  priority: NotificationPriority
  read: boolean
  archived: boolean
  actionUrl?: string | null
  entityType?: string | null
  entityId?: string | null
  userId?: string | null
  createdAt: string
  updatedAt: string
}

export async function getNotifications() {
  const res = await fetch("/api/admin/notifications", {
    cache: "no-store",
  })

  if (!res.ok) {
    const error = await res.json().catch(() => null)
    throw new Error(error?.message || "Failed to fetch notifications")
  }

  return res.json()
}

export async function createNotification(data: {
  title: string
  message: string
  type?: NotificationType
  priority?: NotificationPriority
  actionUrl?: string
  entityType?: string
  entityId?: string
  userId?: string
}) {
  const res = await fetch("/api/admin/notifications", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error("Failed to create notification")
  }

  return res.json()
}

export async function updateNotification(
  id: string,
  data: Partial<{
    read: boolean
    archived: boolean
  }>
) {
  const res = await fetch(`/api/admin/notifications/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error("Failed to update notification")
  }

  return res.json()
}

export async function deleteNotification(id: string) {
  const res = await fetch(`/api/admin/notifications/${id}`, {
    method: "DELETE",
  })

  if (!res.ok) {
    throw new Error("Failed to delete notification")
  }

  return res.json()
}

export async function markAllNotificationsAsRead() {
  const res = await fetch("/api/admin/notifications/read-all", {
    method: "PATCH",
  })

  if (!res.ok) {
    throw new Error("Failed to mark notifications as read")
  }

  return res.json()
}

export async function getNotificationStats() {
  const res = await fetch("/api/admin/notifications/stats", {
    cache: "no-store",
  })

  if (!res.ok) {
    const error = await res.json().catch(() => null)
    throw new Error(error?.message || "Failed to fetch notification stats")
  }

  return res.json()
}