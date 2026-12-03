import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ActivityLogAction } from "@prisma/client";
import { createActivityLog } from "@/lib/activity-logs/create-activity-log";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";

export async function POST() {
  const cookieStore = await cookies();

  cookieStore.delete("admin_token");

  const admin = await getCurrentAdmin();

  await createActivityLog({
    userId: admin?.id,
    action: ActivityLogAction.LOGOUT,
    module: "auth",
    entityType: "ADMIN",
    entityId: admin?.id,
    description: `Admin ${admin?.email} logged out.`,
    metadata: {
      email: admin?.email,
    },
  });

  return NextResponse.json({
    message: "Logged out successfully",
  });
}
