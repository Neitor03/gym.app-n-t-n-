import { Badge } from "@/components/ui/badge";
import type { MembershipStatus } from "@/types/member";

const statusConfig: Record<
  MembershipStatus,
  { label: string; variant: "success" | "warning" | "destructive" | "secondary" | "muted" }
> = {
  active: { label: "Activa", variant: "success" },
  expired: { label: "Expirada", variant: "destructive" },
  pending: { label: "Pendiente", variant: "warning" },
  cancelled: { label: "Cancelada", variant: "muted" },
};

interface MembershipStatusBadgeProps {
  status: MembershipStatus;
  className?: string;
}

export function MembershipStatusBadge({ status, className }: MembershipStatusBadgeProps) {
  const config = statusConfig[status];
  if (!config) return null;
  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  );
}
