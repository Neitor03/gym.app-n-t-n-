import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { DashboardCard } from "@/types/dashboard";

interface StatCardProps extends DashboardCard {
  className?: string;
}

const trendStyles = {
  up: "text-emerald-600 dark:text-emerald-400",
  down: "text-red-600 dark:text-red-400",
  neutral: "text-muted-foreground",
};

export function StatCard({
  title,
  value,
  subtitle,
  trend = "neutral",
  className,
}: StatCardProps) {
  return (
    <Card className={cn("transition-shadow hover:shadow-md", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        {trend && (
          <span
            className={cn("text-xs font-medium", trendStyles[trend])}
            aria-hidden
          >
            {trend === "up" && "↑"}
            {trend === "down" && "↓"}
          </span>
        )}
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold tracking-tight">{value}</p>
        {subtitle && (
          <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  );
}
