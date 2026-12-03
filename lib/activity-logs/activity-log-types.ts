import { ActivityLogAction } from "@prisma/client"

export const activityLogLabels: Record<ActivityLogAction, string> = {
  CREATED: "Created",
  UPDATED: "Updated",
  DELETED: "Deleted",
  LOGIN: "Logged in",
  LOGOUT: "Logged out",
  INVITED: "Invited",
  SUSPENDED: "Suspended",
  ACTIVATED: "Activated",
  ROLE_CHANGED: "Role changed",
  STATUS_CHANGED: "Status changed"
}