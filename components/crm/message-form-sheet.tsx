"use client"

import { Sheet, SheetContent } from "@/components/ui/sheet"
import { MessageForm } from "@/components/crm/message-form"
import { ClientOption, LeadOption, MessagePayload } from "@/types/crm"

type MessageFormSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  leads?: LeadOption[]
    clients?: ClientOption[]
  onSubmit: (payload: MessagePayload) => void | Promise<void>
}

export function MessageFormSheet({
  open,
  onOpenChange,
  leads = [],
  clients = [],
  onSubmit,
}: MessageFormSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-hidden p-0 sm:max-w-2xl">
        <MessageForm
          title="Compose CRM Message"
          description="Create an outbound message or internal CRM note."
          submitLabel="Create Message"
          leads={leads}
          clients={clients}
          onCancel={() => onOpenChange(false)}
          onSubmit={onSubmit}
        />
      </SheetContent>
    </Sheet>
  )
}