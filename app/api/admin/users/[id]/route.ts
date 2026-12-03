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

export async function GET(_request: NextRequest, { params }: Params) {
  const permission = await requirePermission("users.view");
  if (permission.response) return permission.response;

  try {
    const { id } = await params;

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        role: true,
        status: true,
        provider: true,
        firebaseUid: true,
        emailVerified: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
        department: true,
        teams: {
          include: {
            team: true,
          },
        },
        activityLogs: {
          orderBy: {
            createdAt: "desc",
          },
          take: 20,
        },
        notifications: {
          orderBy: {
            createdAt: "desc",
          },
          take: 10,
        },
      },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error("Failed to fetch user:", error);

    return NextResponse.json(
      { message: "Failed to fetch user" },
      { status: 500 },
    );
  }
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const permission = await requirePermission("users.update");
  if (permission.response) return permission.response;

  try {
    const { id } = await params;
    const body = await request.json();

    const user = await prisma.user.update({
      where: { id },
      data: {
        name: body.name,
        email: body.email,
        avatar: body.avatar,
        role: body.role,
        status: body.status,
        departmentId: body.departmentId || null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        role: true,
        status: true,
        provider: true,
        department: true,
        updatedAt: true,
      },
    });

    const admin = await getCurrentAdmin();

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.UPDATED,
      module: "users",
      entityType: "USER",
      entityId: user.id,
      description: `User ${user.name} was updated.`,
      metadata: {
        targetUser: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
        role: user.role,
        status: user.status,
      },
    });

    return NextResponse.json({
      message: "User updated successfully",
      user,
    });
  } catch (error) {
    console.error("Failed to update user:", error);

    return NextResponse.json(
      { message: "Failed to update user" },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const permission = await requirePermission("users.delete");
  if (permission.response) return permission.response;

  try {
    const { id } = await params;

    const user = await prisma.user.delete({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    const admin = await getCurrentAdmin();

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.DELETED,
      module: "users",
      entityType: "USER",
      entityId: user.id,
      description: `User ${user.name} was deleted.`,
      metadata: {
        targetUser: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
    });

    return NextResponse.json({
      message: "User deleted successfully",
      user,
    });
  } catch (error) {
    console.error("Failed to delete user:", error);

    return NextResponse.json(
      { message: "Failed to delete user" },
      { status: 500 },
    );
  }
}
