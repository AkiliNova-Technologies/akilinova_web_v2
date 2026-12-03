"use client"

import { Sheet, SheetContent } from "@/components/ui/sheet"
import {
  ClientForm,
  type ClientPayload,
} from "@/components/crm/client-form"

type ClientFormSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  client?: unknown | null
  onSubmit: (payload: ClientPayload) => void | Promise<void>
}

export function ClientFormSheet({
  open,
  onOpenChange,
  client,
  onSubmit,
}: ClientFormSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-hidden p-0 sm:max-w-2xl">
        <ClientForm
          mode={client ? "edit" : "create"}
          title={client ? "Edit Client" : "Create Client"}
          description={
            client
              ? "Update client profile, billing information, and contact details."
              : "Create a new CRM client profile for future projects and communication."
          }
          submitLabel={client ? "Save Changes" : "Create Client"}
          initialData={client}
          onCancel={() => onOpenChange(false)}
          onSubmit={onSubmit}
        />
      </SheetContent>
    </Sheet>
  )
}