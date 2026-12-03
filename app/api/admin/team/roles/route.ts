import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { UserRole } from "@prisma/client";
import { requirePermission } from "@/lib/auth/require-permission";
import { ActivityLogAction } from "@prisma/client";
import { createActivityLog } from "@/lib/activity-logs/create-activity-log";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";

export async function GET() {
  const permission = await requirePermission("team.view");
  if (permission.response) return permission.response;

  try {
    const roles = await Promise.all(
      Object.values(UserRole).map(async (role) => {
        const [usersCount, permissions] = await Promise.all([
          prisma.user.count({
            where: { role },
          }),
          prisma.rolePermission.findMany({
            where: { role },
            include: {
              permission: true,
            },
            orderBy: {
              permission: {
                module: "asc",
              },
            },
          }),
        ]);

        return {
          role,
          usersCount,
          permissionsCount: permissions.length,
          permissions: permissions.map((item) => item.permission),
        };
      }),
    );

    return NextResponse.json({ roles });
  } catch (error) {
    console.error("Failed to fetch roles:", error);

    return NextResponse.json(
      { message: "Failed to fetch roles" },
      { status: 500 },
    );
  }
}

export async function PATCH(request: NextRequest) {
  const permission = await requirePermission("team.manage");
  if (permission.response) return permission.response;

  try {
    const body = await request.json();

    const { role, permissionIds } = body;

    if (!role || !Object.values(UserRole).includes(role)) {
      return NextResponse.json(
        { message: "Valid role is required" },
        { status: 400 },
      );
    }

    if (!Array.isArray(permissionIds)) {
      return NextResponse.json(
        { message: "permissionIds must be an array" },
        { status: 400 },
      );
    }

    await prisma.$transaction([
      prisma.rolePermission.deleteMany({
        where: { role },
      }),
      prisma.rolePermission.createMany({
        data: permissionIds.map((permissionId: string) => ({
          role,
          permissionId,
        })),
        skipDuplicates: true,
      }),
    ]);

    const admin = await getCurrentAdmin();

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.UPDATED,
      module: "roles",
      entityType: "ROLE_PERMISSION",
      entityId: role,
      description: `${role} permissions were updated.`,
      metadata: {
        
          role,
          permissionIds,
        
      },
    });

    return NextResponse.json({
      message: "Role permissions updated successfully",
    });
  } catch (error) {
    console.error("Failed to update role permissions:", error);

    return NextResponse.json(
      { message: "Failed to update role permissions" },
      { status: 500 },
    );
  }
}
