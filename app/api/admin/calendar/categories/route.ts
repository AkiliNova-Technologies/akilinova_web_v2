import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"

import { getCurrentAdmin } from "@/lib/auth/get-current-admin"
import { createActivityLog } from "@/lib/activity-logs/create-activity-log"
import { ActivityLogAction } from "@prisma/client"

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}

export async function GET() {
  try {
    const categories = await prisma.calendarCategory.findMany({
      orderBy: {
        name: "asc",
      },
      include: {
        _count: {
          select: {
            events: true,
          },
        },
      },
    })

    return NextResponse.json({ categories })
  } catch (error) {
    console.error("GET_CALENDAR_CATEGORIES_ERROR", error)

    return NextResponse.json(
      { message: "Failed to fetch calendar categories" },
      { status: 500 },
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const name = String(body.name || "").trim()
    const description = body.description?.trim() || null
    const color = body.color || "blue"
    const icon = body.icon || null

    if (!name) {
      return NextResponse.json(
        { message: "Category name is required" },
        { status: 400 },
      )
    }

    const baseSlug = slugify(name)

    const existingCategory = await prisma.calendarCategory.findUnique({
      where: {
        slug: baseSlug,
      },
    })

    if (existingCategory) {
      return NextResponse.json(
        { message: "A category with this name already exists" },
        { status: 409 },
      )
    }

    const category = await prisma.calendarCategory.create({
      data: {
        name,
        slug: baseSlug,
        description,
        color,
        icon,
      },
    })

    const admin = await getCurrentAdmin();

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.CREATED,
      module: "calendar",
      entityType: "CALENDAR_CATEGORY",
      entityId: category.id,
      description: `Calendar category ${category.name} was created.`,
      metadata: {
        name: category.name,
      },
    });
    
    return NextResponse.json(
      {
        message: "Calendar category created successfully",
        category,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("CREATE_CALENDAR_CATEGORY_ERROR", error)

    return NextResponse.json(
      { message: "Failed to create calendar category" },
      { status: 500 },
    )
  }
}