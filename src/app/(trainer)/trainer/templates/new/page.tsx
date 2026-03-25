import Link from "next/link";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { TemplateForm } from "@/features/workouts-trainer/components/template-form";

export default function NewTrainerTemplatePage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Nueva plantilla"
        subtitle="Crea una plantilla reutilizable para asignar a alumnos"
      />
      <div className="flex gap-2">
        <Link href="/trainer/templates">
          <Button variant="outline">Volver a Mis plantillas</Button>
        </Link>
      </div>
      <TemplateForm context="trainer" />
    </div>
  );
}
