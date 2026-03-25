"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { TemplateForm } from "./template-form";
import { getTemplateById } from "@/lib/mock-db";
import type { WorkoutTemplate } from "@/types/workout";

export function TrainerTemplateEditClient({ templateId }: { templateId: string }) {
  const [template, setTemplate] = useState<WorkoutTemplate | null | undefined>(undefined);

  useEffect(() => {
    setTemplate(getTemplateById(templateId));
  }, [templateId]);

  if (template === undefined) return <div className="animate-pulse text-muted-foreground">Cargando…</div>;
  if (template === null) notFound();

  return (
    <div className="space-y-6">
      <DashboardPageHeader title="Editar plantilla" subtitle={template.planName} />
      <div className="flex gap-2">
        <Link href="/trainer/templates">
          <Button variant="outline">Volver a Mis plantillas</Button>
        </Link>
      </div>
      <TemplateForm template={template} context="trainer" />
    </div>
  );
}
