"use client"

import { Mail, Shield, Users } from "lucide-react"

import Button from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { UserRoleBadge } from "@/components/users/user-role-badge"
import { UserStatusBadge } from "@/components/users/user-status-badge"

type UserDetailsDrawerProps = {
  user: unknown
}

export function UserDetailsDrawer({ user }: UserDetailsDrawerProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" title="View user">
          <Users className="size-4" />
        </Button>
      </SheetTrigger>

      <SheetContent className="w-full sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>User Details</SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          <div className="rounded-2xl border p-4">
            <div className="flex items-start gap-4">
              <div className="flex size-12 items-center justify-center rounded-full bg-muted font-bold">
                {user.name?.charAt(0)}
              </div>

              <div className="space-y-1">
                <h3 className="font-semibold">{user.name}</h3>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="size-4" />
                  {user.email}
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <UserRoleBadge role={user.role} />
                  <UserStatusBadge status={user.status} />
                  <Badge variant="secondary">{user.provider}</Badge>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 rounded-2xl border p-4">
            <h4 className="flex items-center gap-2 text-sm font-semibold">
              <Shield className="size-4" />
              Access Information
            </h4>

            <InfoRow label="Department" value={user.department?.name ?? "Not assigned"} />
            <InfoRow label="Email Verified" value={user.emailVerified ? "Yes" : "No"} />
            <InfoRow
              label="Last Login"
              value={
                user.lastLoginAt
                  ? new Date(user.lastLoginAt).toLocaleString()
                  : "Never"
              }
            />
            <InfoRow
              label="Created"
              value={
                user.createdAt ? new Date(user.createdAt).toLocaleString() : "-"
              }
            />
          </div>

          <div className="rounded-2xl border p-4">
            <h4 className="mb-3 text-sm font-semibold">Teams</h4>

            {user.teams?.length ? (
              <div className="flex flex-wrap gap-2">
                {user.teams.map((membership: unknown) => (
                  <Badge key={membership.id} variant="outline">
                    {membership.team?.name}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                This user is not assigned to any team.
              </p>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  )
}