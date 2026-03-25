"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getTemplates, getAssignedPlans } from "@/lib/mock-db";

export function TrainerWorkoutsOverview() {
  const [templates, setTemplates] = useState<ReturnType<typeof getTemplates>>([]);
  const [assigned, setAssigned] = useState<ReturnType<typeof getAssignedPlans>>([]);

  useEffect(() => {
    setTemplates(getTemplates());
    setAssigned(getAssignedPlans());
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Plantillas de entrenamiento</CardTitle>
            <CardDescription>Planes reutilizables para asignar a miembros</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">
              {templates.length} plantilla{templates.length !== 1 ? "s" : ""} disponible{templates.length !== 1 ? "s" : ""}
            </p>
            <div className="flex gap-2">
              <Link href="/dashboard/workouts/templates">
                <Button variant="outline" size="sm">Ver plantillas</Button>
              </Link>
              <Link href="/dashboard/workouts/templates/new">
                <Button size="sm">Nueva plantilla</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Planes asignados</CardTitle>
            <CardDescription>Planes asignados a miembros (editables por miembro)</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">
              {assigned.length} plan{assigned.length !== 1 ? "es" : ""} asignado{assigned.length !== 1 ? "s" : ""}
            </p>
            <div className="flex gap-2">
              <Link href="/dashboard/workouts/assigned">
                <Button variant="outline" size="sm">Ver asignados</Button>
              </Link>
              <Link href="/dashboard/workouts/assign">
                <Button size="sm">Asignar a miembro</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
