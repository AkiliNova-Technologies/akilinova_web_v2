import type { Event } from "@/components/event-manager"
import type {
  CalendarEventFormValues,
  CalendarEventListItem,
} from "@/types/calendar"

export function calendarEventToManagerEvent(
  event: CalendarEventListItem,
): Event {
  return {
    id: event.id,
    title: event.title,
    description: event.description || undefined,
    startTime: new Date(event.startTime),
    endTime: new Date(event.endTime),
    color: event.color || "blue",
    category: event.category?.name || event.type,
    attendees: event.attendees?.map((attendee) => attendee.email) || [],
    tags: event.tags || [],
  }
}

export function managerEventToCalendarPayload(
  event: Omit<Event, "id">,
): CalendarEventFormValues {
  return {
    title: event.title,
    description: event.description || "",

    type: event.category === "Appointment" ? "APPOINTMENT" : "EVENT",
    status: "SCHEDULED",
    priority: "NORMAL",
    visibility: "TEAM",

    startTime: event.startTime.toISOString(),
    endTime: event.endTime.toISOString(),
    isAllDay: false,
    timezone: "Africa/Kampala",

    location: "",
    meetingUrl: "",

    color: event.color || "blue",
    tags: event.tags || [],

    attendees:
      event.attendees?.map((email) => ({
        email,
      })) || [],

    reminders: [
      {
        method: "IN_APP",
        minutesBefore: 30,
      },
    ],
  }
}

export function managerEventPatchToCalendarPayload(
  event: Partial<Event>,
): Partial<CalendarEventFormValues> {
  return {
    title: event.title,
    description: event.description,
    startTime: event.startTime?.toISOString(),
    endTime: event.endTime?.toISOString(),
    color: event.color,
    tags: event.tags,
  }
}