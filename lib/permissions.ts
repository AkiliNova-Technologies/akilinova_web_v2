import { UserRole } from "@prisma/client";

export const rolePermissionMap: Record<UserRole, string[]> = {
  SUPER_ADMIN: ["*"],

  ADMIN: [
    "dashboard.view",
    "users.view",
    "users.update",
    "team.view",
    "calendar.view",
    "calendar.create",
    "calendar.update",
    "notifications.view",
    "cms.view",
    "cms.create",
    "cms.update",
    "settings.view",
    "settings.update",
    "settings.manage",
    "media.view",
    "media.create",
    "media.update",
    "media.delete",
  ],

  EDITOR: [
    "dashboard.view",
    "cms.view",
    "cms.create",
    "cms.update",
    "calendar.view",
    "notifications.view",
    "settings.view",
    "media.view",
    "media.create",
    "media.update",
  ],

  MEMBER: ["dashboard.view", "calendar.view", "notifications.view"],
};

export function hasPermission(role: UserRole | undefined, permission: string) {
  if (!role) return false;

  const permissions = rolePermissionMap[role] || [];

  if (permissions.includes("*")) return true;

  if (permissions.includes(permission)) return true;

  const [module] = permission.split(".");

  if (permissions.includes(`${moduleName}.manage`)) return true;

  return false;
}
