"use client"

import { Bell } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { NotificationItem } from "@/lib/api/notifications"
import { NotificationCard } from "@/components/notifications/notification-card"

interface NotificationListProps {
  notifications: NotificationItem[]
  loading?: boolean
  onMarkAsRead?: (id: string) => void
  onArchive?: (id: string) => void
  onDelete?: (id: string) => void
  onMarkAllAsRead?: () => void
  compact?: boolean
}

export function NotificationList({
  notifications,
  loading = false,
  onMarkAsRead,
  onArchive,
  onDelete,
  onMarkAllAsRead,
  compact = false,
}: NotificationListProps) {
  const hasUnread = notifications.some((notification) => !notification.read)

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: compact ? 3 : 5 }).map((_, index) => (
          <div
            key={index}
            className="h-24 animate-pulse rounded-2xl border bg-muted/40"
          />
        ))}
      </div>
    )
  }

  if (notifications.length === 0) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed bg-card p-8 text-center">
        <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <Bell className="size-5" />
        </div>

        <h3 className="text-base font-semibold text-foreground">
          No notifications yet
        </h3>

        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          System updates, calendar alerts, appointment reminders, and activity
          updates will appear here.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {!compact && (
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-foreground">
              Recent Notifications
            </h2>
            <p className="text-sm text-muted-foreground">
              Track alerts, reminders, and admin activity.
            </p>
          </div>

          {hasUnread && onMarkAllAsRead && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onMarkAllAsRead}
            >
              Mark all as read
            </Button>
          )}
        </div>
      )}

      <div className="space-y-2">
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            onMarkAsRead={onMarkAsRead}
            onArchive={onArchive}
            onDelete={onDelete}
            compact={compact}
          />
        ))}
      </div>
    </div>
  )
}