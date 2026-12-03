import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"

export async function PATCH() {
  try {
    const result = await prisma.notification.updateMany({
      where: {
        read: false,
        archived: false,
      },
      data: {
        read: true,
      },
    })

    return NextResponse.json({
      message: "Notifications marked as read",
      count: result.count,
    })
  } catch (error) {
    console.error("MARK_ALL_NOTIFICATIONS_READ_ERROR", error)

    return NextResponse.json(
      { message: "Failed to mark notifications as read" },
      { status: 500 }
    )
  }
}