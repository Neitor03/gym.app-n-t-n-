import Link from "next/link";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { TemplatesList } from "@/features/workouts-trainer/components/templates-list";

export default function WorkoutTemplatesPage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Plantillas de entrenamiento"
        subtitle="Crea y edita plantillas reutilizables para asignar a miembros"
      />
      <div className="flex justify-end">
        <Link href="/dashboard/workouts/templates/new">
          <Button>Nueva plantilla</Button>
        </Link>
      </div>
      <TemplatesList />
    </div>
  );
}
