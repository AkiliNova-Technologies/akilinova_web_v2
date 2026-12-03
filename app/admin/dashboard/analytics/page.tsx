"use client"

import {
  IconDeviceDesktop,
  IconDeviceMobile,
  IconEye,
  IconUsers,
} from "@tabler/icons-react"

import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { DataTable, type TableField } from "@/components/data-table"
import { SectionCards, type SectionCard } from "@/components/section-cards"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAnalytics } from "@/hooks/use-analytics"
import type { RealtimePageRow } from "@/lib/api/analytics"

export default function AnalyticsDashboard() {
  const {
    liveUsers,
    mobileLive,
    desktopLive,
    pagesTableData,
    chartHistory,
    totalViewsPeriod,
    loadingRealtime,
    loadingHistory,
  } = useAnalytics()

  const metricCards: SectionCard[] = [
    {
      title: "Active Users",
      value: liveUsers,
      icon: <IconUsers className="size-4" />,
      description: "Users currently active on the website.",
      footer: {
        primary: "Live visitor activity",
      },
    },
    {
      title: "Desktop Users",
      value: desktopLive,
      icon: <IconDeviceDesktop className="size-4" />,
      description: "Active sessions from desktop devices.",
      footer: {
        primary: "Realtime desktop traffic",
      },
    },
    {
      title: "Mobile Users",
      value: mobileLive,
      icon: <IconDeviceMobile className="size-4" />,
      description: "Active sessions from mobile and tablet devices.",
      footer: {
        primary: "Realtime mobile traffic",
      },
    },
    {
      title: "Page Views",
      value: totalViewsPeriod.toLocaleString(),
      icon: <IconEye className="size-4" />,
      description: "Total views across the selected tracking window.",
      footer: {
        primary: "Historical traffic volume",
      },
    },
  ]

  const fields: TableField<RealtimePageRow>[] = [
    {
      key: "pageTitle",
      header: "Page / Screen",
      align: "left",
      enableSorting: true,
    },
    {
      key: "activeUsers",
      header: "Active Users",
      align: "right",
      enableSorting: true,
      cell: (value) => (
        <span className="font-semibold tabular-nums">
          {Number(value).toLocaleString()}
        </span>
      ),
    },
  ]

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold tracking-tight">
            Analytics
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Monitor live traffic, device activity, and page performance across
            AkiliNova Technologies.
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          <SectionCards cards={metricCards} layout="1x4" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Traffic Trends</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Historical desktop and mobile traffic patterns.
                </p>
              </CardHeader>

              <CardContent>
                {loadingHistory ? (
                  <div className="flex h-[350px] items-center justify-center rounded-xl border text-sm text-muted-foreground">
                    Loading analytics trends...
                  </div>
                ) : (
                  <ChartAreaInteractive externalData={chartHistory} />
                )}
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Live Page Activity</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Pages currently receiving active visitor traffic.
                </p>
              </CardHeader>

              <CardContent>
                <DataTable
                  data={pagesTableData}
                  fields={fields}
                  loading={loadingRealtime}
                  enableSelection={false}
                  enablePagination
                  pageSize={5}
                />
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}