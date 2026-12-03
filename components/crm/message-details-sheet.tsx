"use client"

import {
  IconArchive,
  IconCalendar,
  IconEdit,
  IconMail,
  IconMessage,
  IconPhone,
  IconUser,
} from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import Button from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { CRMMessage } from "@/types/crm"

type MessageDetailsSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  message: CRMMessage | null
  onEdit?: (message: CRMMessage) => void
}

function formatLabel(value?: string | null) {
  if (!value) return "-"
  return value.replaceAll("_", " ")
}

function formatDateTime(value?: string | Date | null) {
  if (!value) return "-"

  return new Date(value).toLocaleString("en-UG", {
    dateStyle: "medium",
    timeStyle: "short",
  })
}

function getStatusClass(status?: string) {
  switch (status) {
    case "UNREAD":
      return "border-blue-500/20 bg-blue-500/10 text-blue-700"
    case "READ":
      return "border-muted bg-muted text-muted-foreground"
    case "REPLIED":
      return "border-green-500/20 bg-green-500/10 text-green-700"
    case "ARCHIVED":
      return "border-gray-500/20 bg-gray-500/10 text-gray-700"
    default:
      return "border-muted bg-muted text-muted-foreground"
  }
}

function getDirectionClass(direction?: string) {
  switch (direction) {
    case "INBOUND":
      return "border-emerald-500/20 bg-emerald-500/10 text-emerald-700"
    case "OUTBOUND":
      return "border-purple-500/20 bg-purple-500/10 text-purple-700"
    case "INTERNAL_NOTE":
      return "border-amber-500/20 bg-amber-500/10 text-amber-700"
    default:
      return "border-muted bg-muted text-muted-foreground"
  }
}

export function MessageDetailsSheet({
  open,
  onOpenChange,
  message,
  onEdit,
}: MessageDetailsSheetProps) {
  if (!message) return null

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-3xl">
        <SheetHeader className="border-b px-6 py-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className={getStatusClass(message.status)}>
                {formatLabel(message.status)}
              </Badge>

              <Badge
                variant="outline"
                className={getDirectionClass(message.direction)}
              >
                {formatLabel(message.direction)}
              </Badge>

              {message.assignedTo?.name && (
                <Badge variant="secondary" className="rounded-full">
                  Assigned to {message.assignedTo.name}
                </Badge>
              )}
            </div>

            <div>
              <SheetTitle className="line-clamp-2 text-2xl font-bold tracking-tight">
                {message.subject || "CRM Message"}
              </SheetTitle>

              <SheetDescription className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                {message.senderName ||
                  message.senderEmail ||
                  message.senderPhone ||
                  "Internal CRM communication"}
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-170px)] pb-6">
          <div className="space-y-5 p-6">
            <div className="grid gap-3 sm:grid-cols-4">
              {[
                {
                  label: "Status",
                  value: formatLabel(message.status),
                  icon: IconArchive,
                },
                {
                  label: "Direction",
                  value: formatLabel(message.direction),
                  icon: IconMessage,
                },
                {
                  label: "Created",
                  value: formatDateTime(message.createdAt),
                  icon: IconCalendar,
                },
                {
                  label: "Updated",
                  value: formatDateTime(message.updatedAt),
                  icon: IconCalendar,
                },
              ].map((item) => {
                const Icon = item.icon

                return (
                  <Card key={item.label} className="rounded-2xl p-0">
                    <CardContent className="flex items-center gap-3 p-4">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                        <Icon size={18} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">
                          {item.label}
                        </p>
                        <p className="truncate text-sm font-semibold">
                          {item.value}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <Card className="rounded-2xl p-0">
              <CardContent className="space-y-5 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-base font-bold text-primary">
                    {(message.senderName || message.senderEmail || "M")
                      ?.charAt(0)
                      .toUpperCase()}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                      {message.senderName || "Unknown sender"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {message.senderEmail ||
                        message.senderPhone ||
                        "No contact details"}
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="truncate font-medium">
                      {message.senderEmail || "No email"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="font-medium">
                      {message.senderPhone || "No phone"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Linked Lead</p>
                    <p className="font-medium">
                      {message.lead?.name || "No linked lead"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">
                      Linked Client
                    </p>
                    <p className="font-medium">
                      {message.client?.name || "No linked client"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 space-y-4 rounded-2xl py-4">
              <CardHeader>
                <CardTitle className="text-base">Message Content</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="rounded-xl border bg-muted/30 p-4">
                  <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                    {message.message}
                  </p>
                </div>
              </CardContent>
            </Card>

            {(message.repliedAt || message.archivedAt) && (
              <Card className="gap-0 space-y-4 rounded-2xl py-4">
                <CardHeader>
                  <CardTitle className="text-base">Message Timeline</CardTitle>
                </CardHeader>

                <CardContent>
                  <div className="grid gap-4 text-sm sm:grid-cols-2">
                    {message.repliedAt && (
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Replied At
                        </p>
                        <p className="font-medium">
                          {formatDateTime(message.repliedAt)}
                        </p>
                      </div>
                    )}

                    {message.archivedAt && (
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Archived At
                        </p>
                        <p className="font-medium">
                          {formatDateTime(message.archivedAt)}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {message.metadata && (
              <Card className="gap-0 space-y-4 rounded-2xl py-4">
                <CardHeader>
                  <CardTitle className="text-base">Metadata</CardTitle>
                </CardHeader>

                <CardContent>
                  <pre className="overflow-x-auto rounded-xl border bg-muted/30 p-4 text-xs text-muted-foreground">
                    {JSON.stringify(message.metadata, null, 2)}
                  </pre>
                </CardContent>
              </Card>
            )}
          </div>
        </ScrollArea>

        <SheetFooter className="border-t px-6 py-4">
          <div className="flex w-full items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>

            <div className="flex items-center gap-2">
              {message.senderEmail && (
                <Button asChild variant="outline">
                  <a href={`mailto:${message.senderEmail}`}>
                    <IconMail size={16} />
                    Email
                  </a>
                </Button>
              )}

              {message.senderPhone && (
                <Button asChild variant="outline">
                  <a href={`tel:${message.senderPhone}`}>
                    <IconPhone size={16} />
                    Call
                  </a>
                </Button>
              )}

              {onEdit && (
                <Button
                  type="button"
                  onClick={() => {
                    onOpenChange(false)
                    onEdit(message)
                  }}
                >
                  <IconEdit size={16} />
                  Edit Status
                </Button>
              )}
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}