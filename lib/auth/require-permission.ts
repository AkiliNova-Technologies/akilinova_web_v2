import { NextResponse } from "next/server";

import { getCurrentAdmin } from "@/lib/auth/get-current-admin";
import { hasPermission } from "@/lib/permissions";

export async function requirePermission(permission: string) {
  const user = await getCurrentAdmin()

  if (!user) {
    return {
      user: null,
      response: NextResponse.json({ message: "Unauthorized" }, { status: 401 }),
    }
  }

  const allowed = hasPermission(user.role, permission)

  if (!allowed) {
    return {
      user,
      response: NextResponse.json(
        { message: "Forbidden: insufficient permissions" },
        { status: 403 }
      ),
    }
  }

  return {
    user,
    response: null,
  }
}
