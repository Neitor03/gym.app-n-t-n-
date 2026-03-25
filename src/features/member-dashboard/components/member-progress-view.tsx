import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockMemberProgressDetail } from "../data/mock-member-data";
import { ProgressChart } from "./progress-chart";

const statusLabels: Record<string, string> = {
  on_track: "En camino",
  behind: "Por detrás",
  ahead: "Por delante",
};

export function MemberProgressView() {
  const progress = mockMemberProgressDetail;
  const statusLabel = statusLabels[progress.monthlyStatus] ?? progress.monthlyStatus;
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Objetivo actual</CardTitle>
          <CardDescription>Tu meta y progreso</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="font-medium text-foreground">{progress.goal}</p>
          <p className="text-lg text-foreground">
            {progress.current} {progress.unit}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Objetivo mensual: {progress.monthlyObjective}</span>
            <Badge variant={progress.monthlyStatus === "on_track" ? "default" : "secondary"}>{statusLabel}</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Evolución del peso</CardTitle>
          <CardDescription>Progreso en el tiempo</CardDescription>
        </CardHeader>
        <CardContent>
          <ProgressChart
            data={progress.recentMetrics}
            unit={progress.unit}
            title="Peso (kg)"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Registros recientes</CardTitle>
          <CardDescription>Métricas y notas</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {progress.recentMetrics.map((entry, i) => (
              <li key={i} className="rounded-md border border-border px-3 py-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{entry.date}</span>
                  <span className="font-medium text-foreground">{entry.value}</span>
                </div>
                {entry.note && <p className="mt-1 text-muted-foreground">{entry.note}</p>}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
