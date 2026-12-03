"use client"

import {
  IconDotsVertical,
  IconEdit,
  IconEye,
  IconTrash,
} from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import Button from "@/components/ui/button"
import {
  DataTable,
  type TableAction,
  type TableData,
  type TableField,
} from "@/components/data-table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export interface CrmMessageRow extends TableData {
  id: string
  subject?: string | null
  message: string
  status: string
  direction: string
  senderName?: string | null
  senderEmail?: string | null
  senderPhone?: string | null
  createdAt: string
  lead?: {
    id: string
    name: string
    email?: string | null
    company?: string | null
    status?: string
  } | null
  client?: {
    id: string
    name: string
    email?: string | null
    type?: string
    status?: string
  } | null
  assignedTo?: {
    name: string
    email: string
  } | null
}

interface MessagesTableProps {
  messages: CrmMessageRow[]
  loading?: boolean
  onView?: (message: CrmMessageRow) => void
  onEdit?: (message: CrmMessageRow) => void
  onDelete?: (message: CrmMessageRow) => void
}

function formatLabel(value?: string | null) {
  if (!value) return "-"
  return value.replaceAll("_", " ")
}

function formatDate(value?: string | null) {
  if (!value) return "-"

  return new Date(value).toLocaleDateString("en-UG", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

function statusBadge(status: string) {
  const styles: Record<string, string> = {
    UNREAD: "border-blue-500/20 bg-blue-500/10 text-blue-700",
    READ: "border-muted bg-muted text-muted-foreground",
    REPLIED: "border-green-500/20 bg-green-500/10 text-green-700",
    ARCHIVED: "border-gray-500/20 bg-gray-500/10 text-gray-700",
  }

  return (
    <Badge
      variant="outline"
      className={styles[status] || "border-muted bg-muted text-muted-foreground"}
    >
      {formatLabel(status)}
    </Badge>
  )
}

function directionBadge(direction: string) {
  const styles: Record<string, string> = {
    INBOUND: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700",
    OUTBOUND: "border-purple-500/20 bg-purple-500/10 text-purple-700",
    INTERNAL_NOTE: "border-amber-500/20 bg-amber-500/10 text-amber-700",
  }

  return (
    <Badge
      variant="outline"
      className={
        styles[direction] || "border-muted bg-muted text-muted-foreground"
      }
    >
      {formatLabel(direction)}
    </Badge>
  )
}

export function MessagesTable({
  messages,
  loading,
  onView,
  onEdit,
  onDelete,
}: MessagesTableProps) {
  const fields: TableField<CrmMessageRow>[] = [
    {
      key: "subject",
      header: "Message",
      cell: (_, row) => (
        <div className="min-w-[320px] max-w-[440px]">
          <p className="line-clamp-1 font-semibold text-foreground">
            {row.subject || "No subject"}
          </p>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {row.message}
          </p>
        </div>
      ),
      enableSorting: true,
    },
    {
      key: "senderName",
      header: "Sender",
      cell: (_, row) => (
        <div>
          <p className="font-medium">
            {row.senderName || row.senderEmail || "Unknown sender"}
          </p>
          <p className="text-xs text-muted-foreground">
            {row.senderEmail || row.senderPhone || "No contact"}
          </p>
        </div>
      ),
    },
    {
      key: "direction",
      header: "Direction",
      align: "center",
      cell: (value) => directionBadge(String(value)),
    },
    {
      key: "status",
      header: "Status",
      align: "center",
      cell: (value) => statusBadge(String(value)),
    },
    {
      key: "lead",
      header: "Linked Lead",
      cell: (_, row) => (
        <span>{row.lead?.name || "-"}</span>
      ),
    },
    {
      key: "client",
      header: "Linked Client",
      cell: (_, row) => (
        <span>{row.client?.name || "-"}</span>
      ),
    },
    {
      key: "createdAt",
      header: "Date",
      align: "center",
      cell: (value) => <span>{formatDate(String(value))}</span>,
    },
  ]

  const actions: TableAction<CrmMessageRow>[] = [
    {
      type: "custom",
      label: "Actions",
      icon: <IconDotsVertical className="size-4" />,
      onClick: () => {},
      render: (message) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={(event) => event.stopPropagation()}
              className="size-8"
            >
              <IconDotsVertical size={16} />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-48"
            onClick={(event) => event.stopPropagation()}
          >
            <DropdownMenuItem onClick={() => onView?.(message)}>
              <IconEye size={14} />
              View Message
            </DropdownMenuItem>

            <DropdownMenuItem onClick={() => onEdit?.(message)}>
              <IconEdit size={14} />
              Edit Status
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              onClick={() => onDelete?.(message)}
            >
              <IconTrash size={14} />
              Delete Message
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]

  return (
    <DataTable<CrmMessageRow>
      data={messages}
      fields={fields}
      actions={actions}
      loading={loading}
      enableSelection={true}
      enablePagination={true}
      pageSize={10}
      onRowClick={(message) => onView?.(message)}
    />
  )
}