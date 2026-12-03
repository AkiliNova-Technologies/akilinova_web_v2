import { NextRequest, NextResponse } from "next/server"
import { ActivityLogAction } from "@prisma/client"

import { prisma } from "@/lib/prisma"
import { getCurrentAdmin } from "@/lib/auth/get-current-admin"
import { requirePermission } from "@/lib/auth/require-permission"
import { createActivityLog } from "@/lib/activity-logs/create-activity-log"

type Params = {
  params: Promise<{
    id: string
  }>
}

export async function GET(_request: NextRequest, { params }: Params) {
  const permission = await requirePermission("clients.view")
  if (permission.response) return permission.response

  try {
    const { id } = await params

    const client = await prisma.client.findUnique({
      where: { id },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
        leads: {
          orderBy: {
            createdAt: "desc",
          },
        },
        messages: {
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    })

    if (!client) {
      return NextResponse.json(
        { message: "Client not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ client })
  } catch (error) {
    console.error("[CRM_CLIENT_GET]", error)

    return NextResponse.json(
      { message: "Failed to fetch client" },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const permission = await requirePermission("clients.update")
  if (permission.response) return permission.response

  try {
    const admin = await getCurrentAdmin()
    const { id } = await params
    const body = await request.json()

    const existingClient = await prisma.client.findUnique({
      where: { id },
    })

    if (!existingClient) {
      return NextResponse.json(
        { message: "Client not found" },
        { status: 404 }
      )
    }

    const client = await prisma.client.update({
      where: { id },
      data: {
        name: body.name,
        type: body.type,
        status: body.status,

        email: body.email,
        phone: body.phone,
        website: body.website,
        industry: body.industry,

        companyName: body.companyName,
        taxId: body.taxId,
        address: body.address,
        city: body.city,
        country: body.country,

        contactPersonName: body.contactPersonName,
        contactPersonEmail: body.contactPersonEmail,
        contactPersonPhone: body.contactPersonPhone,
        contactPersonRole: body.contactPersonRole,

        notes: body.notes,
        ownerId: body.ownerId,
      },
    })

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.UPDATED,
      module: "crm",
      entityType: "CLIENT",
      entityId: client.id,
      description: `Updated CRM client ${client.name}.`,
      metadata: {
        previousStatus: existingClient.status,
        currentStatus: client.status,
        type: client.type,
      },
    })

    return NextResponse.json({
      message: "Client updated successfully",
      client,
    })
  } catch (error) {
    console.error("[CRM_CLIENT_PATCH]", error)

    return NextResponse.json(
      { message: "Failed to update client" },
      { status: 500 }
    )
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const permission = await requirePermission("clients.delete")
  if (permission.response) return permission.response

  try {
    const admin = await getCurrentAdmin()
    const { id } = await params

    const client = await prisma.client.delete({
      where: { id },
    })

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.DELETED,
      module: "crm",
      entityType: "CLIENT",
      entityId: client.id,
      description: `Deleted CRM client ${client.name}.`,
      metadata: {
        email: client.email,
        phone: client.phone,
        type: client.type,
        status: client.status,
      },
    })

    return NextResponse.json({
      message: "Client deleted successfully",
      client,
    })
  } catch (error) {
    console.error("[CRM_CLIENT_DELETE]", error)

    return NextResponse.json(
      { message: "Failed to delete client" },
      { status: 500 }
    )
  }
}