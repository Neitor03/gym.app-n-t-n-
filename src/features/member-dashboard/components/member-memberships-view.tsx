import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockMemberMembershipDetail } from "../data/mock-member-data";

const planTypeLabels: Record<string, string> = {
  "1month": "1 mes",
  "3months": "3 meses",
  "6months": "6 meses",
  yearly: "Anual",
};

const attendanceLabels: Record<string, string> = {
  "2xweek": "2 veces por semana",
  "3xweek": "3 veces por semana",
  unlimited: "Pase libre / ilimitado",
};

const MONTH_ABBR: Record<string, number> = {
  Ene: 0, Feb: 1, Mar: 2, Abr: 3, May: 4, Jun: 5,
  Jul: 6, Ago: 7, Sep: 8, Oct: 9, Nov: 10, Dic: 11,
};

function parseSpanishDate(str: string): Date | null {
  const parts = str.trim().split(/\s+/);
  if (parts.length !== 3) return null;
  const day = parseInt(parts[0], 10);
  const month = MONTH_ABBR[parts[1]];
  const year = parseInt(parts[2], 10);
  if (isNaN(day) || month == null || isNaN(year)) return null;
  const d = new Date(year, month, day);
  return isNaN(d.getTime()) ? null : d;
}

function getRemainingDays(validUntil: string): number | null {
  const end = parseSpanishDate(validUntil);
  if (!end) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);
  const diff = Math.ceil((end.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));
  return diff;
}

export function MemberMembershipsView() {
  const membership = mockMemberMembershipDetail;
  const planTypeLabel = planTypeLabels[membership.planType] ?? membership.planType;
  const attendanceLabel = attendanceLabels[membership.attendance] ?? membership.attendance;
  const remainingDays = getRemainingDays(membership.validUntil);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Mi membresía</CardTitle>
          <CardDescription>Detalles de tu plan actual</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div>
            <p className="font-medium text-foreground">{membership.planName}</p>
            <p className="text-muted-foreground">
              Duración: {planTypeLabel} · Asistencia: {attendanceLabel}
            </p>
          </div>
          <Badge variant={membership.status === "active" ? "default" : "secondary"}>
            {membership.status === "active" ? "Activa" : membership.status === "expired" ? "Expirada" : "Pendiente"}
          </Badge>
          {remainingDays !== null && membership.status === "active" && (
            <p className="font-semibold text-foreground">
              {remainingDays <= 0 ? "Hoy finaliza" : remainingDays === 1 ? "Queda 1 día" : `Quedan ${remainingDays} días`}
            </p>
          )}
          <div className="grid gap-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fecha de inicio</span>
              <span className="font-medium text-foreground">{membership.startDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Válida hasta</span>
              <span className="font-medium text-foreground">{membership.validUntil}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
