import { NextRequest, NextResponse } from "next/server"
import { ActivityLogAction, Prisma } from "@prisma/client"

import { createActivityLog } from "@/lib/activity-logs/create-activity-log"
import { getCurrentAdmin } from "@/lib/auth/get-current-admin"
import { requirePermission } from "@/lib/auth/require-permission"
import { prisma } from "@/lib/prisma"

type Params = {
  params: Promise<{
    group: string
  }>
}

export async function GET(_request: NextRequest, { params }: Params) {
  try {
    await requirePermission("settings.view")

    const { group } = await params

    const settings = await prisma.setting.findMany({
      where: { group },
      orderBy: { key: "asc" },
    })

    const data = settings.reduce<Record<string, Prisma.JsonValue>>(
      (acc, setting) => {
        acc[setting.key] = setting.value
        return acc
      },
      {}
    )

    return NextResponse.json({ group, settings: data })
  } catch (error) {
    console.error("[SETTINGS_GROUP_GET]", error)

    return NextResponse.json(
      { message: "Failed to fetch settings group" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    await requirePermission("settings.update")

    const admin = await getCurrentAdmin()
    const { group } = await params
    const body = (await request.json()) as Record<string, Prisma.InputJsonValue>

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { message: "Invalid settings payload" },
        { status: 400 }
      )
    }

    const existingSettings = await prisma.setting.findMany({
      where: { group },
    })

    const before = existingSettings.reduce<Record<string, Prisma.JsonValue>>(
      (acc, setting) => {
        acc[setting.key] = setting.value
        return acc
      },
      {}
    )

    const entries = Object.entries(body)

    await prisma.$transaction(
      entries.map(([key, value]) =>
        prisma.setting.upsert({
          where: { key },
          update: {
            value,
            group,
          },
          create: {
            key,
            value,
            group,
          },
        })
      )
    )

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.UPDATED,
      module: "settings",
      entityType: "SETTING",
      entityId: group,
      description: `Updated ${group} settings`,
      metadata: {
        group,
        before,
        after: body,
        updatedFields: Object.keys(body),
      },
    })

    return NextResponse.json({
      message: "Settings updated successfully",
    })
  } catch (error) {
    console.error("[SETTINGS_GROUP_PUT]", error)

    return NextResponse.json(
      { message: "Failed to update settings group" },
      { status: 500 }
    )
  }
}