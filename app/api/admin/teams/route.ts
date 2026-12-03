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
    const teams = await prisma.team.findMany({
      include: {
        _count: {
          select: {
            members: true,
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    });

    return NextResponse.json({ teams });
  } catch (error) {
    console.error("Failed to fetch teams:", error);

    return NextResponse.json(
      { message: "Failed to fetch teams" },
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
        { message: "Team name is required" },
        { status: 400 },
      );
    }

    const team = await prisma.team.create({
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
      module: "teams",
      entityType: "TEAM",
      entityId: team.id,
      description: `Team ${team.name} was created.`,
      metadata: {
        
          name: team.name,
        
      },
    });

    return NextResponse.json(
      {
        message: "Team created successfully",
        team,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to create team:", error);

    return NextResponse.json(
      { message: "Failed to create team" },
      { status: 500 },
    );
  }
}
