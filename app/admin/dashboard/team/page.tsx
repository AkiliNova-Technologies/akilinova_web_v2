"use client";

import {
  FolderKanban,
  Trash2,
  UserPlus,
  Users,
  UsersRound,
} from "lucide-react";

import {
  DataTable,
  type TableAction,
  type TableField,
} from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTeams } from "@/hooks/use-teams";
import { TeamForm } from "@/components/team/team-form";
import { useUsers } from "@/hooks/use-users";
import { TeamMembersManager } from "@/components/team/team-members-manager";
import { ConfirmActionDialog } from "@/components/confirm-action-dialog";
import { Button } from "@/components/ui/button";

type TeamRow = {
  id: string;
  name: string;
  description?: string | null;
  color?: string | null;
  icon?: string | null;
  _count?: {
    members: number;
  };
  createdAt: string;
};

export default function TeamPage() {
  const {
    teams,
    loading,
    submitting,
    addTeam,
    editTeam,
    removeTeam,
    assignMember,
    unassignMember,
  } = useTeams();

  const { users } = useUsers();

  const totalMembers = teams.reduce(
    (total, team) => total + (team._count?.members ?? 0),
    0,
  );

  const cards = [
    {
      title: "Total Teams",
      value: teams.length,
      footer: {
        primary: "Active collaboration groups",
      },
      icon: <UsersRound className="size-4" />,
    },
    {
      title: "Team Members",
      value: totalMembers,
      footer: {
        primary: "Across all teams",
      },
      icon: <Users className="size-4" />,
    },
    {
      title: "Assignable Teams",
      value: teams.length,
      footer: {
        primary: "Ready for tasks and events",
      },
      icon: <FolderKanban className="size-4" />,
    },
    {
      title: "Open Slots",
      value: "MVP",
      footer: {
        primary: "Member limits not enforced yet",
      },
      icon: <UserPlus className="size-4" />,
    },
  ];

  const fields: TableField<TeamRow>[] = [
    {
      key: "name",
      header: "Team",
      cell: (_value, row) => (
        <div>
          <p className="font-medium">{row.name}</p>
          <p className="text-xs text-muted-foreground">
            {row.description || "No description provided"}
          </p>
        </div>
      ),
    },
    {
      key: "_count",
      header: "Members",
      cell: (_value, row) => (
        <Badge variant="outline">{row._count?.members ?? 0} members</Badge>
      ),
    },
    {
      key: "color",
      header: "Color",
      cell: (value) =>
        value ? (
          <Badge variant="secondary">{String(value)}</Badge>
        ) : (
          <span className="text-xs text-muted-foreground">Default</span>
        ),
    },
    {
      key: "icon",
      header: "Icon",
      cell: (value) =>
        value ? (
          <span>{String(value)}</span>
        ) : (
          <span className="text-xs text-muted-foreground">None</span>
        ),
    },
    {
      key: "createdAt",
      header: "Created",
      cell: (value) => new Date(String(value)).toLocaleDateString(),
    },
  ];

  const actions: TableAction<TeamRow>[] = [
    {
      type: "custom",
      label: "Members",
      icon: null,
      onClick: () => {},
      render: (team) => (
        <TeamMembersManager
          team={team}
          users={users}
          onAddMember={assignMember}
          onRemoveMember={unassignMember}
        />
      ),
    },
    {
      type: "custom",
      label: "Edit",
      icon: null,
      onClick: () => {},
      render: (team) => (
        <TeamForm
          team={team}
          submitting={submitting}
          onSubmit={(data) => editTeam(team.id, data)}
        />
      ),
    },
    {
      type: "custom",
      label: "Delete",
      icon: null,
      onClick: () => {},
      render: (team) => (
        <ConfirmActionDialog
          title="Delete team?"
          description={`This will permanently delete ${team.name}. This action cannot be undone.`}
          confirmLabel="Delete Team"
          destructive
          trigger={
            <Button variant="ghost" size="icon" title="Delete team">
              <Trash2 className="size-4" />
            </Button>
          }
          onConfirm={() => removeTeam(team.id)}
        />
      ),
    },
  ];

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Teams</CardTitle>
          <p className="text-sm text-muted-foreground">
            Manage collaboration groups, member assignments, and team ownership.
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          <SectionCards cards={cards} />

          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                  Team Directory
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Organize users into working groups for projects, calendar
                  assignments, and internal workflows.
                </p>
              </div>

              <TeamForm submitting={submitting} onSubmit={addTeam} />
            </div>

            <DataTable
              data={teams}
              fields={fields}
              actions={actions}
              loading={loading}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
