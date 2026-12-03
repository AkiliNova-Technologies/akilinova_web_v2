import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      name,
      email,
      phone,
      company,
      serviceInterest,
      budget,
      message,
    } = body

    if (!name || !message) {
      return NextResponse.json(
        { message: "Name and message are required" },
        { status: 400 },
      )
    }

    const lead = await prisma.lead.create({
      data: {
        name,
        email: email || null,
        phone: phone || null,
        company: company || null,
        serviceInterest: serviceInterest || null,
        budget: budget ? Number(budget) : null,
        estimatedValue: budget ? Number(budget) : null,
        message,
        source: "WEBSITE",
        status: "NEW",
        priority: "NORMAL",
      },
    })

    const crmMessage = await prisma.crmMessage.create({
      data: {
        subject: serviceInterest
          ? `Website inquiry: ${serviceInterest}`
          : "Website contact form inquiry",
        message,
        status: "UNREAD",
        direction: "INBOUND",
        senderName: name,
        senderEmail: email || null,
        senderPhone: phone || null,
        leadId: lead.id,
        metadata: {
          source: "public_contact_form",
          company: company || null,
          serviceInterest: serviceInterest || null,
          budget: budget || null,
        },
      },
    })

    return NextResponse.json(
      {
        message: "Contact message submitted successfully",
        lead,
        crmMessage,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[PUBLIC_CONTACT_POST]", error)

    return NextResponse.json(
      { message: "Failed to submit contact message" },
      { status: 500 },
    )
  }
}