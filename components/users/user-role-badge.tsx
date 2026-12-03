import { UserRole } from "@prisma/client"
import { Badge } from "@/components/ui/badge"

export function UserRoleBadge({ role }: { role: UserRole }) {
  const label = role.replace("_", " ").toLowerCase()

  return (
    <Badge variant={role === "SUPER_ADMIN" ? "default" : "outline"}>
      {label}
    </Badge>
  )
}