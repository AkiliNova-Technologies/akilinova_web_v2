"use client"

import {
  IconBuilding,
  IconCalendar,
  IconEdit,
  IconExternalLink,
  IconMail,
  IconMapPin,
  IconMessage,
  IconPhone,
  IconTargetArrow,
  IconUser,
  IconUsers,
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

type ClientDetailsSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  client: unknown | null
  onEdit?: (client: unknown) => void
}

function formatDateTime(value?: string | null) {
  if (!value) return "Not set"

  return new Date(value).toLocaleString("en-UG", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

function formatLabel(value?: string | null) {
  if (!value) return "-"
  return value.replaceAll("_", " ")
}

function getStatusClass(status?: string) {
  switch (status) {
    case "ACTIVE":
      return "border-green-500/20 bg-green-500/10 text-green-700"
    case "PROSPECT":
      return "border-blue-500/20 bg-blue-500/10 text-blue-700"
    case "INACTIVE":
      return "border-muted bg-muted text-muted-foreground"
    case "ARCHIVED":
      return "border-gray-500/20 bg-gray-500/10 text-gray-700"
    default:
      return "border-muted bg-muted text-muted-foreground"
  }
}

export function ClientDetailsSheet({
  open,
  onOpenChange,
  client,
  onEdit,
}: ClientDetailsSheetProps) {
  if (!client) return null

  const statusClass = getStatusClass(client.status)
  const addressParts = [client.address, client.city, client.country].filter(Boolean)
  const location = addressParts.length ? addressParts.join(", ") : "No address added"

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-2xl">
        <SheetHeader className="border-b px-6 py-5">
          <div className="space-y-3">

            <div>
              <SheetTitle className="line-clamp-2 text-2xl font-bold tracking-tight">
                {client.name}
              </SheetTitle>

              <SheetDescription className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                {client.companyName ||
                  client.contactPersonName ||
                  "Client profile and relationship details."}
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-170px)] pb-0">
          <div className="space-y-5 p-6">
            <div className="grid gap-3 sm:grid-cols-4">
              {[
                {
                  label: "Leads",
                  value: client._count?.leads ?? client.leads?.length ?? 0,
                  icon: IconTargetArrow,
                },
                {
                  label: "Messages",
                  value:
                    client._count?.messages ?? client.messages?.length ?? 0,
                  icon: IconMessage,
                },
                {
                  label: "Type",
                  value: formatLabel(client.type),
                  icon: IconUsers,
                },
                {
                  label: "Created",
                  value: formatDateTime(client.createdAt),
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
                    {client.name?.charAt(0) || "C"}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{client.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {client.industry || "Client"}
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="truncate font-medium">
                      {client.email || "No email"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="font-medium">{client.phone || "No phone"}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Website</p>
                    <p className="truncate font-medium">
                      {client.website || "No website"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Owner</p>
                    <p className="font-medium">
                      {client.owner?.name || "Unassigned"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 space-y-4 rounded-2xl py-4">
              <CardHeader>
                <CardTitle className="text-base">Company & Billing</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Company Name
                    </p>
                    <p className="font-medium">
                      {client.companyName || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Tax ID</p>
                    <p className="font-medium">
                      {client.taxId || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Industry</p>
                    <p className="font-medium">
                      {client.industry || "Not specified"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="font-medium">{location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 space-y-4 rounded-2xl py-4">
              <CardHeader>
                <CardTitle className="text-base">Primary Contact</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 rounded-xl border bg-muted/30 p-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-muted-foreground">
                    <IconUser size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-medium">
                      {client.contactPersonName || "No contact person"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {client.contactPersonRole || "Role not specified"}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Button
                    asChild
                    variant="outline"
                    disabled={!client.contactPersonEmail && !client.email}
                  >
                    <a
                      href={
                        client.contactPersonEmail || client.email
                          ? `mailto:${client.contactPersonEmail || client.email}`
                          : undefined
                      }
                    >
                      <IconMail size={16} />
                      Send Email
                    </a>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    disabled={!client.contactPersonPhone && !client.phone}
                  >
                    <a
                      href={
                        client.contactPersonPhone || client.phone
                          ? `tel:${client.contactPersonPhone || client.phone}`
                          : undefined
                      }
                    >
                      <IconPhone size={16} />
                      Call Client
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 space-y-4 rounded-2xl py-4">
              <CardHeader>
                <CardTitle className="text-base">Relationship Notes</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="rounded-xl border bg-muted/30 p-4">
                  <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                    {client.notes || "No internal notes added."}
                  </p>
                </div>
              </CardContent>
            </Card>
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
              {client.website && (
                <Button asChild variant="outline">
                  <a href={client.website} target="_blank">
                    <IconExternalLink size={16} />
                    Visit Website
                  </a>
                </Button>
              )}

              {onEdit && (
                <Button
                  type="button"
                  onClick={() => {
                    onOpenChange(false)
                    onEdit(client)
                  }}
                >
                  <IconEdit size={16} />
                  Edit Client
                </Button>
              )}
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}