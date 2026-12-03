import type {
  CalendarEventStatus,
  CalendarEventType,
  CalendarPriority,
  CalendarVisibility,
} from "@prisma/client"

export interface CalendarEventFormValues {
  title: string
  description?: string

  type: CalendarEventType
  status: CalendarEventStatus
  priority: CalendarPriority
  visibility: CalendarVisibility

  startTime: string
  endTime: string
  isAllDay: boolean
  timezone: string

  location?: string
  meetingUrl?: string

  color: string
  categoryId?: string
  tags: string[]

  assignedToId?: string

  clientName?: string
  clientEmail?: string
  clientPhone?: string
  serviceType?: string
  source?: string
  notes?: string
  followUpAt?: string

  recurrenceRule?: string
  recurrenceEnd?: string

  attendees?: {
    name?: string
    email: string
    userId?: string
  }[]

  reminders?: {
    method: "EMAIL" | "PUSH" | "IN_APP"
    minutesBefore: number
  }[]
}

export interface CalendarEventListItem {
  id: string
  title: string
  description?: string | null

  type: CalendarEventType
  status: CalendarEventStatus
  priority: CalendarPriority
  visibility: CalendarVisibility

  startTime: string
  endTime: string
  isAllDay: boolean
  timezone: string

  location?: string | null
  meetingUrl?: string | null

  color: string
  tags: string[]

  category?: {
    id: string
    name: string
    color: string
  } | null

  assignedTo?: {
    id: string
    name: string
    email: string
    avatar?: string | null
  } | null

  clientName?: string | null
  clientEmail?: string | null
  clientPhone?: string | null
  serviceType?: string | null
  notes?: string | null

  attendees: {
    id: string
    name?: string | null
    email: string
    status: string
  }[]

  reminders: {
    id: string
    method: string
    minutesBefore: number
    isSent: boolean
  }[]

  createdAt: string
  updatedAt: string
}