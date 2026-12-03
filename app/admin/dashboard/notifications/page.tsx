"use client"

import { AlertCircle, Bell, Info } from "lucide-react"

import { NotificationList } from "@/components/notifications/notification-list"
import { SectionCards, type SectionCard } from "@/components/section-cards"
import { useNotifications } from "@/hooks/use-notifications"
import { Card } from "@/components/ui/card"

export default function NotificationsPage() {
  const {
    notifications,
    stats,
    loading,
    markAsRead,
    archiveNotification,
    removeNotification,
    markAllAsRead,
  } = useNotifications()

  const unreadPercentage =
    stats.total > 0 ? Math.round((stats.unread / stats.total) * 100) : 0

  const cards: SectionCard[] = [
    {
      title: "Total Notifications",
      value: stats.total,
      description: "All active system notifications",
      footer: {
        primary: "Notification center",
        secondary: "System, activity, event, and appointment alerts",
      },
      icon: <Bell className="size-4" />,
    },
    {
      title: "Unread Notifications",
      value: stats.unread,
      description: `${unreadPercentage}% pending review`,
      footer: {
        primary: `${unreadPercentage}% pending review`,
        secondary: "Items requiring admin attention",
      },
      icon: <Info className="size-4" />,
    },
    {
      title: "Urgent Notifications",
      value: stats.urgent,
      description: "Require immediate attention",
      footer: {
        primary:
          stats.urgent > 0
            ? "Immediate action required"
            : "No urgent alerts",
        secondary: "High-priority operational alerts",
      },
      icon: <AlertCircle className="size-4" />,
    },
  ]

  return (
    <Card className="m-6">
    <div className="space-y-6 p-4 lg:p-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Notifications
        </h1>

        <p className="text-sm text-muted-foreground">
          Monitor system activity, appointment reminders, and important updates.
        </p>
      </div>

      <SectionCards cards={cards} layout="1x3" />

      <NotificationList
        notifications={notifications}
        loading={loading}
        onMarkAsRead={markAsRead}
        onArchive={archiveNotification}
        onDelete={removeNotification}
        onMarkAllAsRead={markAllAsRead}
      />
    </div>
    </Card>
  )
}