import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { ActivityLogAction } from "@prisma/client"
import { requirePermission } from "@/lib/auth/require-permission"

export async function GET(request: NextRequest) {
  const permission = await requirePermission("team.view")
  if (permission.response) return permission.response

  try {
    const { searchParams } = new URL(request.url)

    const action = searchParams.get("action") as ActivityLogAction | null
    const entityType = searchParams.get("entityType")
    const userId = searchParams.get("userId")
    const limit = Number(searchParams.get("limit") || 50)

    const logs = await prisma.activityLog.findMany({
      where: {
        AND: [
          action ? { action } : {},
          entityType ? { entityType } : {},
          userId ? { userId } : {},
        ],
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
            role: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: limit,
    })

    return NextResponse.json({ logs })
  } catch (error) {
    console.error("Failed to fetch activity logs:", error)

    return NextResponse.json(
      { message: "Failed to fetch activity logs" },
      { status: 500 }
    )
  }
}