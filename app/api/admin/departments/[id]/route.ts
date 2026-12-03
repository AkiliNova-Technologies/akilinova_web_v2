import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requirePermission } from "@/lib/auth/require-permission"
import { createActivityLog } from "@/lib/activity-logs/create-activity-log"
import { ActivityLogAction } from "@prisma/client"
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

    const department = await prisma.department.findUnique({
      where: { id },
      include: {
        users: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
            role: true,
            status: true,
          },
          orderBy: {
            name: "asc",
          },
        },
      },
    })

    if (!department) {
      return NextResponse.json(
        { message: "Department not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ department })
  } catch (error) {
    console.error("Failed to fetch department:", error)

    return NextResponse.json(
      { message: "Failed to fetch department" },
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

    const department = await prisma.department.update({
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
          module: "departments",
          entityType: "DEPARTMENT",
          entityId: department.id,
          description: `Department ${department.name} was updated.`,
          metadata: {
            name: department.name,
          },
        });

    return NextResponse.json({
      message: "Department updated successfully",
      department,
    })
  } catch (error) {
    console.error("Failed to update department:", error)

    return NextResponse.json(
      { message: "Failed to update department" },
      { status: 500 }
    )
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const permission = await requirePermission("team.manage")
  if (permission.response) return permission.response

  try {
    const { id } = await params

    const department = await prisma.department.delete({
      where: { id },
    })


    const admin = await getCurrentAdmin();

    await createActivityLog({
          userId: admin?.id,
          action: ActivityLogAction.DELETED,
          module: "departments",
          entityType: "DEPARTMENT",
          entityId: department.id,
          description: `Department ${department.name} was deleted.`,
          metadata: {
            name: department.name,
          },
        });

    return NextResponse.json({
      message: "Department deleted successfully",
      department,
    })
  } catch (error) {
    console.error("Failed to delete department:", error)

    return NextResponse.json(
      { message: "Failed to delete department" },
      { status: 500 }
    )
  }
}