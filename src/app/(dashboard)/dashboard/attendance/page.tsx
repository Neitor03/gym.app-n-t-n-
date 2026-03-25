import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function AttendancePage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Asistencia"
        subtitle="Control de entradas y check-ins"
      />
      <EmptyState
        title="Registro de asistencia"
        description="Aquí se mostrará el historial de asistencia. Aún no hay datos."
      />
    </div>
  );
}
