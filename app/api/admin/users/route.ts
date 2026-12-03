import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { UserRole, UserStatus, AuthProvider } from "@prisma/client"
import { requirePermission } from "@/lib/auth/require-permission"
import { ActivityLogAction } from "@prisma/client"
import { createActivityLog } from "@/lib/activity-logs/create-activity-log"
import { getCurrentAdmin } from "@/lib/auth/get-current-admin"

export async function GET(request: NextRequest) {
  const permission = await requirePermission("users.view")
  if (permission.response) return permission.response

  try {
    const { searchParams } = new URL(request.url)

    const search = searchParams.get("search") || ""
    const role = searchParams.get("role") as UserRole | null
    const status = searchParams.get("status") as UserStatus | null
    const provider = searchParams.get("provider") as AuthProvider | null
    const departmentId = searchParams.get("departmentId")

    const users = await prisma.user.findMany({
      where: {
        AND: [
          search
            ? {
                OR: [
                  { name: { contains: search, mode: "insensitive" } },
                  { email: { contains: search, mode: "insensitive" } },
                ],
              }
            : {},
          role ? { role } : {},
          status ? { status } : {},
          provider ? { provider } : {},
          departmentId ? { departmentId } : {},
        ],
      },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        role: true,
        status: true,
        provider: true,
        emailVerified: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
        department: {
          select: {
            id: true,
            name: true,
            color: true,
            icon: true,
          },
        },
        teams: {
          select: {
            id: true,
            joinedAt: true,
            team: {
              select: {
                id: true,
                name: true,
                color: true,
                icon: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    const stats = await prisma.user.groupBy({
      by: ["status"],
      _count: {
        id: true,
      },
    })

    const roleStats = await prisma.user.groupBy({
      by: ["role"],
      _count: {
        id: true,
      },
    })

    return NextResponse.json({
      users,
      stats: {
        total: users.length,
        byStatus: stats,
        byRole: roleStats,
      },
    })
  } catch (error) {
    console.error("Failed to fetch users:", error)

    return NextResponse.json(
      { message: "Failed to fetch users" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const permission = await requirePermission("users.create")
  if (permission.response) return permission.response
  
  try {
    const body = await request.json()

    const {
      name,
      email,
      passwordHash,
      avatar,
      role = "MEMBER",
      status = "INVITED",
      provider = "CREDENTIALS",
      departmentId,
    } = body

    if (!name || !email) {
      return NextResponse.json(
        { message: "Name and email are required" },
        { status: 400 }
      )
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return NextResponse.json(
        { message: "A user with this email already exists" },
        { status: 409 }
      )
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        avatar,
        role,
        status,
        provider,
        departmentId: departmentId || null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        role: true,
        status: true,
        provider: true,
        emailVerified: true,
        department: true,
        createdAt: true,
      },
    })

    const admin = await getCurrentAdmin()

    await createActivityLog({
  userId: admin?.id,
  action: ActivityLogAction.INVITED,
  module: "users",
  entityType: "USER",
  entityId: user.id,
  description: `User ${user.name} was added to the team.`,
  metadata: {
    targetUser: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    role: user.role,
    status: user.status,
  },
})

    await prisma.notification.create({
      data: {
        title: "New team member added",
        message: `${user.name} was added to the admin team.`,
        type: "ACTIVITY",
        priority: "NORMAL",
        entityType: "USER",
        entityId: user.id,
        actionUrl: `/admin/dashboard/users`,
      },
    })

    return NextResponse.json(
      {
        message: "User created successfully",
        user,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Failed to create user:", error)

    return NextResponse.json(
      { message: "Failed to create user" },
      { status: 500 }
    )
  }
}