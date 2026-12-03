import { ActivityLogAction, Prisma } from "@prisma/client"

import { prisma } from "@/lib/prisma"

type CreateActivityLogInput = {
  userId?: string | null
  action: ActivityLogAction
  module: string
  entityType: string
  entityId?: string | null
  description?: string | null
  metadata?: Prisma.InputJsonValue
  ipAddress?: string | null
  userAgent?: string | null
}

export async function createActivityLog({
  userId,
  action,
  module: moduleName,
  entityType,
  entityId,
  description,
  metadata,
  ipAddress,
  userAgent,
}: CreateActivityLogInput) {
  return prisma.activityLog.create({
    data: {
      userId,
      action,
      module: moduleName,
      entityType,
      entityId,
      description,
      metadata,
      ipAddress,
      userAgent,
    },
  })
}