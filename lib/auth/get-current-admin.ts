import { cookies } from "next/headers"

import { prisma } from "@/lib/prisma"
import { verifyAdminToken } from "@/lib/auth"

export async function getCurrentAdmin() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get("admin_token")?.value

    if (!token) return null

    const payload = await verifyAdminToken(token)

    const user = await prisma.user.findUnique({
      where: {
        id: payload.userId,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
      },
    })

    if (!user || user.status !== "ACTIVE") return null

    return user
  } catch {
    return null
  }
}