import { z } from "zod"

export const calendarEventSchema = z
  .object({
    title: z.string().min(2, "Title is required"),
    description: z.string().optional(),

    type: z.enum([
      "EVENT",
      "MEETING",
      "TASK",
      "REMINDER",
      "APPOINTMENT",
      "DEADLINE",
    ]),

    status: z.enum([
      "SCHEDULED",
      "CONFIRMED",
      "IN_PROGRESS",
      "COMPLETED",
      "CANCELLED",
      "NO_SHOW",
    ]),

    priority: z.enum(["LOW", "NORMAL", "HIGH", "URGENT"]),
    visibility: z.enum(["PRIVATE", "TEAM", "PUBLIC"]),

    startTime: z.string().datetime(),
    endTime: z.string().datetime(),

    isAllDay: z.boolean().default(false),
    timezone: z.string().default("Africa/Kampala"),

    location: z.string().optional(),
    meetingUrl: z.string().url().optional().or(z.literal("")),

    color: z.string().default("blue"),
    categoryId: z.string().optional(),
    tags: z.array(z.string()).default([]),

    assignedToId: z.string().optional(),

    clientName: z.string().optional(),
    clientEmail: z.string().email().optional().or(z.literal("")),
    clientPhone: z.string().optional(),
    serviceType: z.string().optional(),
    source: z.string().optional(),
    notes: z.string().optional(),
    followUpAt: z.string().datetime().optional(),

    recurrenceRule: z.string().optional(),
    recurrenceEnd: z.string().datetime().optional(),

    attendees: z
      .array(
        z.object({
          name: z.string().optional(),
          email: z.string().email(),
          userId: z.string().optional(),
        }),
      )
      .default([]),

    reminders: z
      .array(
        z.object({
          method: z.enum(["EMAIL", "PUSH", "IN_APP"]),
          minutesBefore: z.number().int().min(0),
        }),
      )
      .default([]),
  })
  .refine((data) => new Date(data.endTime) > new Date(data.startTime), {
    message: "End time must be after start time",
    path: ["endTime"],
  })

export type CalendarEventInput = z.infer<typeof calendarEventSchema>