"use client";

import { useState } from "react";
import { MessageDirection, MessageStatus } from "@prisma/client";

import Button from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { ClientOption, LeadOption, MessagePayload } from "@/types/crm";


type MessageFormProps = {
  title: string
  description: string
  submitLabel: string
  leads?: LeadOption[]
  clients?: ClientOption[]
  onCancel: () => void
  onSubmit: (payload: MessagePayload) => void | Promise<void>
}

const getEmptyForm = (): MessagePayload => ({
  subject: "",
  message: "",
  status: "READ",
  direction: "OUTBOUND",
  senderName: "",
  senderEmail: "",
  senderPhone: "",
  leadId: null,
  clientId: null,
  assignedToId: null,
});

export function MessageForm({
  title,
  description,
  submitLabel,
  leads = [],
  clients = [],
  onCancel,
  onSubmit,
}: MessageFormProps) {
  const [formData, setFormData] = useState<MessagePayload>(() =>
    getEmptyForm(),
  );
  const [submitting, setSubmitting] = useState(false);
  const [messageError, setMessageError] = useState(false);

  const selectedLead = leads.find((lead) => lead.id === formData.leadId);
  const selectedClient = clients.find(
    (client) => client.id === formData.clientId,
  );

  const handleSelectLead = (leadId: string) => {
    const lead = leads.find((item) => item.id === leadId);

    setFormData({
      ...formData,
      leadId,
      clientId: null,
      senderName: lead?.name || "",
      senderEmail: lead?.email || "",
      senderPhone: lead?.phone || "",
    });
  };

  const handleSelectClient = (clientId: string) => {
    const client = clients.find((item) => item.id === clientId);

    setFormData({
      ...formData,
      clientId,
      leadId: null,
      senderName: client?.contactPersonName || client?.name || "",
      senderEmail: client?.contactPersonEmail || client?.email || "",
      senderPhone: client?.contactPersonPhone || client?.phone || "",
    });
  };

  const handleInternalNoteMode = () => {
    setFormData({
      ...formData,
      direction: "INTERNAL_NOTE",
      status: "READ",
      senderName: "Internal Note",
      senderEmail: "",
      senderPhone: "",
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!formData.message.trim()) {
      setMessageError(true);
      return;
    }

    try {
      setSubmitting(true);

      await onSubmit({
        ...formData,
        subject: formData.subject || null,
        message: formData.message.trim(),
        senderName: formData.senderName || null,
        senderEmail: formData.senderEmail || null,
        senderPhone: formData.senderPhone || null,
      });

      setFormData(getEmptyForm());
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <SheetHeader className="border-b px-6 py-4">
        <SheetTitle className="text-2xl font-bold">{title}</SheetTitle>
        <SheetDescription>{description}</SheetDescription>
      </SheetHeader>

      <ScrollArea className="h-[calc(100vh-170px)] px-6 py-4">
        <div className="space-y-5">
          <Card>
            <CardContent className="space-y-4">
              <InputGroup>
                <FieldLabel>Subject</FieldLabel>
                <Input
                  value={formData.subject || ""}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      subject: event.target.value,
                    })
                  }
                  placeholder="Message subject"
                />
              </InputGroup>

              <div className="grid gap-4 sm:grid-cols-2">
                <InputGroup>
                  <FieldLabel>Direction</FieldLabel>
                  <Select
                    value={formData.direction || "OUTBOUND"}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        direction: value as MessageDirection,
                      })
                    }>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(MessageDirection).map((direction) => (
                        <SelectItem key={direction} value={direction}>
                          {direction.replace("_", " ")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Status</FieldLabel>
                  <Select
                    value={formData.status || "READ"}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        status: value as MessageStatus,
                      })
                    }>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(MessageStatus).map((status) => (
                        <SelectItem key={status} value={status}>
                          {status.replace("_", " ")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </InputGroup>
              </div>

              <InputGroup>
                <FieldLabel required>Message</FieldLabel>
                <Textarea
                  value={formData.message}
                  onChange={(event) => {
                    setFormData({
                      ...formData,
                      message: event.target.value,
                    });
                    setMessageError(!event.target.value.trim());
                  }}
                  placeholder="Write your CRM message or internal note..."
                  rows={8}
                  className={
                    messageError
                      ? "border-red-500 focus-visible:ring-red-500"
                      : ""
                  }
                />
                {messageError && (
                  <p className="text-xs text-red-500">Message is required</p>
                )}
              </InputGroup>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold">CRM Link</h3>
                <p className="text-sm text-muted-foreground">
                  Link this message to a lead or client for relationship
                  history.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <InputGroup>
                  <FieldLabel>Linked Lead</FieldLabel>
                  <Select
                    value={formData.leadId || ""}
                    onValueChange={handleSelectLead}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a lead" />
                    </SelectTrigger>
                    <SelectContent>
                      {leads.map((lead) => (
                        <SelectItem key={lead.id} value={lead.id}>
                          {lead.name}
                          {lead.company ? ` • ${lead.company}` : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Linked Client</FieldLabel>
                  <Select
                    value={formData.clientId || ""}
                    onValueChange={handleSelectClient}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a client" />
                    </SelectTrigger>
                    <SelectContent>
                      {clients.map((client) => (
                        <SelectItem key={client.id} value={client.id}>
                          {client.name}
                          {client.companyName ? ` • ${client.companyName}` : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </InputGroup>
              </div>

              {(selectedLead || selectedClient) && (
                <div className="rounded-xl border bg-muted/30 p-4 text-sm">
                  <p className="font-medium">
                    Linked to {selectedLead ? "lead" : "client"}:{" "}
                    {selectedLead?.name || selectedClient?.name}
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    Sender details have been auto-filled from the selected
                    record.
                  </p>
                </div>
              )}

              <Button
                type="button"
                variant="outline"
                onClick={handleInternalNoteMode}>
                Use as Internal Note
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold">Sender / Contact Details</h3>
                <p className="text-sm text-muted-foreground">
                  Optional details for tracking communication source.
                </p>
              </div>

              <InputGroup>
                <FieldLabel>Sender Name</FieldLabel>
                <Input
                  value={formData.senderName || ""}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      senderName: event.target.value,
                    })
                  }
                  placeholder="Contact name"
                />
              </InputGroup>

              <div className="grid gap-4 sm:grid-cols-2">
                <InputGroup>
                  <FieldLabel>Sender Email</FieldLabel>
                  <Input
                    type="email"
                    value={formData.senderEmail || ""}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        senderEmail: event.target.value,
                      })
                    }
                    placeholder="email@example.com"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Sender Phone</FieldLabel>
                  <Input
                    value={formData.senderPhone || ""}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        senderPhone: event.target.value,
                      })
                    }
                    placeholder="+256..."
                  />
                </InputGroup>
              </div>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>

      <SheetFooter className="sticky bottom-0 border-t bg-background px-6 py-4">
        <div className="flex w-full justify-end gap-3">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>

          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : submitLabel}
          </Button>
        </div>
      </SheetFooter>
    </form>
  );
}

const FieldLabel = ({
  children,
  required = false,
}: {
  children: React.ReactNode;
  required?: boolean;
}) => (
  <div className="mb-2 flex items-center gap-1">
    <Label className="text-sm font-medium">
      {children} {required && <span className="text-red-500">*</span>}
    </Label>
  </div>
);

const InputGroup = ({ children }: { children: React.ReactNode }) => (
  <div className="space-y-2">{children}</div>
);
