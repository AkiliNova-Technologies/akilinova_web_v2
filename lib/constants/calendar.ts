export const CALENDAR_EVENT_TYPES = [
  "EVENT",
  "MEETING",
  "TASK",
  "REMINDER",
  "APPOINTMENT",
  "DEADLINE",
] as const

export const CALENDAR_EVENT_STATUSES = [
  "SCHEDULED",
  "CONFIRMED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
  "NO_SHOW",
] as const

export const CALENDAR_PRIORITIES = ["LOW", "NORMAL", "HIGH", "URGENT"] as const

export const CALENDAR_VISIBILITIES = ["PRIVATE", "TEAM", "PUBLIC"] as const

export const CALENDAR_COLORS = [
  "blue",
  "green",
  "purple",
  "orange",
  "pink",
  "red",
  "yellow",
  "gray",
] as const