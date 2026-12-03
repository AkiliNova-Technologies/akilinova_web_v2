"use client"

import { useMemo, useState } from "react"
import {
  IconBuilding,
  IconDownload,
  IconFilter,
  IconMessage,
  IconPlus,
  IconSearch,
  IconTargetArrow,
  IconUsers,
} from "@tabler/icons-react"

import Button from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SectionCards, type SectionCard } from "@/components/section-cards"
import { ClientsTable } from "@/components/crm/clients-table"
import { ClientFormSheet } from "@/components/crm/client-form-sheet"
import { ClientDetailsSheet } from "@/components/crm/client-details-sheet"
import { useClients } from "@/hooks/use-clients"
import type { ClientPayload } from "@/components/crm/client-form"

export default function ClientsPage() {
  const { clients, loading, createClient, updateClient, deleteClient } =
    useClients()

  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const [selectedClient, setSelectedClient] = useState<any | null>(null)
  const [isCreateSheetOpen, setIsCreateSheetOpen] = useState(false)
  const [isEditSheetOpen, setIsEditSheetOpen] = useState(false)
  const [isViewSheetOpen, setIsViewSheetOpen] = useState(false)

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const query = searchQuery.toLowerCase()

      const matchesSearch =
        client.name?.toLowerCase().includes(query) ||
        client.email?.toLowerCase().includes(query) ||
        client.phone?.toLowerCase().includes(query) ||
        client.companyName?.toLowerCase().includes(query) ||
        client.industry?.toLowerCase().includes(query) ||
        client.contactPersonName?.toLowerCase().includes(query)

      const matchesType = typeFilter === "all" || client.type === typeFilter

      const matchesStatus =
        statusFilter === "all" || client.status === statusFilter

      return matchesSearch && matchesType && matchesStatus
    })
  }, [clients, searchQuery, typeFilter, statusFilter])

  const stats = useMemo(() => {
    const total = clients.length
    const active = clients.filter((client) => client.status === "ACTIVE").length
    const prospects = clients.filter(
      (client) => client.status === "PROSPECT",
    ).length
    const companies = clients.filter(
      (client) => client.type === "COMPANY",
    ).length

    const totalMessages = clients.reduce(
      (sum, client) => sum + Number(client._count?.messages || 0),
      0,
    )

    return { total, active, prospects, companies, totalMessages }
  }, [clients])

  const clientStatsCards: SectionCard[] = [
    {
      title: "Total Clients",
      value: stats.total,
      trend: {
        direction: "up",
        value: "+0",
        label: "All time",
      },
      icon: <IconUsers className="size-5" />,
      footer: {
        primary: `${stats.active} active clients`,
        secondary: "Manage all relationships",
      },
    },
    {
      title: "Prospects",
      value: stats.prospects,
      trend: {
        direction: "up",
        value: "+0",
        label: "Potential clients",
      },
      icon: <IconTargetArrow className="size-5" />,
      footer: {
        primary: "Clients not fully converted yet",
        secondary: "Nurture into projects",
      },
    },
    {
      title: "Companies",
      value: stats.companies,
      trend: {
        direction: "up",
        value: "+0",
        label: "Organizations",
      },
      icon: <IconBuilding className="size-5" />,
      footer: {
        primary: "Business and institutional clients",
        secondary: "Useful for B2B tracking",
      },
    },
    {
      title: "Messages",
      value: stats.totalMessages,
      trend: {
        direction: "up",
        value: "+0",
        label: "CRM activity",
      },
      icon: <IconMessage className="size-5" />,
      footer: {
        primary: "Linked client communications",
        secondary: "Track relationship history",
      },
    },
  ]

  const handleCreateClient = async (payload: ClientPayload) => {
    await createClient(payload)
    setIsCreateSheetOpen(false)
  }

  const handleUpdateClient = async (payload: ClientPayload) => {
    if (!selectedClient) return

    await updateClient(selectedClient.id, payload)
    setIsEditSheetOpen(false)
    setSelectedClient(null)
  }

  const handleDeleteClient = async (client: unknown) => {
    if (
      confirm(
        `Are you sure you want to delete ${client.name}? This action cannot be undone.`,
      )
    ) {
      await deleteClient(client.id)
    }
  }

  return (
    <>
      <div className="flex flex-1 flex-col bg-white!">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6">
            <Card>
              <div className="px-4 lg:px-6">
                <SectionCards cards={clientStatsCards} layout="1x4" />
              </div>

              <div className="px-4 lg:px-6">
                <div className="rounded-lg border border-gray-200 bg-white">
                  <div className="border-b border-gray-200 p-6">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h2 className="text-2xl font-semibold text-gray-900">
                          Clients
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                          Manage individuals, companies, schools, NGOs, and
                          long-term client relationships.
                        </p>
                      </div>

                      <Button
                        className="bg-primary"
                        onClick={() => setIsCreateSheetOpen(true)}
                      >
                        <IconPlus size={20} />
                        New Client
                      </Button>
                    </div>

                    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                      <div className="relative max-w-md flex-1">
                        <IconSearch
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                          size={20}
                        />
                        <Input
                          placeholder="Search clients, companies, or contacts..."
                          value={searchQuery}
                          onChange={(event) =>
                            setSearchQuery(event.target.value)
                          }
                          className="pl-10"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Select value={typeFilter} onValueChange={setTypeFilter}>
                          <SelectTrigger className="w-[170px]">
                            <SelectValue placeholder="Type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Types</SelectItem>
                            <SelectItem value="INDIVIDUAL">Individual</SelectItem>
                            <SelectItem value="COMPANY">Company</SelectItem>
                            <SelectItem value="NGO">NGO</SelectItem>
                            <SelectItem value="SCHOOL">School</SelectItem>
                            <SelectItem value="GOVERNMENT">
                              Government
                            </SelectItem>
                            <SelectItem value="STARTUP">Startup</SelectItem>
                            <SelectItem value="OTHER">Other</SelectItem>
                          </SelectContent>
                        </Select>

                        <Select
                          value={statusFilter}
                          onValueChange={setStatusFilter}
                        >
                          <SelectTrigger className="w-[170px]">
                            <SelectValue placeholder="Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="ACTIVE">Active</SelectItem>
                            <SelectItem value="PROSPECT">Prospect</SelectItem>
                            <SelectItem value="INACTIVE">Inactive</SelectItem>
                            <SelectItem value="ARCHIVED">Archived</SelectItem>
                          </SelectContent>
                        </Select>

                        <Button variant="outline" size="sm">
                          <IconFilter size={18} />
                          More Filters
                        </Button>

                        <Button variant="outline" size="sm">
                          <IconDownload size={18} />
                          Export
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <ClientsTable
                      clients={filteredClients}
                      loading={loading}
                      onView={(client) => {
                        setSelectedClient(client)
                        setIsViewSheetOpen(true)
                      }}
                      onEdit={(client) => {
                        setSelectedClient(client)
                        setIsEditSheetOpen(true)
                      }}
                      onDelete={handleDeleteClient}
                    />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <ClientFormSheet
        open={isCreateSheetOpen}
        onOpenChange={setIsCreateSheetOpen}
        onSubmit={handleCreateClient}
      />

      <ClientFormSheet
        open={isEditSheetOpen}
        onOpenChange={setIsEditSheetOpen}
        client={selectedClient}
        onSubmit={handleUpdateClient}
      />

      <ClientDetailsSheet
        open={isViewSheetOpen}
        onOpenChange={setIsViewSheetOpen}
        client={selectedClient}
        onEdit={(client) => {
          setSelectedClient(client)
          setIsEditSheetOpen(true)
        }}
      />
    </>
  )
}