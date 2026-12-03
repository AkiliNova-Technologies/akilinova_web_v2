import { NextRequest, NextResponse } from "next/server"
import { ActivityLogAction } from "@prisma/client"

import { prisma } from "@/lib/prisma"
import { getCurrentAdmin } from "@/lib/auth/get-current-admin"
import { requirePermission } from "@/lib/auth/require-permission"
import { createActivityLog } from "@/lib/activity-logs/create-activity-log"

export async function GET(request: NextRequest) {
  const permission = await requirePermission("clients.view")
  if (permission.response) return permission.response

  try {
    const { searchParams } = new URL(request.url)

    const search = searchParams.get("search") || ""
    const type = searchParams.get("type") || ""
    const status = searchParams.get("status") || ""

    const clients = await prisma.client.findMany({
      where: {
        AND: [
          search
            ? {
                OR: [
                  { name: { contains: search, mode: "insensitive" } },
                  { email: { contains: search, mode: "insensitive" } },
                  { phone: { contains: search, mode: "insensitive" } },
                  { companyName: { contains: search, mode: "insensitive" } },
                  {
                    contactPersonName: {
                      contains: search,
                      mode: "insensitive",
                    },
                  },
                ],
              }
            : {},
          type ? { type: type as unknown } : {},
          status ? { status: status as unknown } : {},
        ],
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
        _count: {
          select: {
            leads: true,
            messages: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return NextResponse.json({ clients })
  } catch (error) {
    console.error("[CRM_CLIENTS_GET]", error)

    return NextResponse.json(
      { message: "Failed to fetch clients" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const permission = await requirePermission("clients.create")
  if (permission.response) return permission.response

  try {
    const admin = await getCurrentAdmin()
    const body = await request.json()

    if (!body.name) {
      return NextResponse.json(
        { message: "Client name is required" },
        { status: 400 }
      )
    }

    const client = await prisma.client.create({
      data: {
        name: body.name,
        type: body.type || "INDIVIDUAL",
        status: body.status || "PROSPECT",

        email: body.email || null,
        phone: body.phone || null,
        website: body.website || null,
        industry: body.industry || null,

        companyName: body.companyName || null,
        taxId: body.taxId || null,
        address: body.address || null,
        city: body.city || null,
        country: body.country || "Uganda",

        contactPersonName: body.contactPersonName || null,
        contactPersonEmail: body.contactPersonEmail || null,
        contactPersonPhone: body.contactPersonPhone || null,
        contactPersonRole: body.contactPersonRole || null,

        notes: body.notes || null,
        ownerId: body.ownerId || null,
      },
    })

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.CREATED,
      module: "crm",
      entityType: "CLIENT",
      entityId: client.id,
      description: `Created CRM client ${client.name}.`,
      metadata: {
        email: client.email,
        phone: client.phone,
        type: client.type,
        status: client.status,
      },
    })

    return NextResponse.json(
      {
        message: "Client created successfully",
        client,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("[CRM_CLIENTS_POST]", error)

    return NextResponse.json(
      { message: "Failed to create client" },
      { status: 500 }
    )
  }
}