"use client"

import Link from "next/link"
import {
  AlertCircle,
  Archive,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Info,
  Trash2,
  XCircle,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import type { NotificationItem } from "@/lib/api/notifications"

interface NotificationCardProps {
  notification: NotificationItem
  onMarkAsRead?: (id: string) => void
  onArchive?: (id: string) => void
  onDelete?: (id: string) => void
  compact?: boolean
}

const typeIcons = {
  INFO: Info,
  SUCCESS: CheckCircle2,
  WARNING: AlertCircle,
  ERROR: XCircle,
  EVENT: CalendarDays,
  APPOINTMENT: Clock,
  SYSTEM: Bell,
  ACTIVITY: Check,
}

export function NotificationCard({
  notification,
  onMarkAsRead,
  onArchive,
  onDelete,
  compact = false,
}: NotificationCardProps) {
  const Icon = typeIcons[notification.type] ?? Bell

  const content = (
    <div
      className={cn(
        "group rounded-lg bg-card transition-colors hover:bg-muted/40",
        notification.read ? "border-border/10" : "border-primary/10 bg-primary/5",
        compact ? "p-3" : "p-4"
      )}
    >
      <div className="flex gap-3">
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-xl border",
            compact ? "size-9" : "size-10",
            notification.read
              ? "border-border bg-muted text-muted-foreground"
              : "border-primary/30 bg-primary/10 text-primary"
          )}
        >
          <Icon className="size-4" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3
                className={cn(
                  "line-clamp-1 font-semibold text-foreground",
                  compact ? "text-sm" : "text-base"
                )}
              >
                {notification.title}
              </h3>

              <p
                className={cn(
                  "mt-1 text-muted-foreground",
                  compact ? "line-clamp-2 text-xs" : "text-sm"
                )}
              >
                {notification.message}
              </p>
            </div>

            {!notification.read && (
              <span className="mt-1 size-2 shrink-0 rounded-full bg-primary" />
            )}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              {new Date(notification.createdAt).toLocaleString()}
            </p>

            <div className="flex items-center gap-1 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
              {!notification.read && onMarkAsRead && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8 rounded-lg"
                  onClick={(event) => {
                    event.preventDefault()
                    onMarkAsRead(notification.id)
                  }}
                >
                  <Check className="size-4" />
                  <span className="sr-only">Mark as read</span>
                </Button>
              )}

              {onArchive && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8 rounded-lg"
                  onClick={(event) => {
                    event.preventDefault()
                    onArchive(notification.id)
                  }}
                >
                  <Archive className="size-4" />
                  <span className="sr-only">Archive</span>
                </Button>
              )}

              {onDelete && !compact && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8 rounded-lg text-muted-foreground hover:text-destructive"
                  onClick={(event) => {
                    event.preventDefault()
                    onDelete(notification.id)
                  }}
                >
                  <Trash2 className="size-4" />
                  <span className="sr-only">Delete</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  if (notification.actionUrl) {
    return (
      <Link href={notification.actionUrl} className="block">
        {content}
      </Link>
    )
  }

  return content
}