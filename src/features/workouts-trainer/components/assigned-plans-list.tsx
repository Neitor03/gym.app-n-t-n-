"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getTemplateById } from "@/lib/mock-db";
import type { AssignedWorkoutPlan } from "@/types/workout";

export function AssignedPlansList({
  assigned,
  memberNames,
  basePath = "/dashboard/workouts/assigned",
}: {
  assigned: AssignedWorkoutPlan[];
  memberNames: Record<string, string>;
  basePath?: string;
}) {

  if (assigned.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
        No hay planes asignados. Asigna una plantilla a un miembro para empezar.
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {assigned.map((a) => {
        const tpl = getTemplateById(a.templateId);
        return (
          <li key={a.id}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 py-3">
                <CardTitle className="text-base">
                  {memberNames[a.memberId] ?? a.memberId}
                </CardTitle>
                <Link href={`${basePath}/${a.id}`}>
                  <Button variant="outline" size="sm">Ver / Editar</Button>
                </Link>
              </CardHeader>
              <CardContent className="py-0 pb-3 text-sm text-muted-foreground">
                <p>{a.plan.planName}</p>
                <p>
                  {tpl?.planName ?? "Plantilla"} · Asignado {new Date(a.assignedAt).toLocaleDateString("es-ES")}
                </p>
                <Badge variant={a.status === "active" ? "default" : "secondary"} className="mt-1">
                  {a.status === "active" ? "Activo" : a.status}
                </Badge>
              </CardContent>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
