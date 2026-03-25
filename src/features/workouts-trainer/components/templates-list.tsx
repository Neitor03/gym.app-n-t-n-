"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getTemplates, duplicateTemplate } from "@/lib/mock-db";
import type { WorkoutTemplate } from "@/types/workout";

export function TemplatesList() {
  const [templates, setTemplates] = useState<WorkoutTemplate[]>([]);
  const router = useRouter();

  useEffect(() => {
    setTemplates(getTemplates());
  }, []);

  if (templates.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
        No hay plantillas. Crea una para poder asignarla a miembros.
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {templates.map((t) => (
        <li key={t.id}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 py-3">
              <CardTitle className="text-base">{t.planName}</CardTitle>
              <div className="flex gap-2">
                <Link href={`/dashboard/workouts/templates/${t.id}/edit`}>
                  <Button variant="outline" size="sm">Editar</Button>
                </Link>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    const copy = duplicateTemplate(t.id);
                    if (copy) router.push(`/dashboard/workouts/templates/${copy.id}/edit`);
                  }}
                >
                  Duplicar
                </Button>
              </div>
            </CardHeader>
            <CardContent className="py-0 pb-3 text-sm text-muted-foreground">
              <p>{t.goal}</p>
              <p>{t.trainingDaysPerWeek} días/semana · {t.week.length} bloques</p>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}

