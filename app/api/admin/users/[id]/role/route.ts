import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { UserRole } from "@prisma/client";
import { requirePermission } from "@/lib/auth/require-permission";
import { ActivityLogAction } from "@prisma/client";
import { createActivityLog } from "@/lib/activity-logs/create-activity-log";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export async function PATCH(request: NextRequest, { params }: Params) {
  const permission = await requirePermission("users.update");
  if (permission.response) return permission.response;

  try {
    const { id } = await params;
    const { role } = await request.json();

    if (!role || !Object.values(UserRole).includes(role)) {
      return NextResponse.json(
        { message: "Valid role is required" },
        { status: 400 },
      );
    }

    const user = await prisma.user.update({
      where: { id },
      data: { role },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    const admin = await getCurrentAdmin();

    await createActivityLog({
      action: ActivityLogAction.ROLE_CHANGED,
      userId: admin?.id,
      module: "users",
      entityType: "USER",
      entityId: user.id,
      description: `User ${user.name} role changed to ${role}.`,
      metadata: {
        targetUser: {
          email: user.email,
          role: user.role,
        },
      },
    });

    await prisma.notification.create({
      data: {
        title: "User role changed",
        message: `${user.name} is now ${role.replace("_", " ").toLowerCase()}.`,
        type: "ACTIVITY",
        priority: "NORMAL",
        entityType: "USER",
        entityId: user.id,
        actionUrl: `/admin/dashboard/users`,
      },
    });

    return NextResponse.json({
      message: "User role updated successfully",
      user,
    });
  } catch (error) {
    console.error("Failed to update user role:", error);

    return NextResponse.json(
      { message: "Failed to update user role" },
      { status: 500 },
    );
  }
}
