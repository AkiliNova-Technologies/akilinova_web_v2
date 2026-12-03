export const PROJECT_STATUSES = [
  "Planning",
  "Upcoming",
  "In Progress",
  "Completed",
] as const

export const PROJECT_CATEGORIES = [
  "web",
  "web-app",
  "mobile",
  "ecommerce",
  "dashboard",
  "ai-ml",
  "desktop",
  "cms",
  "crm",
  "saas",
] as const

export type ProjectStatus = (typeof PROJECT_STATUSES)[number]
export type ProjectCategorySlug = (typeof PROJECT_CATEGORIES)[number] | string

export type ProjectStackExplanation = {
  ai?: string
  frontend?: string
  backend?: string
  infrastructure?: string
  mobile?: string
  security?: string
  data?: string
  search?: string
  communication?: string
  payments?: string
  video?: string
  cdn?: string
  integrations?: string
}

export type ProjectMetrics = {
  users?: string
  revenue?: string
  transactions?: string
  performance?: string
  growth?: string
  savings?: string
  satisfaction?: string
}

export type ProjectTeamMember = {
  role: string
  count: number
}

export type ProjectTimeline = {
  phase: string
  duration: string
  description?: string
}

export type ProjectTestimonial = {
  quote: string
  author: string
  role: string
  company: string
  avatar?: string
}

export type Project = {
  id: string

  title: string
  description: string
  fullDescription: string

  status: ProjectStatus
  category: ProjectCategorySlug

  client?: string
  location?: string
  duration?: string

  technologies: string[]

  image: string
  gradient: string

  liveUrl?: string
  githubUrl?: string
  serviceType?: string

  timeline: string
  teamSize: string
  launchDate: string

  challenges: string[]
  solutions: string[]
  impact: string[]
  objectives?: string[]

  stackExplanation: ProjectStackExplanation
  keyFeatures: string[]

  featured?: boolean

  createdAt: string
  updatedAt: string
}

export type ExtendedProject = Project & {
  metrics?: ProjectMetrics
  teamBreakdown?: ProjectTeamMember[]
  detailedTimeline?: ProjectTimeline[]
  clientTestimonial?: ProjectTestimonial
  relatedProjects?: string[]
  tags?: string[]
  industry?: string
  projectUrl?: string
  caseStudyUrl?: string
  videoUrl?: string
  screenshots?: string[]
  awards?: string[]
}

export type ProjectFormValues = {
  title: string
  status: ProjectStatus
  category: ProjectCategorySlug

  description: string
  fullDescription: string

  technologies: string[]

  image: string

  client: string
  location: string
  duration: string

  liveUrl?: string
  serviceType?: string
  githubUrl?: string

  gradient: string
  timeline: string
  teamSize: string
  launchDate: string

  challenges: string[]
  solutions: string[]
  impact: string[]
  objectives: string[]

  stackExplanation: ProjectStackExplanation
  keyFeatures: string[]
  featured: boolean

  metrics?: ProjectMetrics
  teamBreakdown?: ProjectTeamMember[]
  detailedTimeline?: ProjectTimeline[]
  clientTestimonial?: ProjectTestimonial
  tags?: string[]
  industry?: string
  projectUrl?: string
  caseStudyUrl?: string
  videoUrl?: string
  screenshots?: string[]
  awards?: string[]
}

export type CreateProjectInput = ProjectFormValues

export type UpdateProjectInput = Partial<ProjectFormValues> & {
  id: string
}

export type ProjectListResponse = {
  data: Project[]
  page: number
  limit: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export type ProjectFilters = {
  category?: string | string[]
  status?: ProjectStatus
  featured?: boolean
  technologies?: string[]
  search?: string
  sortBy?: "createdAt" | "updatedAt" | "title" | "launchDate"
  sortOrder?: "asc" | "desc"
}

export type ProjectStats = {
  total: number
  completed: number
  inProgress: number
  planning: number
  maintenance: number
  featured: number
  byCategory: Record<string, number>
  byTechnology: Record<string, number>
}

export type ProjectCardProps = {
  id: string
  title: string
  description: string
  image: string
  category: string
  technologies: string[]
  status: ProjectStatus
  gradient: string
  featured?: boolean
}

export type ProjectDetailProps = Project & {
  relatedProjects?: Project[]
  nextProject?: ProjectCardProps
  prevProject?: ProjectCardProps
}

export type ProjectCategory = {
  id: string
  name: string
  slug: string
  description: string
  icon?: string
  count: number
}

export type TechnologyCategory =
  | "frontend"
  | "backend"
  | "mobile"
  | "database"
  | "infrastructure"
  | "ai-ml"
  | "security"
  | "analytics"
  | "other"

export type Technology = {
  name: string
  category: TechnologyCategory
  icon?: string
  projectCount: number
}

export type SingleProjectResponse = {
  data: Project | ExtendedProject
  relatedProjects?: Project[]
  success: boolean
  message?: string
}

export type ProjectCategoriesResponse = {
  data: ProjectCategory[]
  success: boolean
}

export type TechnologiesResponse = {
  data: Technology[]
  success: boolean
}

export type ProjectStatsResponse = {
  data: ProjectStats
  success: boolean
}

export type ProjectSearchResult = {
  projects: Project[]
  totalResults: number
  filters: {
    categories: Array<{ name: string; count: number }>
    technologies: Array<{ name: string; count: number }>
    status: Array<{ name: string; count: number }>
  }
  query: string
  page: number
  limit: number
}