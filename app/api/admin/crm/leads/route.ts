import { NextRequest, NextResponse } from "next/server"
import { ActivityLogAction } from "@prisma/client"

import { prisma } from "@/lib/prisma"
import { getCurrentAdmin } from "@/lib/auth/get-current-admin"
import { requirePermission } from "@/lib/auth/require-permission"
import { createActivityLog } from "@/lib/activity-logs/create-activity-log"

export async function GET(request: NextRequest) {
  const permission = await requirePermission("leads.view")
  if (permission.response) return permission.response

  try {
    const { searchParams } = new URL(request.url)

    const search = searchParams.get("search") || ""
    const status = searchParams.get("status") || ""
    const priority = searchParams.get("priority") || ""
    const source = searchParams.get("source") || ""

    const leads = await prisma.lead.findMany({
      where: {
        AND: [
          search
            ? {
                OR: [
                  { name: { contains: search, mode: "insensitive" } },
                  { email: { contains: search, mode: "insensitive" } },
                  { phone: { contains: search, mode: "insensitive" } },
                  { company: { contains: search, mode: "insensitive" } },
                  { serviceInterest: { contains: search, mode: "insensitive" } },
                ],
              }
            : {},
          status ? { status: status as unknown } : {},
          priority ? { priority: priority as unknown } : {},
          source ? { source: source as unknown } : {},
        ],
      },
      include: {
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
        client: {
          select: {
            id: true,
            name: true,
            type: true,
            status: true,
          },
        },
        _count: {
          select: {
            messages: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return NextResponse.json({ leads })
  } catch (error) {
    console.error("[CRM_LEADS_GET]", error)

    return NextResponse.json(
      { message: "Failed to fetch leads" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const permission = await requirePermission("leads.create")
  if (permission.response) return permission.response

  try {
    const admin = await getCurrentAdmin()
    const body = await request.json()

    if (!body.name) {
      return NextResponse.json(
        { message: "Lead name is required" },
        { status: 400 }
      )
    }

    const lead = await prisma.lead.create({
      data: {
        name: body.name,
        email: body.email || null,
        phone: body.phone || null,
        company: body.company || null,
        jobTitle: body.jobTitle || null,
        source: body.source || "WEBSITE",
        status: body.status || "NEW",
        priority: body.priority || "NORMAL",
        serviceInterest: body.serviceInterest || null,
        budget: body.budget ?? null,
        estimatedValue: body.estimatedValue ?? null,
        probability: body.probability ?? 0,
        message: body.message || null,
        notes: body.notes || null,
        followUpAt: body.followUpAt ? new Date(body.followUpAt) : null,
        assignedToId: body.assignedToId || null,
        clientId: body.clientId || null,
      },
    })

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.CREATED,
      module: "crm",
      entityType: "LEAD",
      entityId: lead.id,
      description: `Created CRM lead ${lead.name}.`,
      metadata: {
        email: lead.email,
        phone: lead.phone,
        company: lead.company,
        status: lead.status,
        priority: lead.priority,
        source: lead.source,
      },
    })

    return NextResponse.json(
      {
        message: "Lead created successfully",
        lead,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("[CRM_LEADS_POST]", error)

    return NextResponse.json(
      { message: "Failed to create lead" },
      { status: 500 }
    )
  }
}