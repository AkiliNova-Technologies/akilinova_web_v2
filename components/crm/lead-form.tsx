"use client";

import { useEffect, useState } from "react";
import { LeadPriority, LeadSource, LeadStatus } from "@prisma/client";
import { IconInfoCircle } from "@tabler/icons-react";

import Button from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import type { LeadPayload } from "@/types/crm";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "../ui/number-field";
import { DatePicker } from "../ui/date-picker";

interface LeadFormProps {
  mode: "create" | "edit";
  title: string;
  description: string;
  submitLabel: string;
  initialData?: unknown | null;
  onCancel: () => void;
  onSubmit: (payload: LeadPayload) => void | Promise<void>;
}

const emptyForm: LeadPayload = {
  name: "",
  email: "",
  phone: "",
  company: "",
  jobTitle: "",
  source: "WEBSITE",
  status: "NEW",
  priority: "NORMAL",
  serviceInterest: "",
  budget: null,
  estimatedValue: null,
  probability: 0,
  message: "",
  notes: "",
  followUpAt: "",
};

export function LeadForm({
  mode,
  title,
  description,
  submitLabel,
  initialData,
  onCancel,
  onSubmit,
}: LeadFormProps) {
  const [formData, setFormData] = useState<LeadPayload>(emptyForm);
  const [activeTab, setActiveTab] = useState("basic");
  const [submitting, setSubmitting] = useState(false);
  const [requiredFields, setRequiredFields] = useState({
    name: false,
  });

  useEffect(() => {
    if (!initialData) {
      setFormData(emptyForm);
      return;
    }

    setFormData({
      name: initialData.name || "",
      email: initialData.email || "",
      phone: initialData.phone || "",
      company: initialData.company || "",
      jobTitle: initialData.jobTitle || "",
      source: initialData.source || "WEBSITE",
      status: initialData.status || "NEW",
      priority: initialData.priority || "NORMAL",
      serviceInterest: initialData.serviceInterest || "",
      budget: initialData.budget ?? null,
      estimatedValue: initialData.estimatedValue ?? null,
      probability: initialData.probability ?? 0,
      message: initialData.message || "",
      notes: initialData.notes || "",
      followUpAt: initialData.followUpAt
        ? (() => {
            const d = new Date(initialData.followUpAt);
            const offset = d.getTimezoneOffset() * 60000;
            return new Date(d.getTime() - offset).toISOString().slice(0, 16);
          })()
        : "",
      assignedToId: initialData.assignedToId || null,
      clientId: initialData.clientId || null,
      lostReason: initialData.lostReason || "",
    });
  }, [initialData]);

  const validateForm = () => {
    const errors = {
      name: !formData.name.trim(),
    };

    setRequiredFields(errors);

    if (errors.name) {
      setActiveTab("basic");
      return false;
    }

    return true;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) return;

    try {
      setSubmitting(true);

      await onSubmit({
        ...formData,
        name: formData.name.trim(),
        email: formData.email || null,
        phone: formData.phone || null,
        company: formData.company || null,
        jobTitle: formData.jobTitle || null,
        serviceInterest: formData.serviceInterest || null,
        budget: formData.budget ? Number(formData.budget) : null,
        estimatedValue: formData.estimatedValue
          ? Number(formData.estimatedValue)
          : null,
        probability: Number(formData.probability || 0),
        message: formData.message || null,
        notes: formData.notes || null,
        followUpAt: formData.followUpAt
          ? new Date(formData.followUpAt).toISOString()
          : null,
      });

      if (mode === "create") {
        setFormData(emptyForm);
        setActiveTab("basic");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <SheetHeader className="border-b px-6 py-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-4">
              <SheetTitle className="text-2xl font-bold">{title}</SheetTitle>
              <Badge variant="secondary">
                {formData.status?.replace("_", " ") || "NEW"}
              </Badge>
            </div>
            <SheetDescription className="mt-1">{description}</SheetDescription>
          </div>
        </div>
      </SheetHeader>

      <div className="border-b px-6 py-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic">Basic</TabsTrigger>
            <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea className="h-[calc(100vh-240px)] px-6 py-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsContent value="basic" className="mt-0 space-y-6">
            <CardSection
              title="Lead Information"
              description="Capture the person, company, and service interest."
            >
              <div className="space-y-4">
                <InputGroup>
                  <FieldLabel
                    required
                    tooltip="Name of the lead or contact person"
                  >
                    Lead Name
                  </FieldLabel>
                  <Input
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      setRequiredFields({ name: !e.target.value.trim() });
                    }}
                    placeholder="Albert Watbin"
                    className={
                      requiredFields.name
                        ? "border-red-500 focus-visible:ring-red-500"
                        : ""
                    }
                  />
                  {requiredFields.name && (
                    <p className="text-xs text-red-500">
                      Lead name is required
                    </p>
                  )}
                </InputGroup>

                <div className="grid gap-4 sm:grid-cols-2">
                  <InputGroup>
                    <FieldLabel>Company</FieldLabel>
                    <Input
                      value={formData.company || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="Company or organization"
                    />
                  </InputGroup>

                  <InputGroup>
                    <FieldLabel>Job Title</FieldLabel>
                    <Input
                      value={formData.jobTitle || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, jobTitle: e.target.value })
                      }
                      placeholder="Founder, Director, Manager..."
                    />
                  </InputGroup>
                </div>

                <InputGroup>
                  <FieldLabel>Service Interest</FieldLabel>
                  <Input
                    value={formData.serviceInterest || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        serviceInterest: e.target.value,
                      })
                    }
                    placeholder="Website, CMS, mobile app, branding..."
                  />
                </InputGroup>
              </div>
            </CardSection>
          </TabsContent>

          <TabsContent value="pipeline" className="mt-0 space-y-6">
            <CardSection
              title="Pipeline Details"
              description="Track qualification, priority, revenue, and follow-up."
            >
              <div className="grid gap-4 sm:grid-cols-3">
                <InputGroup>
                  <FieldLabel>Status</FieldLabel>
                  <Select
                    value={formData.status}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        status: value as LeadStatus,
                      })
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(LeadStatus).map((status) => (
                        <SelectItem key={status} value={status}>
                          {status.replace("_", " ")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Priority</FieldLabel>
                  <Select
                    value={formData.priority}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        priority: value as LeadPriority,
                      })
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(LeadPriority).map((priority) => (
                        <SelectItem key={priority} value={priority}>
                          {priority}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Source</FieldLabel>
                  <Select
                    value={formData.source}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        source: value as LeadSource,
                      })
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(LeadSource).map((source) => (
                        <SelectItem key={source} value={source}>
                          {source.replace("_", " ")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </InputGroup>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <InputGroup>
                  <FieldLabel>Budget</FieldLabel>
                  <NumberField
                    defaultValue={0}
                    min={1}
                    max={100}
                    value={formData.budget}
                    onValueChange={(value) =>
                      setFormData({ ...formData, budget: value ?? 5 })
                    }
                  >
                    <NumberFieldGroup>
                      <NumberFieldInput className="text-left" placeholder="0" />
                      <NumberFieldDecrement className="rounded-none! text-gray-500 hover:text-gray-800" />
                      <NumberFieldIncrement className="text-gray-500 hover:text-gray-800" />
                    </NumberFieldGroup>
                  </NumberField>
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Estimated Value</FieldLabel>
                  <NumberField
                    defaultValue={0}
                    min={1}
                    max={100}
                    value={formData.estimatedValue}
                    onValueChange={(value) =>
                      setFormData({ ...formData, estimatedValue: value ?? 5 })
                    }
                  >
                    <NumberFieldGroup>
                      <NumberFieldInput className="text-left" placeholder="0" />
                      <NumberFieldDecrement className="rounded-none! text-gray-500 hover:text-gray-800" />
                      <NumberFieldIncrement className="text-gray-500 hover:text-gray-800" />
                    </NumberFieldGroup>
                  </NumberField>
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Probability (%)</FieldLabel>
                  <NumberField
                    defaultValue={0}
                    min={0}
                    max={100}
                    value={formData.probability}
                    onValueChange={(value) =>
                      setFormData({ ...formData, probability: value ?? 0 })
                    }
                  >
                    <NumberFieldGroup>
                      <NumberFieldInput className="text-left" placeholder="0" />
                      <NumberFieldDecrement className="rounded-none! text-gray-500 hover:text-gray-800" />
                      <NumberFieldIncrement className="text-gray-500 hover:text-gray-800" />
                    </NumberFieldGroup>
                  </NumberField>
                </InputGroup>
              </div>

              <div className="mt-4">
                <InputGroup>
                  <FieldLabel>Follow-up Date</FieldLabel>
                  <DatePicker
                    className="w-full hover:bg-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-transparent"
                    mode="datetime"
                    value={
                      formData.followUpAt
                        ? new Date(formData.followUpAt)
                        : undefined
                    }
                    onChange={(date) => {
                      if (!date) {
                        setFormData({ ...formData, followUpAt: "" });
                        return;
                      }
                      
                      const offset = date.getTimezoneOffset() * 60000;
                      const localString = new Date(date.getTime() - offset)
                        .toISOString()
                        .slice(0, 16);

                      setFormData({
                        ...formData,
                        followUpAt: localString, 
                      });
                    }}
                    titleLabel="Select Follow-up Time"
                    confirmLabel="Save Date"
                  />
                </InputGroup>
              </div>
            </CardSection>
          </TabsContent>

          <TabsContent value="contact" className="mt-0 space-y-6">
            <CardSection
              title="Contact Details"
              description="Store communication channels for follow-up."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <InputGroup>
                  <FieldLabel>Email</FieldLabel>
                  <Input
                    type="email"
                    value={formData.email || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="name@example.com"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Phone</FieldLabel>
                  <Input
                    value={formData.phone || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+256..."
                  />
                </InputGroup>
              </div>

              <InputGroup className="mt-4">
                <FieldLabel>Initial Message</FieldLabel>
                <Textarea
                  value={formData.message || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="What did the lead ask for?"
                  rows={5}
                />
              </InputGroup>
            </CardSection>
          </TabsContent>

          <TabsContent value="notes" className="mt-0 space-y-6">
            <CardSection
              title="Internal Notes"
              description="Private CRM notes for your internal team."
            >
              <InputGroup>
                <FieldLabel>Notes</FieldLabel>
                <Textarea
                  value={formData.notes || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  placeholder="Add internal sales notes, context, or next steps..."
                  rows={8}
                />
              </InputGroup>

              {formData.status === "LOST" && (
                <InputGroup className="mt-4">
                  <FieldLabel>Lost Reason</FieldLabel>
                  <Textarea
                    value={formData.lostReason || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        lostReason: e.target.value,
                      })
                    }
                    placeholder="Why was this lead lost?"
                    rows={4}
                  />
                </InputGroup>
              )}
            </CardSection>
          </TabsContent>
        </Tabs>
      </ScrollArea>

      <SheetFooter className="sticky bottom-0 border-t bg-background px-6 py-4">
        <div className="flex w-full items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Tab{" "}
            {["basic", "pipeline", "contact", "notes"].indexOf(activeTab) + 1}{" "}
            of 4
          </p>

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>

            {activeTab !== "notes" ? (
              <Button
                type="button"
                onClick={() => {
                  const tabs = ["basic", "pipeline", "contact", "notes"];
                  const nextIndex = tabs.indexOf(activeTab) + 1;
                  if (nextIndex < tabs.length) setActiveTab(tabs[nextIndex]);
                }}
              >
                Next
              </Button>
            ) : (
              <Button type="submit" disabled={submitting}>
                {submitting ? "Saving..." : submitLabel}
              </Button>
            )}
          </div>
        </div>
      </SheetFooter>
    </form>
  );
}

const FieldLabel = ({
  htmlFor,
  children,
  required = false,
  tooltip,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  required?: boolean;
  tooltip?: string;
}) => (
  <div className="mb-2 flex items-center gap-1">
    <Label htmlFor={htmlFor} className="text-sm font-medium">
      {children} {required && <span className="text-red-500">*</span>}
    </Label>
    {tooltip && (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <IconInfoCircle
              size={14}
              className="cursor-help text-muted-foreground"
            />
          </TooltipTrigger>
          <TooltipContent>
            <p className="max-w-xs text-xs">{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )}
  </div>
);

const InputGroup = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => <div className={`space-y-2 ${className}`}>{children}</div>;

const CardSection = ({
  title,
  description,
  children,
  className = "",
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <Card className={className}>
    <CardContent>
      <div className="mb-4 space-y-1">
        <h3 className="text-base font-semibold">{title}</h3>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </CardContent>
  </Card>
);
