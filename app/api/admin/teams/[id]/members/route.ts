import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/auth/require-permission";
import { ActivityLogAction } from "@prisma/client";
import { createActivityLog } from "@/lib/activity-logs/create-activity-log";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(request: NextRequest, { params }: Params) {
  const permission = await requirePermission("team.manage");
  if (permission.response) return permission.response;

  try {
    const { id: teamId } = await params;
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json(
        { message: "User ID is required" },
        { status: 400 },
      );
    }

    const member = await prisma.teamMember.create({
      data: {
        teamId,
        userId,
      },
      include: {
        team: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            status: true,
          },
        },
      },
    });

    const admin = await getCurrentAdmin();

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.CREATED,
      module: "teams",
      entityType: "TEAM_MEMBER",
      entityId: member.id,
      description: `${member.user.name} was added to ${member.team.name}.`,
      metadata: {
        
          teamId: member.team.id,
          teamName: member.team.name,
          userEmail: member.user.email,
        
      },
    });

    return NextResponse.json(
      {
        message: "Team member added successfully",
        member,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to add team member:", error);

    return NextResponse.json(
      { message: "Failed to add team member" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const permission = await requirePermission("team.manage");
  if (permission.response) return permission.response;

  try {
    const { id: teamId } = await params;
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { message: "User ID is required" },
        { status: 400 },
      );
    }

    const member = await prisma.teamMember.delete({
      where: {
        teamId_userId: {
          teamId,
          userId,
        },
      },
      include: {
        team: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    const admin = await getCurrentAdmin();

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.DELETED,
      module: "teams",
      entityType: "TEAM_MEMBER",
      entityId: member.id,
      description: `${member.user.name} was removed from ${member.team.name}.`,
      metadata: {
        targetUser: {
          teamId: member.team.id,
          teamName: member.team.name,
          userEmail: member.user.email,
        },
      },
    });

    return NextResponse.json({
      message: "Team member removed successfully",
      member,
    });
  } catch (error) {
    console.error("Failed to remove team member:", error);

    return NextResponse.json(
      { message: "Failed to remove team member" },
      { status: 500 },
    );
  }
}
