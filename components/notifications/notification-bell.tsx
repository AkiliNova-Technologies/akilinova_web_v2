"use client"

import Link from "next/link"
import { Bell } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { NotificationList } from "@/components/notifications/notification-list"
import { useNotifications } from "@/hooks/use-notifications"

export function NotificationBell() {
  const {
    notifications,
    stats,
    loading,
    markAsRead,
    archiveNotification,
    markAllAsRead,
  } = useNotifications()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative rounded-xl text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-primary"
        >
          <Bell className="size-5" />

          {stats.unread > 0 && (
            <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary/80 text-[10px] font-bold text-primary-foreground">
              {stats.unread > 9 ? "9+" : stats.unread}
            </span>
          )}

          <span className="sr-only">Notifications</span>
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={14}
        className="w-md rounded-xl border-border/70 p-0 shadow-lg"
      >
        <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
          <div>
            <h2 className="text-sm font-bold text-foreground">
              Notifications
            </h2>
            <p className="text-xs text-muted-foreground">
              {stats.unread > 0
                ? `${stats.unread} unread update${stats.unread === 1 ? "" : "s"}`
                : "You are all caught up"}
            </p>
          </div>

          {stats.unread > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 rounded-lg text-xs"
              onClick={markAllAsRead}
            >
              Mark all read
            </Button>
          )}
        </div>

        <div className="max-h-[420px] overflow-y-auto p-3">
          <NotificationList
            notifications={notifications.slice(0, 5)}
            loading={loading}
            onMarkAsRead={markAsRead}
            onArchive={archiveNotification}
            compact
          />
        </div>

        <div className="border-t border-border/70 p-3">
          <Button asChild variant="outline" className="h-10 w-full rounded-xl">
            <Link href="/admin/dashboard/notifications">
              View all notifications
            </Link>
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}