import { NextRequest, NextResponse } from "next/server";
import { ActivityLogAction } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";
import { requirePermission } from "@/lib/auth/require-permission";
import { createActivityLog } from "@/lib/activity-logs/create-activity-log";
import { syncGmailMessages } from "@/lib/api/gmail-sync";

export async function GET(request: NextRequest) {
  const permission = await requirePermission("crm-messages.view")
  if (permission.response) return permission.response

  try {
    const admin = await getCurrentAdmin()
    
    if (admin?.id) {
      syncGmailMessages(admin.id).catch((syncError) => {
        console.error("[GMAIL_SYNC_BACKGROUND_WARNING]", syncError)
      })
    }

    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search") || ""
    const status = searchParams.get("status") || ""
    const direction = searchParams.get("direction") || ""
    const leadId = searchParams.get("leadId") || ""
    const clientId = searchParams.get("clientId") || ""

    
    const messages = await prisma.crmMessage.findMany({
      where: {
        AND: [
          search ? {
            OR: [
              { subject: { contains: search, mode: "insensitive" } },
              { message: { contains: search, mode: "insensitive" } },
              { senderName: { contains: search, mode: "insensitive" } },
              { senderEmail: { contains: search, mode: "insensitive" } },
              { senderPhone: { contains: search, mode: "insensitive" } },
            ],
          } : {},
          status ? { status: status as unknown } : {},
          direction ? { direction: direction as unknown } : {},
          leadId ? { leadId } : {},
          clientId ? { clientId } : {},
        ],
      },
      include: {
        lead: { select: { id: true, name: true, email: true, company: true, status: true } },
        client: { select: { id: true, name: true, email: true, type: true, status: true } },
        assignedTo: { select: { id: true, name: true, email: true, avatar: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    })

    // Map through the retrieved items and safely truncate the text string before serving the network payload
    const optimizedMessages = messages.map((msg) => ({
      ...msg,
      // Create a small preview text snippet. If the message is long, chop it down safely.
      message: msg.message && msg.message.length > 180 
        ? `${msg.message.substring(0, 180)}...` 
        : msg.message || "Empty message body."
    }))

    return NextResponse.json({ messages: optimizedMessages })
  } catch (error) {
    console.error("[CRM_MESSAGES_GET]", error)
    return NextResponse.json({ message: "Failed to fetch CRM messages" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const permission = await requirePermission("crm-messages.create");
  if (permission.response) return permission.response;

  try {
    const admin = await getCurrentAdmin();
    const body = await request.json();

    if (!body.message) {
      return NextResponse.json(
        { message: "Message is required" },
        { status: 400 },
      );
    }

    const crmMessage = await prisma.crmMessage.create({
      data: {
        subject: body.subject || null,
        message: body.message,

        status: body.status || "UNREAD",
        direction: body.direction || "INBOUND",

        senderName: body.senderName || null,
        senderEmail: body.senderEmail || null,
        senderPhone: body.senderPhone || null,

        leadId: body.leadId || null,
        clientId: body.clientId || null,
        assignedToId: body.assignedToId || null,

        metadata: body.metadata || undefined,
      },
    });

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.CREATED,
      module: "crm",
      entityType: "CRM_MESSAGE",
      entityId: crmMessage.id,
      description: `Created CRM message${
        crmMessage.subject ? `: ${crmMessage.subject}` : "."
      }`,
      metadata: {
        status: crmMessage.status,
        direction: crmMessage.direction,
        leadId: crmMessage.leadId,
        clientId: crmMessage.clientId,
      },
    });

    return NextResponse.json(
      {
        message: "CRM message created successfully",
        crmMessage,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[CRM_MESSAGES_POST]", error);

    return NextResponse.json(
      { message: "Failed to create CRM message" },
      { status: 500 },
    );
  }
}
