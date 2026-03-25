import { getMockSession } from "@/lib/auth-server";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { MemberWorkoutsClient } from "@/features/member-dashboard/components/member-workouts-client";
import { TrainerWorkoutsOverview } from "@/features/workouts-trainer/components/trainer-workouts-overview";

export default function WorkoutsPage() {
  const session = getMockSession();
  const isMember = session?.user.role === "member";
  const isTrainerOrAdmin = session?.user.role === "trainer" || session?.user.role === "admin";
  const memberId = session?.user?.id ?? "";

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title={isMember ? "Mi plan" : "Entrenamientos"}
        subtitle={
          isMember
            ? "Tu plan de entrenamiento y sesiones"
            : "Plantillas y planes asignados a miembros"
        }
      />
      {isMember && memberId && <MemberWorkoutsClient memberId={memberId} />}
      {isTrainerOrAdmin && <TrainerWorkoutsOverview />}
      {!isMember && !isTrainerOrAdmin && (
        <EmptyState
          title="Planes de entrenamiento"
          description="Aquí se mostrarán los planes asignados. Aún no hay datos."
        />
      )}
    </div>
  );
}
