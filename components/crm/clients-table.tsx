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

export interface ClientRow extends TableData {
  id: string
  name: string
  type: string
  status: string
  email?: string | null
  phone?: string | null
  website?: string | null
  industry?: string | null
  companyName?: string | null
  country?: string | null
  contactPersonName?: string | null
  owner?: {
    name: string
    email: string
  } | null
  _count?: {
    leads: number
    messages: number
  }
}

interface ClientsTableProps {
  clients: ClientRow[]
  loading?: boolean
  onView?: (client: ClientRow) => void
  onEdit?: (client: ClientRow) => void
  onDelete?: (client: ClientRow) => void
}

function formatLabel(value?: string | null) {
  if (!value) return "-"
  return value.replaceAll("_", " ")
}

function statusBadge(status: string) {
  const styles: Record<string, string> = {
    ACTIVE: "border-green-500/20 bg-green-500/10 text-green-700",
    PROSPECT: "border-blue-500/20 bg-blue-500/10 text-blue-700",
    INACTIVE: "border-muted bg-muted text-muted-foreground",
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

function typeBadge(type: string) {
  return (
    <Badge variant="secondary" className="rounded-full">
      {formatLabel(type)}
    </Badge>
  )
}

export function ClientsTable({
  clients,
  loading,
  onView,
  onEdit,
  onDelete,
}: ClientsTableProps) {
  const fields: TableField<ClientRow>[] = [
    {
      key: "name",
      header: "Client",
      cell: (_, row) => (
        <div className="min-w-[260px]">
          <p className="font-semibold text-foreground">{row.name}</p>
          <p className="text-sm text-muted-foreground">
            {row.companyName || row.email || row.phone || "No contact details"}
          </p>
        </div>
      ),
      enableSorting: true,
    },
    {
      key: "type",
      header: "Type",
      align: "center",
      cell: (value) => typeBadge(String(value)),
    },
    {
      key: "status",
      header: "Status",
      align: "center",
      cell: (value) => statusBadge(String(value)),
    },
    {
      key: "industry",
      header: "Industry",
      cell: (value) => <span>{value ? String(value) : "-"}</span>,
    },
    {
      key: "contactPersonName",
      header: "Contact Person",
      cell: (value, row) => (
        <div>
          <p className="font-medium">{value ? String(value) : "-"}</p>
          <p className="text-xs text-muted-foreground">
            {row.email || row.phone || "No contact"}
          </p>
        </div>
      ),
    },
    {
      key: "country",
      header: "Country",
      align: "center",
      cell: (value) => <span>{value ? String(value) : "-"}</span>,
    },
    {
      key: "_count",
      header: "CRM Activity",
      align: "center",
      cell: (_, row) => (
        <div className="text-sm">
          <p>{row._count?.leads ?? 0} leads</p>
          <p className="text-xs text-muted-foreground">
            {row._count?.messages ?? 0} messages
          </p>
        </div>
      ),
    },
  ]

  const actions: TableAction<ClientRow>[] = [
    {
      type: "custom",
      label: "Actions",
      icon: <IconDotsVertical className="size-4" />,
      onClick: () => {},
      render: (client) => (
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
            <DropdownMenuItem onClick={() => onView?.(client)}>
              <IconEye size={14} />
              View Client
            </DropdownMenuItem>

            <DropdownMenuItem onClick={() => onEdit?.(client)}>
              <IconEdit size={14} />
              Edit Client
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              onClick={() => onDelete?.(client)}
            >
              <IconTrash size={14} />
              Delete Client
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]

  return (
    <DataTable<ClientRow>
      data={clients}
      fields={fields}
      actions={actions}
      loading={loading}
      enableSelection={true}
      enablePagination={true}
      pageSize={10}
      onRowClick={(client) => onView?.(client)}
    />
  )
}