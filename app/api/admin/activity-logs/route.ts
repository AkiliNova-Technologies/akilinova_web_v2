import { NextRequest, NextResponse } from "next/server"
import { ActivityLogAction, Prisma } from "@prisma/client"

import { requirePermission } from "@/lib/auth/require-permission"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    await requirePermission("team.view")

    const { searchParams } = new URL(request.url)

    const page = Number(searchParams.get("page") || 1)
    const limit = Number(searchParams.get("limit") || 20)
    const search = searchParams.get("search") || ""
    const moduleName = searchParams.get("module") || ""
    const action = searchParams.get("action") || ""

    const skip = (page - 1) * limit

    const where: Prisma.ActivityLogWhereInput = {
      AND: [
        search
          ? {
              OR: [
                { description: { contains: search, mode: "insensitive" } },
                { entityType: { contains: search, mode: "insensitive" } },
                { module: { contains: search, mode: "insensitive" } },
                {
                  user: {
                    OR: [
                      { name: { contains: search, mode: "insensitive" } },
                      { email: { contains: search, mode: "insensitive" } },
                    ],
                  },
                },
              ],
            }
          : {},
        module ? { module } : {},
        action ? { action: action as ActivityLogAction } : {},
      ],
    }

    const [logs, total] = await Promise.all([
      prisma.activityLog.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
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
      }),
      prisma.activityLog.count({ where }),
    ])

    return NextResponse.json({
      logs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("[ACTIVITY_LOGS_GET]", error)

    return NextResponse.json(
      { message: "Failed to fetch activity logs" },
      { status: 500 }
    )
  }
}