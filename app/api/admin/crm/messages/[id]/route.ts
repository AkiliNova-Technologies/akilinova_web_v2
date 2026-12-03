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
  const permission = await requirePermission("crm-messages.view")
  if (permission.response) return permission.response

  try {
    const { id } = await params

    // This route retrieves the complete text body payload safely on-demand
    const crmMessage = await prisma.crmMessage.findUnique({
      where: { id },
      include: {
        lead: true,
        client: true,
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
      },
    })

    if (!crmMessage) {
      return NextResponse.json(
        { message: "CRM message not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ crmMessage })
  } catch (error) {
    console.error("[CRM_MESSAGE_GET]", error)
    return NextResponse.json(
      { message: "Failed to fetch CRM message" },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const permission = await requirePermission("crm-messages.update")
  if (permission.response) return permission.response

  try {
    const admin = await getCurrentAdmin()
    const { id } = await params
    const body = await request.json()

    const existingMessage = await prisma.crmMessage.findUnique({
      where: { id },
    })

    if (!existingMessage) {
      return NextResponse.json(
        { message: "CRM message not found" },
        { status: 404 }
      )
    }

    const crmMessage = await prisma.crmMessage.update({
      where: { id },
      data: {
        // Fallback to undefined instead of null so missing keys aren&apos;t wiped out
        subject: body.subject !== undefined ? body.subject : undefined,
        message: body.message !== undefined ? body.message : undefined,
        status: body.status !== undefined ? body.status : undefined,
        direction: body.direction !== undefined ? body.direction : undefined,
        senderName: body.senderName !== undefined ? body.senderName : undefined,
        senderEmail: body.senderEmail !== undefined ? body.senderEmail : undefined,
        senderPhone: body.senderPhone !== undefined ? body.senderPhone : undefined,
        leadId: body.leadId !== undefined ? body.leadId : undefined,
        clientId: body.clientId !== undefined ? body.clientId : undefined,
        assignedToId: body.assignedToId !== undefined ? body.assignedToId : undefined,

        repliedAt:
          body.status === "REPLIED" && !existingMessage.repliedAt
            ? new Date()
            : existingMessage.repliedAt,

        archivedAt:
          body.status === "ARCHIVED" && !existingMessage.archivedAt
            ? new Date()
            : existingMessage.archivedAt,

        metadata: body.metadata !== undefined ? body.metadata : undefined,
      },
    })

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.UPDATED,
      module: "crm",
      entityType: "CRM_MESSAGE",
      entityId: crmMessage.id,
      description: `Updated CRM message${
        crmMessage.subject ? `: ${crmMessage.subject}` : "."
      }`,
      metadata: {
        previousStatus: existingMessage.status,
        currentStatus: crmMessage.status,
        direction: crmMessage.direction,
      },
    })

    return NextResponse.json({
      message: "CRM message updated successfully",
      crmMessage,
    })
  } catch (error) {
    console.error("[CRM_MESSAGE_PATCH]", error)
    return NextResponse.json(
      { message: "Failed to update CRM message" },
      { status: 500 }
    )
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const permission = await requirePermission("crm-messages.delete")
  if (permission.response) return permission.response

  try {
    const admin = await getCurrentAdmin()
    const { id } = await params

    const crmMessage = await prisma.crmMessage.delete({
      where: { id },
    })

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.DELETED,
      module: "crm",
      entityType: "CRM_MESSAGE",
      entityId: crmMessage.id,
      description: `Deleted CRM message${
        crmMessage.subject ? `: ${crmMessage.subject}` : "."
      }`,
      metadata: {
        status: crmMessage.status,
        direction: crmMessage.direction,
        leadId: crmMessage.leadId,
        clientId: crmMessage.clientId,
      },
    })

    return NextResponse.json({
      message: "CRM message deleted successfully",
      crmMessage,
    })
  } catch (error) {
    console.error("[CRM_MESSAGE_DELETE]", error)
    return NextResponse.json(
      { message: "Failed to delete CRM message" },
      { status: 500 }
    )
  }
}