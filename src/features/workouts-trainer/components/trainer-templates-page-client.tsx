"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { TrainerTemplatesList } from "./trainer-templates-list";
import { getTemplates } from "@/lib/mock-db";
import type { WorkoutTemplate } from "@/types/workout";

export function TrainerTemplatesPageClient() {
  const [templates, setTemplates] = useState<WorkoutTemplate[]>([]);

  useEffect(() => {
    setTemplates(getTemplates());
  }, []);

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Mis plantillas"
        subtitle="Plantillas de entrenamiento para asignar a alumnos"
      />
      <div className="flex justify-end">
        <Link href="/trainer/templates/new">
          <Button>Nueva plantilla</Button>
        </Link>
      </div>
      <TrainerTemplatesList templates={templates} />
    </div>
  );
}
