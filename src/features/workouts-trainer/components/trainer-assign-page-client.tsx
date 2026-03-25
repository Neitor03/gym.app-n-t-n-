"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AssignSingleTemplateForm } from "./assign-single-template-form";
import { getTemplateById } from "@/lib/mock-db";
import type { WorkoutTemplate } from "@/types/workout";

type MemberOption = { id: string; label: string };

export function TrainerAssignPageClient({
  templateId,
  members,
  trainerId,
}: {
  templateId: string;
  members: MemberOption[];
  trainerId: string;
}) {
  const [template, setTemplate] = useState<WorkoutTemplate | null | undefined>(undefined);

  useEffect(() => {
    setTemplate(getTemplateById(templateId));
  }, [templateId]);

  if (template === undefined) return <div className="animate-pulse text-muted-foreground">Cargando…</div>;
  if (template === null) notFound();

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Asignar plantilla"
        subtitle="Elige el alumno y confirma. Se creará una copia del plan para ese alumno."
      />
      <div className="flex gap-2">
        <Link href="/trainer/templates">
          <Button variant="outline">Volver a Mis plantillas</Button>
        </Link>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Asignar &quot;{template.planName}&quot;</CardTitle>
          <CardDescription>
            La plantilla se copiará al alumno; podrás personalizarla después en Planes asignados.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AssignSingleTemplateForm template={template} members={members} trainerId={trainerId} />
        </CardContent>
      </Card>
    </div>
  );
}
