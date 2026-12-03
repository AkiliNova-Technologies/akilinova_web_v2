"use client"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { ProjectForm } from "@/components/projects/ProjectForm"
import type {
  Project,
  ProjectCategorySlug,
  ProjectFormValues,
} from "@/types/project"


type ProjectEditSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  project: Project
  onSubmit: (project: Project) => void | Promise<void>
}

function toProjectCategory(category: ProjectCategorySlug): Project["category"] {
  const allowed: Project["category"][] = [
    "web",
    "web-app",
    "mobile",
    "ecommerce",
    "dashboard",
    "ai-ml",
  ]

  return allowed.includes(category as Project["category"])
    ? (category as Project["category"])
    : "web"
}

function projectToFormValues(project: Project): ProjectFormValues {
  return {
    title: project.title || "",
    description: project.description || "",
    fullDescription: project.fullDescription || "",

    status: project.status || "Planning",
    category: project.category || "web",

    technologies: project.technologies || [],

    image: project.image || "",
    gradient: project.gradient || "from-primary/20 to-primary/5",

    client: project.client || "",
    location: project.location || "",
    duration: project.duration || "",

    teamSize: String(project.teamSize || ""),
    launchDate: project.launchDate || "",
    timeline: project.timeline || "",

    liveUrl: project.liveUrl || "",
    serviceType: project.serviceType || "",
    githubUrl: project.githubUrl || "",

    featured: Boolean(project.featured),

    challenges: project.challenges?.length ? project.challenges : [""],
    solutions: project.solutions?.length ? project.solutions : [""],
    keyFeatures: project.keyFeatures?.length ? project.keyFeatures : [""],
    impact: project.impact?.length ? project.impact : [""],
    objectives: project.objectives?.length ? project.objectives : [""],

    stackExplanation: project.stackExplanation || {
      frontend: "",
      backend: "",
      infrastructure: "",
    },

    // metrics: project.metrics,
    // teamBreakdown: project.teamBreakdown,
    // detailedTimeline: project.detailedTimeline,
    // clientTestimonial: project.clientTestimonial,
    // tags: project.tags,
    // industry: project.industry,
    // projectUrl: project.projectUrl,
    // caseStudyUrl: project.caseStudyUrl,
    // videoUrl: project.videoUrl,
    // screenshots: project.screenshots,
    // awards: project.awards,
  }
}

export function ProjectEditSheet({
  open,
  onOpenChange,
  project,
  onSubmit,
}: ProjectEditSheetProps) {
  const handleSubmit = async (values: ProjectFormValues) => {
    const updatedProject: Project = {
      ...project,
      ...values,
      category: toProjectCategory(values.category),
    }

    await onSubmit(updatedProject)
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full p-0 sm:max-w-3xl">
        <SheetHeader className="border-b px-6 py-4">
          <SheetTitle className="text-2xl font-bold">
            Edit Project
          </SheetTitle>
          <SheetDescription>
            Update project information, stack, delivery notes, and impact.
          </SheetDescription>
        </SheetHeader>

        <ProjectForm
          mode="edit"
          initialValues={projectToFormValues(project)}
          submitLabel="Save Changes"
          onCancel={() => onOpenChange(false)}
          onSubmit={handleSubmit}
        />
      </SheetContent>
    </Sheet>
  )
}