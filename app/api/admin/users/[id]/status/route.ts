import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { UserStatus } from "@prisma/client"
import { requirePermission } from "@/lib/auth/require-permission"
import { ActivityLogAction } from "@prisma/client"
import { createActivityLog } from "@/lib/activity-logs/create-activity-log"
import { getCurrentAdmin } from "@/lib/auth/get-current-admin"

type Params = {
  params: Promise<{
    id: string
  }>
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const permission = await requirePermission("users.update")
  if (permission.response) return permission.response

  try {
    const { id } = await params
    const { status } = await request.json()

    if (!status || !Object.values(UserStatus).includes(status)) {
      return NextResponse.json(
        { message: "Valid status is required" },
        { status: 400 }
      )
    }

    const user = await prisma.user.update({
      where: { id },
      data: { status },
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
      },
    })

    const admin = await getCurrentAdmin()

    await createActivityLog({
          userId: admin?.id,
          action:
  status === "SUSPENDED"
    ? ActivityLogAction.SUSPENDED
    : ActivityLogAction.ACTIVATED,
          module: "users",
          entityType: "USER",
          entityId: user.id,
          description: `User ${user.name} status changed to ${status}.`,
          metadata: {
            targetUser: {
              name: user.name,
              email: user.email,
              status: user.status,
            },
          },
        });

    await prisma.notification.create({
      data: {
        title: "User status updated",
        message: `${user.name} is now ${status.toLowerCase()}.`,
        type: "ACTIVITY",
        priority: status === "SUSPENDED" ? "HIGH" : "NORMAL",
        entityType: "USER",
        entityId: user.id,
        actionUrl: `/admin/dashboard/users`,
      },
    })

    return NextResponse.json({
      message: "User status updated successfully",
      user,
    })
  } catch (error) {
    console.error("Failed to update user status:", error)

    return NextResponse.json(
      { message: "Failed to update user status" },
      { status: 500 }
    )
  }
}