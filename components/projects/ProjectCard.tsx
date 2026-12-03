"use client"

import {
  ArrowRight,
  CheckCircle,
  ExternalLink,
  Eye,
  Layers,
  Zap,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface Project {
  id: string
  title: string
  description: string
  image?: string
  category: string
  status: string
  technologies: string[]
  liveUrl?: string
  caseStudyUrl?: string
  client?: string
  location?: string
  duration?: string
  viewCount?: number
  teamSize?: string
}

interface ProjectCardProps {
  project: Project
  index: number
  onClick?: (project: Project) => void
}

function getInitials(title: string) {
  return title
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase()
}

function formatCategory(category: string) {
  return category.replaceAll("-", " ").replaceAll("_", " ")
}

function getStatusLabel(status: string) {
  const value = status.toLowerCase()

  if (value === "completed") return "Completed"
  if (value === "in-progress" || value === "in progress") return "In Progress"
  if (value === "upcoming") return "Upcoming"

  return status
}

export default function ProjectCard({
  project,
  index,
  onClick,
}: ProjectCardProps) {
  const router = useRouter()
  const [imageError, setImageError] = useState(false)
  const [isActive, setIsActive] = useState(false)

  const visibleTech = project.technologies.slice(0, 3)
  const remainingTechCount = Math.max(project.technologies.length - 4, 0)

  const handleOpenProject = () => {
    if (onClick) {
      onClick(project)
      return
    }

    router.push(`/projects/${project.id}`)
  }

  return (
    <article
      onClick={handleOpenProject}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      style={{ animationDelay: `${index * 80}ms` }}
      className={`relative group cursor-pointer h-full gap-0 ${
        isActive ? "z-10" : ""
      }`}
    >
      <div
        className={`relative flex h-full flex-col gap-0 overflow-hidden rounded-lg sm:rounded-xl md:rounded-2xl border bg-white transition-all duration-300 ${
          isActive
            ? "border-gray-300 shadow-lg md:shadow-md shadow-gray-300/20 -translate-y-0.5 md:-translate-y-1"
            : "border-gray-200 hover:border-orange-300 hover:shadow-md md:hover:shadow-lg"
        }`}
      >
        <div className="overflow-hidden rounded-t-lg sm:rounded-t-xl bg-gray-50">
          <div className="relative aspect-[16/9]">
            {project.image && !imageError ? (
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                onError={() => setImageError(true)}
                className="min-h-full w-full object-fill transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-50 to-gray-100">
                <div className="flex size-16 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500 text-lg font-bold text-white shadow-md">
                  {getInitials(project.title)}
                </div>
              </div>
            )}

            <div className="absolute left-3 top-3 flex flex-wrap gap-2">
              <span className="rounded-full border border-orange-500/20 bg-orange-500 px-2.5 py-1 text-xs font-semibold text-white">
                {getStatusLabel(project.status)}
              </span>

              <span className="rounded-full border border-white/60 bg-white/90 px-2.5 py-1 text-xs font-semibold capitalize text-gray-700 backdrop-blur-sm">
                {formatCategory(project.category)}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-3 sm:mb-4 flex flex-wrap items-center gap-2">
          {project.duration && (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
              <Zap className="size-3 text-orange-500" />
              {project.duration}
            </div>
          )}

          {project.viewCount ? (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
              <Eye className="size-3 text-orange-500" />
              {project.viewCount} views
            </div>
          ) : null}
        </div>

        {project.client && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-orange-700">
            {project.client}
          </p>
        )}

        <div className="px-5 pb-4">

        <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl md:text-xl lg:text-2xl font-bold text-gray-900">
          {project.title}
        </h3>

        <p className="mb-4 sm:mb-5 text-sm sm:text-base leading-relaxed text-gray-600 line-clamp-3">
          {project.description}
        </p>

        {project.technologies.length > 0 && (
          <div className="mb-4 sm:mb-5 md:mb-6">
            <h4 className="mb-2 sm:mb-3 flex items-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wide text-orange-700">
              <Layers className="size-3 sm:size-4" />
              Technologies
            </h4>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {visibleTech.map((tech) => (
                <span
                  key={tech}
                  className={`rounded-full border px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "border-gray-200 bg-gray-50 text-gray-700 hover:bg-orange-50"
                      : "border-gray-200 bg-gray-50 text-gray-700 hover:border-orange-200 hover:bg-orange-50"
                  }`}
                >
                  {tech}
                </span>
              ))}

              {remainingTechCount > 0 && (
                <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium text-gray-500">
                  +{remainingTechCount}
                </span>
              )}
            </div>
          </div>
        )}

        <div className="mt-auto border-t border-gray-100 pt-4 sm:pt-5">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                handleOpenProject()
              }}
              className="inline-flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base font-semibold text-orange-700 transition-all duration-300 hover:gap-3"
            >
              View project
              <ArrowRight className="size-3.5 sm:size-4" />
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="inline-flex size-9 sm:size-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition-all duration-200 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700"
                aria-label="Open live demo"
              >
                <ExternalLink className="size-4" />
              </a>
            )}
          </div>
        </div>

        </div>


      </div>
    </article>
  )
}