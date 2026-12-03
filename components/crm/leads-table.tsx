"use client";

import { Badge } from "@/components/ui/badge";
import {
  DataTable,
  type TableAction,
  type TableData,
  type TableField,
} from "@/components/data-table";
import { EyeIcon, PencilIcon, TrashIcon } from "lucide-react";

type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "PROPOSAL_SENT"
  | "WON"
  | "LOST";

type LeadPriority = "LOW" | "NORMAL" | "HIGH" | "URGENT";

export interface LeadRow extends TableData {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  source: string;
  status: LeadStatus;
  priority: LeadPriority;
  serviceInterest?: string | null;
  estimatedValue?: number | null;
  followUpAt?: string | null;
  assignedTo?: {
    name: string;
    email: string;
  } | null;
}

interface LeadsTableProps {
  leads: LeadRow[];
  loading?: boolean;
  onView?: (lead: LeadRow) => void;
  onEdit?: (lead: LeadRow) => void;
  onDelete?: (lead: LeadRow) => void;
}

function formatCurrency(value?: number | null) {
  if (!value) return "-";

  return new Intl.NumberFormat("en-UG", {
    style: "currency",
    currency: "UGX",
    minimumFractionDigits: 0,
  }).format(value);
}

function formatDate(value?: string | null) {
  if (!value) return "-";

  return new Date(value).toLocaleDateString("en-UG", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function statusBadge(status: LeadStatus) {
  const styles: Record<LeadStatus, string> = {
    NEW: "border-blue-200 bg-blue-50 text-blue-700",
    CONTACTED: "border-sky-200 bg-sky-50 text-sky-700",
    QUALIFIED: "border-emerald-200 bg-emerald-50 text-emerald-700",
    PROPOSAL_SENT: "border-purple-200 bg-purple-50 text-purple-700",
    WON: "border-green-200 bg-green-50 text-green-700",
    LOST: "border-red-200 bg-red-50 text-red-700",
  };

  return (
    <Badge variant="outline" className={styles[status]}>
      {status.replace("_", " ")}
    </Badge>
  );
}

function priorityBadge(priority: LeadPriority) {
  const styles: Record<LeadPriority, string> = {
    LOW: "border-muted text-muted-foreground",
    NORMAL: "border-blue-200 bg-blue-50 text-blue-700",
    HIGH: "border-amber-200 bg-amber-50 text-amber-700",
    URGENT: "border-red-200 bg-red-50 text-red-700",
  };

  return (
    <Badge variant="outline" className={styles[priority]}>
      {priority}
    </Badge>
  );
}

export function LeadsTable({
  leads,
  loading,
  onView,
  onEdit,
  onDelete,
}: LeadsTableProps) {
  const fields: TableField<LeadRow>[] = [
    {
      key: "name",
      header: "Lead",
      enableSorting: true,
      cell: (value, row) => (
        <div>
          <p className="font-medium">{String(value)}</p>
          <p className="text-xs text-muted-foreground">
            {row.email || row.phone || "No contact"}
          </p>
        </div>
      ),
    },
    {
      key: "company",
      header: "Company",
      cell: (value) => <span>{value ? String(value) : "-"}</span>,
    },
    {
      key: "serviceInterest",
      header: "Interest",
      cell: (value) => <span>{value ? String(value) : "-"}</span>,
    },
    {
      key: "status",
      header: "Status",
      align: "center",
      cell: (value) => statusBadge(value as LeadStatus),
    },
    {
      key: "priority",
      header: "Priority",
      align: "center",
      cell: (value) => priorityBadge(value as LeadPriority),
    },
    {
      key: "estimatedValue",
      header: "Value",
      align: "right",
      enableSorting: true,
      cell: (value) => formatCurrency(value as number),
    },
    {
      key: "followUpAt",
      header: "Follow-up",
      align: "center",
      enableSorting: true,
      cell: (value) => formatDate(value as string),
    },
    {
      key: "source",
      header: "Source",
      align: "center",
      cell: (value) => (
        <Badge variant="secondary">{String(value).replace("_", " ")}</Badge>
      ),
    },
  ];

  const actions: TableAction<LeadRow>[] = [
    {
      type: "view",
      label: "View lead",
      icon: <EyeIcon className="size-4" />,
      onClick: (row) => onView?.(row),
    },
    {
      type: "edit",
      label: "Edit lead",
      icon: <PencilIcon className="size-4" />,
      onClick: (row) => onEdit?.(row),
    },
    {
      type: "delete",
      label: "Delete lead",
      icon: <TrashIcon className="size-4" />,
      onClick: (row) => onDelete?.(row),
    },
  ];

  return (
    <DataTable<LeadRow>
      data={leads}
      fields={fields}
      actions={actions}
      loading={loading}
      enableSelection={true}
      enablePagination={true}
      pageSize={10}
      onRowClick={(row) => onView?.(row)}
    />
  );
}
