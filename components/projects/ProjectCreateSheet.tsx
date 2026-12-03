// components/projects/ProjectCreateSheet.tsx
"use client"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { ProjectForm } from "@/components/projects/ProjectForm"
import { defaultProjectFormValues } from "@/lib/project/default-project-form"
import type { ProjectFormValues } from "@/types/project"

type ProjectCreateSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (project: ProjectFormValues) => void | Promise<void>
}

export function ProjectCreateSheet({
  open,
  onOpenChange,
  onSubmit,
}: ProjectCreateSheetProps) {
  const handleSubmit = async (values: ProjectFormValues) => {
    await onSubmit(values)
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full p-0 sm:max-w-2xl">
        <SheetHeader className="border-b px-6 py-4">
          <SheetTitle className="text-2xl font-bold">
            Create Project
          </SheetTitle>
          <SheetDescription>
            Add a portfolio project with content, stack, and impact details.
          </SheetDescription>
        </SheetHeader>

        <ProjectForm
          mode="create"
          initialValues={defaultProjectFormValues}
          submitLabel="Create Project"
          onCancel={() => onOpenChange(false)}
          onSubmit={handleSubmit}
        />
      </SheetContent>
    </Sheet>
  )
}