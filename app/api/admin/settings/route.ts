import { NextResponse } from "next/server"

import { requirePermission } from "@/lib/auth/require-permission"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    await requirePermission("settings.view")

    const settings = await prisma.setting.findMany({
      orderBy: [{ group: "asc" }, { key: "asc" }],
    })

    return NextResponse.json({ settings })
  } catch (error) {
    console.error("[SETTINGS_GET]", error)

    return NextResponse.json(
      { message: "Failed to fetch settings" },
      { status: 500 }
    )
  }
}