"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { duplicateTemplate } from "@/lib/mock-db";
import type { WorkoutTemplate } from "@/types/workout";

interface TrainerTemplatesListProps {
  templates: WorkoutTemplate[];
}

export function TrainerTemplatesList({ templates }: TrainerTemplatesListProps) {
  const router = useRouter();

  if (templates.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
        No tienes plantillas. Crea una para definir planes reutilizables.
      </div>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {templates.map((t) => (
        <li key={t.id}>
          <Card className="flex h-full flex-col">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 py-3">
              <CardTitle className="text-base">{t.planName}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-3 py-0 pb-4">
              <p className="text-sm text-muted-foreground line-clamp-2">{t.goal || "—"}</p>
              <p className="text-xs text-muted-foreground">
                {t.trainingDaysPerWeek} días/semana · {t.week.length} bloques
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                <Link href={`/trainer/templates/${t.id}/edit`}>
                  <Button variant="default" size="sm">Editar</Button>
                </Link>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const copy = duplicateTemplate(t.id);
                    if (copy) router.push(`/trainer/templates/${copy.id}/edit`);
                  }}
                >
                  Duplicar
                </Button>
                <Link href={`/trainer/templates/${t.id}/assign`}>
                  <Button variant="ghost" size="sm">Asignar</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
