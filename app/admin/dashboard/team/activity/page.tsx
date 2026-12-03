"use client";

import { Activity, Clock, Database, UserCheck } from "lucide-react";

import { DataTable, type TableField } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useActivityLogs } from "@/hooks/use-activity-logs";
import type { ActivityLog as ActivityLogRow } from "@/lib/api/activity-logs";
import { formatDistanceToNow } from "date-fns";

export default function ActivityLogsPage() {
  const { logs, loading } = useActivityLogs({ limit: 100 });

  const userActions = logs.filter((log) => log.entityType === "USER").length;
  const teamActions = logs.filter((log) => log.entityType === "TEAM").length;
  const recentActions = logs.filter((log) => {
    const createdAt = new Date(log.createdAt).getTime();
    const dayAgo = new Date().getTime() - 24 * 60 * 60 * 1000;

    return createdAt >= dayAgo;
  }).length;

  const cards = [
    {
      title: "Total Logs",
      value: logs.length,
      footer: {
        primary: "Recorded system activities",
      },
      icon: <Activity className="size-4" />,
    },
    {
      title: "User Actions",
      value: userActions,
      footer: {
        primary: "User-related audit records",
      },
      icon: <UserCheck className="size-4" />,
    },
    {
      title: "Team Actions",
      value: teamActions,
      footer: {
        primary: "Team and membership changes",
      },
      icon: <Database className="size-4" />,
    },
    {
      title: "Last 24 Hours",
      value: recentActions,
      footer: {
        primary: "Recent system activity",
      },
      icon: <Clock className="size-4" />,
    },
  ];

  const fields: TableField<ActivityLogRow>[] = [
    {
      key: "action",
      header: "Action",
      cell: (value) => {
        const action = String(value);

        let className = "border-transparent bg-muted text-muted-foreground";

        if (action.includes("DELETE")) {
          className =
            "border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400";
        } else if (action.includes("CREATE")) {
          className =
            "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-400";
        } else if (action.includes("UPDATE")) {
          className =
            "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-blue-400";
        }

        return (
          <Badge variant="outline" className={className}>
            {action}
          </Badge>
        );
      },
    },
    {
      key: "module",
      header: "Module",
      cell: (value) => <Badge variant="outline">{String(value)}</Badge>,
    },
    {
      key: "entityType",
      header: "Entity",
      cell: (value) => <Badge variant="outline">{String(value)}</Badge>,
    },
    {
      key: "description",
      header: "Description",
      cell: (value, row) => (
        <div>
          <p className="font-medium">
            {value ? String(value) : "No description provided"}
          </p>
          {row.entityId && (
            <p className="text-xs text-muted-foreground">
              Entity ID: {row.entityId}
            </p>
          )}
        </div>
      ),
    },
    {
      key: "user",
      header: "User",
      cell: (_value, row) =>
        row.user ? (
          <div>
            <p className="font-medium">{row.user.name}</p>
            <p className="text-xs text-muted-foreground">{row.user.email}</p>
            <p className="text-xs text-muted-foreground">{row.user.role}</p>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">System</span>
        ),
    },
    {
      key: "createdAt",
      header: "Date",
      cell: (value) => {
        const date = new Date(String(value));
        const ageHours = (new Date().getTime() - date.getTime()) / (1000 * 60 * 60);

        return (
          <div>
            <p
              className={`font-medium ${
                ageHours <= 24 ? "text-emerald-600 dark:text-emerald-400" : ""
              }`}
            >
              {formatDistanceToNow(date, {
                addSuffix: true,
              })}
            </p>

            <p className="text-xs text-muted-foreground">
              {date.toLocaleString()}
            </p>
          </div>
        );
      },
    },
  ];

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Activity Logs</CardTitle>
          <p className="text-sm text-muted-foreground">
            Review important system actions, user changes, team updates, and
            permission-related activity.
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          <SectionCards cards={cards} />

          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                  Audit Trail
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Track operational changes across the admin ecosystem.
                </p>
              </div>
            </div>

            <DataTable
              data={logs}
              fields={fields}
              loading={loading}
              enableSelection={false}
              pageSize={20}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
