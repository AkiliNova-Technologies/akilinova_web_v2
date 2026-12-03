import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requirePermission } from "@/lib/auth/require-permission"
import { ActivityLogAction } from "@prisma/client"
import { createActivityLog } from "@/lib/activity-logs/create-activity-log"
import { getCurrentAdmin } from "@/lib/auth/get-current-admin"


type Params = {
  params: Promise<{
    id: string
  }>
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}

export async function GET(_request: NextRequest, { params }: Params) {
  const permission = await requirePermission("team.view")
  if (permission.response) return permission.response

  try {
    const { id } = await params

    const team = await prisma.team.findUnique({
      where: { id },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                avatar: true,
                role: true,
                status: true,
                department: {
                  select: {
                    id: true,
                    name: true,
                    color: true,
                    icon: true,
                  },
                },
              },
            },
          },
          orderBy: {
            joinedAt: "desc",
          },
        },
      },
    })

    if (!team) {
      return NextResponse.json({ message: "Team not found" }, { status: 404 })
    }

    return NextResponse.json({ team })
  } catch (error) {
    console.error("Failed to fetch team:", error)

    return NextResponse.json(
      { message: "Failed to fetch team" },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const permission = await requirePermission("team.manage")
  if (permission.response) return permission.response

  try {
    const { id } = await params
    const body = await request.json()

    const team = await prisma.team.update({
      where: { id },
      data: {
        name: body.name,
        slug: body.name ? slugify(body.name) : undefined,
        description: body.description,
        color: body.color,
        icon: body.icon,
      },
    })

      const admin = await getCurrentAdmin();
      
          await createActivityLog({
            userId: admin?.id,
            action: ActivityLogAction.UPDATED,
            module: "teams",
            entityType: "TEAM",
            entityId: team.id,
            description: `Team ${team.name} was updated.`,
            metadata: {
              
                name: team.name,
                description: team.description,
            },
          });

    return NextResponse.json({
      message: "Team updated successfully",
      team,
    })
  } catch (error) {
    console.error("Failed to update team:", error)

    return NextResponse.json(
      { message: "Failed to update team" },
      { status: 500 }
    )
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const permission = await requirePermission("team.delete")
  if (permission.response) return permission.response

  try {
    const { id } = await params

    const team = await prisma.team.delete({
      where: { id },
    })

      const admin = await getCurrentAdmin();
      
          await createActivityLog({
            userId: admin?.id,
            action: ActivityLogAction.DELETED,
            module: "teams",
            entityType: "TEAM",
            entityId: team.id,
            description: `Team ${team.name} was deleted.`,
            metadata: {
              targetUser: {
                name: team.name,
              },
            },
          });

    return NextResponse.json({
      message: "Team deleted successfully",
      team,
    })
  } catch (error) {
    console.error("Failed to delete team:", error)

    return NextResponse.json(
      { message: "Failed to delete team" },
      { status: 500 }
    )
  }
}