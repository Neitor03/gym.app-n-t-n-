import { getMockSession } from "@/lib/auth-server";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { MemberClassesView } from "@/features/member-dashboard/components/member-classes-view";

export default function ClassesPage() {
  const session = getMockSession();
  const isMember = session?.user.role === "member";

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Clases"
        subtitle={isMember ? "Tus reservas y horarios" : "Horarios y reservas de clases"}
      />
      {isMember ? <MemberClassesView /> : (
        <EmptyState
          title="Clases"
          description="Aquí se mostrarán las clases disponibles. Aún no hay datos."
        />
      )}
    </div>
  );
}
