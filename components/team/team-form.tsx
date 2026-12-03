// components/team/team-form.tsx

"use client"

import * as React from "react"
import { Pencil, Plus } from "lucide-react"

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
import { Textarea } from "@/components/ui/textarea"

type TeamFormProps = {
  team?: {
    id: string
    name: string
    description?: string | null
    color?: string | null
    icon?: string | null
  }
  submitting?: boolean
  onSubmit: (data: {
    name: string
    description?: string
    color?: string
    icon?: string
  }) => Promise<void> | void
}

export function TeamForm({ team, submitting, onSubmit }: TeamFormProps) {
  const [open, setOpen] = React.useState(false)

  const [form, setForm] = React.useState({
    name: team?.name ?? "",
    description: team?.description ?? "",
    color: team?.color ?? "",
    icon: team?.icon ?? "",
  })

  const isEditing = Boolean(team)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    await onSubmit(form)

    setOpen(false)

    if (!isEditing) {
      setForm({
        name: "",
        description: "",
        color: "",
        icon: "",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {isEditing ? (
          <Button variant="ghost" size="icon" title="Edit team">
            <Pencil className="size-4" />
          </Button>
        ) : (
          <Button>
            <Plus className="size-4" />
            New Team
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{isEditing ? "Edit Team" : "Create Team"}</DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Name</Label>
              <Input
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                placeholder="Product Team"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
                placeholder="Product strategy and delivery"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>Color</Label>
                <Input
                  value={form.color}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      color: event.target.value,
                    }))
                  }
                  placeholder="emerald"
                />
              </div>

              <div className="grid gap-2">
                <Label>Icon</Label>
                <Input
                  value={form.icon}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      icon: event.target.value,
                    }))
                  }
                  placeholder="UsersRound"
                />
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