import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"
import { calendarEventSchema } from "@/lib/validations/calendar"
import { getCurrentAdmin } from "@/lib/auth/get-current-admin"
import { createActivityLog } from "@/lib/activity-logs/create-activity-log"
import { ActivityLogAction } from "@prisma/client"

export async function GET() {
  try {
    const events = await prisma.calendarEvent.findMany({
      orderBy: {
        startTime: "asc",
      },
      include: {
        category: true,
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
        attendees: true,
        reminders: true,
      },
    })

    return NextResponse.json({ events })
  } catch (error) {
    console.error("GET_CALENDAR_EVENTS_ERROR", error)

    return NextResponse.json(
      { message: "Failed to fetch calendar events" },
      { status: 500 },
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = calendarEventSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Invalid calendar event data",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      )
    }

    const { attendees, reminders, ...data } = parsed.data

    const event = await prisma.calendarEvent.create({
      data: {
        ...data,
        startTime: new Date(data.startTime),
        endTime: new Date(data.endTime),
        followUpAt: data.followUpAt ? new Date(data.followUpAt) : null,
        recurrenceEnd: data.recurrenceEnd ? new Date(data.recurrenceEnd) : null,

        attendees: {
          create: attendees.map((attendee) => ({
            name: attendee.name,
            email: attendee.email,
            userId: attendee.userId,
          })),
        },

        reminders: {
          create: reminders.map((reminder) => ({
            method: reminder.method,
            minutesBefore: reminder.minutesBefore,
          })),
        },
      },
      include: {
        category: true,
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
        attendees: true,
        reminders: true,
      },
    })

    const admin = await getCurrentAdmin();

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.CREATED,
      module: "calendar",
      entityType: "CALENDAR_EVENT",
      entityId: event.id,
      description: `Admin ${admin?.email} created a new calendar event.`,
      metadata: {
        email: admin?.email,
      },
    });

    return NextResponse.json(
      {
        message: "Calendar event created successfully",
        event,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("CREATE_CALENDAR_EVENT_ERROR", error)

    return NextResponse.json(
      { message: "Failed to create calendar event" },
      { status: 500 },
    )
  }
}