import type { CalendarEventFormValues } from "@/types/calendar"

export async function getCalendarEvents() {
  const res = await fetch("/api/admin/calendar/events", {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error("Failed to fetch calendar events")
  }

  return res.json()
}

export async function createCalendarEvent(data: CalendarEventFormValues) {
  const res = await fetch("/api/admin/calendar/events", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error("Failed to create calendar event")
  }

  return res.json()
}

export async function updateCalendarEvent(
  id: string,
  data: Partial<CalendarEventFormValues>,
) {
  const res = await fetch(`/api/admin/calendar/events/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error("Failed to update calendar event")
  }

  return res.json()
}

export async function deleteCalendarEvent(id: string) {
  const res = await fetch(`/api/admin/calendar/events/${id}`, {
    method: "DELETE",
  })

  if (!res.ok) {
    throw new Error("Failed to delete calendar event")
  }

  return res.json()
}

export async function getCalendarCategories() {
  const res = await fetch("/api/admin/calendar/categories", {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error("Failed to fetch calendar categories")
  }

  return res.json()
}

export async function createCalendarCategory(data: {
  name: string
  description?: string
  color?: string
  icon?: string
}) {
  const res = await fetch("/api/admin/calendar/categories", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error("Failed to create calendar category")
  }

  return res.json()
}