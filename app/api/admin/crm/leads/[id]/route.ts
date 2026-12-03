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
  const permission = await requirePermission("leads.view")
  if (permission.response) return permission.response

  try {
    const { id } = await params

    const lead = await prisma.lead.findUnique({
      where: { id },
      include: {
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
        client: true,
        messages: {
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    })

    if (!lead) {
      return NextResponse.json(
        { message: "Lead not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ lead })
  } catch (error) {
    console.error("[CRM_LEAD_GET]", error)

    return NextResponse.json(
      { message: "Failed to fetch lead" },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const permission = await requirePermission("leads.update")
  if (permission.response) return permission.response

  try {
    const admin = await getCurrentAdmin()
    const { id } = await params
    const body = await request.json()

    const existingLead = await prisma.lead.findUnique({
      where: { id },
    })

    if (!existingLead) {
      return NextResponse.json(
        { message: "Lead not found" },
        { status: 404 }
      )
    }

    const lead = await prisma.lead.update({
      where: { id },
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        company: body.company,
        jobTitle: body.jobTitle,
        source: body.source,
        status: body.status,
        priority: body.priority,
        serviceInterest: body.serviceInterest,
        budget: body.budget,
        estimatedValue: body.estimatedValue,
        probability: body.probability,
        message: body.message,
        notes: body.notes,
        followUpAt: body.followUpAt ? new Date(body.followUpAt) : null,
        convertedAt:
          body.status === "WON" && !existingLead.convertedAt
            ? new Date()
            : existingLead.convertedAt,
        lostReason: body.lostReason,
        assignedToId: body.assignedToId,
        clientId: body.clientId,
      },
    })

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.UPDATED,
      module: "crm",
      entityType: "LEAD",
      entityId: lead.id,
      description: `Updated CRM lead ${lead.name}.`,
      metadata: {
        previousStatus: existingLead.status,
        currentStatus: lead.status,
        priority: lead.priority,
        estimatedValue: lead.estimatedValue,
      },
    })

    return NextResponse.json({
      message: "Lead updated successfully",
      lead,
    })
  } catch (error) {
    console.error("[CRM_LEAD_PATCH]", error)

    return NextResponse.json(
      { message: "Failed to update lead" },
      { status: 500 }
    )
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const permission = await requirePermission("leads.delete")
  if (permission.response) return permission.response

  try {
    const admin = await getCurrentAdmin()
    const { id } = await params

    const lead = await prisma.lead.delete({
      where: { id },
    })

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.DELETED,
      module: "crm",
      entityType: "LEAD",
      entityId: lead.id,
      description: `Deleted CRM lead ${lead.name}.`,
      metadata: {
        email: lead.email,
        phone: lead.phone,
        company: lead.company,
        status: lead.status,
      },
    })

    return NextResponse.json({
      message: "Lead deleted successfully",
      lead,
    })
  } catch (error) {
    console.error("[CRM_LEAD_DELETE]", error)

    return NextResponse.json(
      { message: "Failed to delete lead" },
      { status: 500 }
    )
  }
}