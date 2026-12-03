import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"
import { calendarEventSchema } from "@/lib/validations/calendar"
import { getCurrentAdmin } from "@/lib/auth/get-current-admin"
import { createActivityLog } from "@/lib/activity-logs/create-activity-log"
import { ActivityLogAction } from "@prisma/client"

interface RouteContext {
  params: Promise<{
    id: string
  }>
}

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params

    const event = await prisma.calendarEvent.findUnique({
      where: { id },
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

    if (!event) {
      return NextResponse.json(
        { message: "Calendar event not found" },
        { status: 404 },
      )
    }

    return NextResponse.json({ event })
  } catch (error) {
    console.error("GET_CALENDAR_EVENT_ERROR", error)

    return NextResponse.json(
      { message: "Failed to fetch calendar event" },
      { status: 500 },
    )
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params
    const body = await request.json()

    const parsed = calendarEventSchema.partial().safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Invalid calendar event data",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      )
    }

    const existingEvent = await prisma.calendarEvent.findUnique({
      where: { id },
      select: { id: true },
    })

    if (!existingEvent) {
      return NextResponse.json(
        { message: "Calendar event not found" },
        { status: 404 },
      )
    }

    const { attendees, reminders, ...data } = parsed.data

    const event = await prisma.$transaction(async (tx) => {
      if (attendees) {
        await tx.calendarAttendee.deleteMany({
          where: { eventId: id },
        })
      }

      if (reminders) {
        await tx.calendarReminder.deleteMany({
          where: { eventId: id },
        })
      }

      return tx.calendarEvent.update({
        where: { id },
        data: {
          ...data,
          startTime: data.startTime ? new Date(data.startTime) : undefined,
          endTime: data.endTime ? new Date(data.endTime) : undefined,
          followUpAt: data.followUpAt ? new Date(data.followUpAt) : undefined,
          recurrenceEnd: data.recurrenceEnd
            ? new Date(data.recurrenceEnd)
            : undefined,

          attendees: attendees
            ? {
                create: attendees.map((attendee) => ({
                  name: attendee.name,
                  email: attendee.email,
                  userId: attendee.userId,
                })),
              }
            : undefined,

          reminders: reminders
            ? {
                create: reminders.map((reminder) => ({
                  method: reminder.method,
                  minutesBefore: reminder.minutesBefore,
                })),
              }
            : undefined,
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
    })

    const admin = await getCurrentAdmin();

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.UPDATED,
      module: "calendar",
      entityType: "CALENDAR_EVENT",
      entityId: event.id,
      description: `Admin ${admin?.email} updated a calendar event.`,
      metadata: {
        email: admin?.email,
      },
    });

    return NextResponse.json({
      message: "Calendar event updated successfully",
      event,
    })
  } catch (error) {
    console.error("UPDATE_CALENDAR_EVENT_ERROR", error)

    return NextResponse.json(
      { message: "Failed to update calendar event" },
      { status: 500 },
    )
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params

    const existingEvent = await prisma.calendarEvent.findUnique({
      where: { id },
      select: { id: true },
    })

    if (!existingEvent) {
      return NextResponse.json(
        { message: "Calendar event not found" },
        { status: 404 },
      )
    }

    await prisma.calendarEvent.delete({
      where: { id },
    })

    return NextResponse.json({
      message: "Calendar event deleted successfully",
    })
  } catch (error) {
    console.error("DELETE_CALENDAR_EVENT_ERROR", error)

    return NextResponse.json(
      { message: "Failed to delete calendar event" },
      { status: 500 },
    )
  }
}