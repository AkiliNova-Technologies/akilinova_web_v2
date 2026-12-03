"use client";

import { useMemo, useState } from "react";
import {
  IconCash,
  IconClock,
  IconDownload,
  IconFilter,
  IconPlus,
  IconSearch,
  IconTargetArrow,
  IconTrendingUp,
  IconUsers,
} from "@tabler/icons-react";

import Button from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SectionCards, type SectionCard } from "@/components/section-cards";
import { LeadsTable } from "@/components/crm/leads-table";
import { useLeads } from "@/hooks/use-leads";
import { LeadFormSheet } from "@/components/crm/lead-form-sheet";
import { LeadDetailsSheet } from "@/components/crm/lead-details-sheet";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-UG", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(value);
}

export default function LeadsPage() {
  const { leads, loading, createLead, updateLead, deleteLead } = useLeads();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [isCreateSheetOpen, setIsCreateSheetOpen] = useState(false);
  const [isEditSheetOpen, setIsEditSheetOpen] = useState(false);
  const [isViewSheetOpen, setIsViewSheetOpen] = useState(false);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const query = searchQuery.toLowerCase();

      const matchesSearch =
        lead.name?.toLowerCase().includes(query) ||
        lead.email?.toLowerCase().includes(query) ||
        lead.phone?.toLowerCase().includes(query) ||
        lead.company?.toLowerCase().includes(query) ||
        lead.serviceInterest?.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" || lead.status === statusFilter;

      const matchesPriority =
        priorityFilter === "all" || lead.priority === priorityFilter;

      const matchesSource =
        sourceFilter === "all" || lead.source === sourceFilter;

      return matchesSearch && matchesStatus && matchesPriority && matchesSource;
    });
  }, [leads, searchQuery, statusFilter, priorityFilter, sourceFilter]);

  const stats = useMemo(() => {
    const total = leads.length;
    const qualified = leads.filter(
      (lead) => lead.status === "QUALIFIED",
    ).length;
    const won = leads.filter((lead) => lead.status === "WON").length;
    const pendingFollowUps = leads.filter((lead) =>
      Boolean(lead.followUpAt),
    ).length;
    const expectedRevenue = leads.reduce(
      (sum, lead) => sum + Number(lead.estimatedValue || 0),
      0,
    );

    return { total, qualified, won, pendingFollowUps, expectedRevenue };
  }, [leads]);

  const leadStatsCards: SectionCard[] = [
    {
      title: "Total Leads",
      value: stats.total,
      trend: {
        direction: "up",
        value: "+0",
        label: "This month",
      },
      icon: <IconTargetArrow className="size-5" />,
      footer: {
        primary: `${stats.qualified} qualified leads`,
        secondary: "Track all incoming opportunities",
      },
    },
    {
      title: "Expected Revenue",
      value: formatCurrency(stats.expectedRevenue),
      trend: {
        direction: "up",
        value: "+0%",
        label: "Pipeline value",
      },
      icon: <IconCash className="size-5" />,
      footer: {
        primary: "Estimated value from active leads",
        secondary: "Useful for forecasting",
      },
    },
    {
      title: "Follow-ups",
      value: stats.pendingFollowUps,
      trend: {
        direction: "up",
        value: "+0",
        label: "Pending",
      },
      icon: <IconClock className="size-5" />,
      footer: {
        primary: "Leads needing attention",
        secondary: "Do not let prospects go cold",
      },
    },
    {
      title: "Won Leads",
      value: stats.won,
      trend: {
        direction: "up",
        value: "+0",
        label: "Converted",
      },
      icon: <IconTrendingUp className="size-5" />,
      footer: {
        primary: "Successful conversions",
        secondary: "Future clients and projects",
      },
    },
  ];

  const handleCreateLead = async (payload: unknown) => {
    await createLead(payload);
    setIsCreateSheetOpen(false);
  };

  const handleUpdateLead = async (payload: unknown) => {
    if (!selectedLead) return;

    await updateLead(selectedLead.id, payload);
    setIsEditSheetOpen(false);
    setSelectedLead(null);
  };

  const handleDeleteLead = async (lead: unknown) => {
    if (
      confirm(
        `Are you sure you want to delete ${lead.name}? This action cannot be undone.`,
      )
    ) {
      await deleteLead(lead.id);
    }
  };

  return (
    <div className="flex flex-1 flex-col bg-white!">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6">
          <Card>
            <div className="px-4 lg:px-6">
              <SectionCards cards={leadStatsCards} layout="1x4" />
            </div>

            <div className="px-4 lg:px-6">
              <div className="rounded-lg border border-gray-200 bg-white">
                <div className="border-b border-gray-200 p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-semibold text-gray-900">
                        Leads
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        Manage inquiries, prospects, follow-ups, and sales
                        opportunities.
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Button variant="outline">
                        <IconUsers size={18} />
                        Convert Lead
                      </Button>

                      <Button
                        className="bg-primary"
                        onClick={() => setIsCreateSheetOpen(true)}
                      >
                        <IconPlus size={20} />
                        New Lead
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="relative max-w-md flex-1">
                      <IconSearch
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        size={20}
                      />
                      <Input
                        placeholder="Search leads, companies, or services..."
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        className="pl-10"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Select
                        value={statusFilter}
                        onValueChange={setStatusFilter}
                      >
                        <SelectTrigger className="w-[170px]">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="NEW">New</SelectItem>
                          <SelectItem value="CONTACTED">Contacted</SelectItem>
                          <SelectItem value="QUALIFIED">Qualified</SelectItem>
                          <SelectItem value="PROPOSAL_SENT">
                            Proposal Sent
                          </SelectItem>
                          <SelectItem value="WON">Won</SelectItem>
                          <SelectItem value="LOST">Lost</SelectItem>
                        </SelectContent>
                      </Select>

                      <Select
                        value={priorityFilter}
                        onValueChange={setPriorityFilter}
                      >
                        <SelectTrigger className="w-[170px]">
                          <SelectValue placeholder="Priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Priority</SelectItem>
                          <SelectItem value="LOW">Low</SelectItem>
                          <SelectItem value="NORMAL">Normal</SelectItem>
                          <SelectItem value="HIGH">High</SelectItem>
                          <SelectItem value="URGENT">Urgent</SelectItem>
                        </SelectContent>
                      </Select>

                      <Select
                        value={sourceFilter}
                        onValueChange={setSourceFilter}
                      >
                        <SelectTrigger className="w-[170px]">
                          <SelectValue placeholder="Source" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Sources</SelectItem>
                          <SelectItem value="WEBSITE">Website</SelectItem>
                          <SelectItem value="REFERRAL">Referral</SelectItem>
                          <SelectItem value="SOCIAL_MEDIA">
                            Social Media
                          </SelectItem>
                          <SelectItem value="EMAIL">Email</SelectItem>
                          <SelectItem value="PHONE">Phone</SelectItem>
                          <SelectItem value="EVENT">Event</SelectItem>
                          <SelectItem value="PARTNER">Partner</SelectItem>
                          <SelectItem value="OTHER">Other</SelectItem>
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
                  <LeadsTable
                    leads={filteredLeads}
                    loading={loading}
                    onView={(lead) => {
                      setSelectedLead(lead);
                      setIsViewSheetOpen(true);
                    }}
                    onEdit={(lead) => {
                      setSelectedLead(lead);
                      setIsEditSheetOpen(true);
                    }}
                    onDelete={handleDeleteLead}
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <LeadFormSheet
        open={isCreateSheetOpen}
        onOpenChange={setIsCreateSheetOpen}
        onSubmit={handleCreateLead}
      />

      <LeadFormSheet
        open={isEditSheetOpen}
        onOpenChange={setIsEditSheetOpen}
        lead={selectedLead}
        onSubmit={handleUpdateLead}
      />

      <LeadDetailsSheet
        open={isViewSheetOpen}
        onOpenChange={setIsViewSheetOpen}
        lead={selectedLead}
        onEdit={(lead) => {
          setSelectedLead(lead);
          setIsEditSheetOpen(true);
        }}
      />
    </div>
  );
}
