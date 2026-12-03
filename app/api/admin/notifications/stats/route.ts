import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const [total, unread, urgent] = await Promise.all([
      prisma.notification.count({
        where: {
          archived: false,
        },
      }),
      prisma.notification.count({
        where: {
          read: false,
          archived: false,
        },
      }),
      prisma.notification.count({
        where: {
          read: false,
          archived: false,
          priority: "URGENT",
        },
      }),
    ])

    return NextResponse.json({
      total,
      unread,
      urgent,
    })
  } catch (error) {
    console.error("GET_NOTIFICATION_STATS_ERROR", error)

    return NextResponse.json(
      {
        message: "Failed to fetch notification stats",
        error:
          error instanceof Error
            ? error.message
            : "Unknown notification stats error",
      },
      { status: 500 }
    )
  }
}