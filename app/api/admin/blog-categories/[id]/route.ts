import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"
import { requirePermission } from "@/lib/auth/require-permission"
import { getCurrentAdmin } from "@/lib/auth/get-current-admin"
import { createActivityLog } from "@/lib/activity-logs/create-activity-log"
import { ActivityLogAction } from "@prisma/client"

type Params = {
  params: Promise<{
    id: string
  }>
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const permission = await requirePermission("blogs.update")
  if (permission.response) return permission.response

  try {
    const { id } = await params
    const body = await request.json()

    const category = await prisma.blogCategory.update({
      where: { id },
      data: {
        name: body.name,
        slug: body.slug,
      },
    })

    const admin = await getCurrentAdmin();
            
                await createActivityLog({
                  userId: admin?.id,
                  action: ActivityLogAction.UPDATED,
                  module: "blogs",
                  entityType: "BLOG_CATEGORY",
                  entityId: category.id,
                  description: `Blog category "${category.name}" was updated.`,
                  metadata: {
                    title: category.name,
                  },
                });

    return NextResponse.json({
      message: "Blog category updated successfully",
      category,
    })
  } catch (error) {
    console.error("[BLOG_CATEGORY_PATCH]", error)

    return NextResponse.json(
      { message: "Failed to update blog category" },
      { status: 500 }
    )
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const permission = await requirePermission("blogs.delete")
  if (permission.response) return permission.response

  try {
    const { id } = await params

    const category = await prisma.blogCategory.delete({
      where: { id },
    })


    const admin = await getCurrentAdmin();
            
                await createActivityLog({
                  userId: admin?.id,
                  action: ActivityLogAction.DELETED,
                  module: "blogs",
                  entityType: "BLOG_CATEGORY",
                  entityId: category.id,
                  description: `Blog category "${category.name}" was deleted.`,
                  metadata: {
                    title: category.name,
                  },
                });

    return NextResponse.json({
      message: "Blog category deleted successfully",
      category,
    })
  } catch (error) {
    console.error("[BLOG_CATEGORY_DELETE]", error)

    return NextResponse.json(
      { message: "Failed to delete blog category" },
      { status: 500 }
    )
  }
}