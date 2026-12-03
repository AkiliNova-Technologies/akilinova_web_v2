"use client"

import { useState } from "react"
import {
  IconAlertCircle,
  IconCheck,
  IconInfoCircle,
  IconPlus,
  IconX,
} from "@tabler/icons-react"

import Button from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { ProjectFormValues, ProjectCategory, ProjectStatus, ProjectCategorySlug } from "@/types/project"

type ProjectFormProps = {
  mode: "create" | "edit"
  initialValues: ProjectFormValues
  submitLabel: string
  onCancel: () => void
  onSubmit: (values: ProjectFormValues) => void | Promise<void>
}

export function ProjectForm({
  mode,
  initialValues,
  submitLabel,
  onCancel,
  onSubmit,
}: ProjectFormProps) {
  const [formData, setFormData] = useState<ProjectFormValues>(initialValues)
  const [techInput, setTechInput] = useState("")
  const [activeTab, setActiveTab] = useState("overview")
  const [requiredFields, setRequiredFields] = useState({
    title: false,
    description: false,
    status: false,
    category: false,
  })

  const validateOverview = () => {
    const errors = {
      title: !formData.title.trim(),
      description: !formData.description.trim(),
      status: !formData.status,
      category: !formData.category,
    }

    setRequiredFields(errors)

    return Object.values(errors).every((error) => !error)
  }

  const handleTabChange = (value: string) => {
    if (activeTab === "overview" && !validateOverview()) return
    setActiveTab(value)
  }

  const cleanValues = (): ProjectFormValues => ({
    ...formData,
    technologies: formData.technologies.filter(Boolean),
    challenges: formData.challenges.filter((item) => item.trim()),
    solutions: formData.solutions.filter((item) => item.trim()),
    keyFeatures: formData.keyFeatures.filter((item) => item.trim()),
    impact: formData.impact.filter((item) => item.trim()),
  })

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!validateOverview()) {
      setActiveTab("overview")
      return
    }

    await onSubmit(cleanValues())
  }

  const updateField = <K extends keyof ProjectFormValues>(
    key: K,
    value: ProjectFormValues[K]
  ) => {
    setFormData((previous) => ({
      ...previous,
      [key]: value,
    }))
  }

  const addTechnology = () => {
    const value = techInput.trim()
    if (!value || formData.technologies.includes(value)) return

    updateField("technologies", [...formData.technologies, value])
    setTechInput("")
  }

  const removeTechnology = (tech: string) => {
    updateField(
      "technologies",
      formData.technologies.filter((item) => item !== tech)
    )
  }

  const addListItem = (
    field: "challenges" | "solutions" | "keyFeatures" | "impact"
  ) => {
    updateField(field, [...formData[field], ""])
  }

  const removeListItem = (
    field: "challenges" | "solutions" | "keyFeatures" | "impact",
    index: number
  ) => {
    updateField(
      field,
      formData[field].filter((_, itemIndex) => itemIndex !== index)
    )
  }

  const updateListItem = (
    field: "challenges" | "solutions" | "keyFeatures" | "impact",
    index: number,
    value: string
  ) => {
    const updated = [...formData[field]]
    updated[index] = value
    updateField(field, updated)
  }

  const goNext = () => {
    if (activeTab === "overview" && !validateOverview()) return

    const tabs = ["overview", "content", "technical", "impact"]
    const nextIndex = tabs.indexOf(activeTab) + 1

    if (nextIndex < tabs.length) {
      setActiveTab(tabs[nextIndex])
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="border-b px-6 py-4">
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">
              Overview
              {(requiredFields.title ||
                requiredFields.description ||
                requiredFields.status ||
                requiredFields.category) && (
                <IconAlertCircle className="ml-1 size-3.5 text-red-500" />
              )}
            </TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="technical">Technical</TabsTrigger>
            <TabsTrigger value="impact">Impact</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea className="h-[calc(100vh-240px)] px-6 py-5">
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsContent value="overview" className="mt-0 space-y-5">
            <CardSection
              title="Project Identity"
              description="Start with the main public-facing information."
            >
              <div className="grid gap-4">
                <InputGroup>
                  <FieldLabel htmlFor="title" required tooltip="The project name shown publicly.">
                    Project Title
                  </FieldLabel>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(event) => {
                      updateField("title", event.target.value)
                      setRequiredFields((prev) => ({
                        ...prev,
                        title: !event.target.value.trim(),
                      }))
                    }}
                    placeholder="AkiliNova CMS Platform"
                    className={requiredFields.title ? "border-red-500" : ""}
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel htmlFor="description" required>
                    Short Description
                  </FieldLabel>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(event) => {
                      updateField("description", event.target.value)
                      setRequiredFields((prev) => ({
                        ...prev,
                        description: !event.target.value.trim(),
                      }))
                    }}
                    placeholder="A concise summary for project cards and previews."
                    rows={3}
                    className={requiredFields.description ? "border-red-500" : ""}
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel htmlFor="fullDescription">
                    Full Description
                  </FieldLabel>
                  <Textarea
                    id="fullDescription"
                    value={formData.fullDescription}
                    onChange={(event) =>
                      updateField("fullDescription", event.target.value)
                    }
                    placeholder="Explain the problem, solution, scope, and outcome."
                    rows={5}
                  />
                </InputGroup>
              </div>
            </CardSection>

            <div className="grid gap-5 lg:grid-cols-2">
              <CardSection title="Classification">
                <div className="space-y-4">
                  <InputGroup>
                    <FieldLabel htmlFor="status" required>Status</FieldLabel>
                    <Select
                      value={formData.status}
                      onValueChange={(value: ProjectStatus) =>
                        updateField("status", value)
                      }
                    >
                      <SelectTrigger id="status" className="w-full">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="planning">Planning</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="upcoming">Upcoming</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  </InputGroup>

                  <InputGroup>
                    <FieldLabel htmlFor="category" required>Category</FieldLabel>
                    <Select
                      value={formData.category}
                      onValueChange={(value) =>
  updateField("category", value as ProjectCategorySlug)
}
                    >
                      <SelectTrigger id="category" className="w-full">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="web">Website</SelectItem>
                        <SelectItem value="web-app">Web Application</SelectItem>
                        <SelectItem value="mobile">Mobile App</SelectItem>
                        <SelectItem value="ecommerce">E-commerce</SelectItem>
                        <SelectItem value="dashboard">Dashboard</SelectItem>
                        <SelectItem value="ai-ml">AI / ML</SelectItem>
                      </SelectContent>
                    </Select>
                  </InputGroup>
                </div>
              </CardSection>

              <CardSection title="Client & Delivery">
                <div className="grid gap-4 sm:grid-cols-2">
                  <InputGroup>
                    <FieldLabel htmlFor="client">Client / Company</FieldLabel>
                    <Input
                      id="client"
                      value={formData.client}
                      onChange={(event) => updateField("client", event.target.value)}
                      placeholder="VM Primary School"
                    />
                  </InputGroup>

                  <InputGroup>
                    <FieldLabel htmlFor="location">Location</FieldLabel>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(event) =>
                        updateField("location", event.target.value)
                      }
                      placeholder="Kampala, Uganda"
                    />
                  </InputGroup>

                  <InputGroup>
                    <FieldLabel htmlFor="duration">Duration</FieldLabel>
                    <Input
                      id="duration"
                      value={formData.duration}
                      onChange={(event) =>
                        updateField("duration", event.target.value)
                      }
                      placeholder="6 weeks"
                    />
                  </InputGroup>

                  <InputGroup>
                    <FieldLabel htmlFor="teamSize">Team Size</FieldLabel>
                    <Input
                      id="teamSize"
                      type="number"
                      min="1"
                      value={formData.teamSize}
                      onChange={(event) =>
                        updateField("teamSize", event.target.value)
                      }
                      placeholder="3"
                    />
                  </InputGroup>

                  <InputGroup>
                    <FieldLabel htmlFor="launchDate">Launch Date</FieldLabel>
                    <Input
                      id="launchDate"
                      type="date"
                      value={formData.launchDate}
                      onChange={(event) =>
                        updateField("launchDate", event.target.value)
                      }
                    />
                  </InputGroup>

                  <InputGroup>
                    <FieldLabel htmlFor="timeline">Timeline</FieldLabel>
                    <Input
                      id="timeline"
                      value={formData.timeline}
                      onChange={(event) =>
                        updateField("timeline", event.target.value)
                      }
                      placeholder="Phase 1 MVP"
                    />
                  </InputGroup>
                </div>
              </CardSection>
            </div>

            <CardSection title="Visibility">
              <div className="flex items-center justify-between rounded-xl border bg-muted/30 p-4">
                <div>
                  <Label htmlFor="featured" className="font-medium">
                    Feature this project
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Show this project prominently on the portfolio page.
                  </p>
                </div>

                <Checkbox
                  id="featured"
                  checked={formData.featured}
                  onCheckedChange={(checked) =>
                    updateField("featured", Boolean(checked))
                  }
                />
              </div>
            </CardSection>
          </TabsContent>

          <TabsContent value="content" className="mt-0 space-y-5">
            <CardSection title="Project Links">
              <div className="grid gap-4 sm:grid-cols-2">
                <InputGroup>
                  <FieldLabel htmlFor="liveUrl">Live URL</FieldLabel>
                  <Input
                    id="liveUrl"
                    type="url"
                    value={formData.liveUrl}
                    onChange={(event) => updateField("liveUrl", event.target.value)}
                    placeholder="https://example.com"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel htmlFor="githubUrl">GitHub URL</FieldLabel>
                  <Input
                    id="githubUrl"
                    type="url"
                    value={formData.githubUrl}
                    onChange={(event) =>
                      updateField("githubUrl", event.target.value)
                    }
                    placeholder="https://github.com/user/repo"
                  />
                </InputGroup>
              </div>
            </CardSection>

            <CardSection
              title="Technologies"
              description="Add the main tools, languages, and platforms."
            >
              <div className="flex gap-2">
                <Input
                  value={techInput}
                  onChange={(event) => setTechInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault()
                      addTechnology()
                    }
                  }}
                  placeholder="Next.js, Prisma, Supabase..."
                />
                <Button type="button" variant="outline" onClick={addTechnology}>
                  <IconPlus className="size-4" />
                  Add
                </Button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 rounded-xl bg-muted/30 p-3">
                {formData.technologies.length > 0 ? (
                  formData.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="gap-1">
                      {tech}
                      <button type="button" onClick={() => removeTechnology(tech)}>
                        <IconX className="size-3" />
                      </button>
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No technologies added yet.
                  </p>
                )}
              </div>
            </CardSection>

            <ListSection
              title="Key Features"
              field="keyFeatures"
              values={formData.keyFeatures}
              placeholder="Describe a major feature..."
              onAdd={addListItem}
              onRemove={removeListItem}
              onUpdate={updateListItem}
            />
          </TabsContent>

          <TabsContent value="technical" className="mt-0 space-y-5">
            <CardSection
              title="Challenges & Solutions"
              description="Capture implementation problems and how they were solved."
            >
              <ListEditor
                title="Challenges"
                field="challenges"
                values={formData.challenges}
                placeholder="Describe a challenge..."
                onAdd={addListItem}
                onRemove={removeListItem}
                onUpdate={updateListItem}
              />

              <Separator className="my-5" />

              <ListEditor
                title="Solutions"
                field="solutions"
                values={formData.solutions}
                placeholder="Describe the solution..."
                onAdd={addListItem}
                onRemove={removeListItem}
                onUpdate={updateListItem}
              />
            </CardSection>

            <CardSection title="Technology Stack Explanation">
              <div className="grid gap-4">
                <InputGroup>
                  <FieldLabel htmlFor="stackFrontend">Frontend Stack</FieldLabel>
                  <Textarea
                    id="stackFrontend"
                    value={formData.stackExplanation.frontend}
                    onChange={(event) =>
                      updateField("stackExplanation", {
                        ...formData.stackExplanation,
                        frontend: event.target.value,
                      })
                    }
                    rows={3}
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel htmlFor="stackBackend">Backend Stack</FieldLabel>
                  <Textarea
                    id="stackBackend"
                    value={formData.stackExplanation.backend}
                    onChange={(event) =>
                      updateField("stackExplanation", {
                        ...formData.stackExplanation,
                        backend: event.target.value,
                      })
                    }
                    rows={3}
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel htmlFor="stackInfrastructure">
                    Infrastructure & DevOps
                  </FieldLabel>
                  <Textarea
                    id="stackInfrastructure"
                    value={formData.stackExplanation.infrastructure}
                    onChange={(event) =>
                      updateField("stackExplanation", {
                        ...formData.stackExplanation,
                        infrastructure: event.target.value,
                      })
                    }
                    rows={3}
                  />
                </InputGroup>
              </div>
            </CardSection>
          </TabsContent>

          <TabsContent value="impact" className="mt-0 space-y-5">
            <ListSection
              title="Impact & Results"
              field="impact"
              values={formData.impact}
              placeholder="Example: Reduced manual reporting time by 70%."
              onAdd={addListItem}
              onRemove={removeListItem}
              onUpdate={updateListItem}
            />
          </TabsContent>
        </Tabs>
      </ScrollArea>

      <div className="sticky bottom-0 border-t bg-background px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            {mode === "edit" ? "Editing project" : "Creating new project"} · Tab{" "}
            {["overview", "content", "technical", "impact"].indexOf(activeTab) + 1} of 4
          </div>

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>

            {activeTab !== "impact" ? (
              <Button type="button" onClick={goNext}>
                Next
              </Button>
            ) : (
              <Button type="submit">{submitLabel}</Button>
            )}
          </div>
        </div>
      </div>
    </form>
  )
}

type ListField = "challenges" | "solutions" | "keyFeatures" | "impact"

type ListEditorProps = {
  title: string
  field: ListField
  values: string[]
  placeholder: string
  onAdd: (field: ListField) => void
  onRemove: (field: ListField, index: number) => void
  onUpdate: (field: ListField, index: number, value: string) => void
}

function ListEditor({
  title,
  field,
  values,
  placeholder,
  onAdd,
  onRemove,
  onUpdate,
}: ListEditorProps) {
  return (
    <div>
      <h4 className="mb-3 text-sm font-medium text-muted-foreground">
        {title}
      </h4>

      <div className="space-y-3">
        {values.map((value, index) => (
          <div key={index} className="group flex gap-2">
            <Textarea
              value={value}
              onChange={(event) =>
                onUpdate(field, index, event.target.value)
              }
              placeholder={placeholder}
              rows={2}
              className="resize-none"
            />

            {values.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => onRemove(field, index)}
                className="opacity-0 transition-opacity group-hover:opacity-100"
              >
                <IconX className="size-4" />
              </Button>
            )}
          </div>
        ))}

        <Button type="button" variant="outline" size="sm" onClick={() => onAdd(field)}>
          <IconPlus className="size-4" />
          Add {title}
        </Button>
      </div>
    </div>
  )
}

function ListSection(props: Omit<ListEditorProps, "title"> & { title: string }) {
  return (
    <CardSection title={props.title}>
      <ListEditor {...props} />
    </CardSection>
  )
}

function FieldLabel({
  htmlFor,
  children,
  required = false,
  tooltip,
}: {
  htmlFor?: string
  children: React.ReactNode
  required?: boolean
  tooltip?: string
}) {
  return (
    <div className="mb-2 flex items-center gap-1">
      <Label htmlFor={htmlFor} className="text-sm font-medium">
        {children} {required && <span className="text-red-500">*</span>}
      </Label>

      {tooltip && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <IconInfoCircle className="size-3.5 cursor-help text-muted-foreground" />
            </TooltipTrigger>
            <TooltipContent>
              <p className="max-w-xs text-xs">{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </div>
  )
}

function InputGroup({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  return <div className={`space-y-2 ${className}`}>{children}</div>
}

function CardSection({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <Card className="shadow-none">
      <CardContent className="pt-6">
        <div className="mb-4 space-y-1">
          <h3 className="text-base font-semibold">{title}</h3>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>

        {children}
      </CardContent>
    </Card>
  )
}