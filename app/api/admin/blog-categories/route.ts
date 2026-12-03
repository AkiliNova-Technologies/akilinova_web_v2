import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"
import { requirePermission } from "@/lib/auth/require-permission"
import { getCurrentAdmin } from "@/lib/auth/get-current-admin"
import { createActivityLog } from "@/lib/activity-logs/create-activity-log"
import { ActivityLogAction } from "@prisma/client"

export async function GET() {
  const permission = await requirePermission("blogs.view")
  if (permission.response) return permission.response

  try {
    const categories = await prisma.blogCategory.findMany({
      orderBy: { name: "asc" },
      include: {
        _count: {
          select: {
            posts: true,
          },
        },
      },
    })

    return NextResponse.json({ categories })
  } catch (error) {
    console.error("[BLOG_CATEGORIES_GET]", error)

    return NextResponse.json(
      { message: "Failed to fetch blog categories" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const permission = await requirePermission("blogs.create")
  if (permission.response) return permission.response

  try {
    const body = await request.json()
    const { name, slug } = body

    if (!name || !slug) {
      return NextResponse.json(
        { message: "Name and slug are required" },
        { status: 400 }
      )
    }

    const category = await prisma.blogCategory.create({
      data: {
        name,
        slug,
      },
    })

    const admin = await getCurrentAdmin();
        
            await createActivityLog({
              userId: admin?.id,
              action: ActivityLogAction.CREATED,
              module: "blogs",
              entityType: "BLOG_CATEGORY",
              entityId: category.id,
              description: `Blog category "${category.name}" was created.`,
              metadata: {
                title: category.name,
              },
            });

    return NextResponse.json(
      {
        message: "Blog category created successfully",
        category,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("[BLOG_CATEGORIES_POST]", error)

    return NextResponse.json(
      { message: "Failed to create blog category" },
      { status: 500 }
    )
  }
}