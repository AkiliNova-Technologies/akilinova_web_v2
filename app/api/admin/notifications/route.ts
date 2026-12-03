import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const notifications = await prisma.notification.findMany({
      where: {
        archived: false,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 50,
    })

    return NextResponse.json({ notifications })
  } catch (error) {
    console.error("GET_NOTIFICATIONS_ERROR", error)

    return NextResponse.json(
      {
        message: "Failed to fetch notifications",
        error:
          error instanceof Error
            ? error.message
            : "Unknown notification fetch error",
      },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const notification = await prisma.notification.create({
      data: {
        title: body.title,
        message: body.message,
        type: body.type ?? "INFO",
        priority: body.priority ?? "NORMAL",
        actionUrl: body.actionUrl ?? null,
        entityType: body.entityType ?? null,
        entityId: body.entityId ?? null,
        userId: body.userId ?? null,
      },
    })

    return NextResponse.json({ notification }, { status: 201 })
  } catch (error) {
    console.error("CREATE_NOTIFICATION_ERROR", error)

    return NextResponse.json(
      { message: "Failed to create notification" },
      { status: 500 }
    )
  }
}