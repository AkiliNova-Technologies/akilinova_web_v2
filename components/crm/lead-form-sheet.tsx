"use client"

import { Sheet, SheetContent } from "@/components/ui/sheet"
import { LeadForm } from "@/components/crm/lead-form"
import type { LeadPayload } from "@/types/crm"

type LeadFormSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead?: unknown | null
  onSubmit: (payload: LeadPayload) => void | Promise<void>
}

export function LeadFormSheet({
  open,
  onOpenChange,
  lead,
  onSubmit,
}: LeadFormSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-hidden p-0 sm:max-w-2xl">
        <LeadForm
          mode={lead ? "edit" : "create"}
          title={lead ? "Edit Lead" : "Create Lead"}
          description={
            lead
              ? "Update lead information, pipeline status, and follow-up details."
              : "Capture a new inquiry or sales opportunity for the CRM pipeline."
          }
          submitLabel={lead ? "Save Changes" : "Create Lead"}
          initialData={lead}
          onCancel={() => onOpenChange(false)}
          onSubmit={onSubmit}
        />
      </SheetContent>
    </Sheet>
  )
}