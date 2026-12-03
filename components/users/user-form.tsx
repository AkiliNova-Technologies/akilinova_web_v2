// components/users/user-form.tsx

"use client"

import * as React from "react"
import { Pencil, Plus } from "lucide-react"
import { AuthProvider, UserRole, UserStatus } from "@prisma/client"

import Button from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Department = {
  id: string
  name: string
}

type UserFormProps = {
  user?: {
    id: string
    name: string
    email: string
    avatar?: string | null
    role: UserRole
    status: UserStatus
    provider: AuthProvider
    department?: Department | null
    departmentId?: string | null
  }
  departments?: Department[]
  submitting?: boolean
  onSubmit: (data: {
    name: string
    email: string
    avatar?: string
    role: UserRole
    status: UserStatus
    provider: AuthProvider
    departmentId?: string | null
  }) => Promise<void> | void
}

export function UserForm({
  user,
  departments = [],
  submitting,
  onSubmit,
}: UserFormProps) {
  const [open, setOpen] = React.useState(false)

  const [form, setForm] = React.useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    avatar: user?.avatar ?? "",
    role: user?.role ?? UserRole.MEMBER,
    status: user?.status ?? UserStatus.INVITED,
    provider: user?.provider ?? AuthProvider.CREDENTIALS,
    departmentId: user?.departmentId ?? user?.department?.id ?? "none",
  })

  const isEditing = Boolean(user)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    await onSubmit({
      ...form,
      departmentId: form.departmentId === "none" ? null : form.departmentId,
    })

    setOpen(false)

    if (!isEditing) {
      setForm({
        name: "",
        email: "",
        avatar: "",
        role: UserRole.MEMBER,
        status: UserStatus.INVITED,
        provider: AuthProvider.CREDENTIALS,
        departmentId: "none",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {isEditing ? (
          <Button variant="ghost" size="icon" title="Edit user">
            <Pencil className="size-4" />
          </Button>
        ) : (
          <Button>
            <Plus className="size-4" />
            New User
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="sm:max-w-xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{isEditing ? "Edit User" : "Create User"}</DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Name</Label>
              <Input
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({ ...current, name: event.target.value }))
                }
                placeholder="Jane Doe"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm((current) => ({ ...current, email: event.target.value }))
                }
                placeholder="jane@akilinova.com"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label>Avatar URL</Label>
              <Input
                value={form.avatar}
                onChange={(event) =>
                  setForm((current) => ({ ...current, avatar: event.target.value }))
                }
                placeholder="/avatars/user.jpg"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>Role</Label>
                <Select
                  value={form.role}
                  onValueChange={(value: UserRole) =>
                    setForm((current) => ({ ...current, role: value }))
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={UserRole.SUPER_ADMIN}>Super Admin</SelectItem>
                    <SelectItem value={UserRole.ADMIN}>Admin</SelectItem>
                    <SelectItem value={UserRole.EDITOR}>Editor</SelectItem>
                    <SelectItem value={UserRole.MEMBER}>Member</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label>Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(value: UserStatus) =>
                    setForm((current) => ({ ...current, status: value }))
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={UserStatus.ACTIVE}>Active</SelectItem>
                    <SelectItem value={UserStatus.INVITED}>Invited</SelectItem>
                    <SelectItem value={UserStatus.SUSPENDED}>Suspended</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>Provider</Label>
                <Select
                  value={form.provider}
                  onValueChange={(value: AuthProvider) =>
                    setForm((current) => ({ ...current, provider: value }))
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select provider" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={AuthProvider.CREDENTIALS}>
                      Credentials
                    </SelectItem>
                    <SelectItem value={AuthProvider.GOOGLE}>Google</SelectItem>
                    <SelectItem value={AuthProvider.FIREBASE}>Firebase</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label>Department</Label>
                <Select
                  value={form.departmentId}
                  onValueChange={(value) =>
                    setForm((current) => ({ ...current, departmentId: value }))
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No department</SelectItem>
                    {departments.map((department) => (
                      <SelectItem key={department.id} value={department.id}>
                        {department.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Saving..." : isEditing ? "Save Changes" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}