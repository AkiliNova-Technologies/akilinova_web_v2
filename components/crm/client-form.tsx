"use client";

import { useEffect, useState } from "react";
import { ClientStatus, ClientType } from "@prisma/client";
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

export type ClientPayload = {
  name: string;
  type?: ClientType;
  status?: ClientStatus;
  email?: string | null;
  phone?: string | null;
  website?: string | null;
  industry?: string | null;
  companyName?: string | null;
  taxId?: string | null;
  address?: string | null;
  city?: string | null;
  country?: string | null;
  contactPersonName?: string | null;
  contactPersonEmail?: string | null;
  contactPersonPhone?: string | null;
  contactPersonRole?: string | null;
  notes?: string | null;
  ownerId?: string | null;
};

interface ClientFormProps {
  mode: "create" | "edit";
  title: string;
  description: string;
  submitLabel: string;
  initialData?: unknown | null;
  onCancel: () => void;
  onSubmit: (payload: ClientPayload) => void | Promise<void>;
}

const getEmptyForm = (): ClientPayload => ({
  name: "",
  type: "INDIVIDUAL",
  status: "PROSPECT",
  email: "",
  phone: "",
  website: "",
  industry: "",
  companyName: "",
  taxId: "",
  address: "",
  city: "",
  country: "Uganda",
  contactPersonName: "",
  contactPersonEmail: "",
  contactPersonPhone: "",
  contactPersonRole: "",
  notes: "",
  ownerId: null,
});

export function ClientForm({
  mode,
  title,
  description,
  submitLabel,
  initialData,
  onCancel,
  onSubmit,
}: ClientFormProps) {
  const [formData, setFormData] = useState<ClientPayload>(() => getEmptyForm());
  const [activeTab, setActiveTab] = useState("basic");
  const [submitting, setSubmitting] = useState(false);
  const [requiredFields, setRequiredFields] = useState({
    name: false,
  });

  useEffect(() => {
    if (mode === "create" || !initialData) {
      setFormData(getEmptyForm());
      return;
    }

    setFormData({
      name: initialData.name || "",
      type: initialData.type || "INDIVIDUAL",
      status: initialData.status || "PROSPECT",
      email: initialData.email || "",
      phone: initialData.phone || "",
      website: initialData.website || "",
      industry: initialData.industry || "",
      companyName: initialData.companyName || "",
      taxId: initialData.taxId || "",
      address: initialData.address || "",
      city: initialData.city || "",
      country: initialData.country || "Uganda",
      contactPersonName: initialData.contactPersonName || "",
      contactPersonEmail: initialData.contactPersonEmail || "",
      contactPersonPhone: initialData.contactPersonPhone || "",
      contactPersonRole: initialData.contactPersonRole || "",
      notes: initialData.notes || "",
      ownerId: initialData.ownerId || null,
    });
  }, [initialData, mode]);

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
        website: formData.website || null,
        industry: formData.industry || null,
        companyName: formData.companyName || null,
        taxId: formData.taxId || null,
        address: formData.address || null,
        city: formData.city || null,
        country: formData.country || "Uganda",
        contactPersonName: formData.contactPersonName || null,
        contactPersonEmail: formData.contactPersonEmail || null,
        contactPersonPhone: formData.contactPersonPhone || null,
        contactPersonRole: formData.contactPersonRole || null,
        notes: formData.notes || null,
        ownerId: formData.ownerId || null,
      });

      if (mode === "create") {
        setFormData(getEmptyForm());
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
                {formData.status?.replace("_", " ") || "PROSPECT"}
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
            <TabsTrigger value="company">Company</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea className="h-[calc(100vh-240px)] px-6 py-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsContent value="basic" className="mt-0 space-y-6">
            <CardSection
              title="Client Information"
              description="Core client identity and relationship status."
            >
              <div className="space-y-4">
                <InputGroup>
                  <FieldLabel
                    required
                    tooltip="Name of the person, company, or organization."
                  >
                    Client Name
                  </FieldLabel>
                  <Input
                    value={formData.name}
                    onChange={(event) => {
                      setFormData({ ...formData, name: event.target.value });
                      setRequiredFields({
                        name: !event.target.value.trim(),
                      });
                    }}
                    placeholder="Victoria Montessori Primary School"
                    className={
                      requiredFields.name
                        ? "border-red-500 focus-visible:ring-red-500"
                        : ""
                    }
                  />
                  {requiredFields.name && (
                    <p className="text-xs text-red-500">
                      Client name is required
                    </p>
                  )}
                </InputGroup>

                <div className="grid gap-4 sm:grid-cols-2">
                  <InputGroup>
                    <FieldLabel>Client Type</FieldLabel>
                    <Select
                      value={formData.type}
                      onValueChange={(value) =>
                        setFormData({
                          ...formData,
                          type: value as ClientType,
                        })
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select client type" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.values(ClientType).map((type) => (
                          <SelectItem key={type} value={type}>
                            {type.replace("_", " ")}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </InputGroup>

                  <InputGroup>
                    <FieldLabel>Status</FieldLabel>
                    <Select
                      value={formData.status}
                      onValueChange={(value) =>
                        setFormData({
                          ...formData,
                          status: value as ClientStatus,
                        })
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select client status" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.values(ClientStatus).map((status) => (
                          <SelectItem key={status} value={status}>
                            {status.replace("_", " ")}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </InputGroup>
                </div>

                <InputGroup>
                  <FieldLabel>Industry</FieldLabel>
                  <Input
                    value={formData.industry || ""}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        industry: event.target.value,
                      })
                    }
                    placeholder="Education, Technology, Healthcare..."
                  />
                </InputGroup>
              </div>
            </CardSection>
          </TabsContent>

          <TabsContent value="company" className="mt-0 space-y-6">
            <CardSection
              title="Company & Billing Details"
              description="Useful business and billing information for future projects."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <InputGroup>
                  <FieldLabel>Company Name</FieldLabel>
                  <Input
                    value={formData.companyName || ""}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        companyName: event.target.value,
                      })
                    }
                    placeholder="Registered company name"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Tax ID</FieldLabel>
                  <Input
                    value={formData.taxId || ""}
                    onChange={(event) =>
                      setFormData({ ...formData, taxId: event.target.value })
                    }
                    placeholder="TIN / Tax registration number"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Website</FieldLabel>
                  <Input
                    value={formData.website || ""}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        website: event.target.value,
                      })
                    }
                    placeholder="https://example.com"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Country</FieldLabel>
                  <Input
                    value={formData.country || ""}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        country: event.target.value,
                      })
                    }
                    placeholder="Uganda"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>City</FieldLabel>
                  <Input
                    value={formData.city || ""}
                    onChange={(event) =>
                      setFormData({ ...formData, city: event.target.value })
                    }
                    placeholder="Kampala"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Address</FieldLabel>
                  <Input
                    value={formData.address || ""}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        address: event.target.value,
                      })
                    }
                    placeholder="Physical or billing address"
                  />
                </InputGroup>
              </div>
            </CardSection>
          </TabsContent>

          <TabsContent value="contact" className="mt-0 space-y-6">
            <CardSection
              title="Contact Details"
              description="Primary communication channels and contact person."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <InputGroup>
                  <FieldLabel>Email</FieldLabel>
                  <Input
                    type="email"
                    value={formData.email || ""}
                    onChange={(event) =>
                      setFormData({ ...formData, email: event.target.value })
                    }
                    placeholder="client@example.com"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Phone</FieldLabel>
                  <Input
                    value={formData.phone || ""}
                    onChange={(event) =>
                      setFormData({ ...formData, phone: event.target.value })
                    }
                    placeholder="+256..."
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Contact Person</FieldLabel>
                  <Input
                    value={formData.contactPersonName || ""}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        contactPersonName: event.target.value,
                      })
                    }
                    placeholder="Main contact person"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Contact Role</FieldLabel>
                  <Input
                    value={formData.contactPersonRole || ""}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        contactPersonRole: event.target.value,
                      })
                    }
                    placeholder="Director, Founder, Manager..."
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Contact Email</FieldLabel>
                  <Input
                    type="email"
                    value={formData.contactPersonEmail || ""}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        contactPersonEmail: event.target.value,
                      })
                    }
                    placeholder="contact@example.com"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Contact Phone</FieldLabel>
                  <Input
                    value={formData.contactPersonPhone || ""}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        contactPersonPhone: event.target.value,
                      })
                    }
                    placeholder="+256..."
                  />
                </InputGroup>
              </div>
            </CardSection>
          </TabsContent>

          <TabsContent value="notes" className="mt-0 space-y-6">
            <CardSection
              title="Internal Notes"
              description="Private notes about the client relationship."
            >
              <InputGroup>
                <FieldLabel>Notes</FieldLabel>
                <Textarea
                  value={formData.notes || ""}
                  onChange={(event) =>
                    setFormData({ ...formData, notes: event.target.value })
                  }
                  placeholder="Add relationship context, billing notes, preferences, or next steps..."
                  rows={8}
                />
              </InputGroup>
            </CardSection>
          </TabsContent>
        </Tabs>
      </ScrollArea>

      <SheetFooter className="sticky bottom-0 border-t bg-background px-6 py-4">
        <div className="flex w-full items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Tab{" "}
            {["basic", "company", "contact", "notes"].indexOf(activeTab) + 1} of
            4
          </p>

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>

            {activeTab !== "notes" ? (
              <Button
                type="button"
                onClick={() => {
                  const tabs = ["basic", "company", "contact", "notes"];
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
