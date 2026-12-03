import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ActivityLogAction, PermissionAction } from "@prisma/client";
import { requirePermission } from "@/lib/auth/require-permission";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";
import { createActivityLog } from "@/lib/activity-logs/create-activity-log";

export async function GET() {
  const permission = await requirePermission("team.view");
  if (permission.response) return permission.response;

  try {
    const permissions = await prisma.permission.findMany({
      orderBy: [{ module: "asc" }, { action: "asc" }, { name: "asc" }],
    });

    const grouped = permissions.reduce<Record<string, typeof permissions>>(
      (acc, permission) => {
        if (!acc[permission.module]) {
          acc[permission.module] = [];
        }

        acc[permission.module].push(permission);
        return acc;
      },
      {},
    );

    return NextResponse.json({
      permissions,
      grouped,
    });
  } catch (error) {
    console.error("Failed to fetch permissions:", error);

    return NextResponse.json(
      { message: "Failed to fetch permissions" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  const permission = await requirePermission("team.manage");
  if (permission.response) return permission.response;

  try {
    const body = await request.json();

    const { name, code, module: moduleName, action, description } = body;

    if (!name || !code || !module || !action) {
      return NextResponse.json(
        { message: "Name, code, module: moduleName, and action are required" },
        { status: 400 },
      );
    }

    if (!Object.values(PermissionAction).includes(action)) {
      return NextResponse.json(
        { message: "Invalid permission action" },
        { status: 400 },
      );
    }

    const permission = await prisma.permission.create({
      data: {
        name,
        code,
        module: moduleName,
        action,
        description,
      },
    });

    const admin = await getCurrentAdmin();

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.CREATED,
      module: "permissions",
      entityType: "PERMISSION",
      entityId: permission.id,
      description: `Permission ${permission.code} was created.`,
      metadata: {
        code: permission.code,
        module: permission.module: moduleName,
        action: permission.action,
      },
    });

    return NextResponse.json(
      {
        message: "Permission created successfully",
        permission,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to create permission:", error);

    return NextResponse.json(
      { message: "Failed to create permission" },
      { status: 500 },
    );
  }
}
