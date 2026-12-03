import { UserStatus } from "@prisma/client"
import { Badge } from "@/components/ui/badge"

export function UserStatusBadge({ status }: { status: UserStatus }) {
  const variant =
    status === "ACTIVE"
      ? "default"
      : status === "SUSPENDED"
        ? "destructive"
        : "secondary"

  return <Badge variant={variant}>{status.toLowerCase()}</Badge>
}