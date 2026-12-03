"use client"

import * as React from "react"
import { Plus, Users, X } from "lucide-react"

import Button from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type UserOption = {
  id: string
  name: string
  email: string
}

type TeamMember = {
  id: string
  userId: string
  user: UserOption
}

type TeamMembersManagerProps = {
  team: {
    id: string
    name: string
    members?: TeamMember[]
  }
  users: UserOption[]
  onAddMember: (teamId: string, userId: string) => Promise<void> | void
  onRemoveMember: (teamId: string, userId: string) => Promise<void> | void
}

export function TeamMembersManager({
  team,
  users,
  onAddMember,
  onRemoveMember,
}: TeamMembersManagerProps) {
  const [selectedUserId, setSelectedUserId] = React.useState("")

  const memberIds = new Set(team.members?.map((member) => member.userId) ?? [])

  const availableUsers = users.filter((user) => !memberIds.has(user.id))

  async function handleAddMember() {
    if (!selectedUserId) return

    await onAddMember(team.id, selectedUserId)
    setSelectedUserId("")
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" title="Manage members">
          <Users className="size-4" />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Manage {team.name} Members</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex gap-2">
            <Select value={selectedUserId} onValueChange={setSelectedUserId}>
              <SelectTrigger>
                <SelectValue placeholder="Select user to add" />
              </SelectTrigger>
              <SelectContent>
                {availableUsers.length === 0 ? (
                  <SelectItem value="none" disabled>
                    No available users
                  </SelectItem>
                ) : (
                  availableUsers.map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.name} — {user.email}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>

            <Button
              type="button"
              onClick={handleAddMember}
              disabled={!selectedUserId || selectedUserId === "none"}
            >
              <Plus className="size-4" />
              Add
            </Button>
          </div>

          <div className="rounded-xl border">
            <div className="border-b p-3">
              <p className="text-sm font-semibold">Current Members</p>
              <p className="text-xs text-muted-foreground">
                {team.members?.length ?? 0} member(s) assigned
              </p>
            </div>

            <div className="divide-y">
              {team.members?.length ? (
                team.members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-3"
                  >
                    <div>
                      <p className="text-sm font-medium">{member.user.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {member.user.email}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant="outline">Member</Badge>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemoveMember(team.id, member.userId)}
                      >
                        <X className="size-4" />
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-sm text-muted-foreground">
                  No members assigned yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}