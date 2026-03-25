import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/user";

const roleLabels: Record<UserRole, string> = {
  admin: "Admin",
  secretary: "Secretaría",
  trainer: "Entrenador",
  member: "Miembro",
};

const roleStyles: Record<UserRole, string> = {
  admin: "bg-primary/10 text-primary border-primary/20",
  secretary: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20",
  trainer: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20",
  member: "bg-muted text-muted-foreground border-border",
};

interface RoleBadgeProps {
  role: UserRole | undefined | null;
  className?: string;
}

export function RoleBadge({ role, className }: RoleBadgeProps) {
  if (role == null || !(role in roleLabels)) {
    return null;
  }
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        roleStyles[role],
        className
      )}
      role="status"
      aria-label={`Rol: ${roleLabels[role]}`}
    >
      {roleLabels[role]}
    </span>
  );
}
