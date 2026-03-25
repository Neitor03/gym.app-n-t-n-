import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AttendanceSummary } from "@/types/member";

function formatDate(value: string | undefined): string {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}

interface AttendanceSummarySectionProps {
  data: AttendanceSummary;
}

export function AttendanceSummarySection({ data }: AttendanceSummarySectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Asistencia</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Total check-ins
          </p>
          <p className="text-2xl font-semibold">{data.totalCheckIns}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Este mes
          </p>
          <p className="text-2xl font-semibold">{data.thisMonth}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Última visita
          </p>
          <p className="text-lg font-medium">{formatDate(data.lastCheckIn)}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Racha actual
          </p>
          <p className="text-2xl font-semibold">{data.streakDays} días</p>
        </div>
      </CardContent>
    </Card>
  );
}
