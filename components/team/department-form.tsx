"use client"

import * as React from "react"
import { Plus, Pencil } from "lucide-react"

import Button from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

type DepartmentFormProps = {
  department?: {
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

export function DepartmentForm({
  department,
  submitting,
  onSubmit,
}: DepartmentFormProps) {
  const [open, setOpen] = React.useState(false)

  const [form, setForm] = React.useState({
    name: department?.name ?? "",
    description: department?.description ?? "",
    color: department?.color ?? "",
    icon: department?.icon ?? "",
  })

  React.useEffect(() => {
    setForm({
      name: department?.name ?? "",
      description: department?.description ?? "",
      color: department?.color ?? "",
      icon: department?.icon ?? "",
    })
  }, [department])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    await onSubmit({
      name: form.name,
      description: form.description,
      color: form.color,
      icon: form.icon,
    })

    setOpen(false)

    if (!department) {
      setForm({
        name: "",
        description: "",
        color: "",
        icon: "",
      })
    }
  }

  const isEditing = Boolean(department)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {isEditing ? (
          <Button variant="ghost" size="icon" title="Edit department">
            <Pencil className="size-4" />
          </Button>
        ) : (
          <Button>
            <Plus className="size-4" />
            New Department
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {isEditing ? "Edit Department" : "Create Department"}
            </DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="department-name">Name</Label>
              <Input
                id="department-name"
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                placeholder="Engineering"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="department-description">Description</Label>
              <Textarea
                id="department-description"
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
                placeholder="Product and technical operations"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="department-color">Color</Label>
                <Input
                  id="department-color"
                  value={form.color}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      color: event.target.value,
                    }))
                  }
                  placeholder="blue"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="department-icon">Icon</Label>
                <Input
                  id="department-icon"
                  value={form.icon}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      icon: event.target.value,
                    }))
                  }
                  placeholder="Building2"
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="submit" disabled={submitting}>
              {submitting
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Create Department"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}