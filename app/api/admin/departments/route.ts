import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth/require-permission";
import { ActivityLogAction } from "@prisma/client";
import { createActivityLog } from "@/lib/activity-logs/create-activity-log";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export async function GET() {
  const permission = await requirePermission("team.view");
  if (permission.response) return permission.response;

  try {
    const departments = await prisma.department.findMany({
      include: {
        _count: {
          select: {
            users: true,
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    });

    return NextResponse.json({ departments });
  } catch (error) {
    console.error("Failed to fetch departments:", error);

    return NextResponse.json(
      { message: "Failed to fetch departments" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  const permission = await requirePermission("team.manage");
  if (permission.response) return permission.response;

  try {
    const body = await request.json();

    const { name, description, color, icon } = body;

    if (!name) {
      return NextResponse.json(
        { message: "Department name is required" },
        { status: 400 },
      );
    }

    const department = await prisma.department.create({
      data: {
        name,
        slug: slugify(name),
        description,
        color,
        icon,
      },
    });

    const admin = await getCurrentAdmin();

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.CREATED,
      module: "departments",
      entityType: "DEPARTMENT",
      entityId: department.id,
      description: `Department ${department.name} was created.`,
      metadata: {
        name: department.name,
      },
    });

    return NextResponse.json(
      {
        message: "Department created successfully",
        department,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to create department:", error);

    return NextResponse.json(
      { message: "Failed to create department" },
      { status: 500 },
    );
  }
}
