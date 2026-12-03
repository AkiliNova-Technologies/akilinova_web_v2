import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"

interface RouteParams {
  params: Promise<{
    id: string
  }>
}

export async function PATCH(req: Request, { params }: RouteParams) {
  try {
    const { id } = await params
    const body = await req.json()

    const notification = await prisma.notification.update({
      where: { id },
      data: {
        read: body.read,
        archived: body.archived,
      },
    })

    return NextResponse.json({ notification })
  } catch (error) {
    console.error("UPDATE_NOTIFICATION_ERROR", error)

    return NextResponse.json(
      { message: "Failed to update notification" },
      { status: 500 }
    )
  }
}

export async function DELETE(_req: Request, { params }: RouteParams) {
  try {
    const { id } = await params

    await prisma.notification.delete({
      where: { id },
    })

    return NextResponse.json({
      message: "Notification deleted successfully",
    })
  } catch (error) {
    console.error("DELETE_NOTIFICATION_ERROR", error)

    return NextResponse.json(
      { message: "Failed to delete notification" },
      { status: 500 }
    )
  }
}