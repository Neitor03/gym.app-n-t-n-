"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AssignTemplateForm } from "./assign-template-form";
import { getTemplates } from "@/lib/mock-db";
import type { WorkoutTemplate } from "@/types/workout";

type MemberOption = { id: string; label: string };

export function DashboardAssignPageClient({ members }: { members: MemberOption[] }) {
  const [templates, setTemplates] = useState<WorkoutTemplate[]>([]);

  useEffect(() => {
    setTemplates(getTemplates());
  }, []);

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Asignar plantilla a miembro"
        subtitle="Elige miembro y plantilla. Se creará una copia editable para ese miembro."
      />
      <div className="flex gap-2">
        <Link href="/dashboard/workouts">
          <Button variant="outline">Volver a entrenamientos</Button>
        </Link>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Asignación</CardTitle>
          <CardDescription>La plantilla se copiará al miembro; podrás personalizarla después.</CardDescription>
        </CardHeader>
        <CardContent>
          <AssignTemplateForm members={members} templates={templates} />
        </CardContent>
      </Card>
    </div>
  );
}
