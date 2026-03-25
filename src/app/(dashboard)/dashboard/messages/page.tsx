import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function MessagesPage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Mensajes"
        subtitle="Comunicación con el gimnasio"
      />
      <EmptyState
        title="Mensajes"
        description="Aquí aparecerán tus mensajes. Aún no hay conversaciones."
      />
    </div>
  );
}
