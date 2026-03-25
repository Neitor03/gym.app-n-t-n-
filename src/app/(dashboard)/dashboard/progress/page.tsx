import { getMockSession } from "@/lib/auth-server";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { MemberProgressView } from "@/features/member-dashboard/components/member-progress-view";

export default function ProgressPage() {
  const session = getMockSession();
  const isMember = session?.user.role === "member";

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Progreso"
        subtitle={isMember ? "Tu evolución y métricas" : "Seguimiento de objetivos y métricas"}
      />
      {isMember ? <MemberProgressView /> : (
        <EmptyState
          title="Progreso"
          description="Aquí se mostrará tu evolución y métricas. Aún no hay datos."
        />
      )}
    </div>
  );
}
