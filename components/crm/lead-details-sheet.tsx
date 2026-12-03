"use client";

import {
  IconBuilding,
  IconCalendar,
  IconCash,
  IconClock,
  IconEdit,
  IconMail,
  IconMessage,
  IconPhone,
  IconTargetArrow,
  IconTrendingUp,
  IconUser,
} from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import Button from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type LeadDetailsSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lead: unknown | null;
  onEdit?: (lead: unknown) => void;
};

function formatCurrency(value?: number | null) {
  if (!value) return "-";

  return new Intl.NumberFormat("en-UG", {
    style: "currency",
    currency: "UGX",
    minimumFractionDigits: 0,
  }).format(value);
}

function formatDate(value?: string | null) {
  if (!value) return "Not set";

  return new Date(value).toLocaleDateString("en-UG", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatDateTime(value?: string | null) {
  if (!value) return "Not set";

  return new Date(value).toLocaleString("en-UG", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatLabel(value?: string | null) {
  if (!value) return "-";
  return value.replaceAll("_", " ");
}

function getStatusClass(status?: string) {
  switch (status) {
    case "WON":
      return "border-green-500/20 bg-green-500/10 text-green-700";
    case "QUALIFIED":
      return "border-emerald-500/20 bg-emerald-500/10 text-emerald-700";
    case "PROPOSAL_SENT":
      return "border-purple-500/20 bg-purple-500/10 text-purple-700";
    case "CONTACTED":
      return "border-blue-500/20 bg-blue-500/10 text-blue-700";
    case "LOST":
      return "border-red-500/20 bg-red-500/10 text-red-700";
    default:
      return "border-muted bg-muted text-muted-foreground";
  }
}

function getPriorityClass(priority?: string) {
  switch (priority) {
    case "URGENT":
      return "border-red-500/20 bg-red-500/10 text-red-700";
    case "HIGH":
      return "border-amber-500/20 bg-amber-500/10 text-amber-700";
    case "NORMAL":
      return "border-blue-500/20 bg-blue-500/10 text-blue-700";
    default:
      return "border-muted bg-muted text-muted-foreground";
  }
}

export function LeadDetailsSheet({
  open,
  onOpenChange,
  lead,
  onEdit,
}: LeadDetailsSheetProps) {
  if (!lead) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-2xl">
        <SheetHeader className="border-b px-6 py-5">
          <div className="space-y-3">
            <div>
              <SheetTitle className="line-clamp-2 text-2xl font-bold tracking-tight">
                {lead.name}
              </SheetTitle>

              <SheetDescription className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                {lead.serviceInterest || "No service interest added yet."}
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-180px)] pb-0">
          <div className="space-y-5 p-6">
            <div className="grid gap-3 sm:grid-cols-4">
              {[
                {
                  label: "Est. Value",
                  value: formatCurrency(lead.estimatedValue),
                  icon: IconCash,
                },
                {
                  label: "Budget",
                  value: formatCurrency(lead.budget),
                  icon: IconTrendingUp,
                },
                {
                  label: "Probability",
                  value: `${lead.probability ?? 0}%`,
                  icon: IconTargetArrow,
                },
                {
                  label: "Follow-up",
                  value: formatDate(lead.followUpAt),
                  icon: IconClock,
                },
              ].map((item) => {
                const Icon = item.icon;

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
                );
              })}
            </div>

            <Card className="rounded-2xl p-0">
              <CardContent className="space-y-5 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-base font-bold text-primary">
                    {lead.name?.charAt(0) || "L"}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{lead.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {lead.jobTitle || "Lead contact"}
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="truncate font-medium">
                      {lead.email || "No email"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="font-medium">{lead.phone || "No phone"}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Company</p>
                    <p className="font-medium">
                      {lead.company || "No company"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Assigned To</p>
                    <p className="font-medium">
                      {lead.assignedTo?.name || "Unassigned"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 space-y-4 rounded-2xl py-4">
              <CardHeader>
                <CardTitle className="text-base">Communication</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <p className="mb-2 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <IconMessage size={14} />
                    Initial Message
                  </p>
                  <div className="rounded-xl border bg-muted/30 p-4">
                    <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                      {lead.message || "No message added."}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Button asChild variant="outline" disabled={!lead.email}>
                    <a href={lead.email ? `mailto:${lead.email}` : undefined}>
                      <IconMail size={16} />
                      Send Email
                    </a>
                  </Button>

                  <Button asChild variant="outline" disabled={!lead.phone}>
                    <a href={lead.phone ? `tel:${lead.phone}` : undefined}>
                      <IconPhone size={16} />
                      Call Lead
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 space-y-4 rounded-2xl py-4">
              <CardHeader>
                <CardTitle className="text-base">Pipeline Details</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Status</p>
                    <p className="font-medium">{formatLabel(lead.status)}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Priority</p>
                    <p className="font-medium">{formatLabel(lead.priority)}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Source</p>
                    <p className="font-medium">{formatLabel(lead.source)}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">
                      Service Interest
                    </p>
                    <p className="font-medium">
                      {lead.serviceInterest || "Not specified"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Created</p>
                    <p className="font-medium">
                      {formatDateTime(lead.createdAt)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Updated</p>
                    <p className="font-medium">
                      {formatDateTime(lead.updatedAt)}
                    </p>
                  </div>

                  {lead.convertedAt && (
                    <div>
                      <p className="text-xs text-muted-foreground">Converted</p>
                      <p className="font-medium">
                        {formatDateTime(lead.convertedAt)}
                      </p>
                    </div>
                  )}

                  {lead.lostReason && (
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Lost Reason
                      </p>
                      <p className="font-medium">{lead.lostReason}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 space-y-4 rounded-2xl py-4">
              <CardHeader>
                <CardTitle className="text-base">Internal Notes</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="rounded-xl border bg-muted/30 p-4">
                  <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                    {lead.notes || "No internal notes added."}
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

            {onEdit && (
              <Button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  onEdit(lead);
                }}
              >
                <IconEdit size={16} />
                Edit Lead
              </Button>
            )}
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
