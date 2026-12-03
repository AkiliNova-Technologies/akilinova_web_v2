import type { CalendarEventFormValues, CalendarEventListItem } from "@/types/calendar"
import { Key } from "lucide-react"

export type AppointmentStatus =
  | "scheduled"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "no-show"

export interface AppointmentListItem {
  id: string
  clientName: string
  clientEmail: string
  clientPhone: string
  serviceType: string
  description: string
  date: Date
  duration: number
  status: AppointmentStatus
  assignedTo: string
  notes: string
  createdAt: Date
  updatedAt: Date
  raw: CalendarEventListItem
  [Key: string]: unknown
}

export function calendarStatusToAppointmentStatus(
  status: CalendarEventListItem["status"],
): AppointmentStatus {
  switch (status) {
    case "CONFIRMED":
      return "confirmed"
    case "COMPLETED":
      return "completed"
    case "CANCELLED":
      return "cancelled"
    case "NO_SHOW":
      return "no-show"
    case "SCHEDULED":
    default:
      return "scheduled"
  }
}

export function appointmentStatusToCalendarStatus(
  status: AppointmentStatus,
): CalendarEventFormValues["status"] {
  switch (status) {
    case "confirmed":
      return "CONFIRMED"
    case "completed":
      return "COMPLETED"
    case "cancelled":
      return "CANCELLED"
    case "no-show":
      return "NO_SHOW"
    case "scheduled":
    default:
      return "SCHEDULED"
  }
}

export function calendarEventToAppointment(
  event: CalendarEventListItem,
): AppointmentListItem {
  const startTime = new Date(event.startTime)
  const endTime = new Date(event.endTime)

  const duration = Math.max(
    15,
    Math.round((endTime.getTime() - startTime.getTime()) / 60000),
  )

  return {
    id: event.id,
    clientName: event.clientName || "Unknown Client",
    clientEmail: event.clientEmail || "No email provided",
    clientPhone: event.clientPhone || "No phone provided",
    serviceType: event.serviceType || "Consultation",
    description: event.description || "",
    date: startTime,
    duration,
    status: calendarStatusToAppointmentStatus(event.status),
    assignedTo: event.assignedTo?.name || "Unassigned",
    notes: event.notes || "",
    createdAt: new Date(event.createdAt),
    updatedAt: new Date(event.updatedAt),
    raw: event,
  }
}

export function appointmentFormToCalendarPayload(values: {
  clientName: string
  clientEmail: string
  clientPhone?: string
  serviceType: string
  description?: string
  date: Date
  duration: number
  status: AppointmentStatus
  assignedToId?: string
  notes?: string
}): CalendarEventFormValues {
  const startTime = values.date
  const endTime = new Date(startTime.getTime() + values.duration * 60000)

  return {
    title: `${values.serviceType} - ${values.clientName}`,
    description: values.description || "",

    type: "APPOINTMENT",
    status: appointmentStatusToCalendarStatus(values.status),
    priority: "NORMAL",
    visibility: "TEAM",

    startTime: startTime.toISOString(),
    endTime: endTime.toISOString(),
    isAllDay: false,
    timezone: "Africa/Kampala",

    location: "",
    meetingUrl: "",

    color: "green",
    tags: ["Client", "Appointment"],

    assignedToId: values.assignedToId,

    clientName: values.clientName,
    clientEmail: values.clientEmail,
    clientPhone: values.clientPhone || "",
    serviceType: values.serviceType,
    source: "ADMIN",
    notes: values.notes || "",

    attendees: values.clientEmail
      ? [
          {
            name: values.clientName,
            email: values.clientEmail,
          },
        ]
      : [],

    reminders: [
      {
        method: "IN_APP",
        minutesBefore: 30,
      },
    ],
  }
}

export function appointmentPatchToCalendarPayload(values: Partial<{
  clientName: string
  clientEmail: string
  clientPhone: string
  serviceType: string
  description: string
  date: Date
  duration: number
  status: AppointmentStatus
  assignedToId: string
  notes: string
}>): Partial<CalendarEventFormValues> {
  const payload: Partial<CalendarEventFormValues> = {}

  if (values.clientName !== undefined) payload.clientName = values.clientName
  if (values.clientEmail !== undefined) payload.clientEmail = values.clientEmail
  if (values.clientPhone !== undefined) payload.clientPhone = values.clientPhone
  if (values.serviceType !== undefined) payload.serviceType = values.serviceType
  if (values.description !== undefined) payload.description = values.description
  if (values.status !== undefined) {
    payload.status = appointmentStatusToCalendarStatus(values.status)
  }
  if (values.assignedToId !== undefined) payload.assignedToId = values.assignedToId
  if (values.notes !== undefined) payload.notes = values.notes

  if (values.serviceType || values.clientName) {
    payload.title = `${values.serviceType || "Appointment"} - ${
      values.clientName || "Client"
    }`
  }

  if (values.date) {
    payload.startTime = values.date.toISOString()

    if (values.duration) {
      payload.endTime = new Date(
        values.date.getTime() + values.duration * 60000,
      ).toISOString()
    }
  }

  return payload
}