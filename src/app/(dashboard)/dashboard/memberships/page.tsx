import { getMockSession } from "@/lib/auth-server";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { MemberMembershipsView } from "@/features/member-dashboard/components/member-memberships-view";

export default function MembershipsPage() {
  const session = getMockSession();
  const isMember = session?.user.role === "member";

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title={isMember ? "Membresía" : "Membresías"}
        subtitle={isMember ? "Tu plan y vigencia" : "Planes y estado de membresías"}
      />
      {isMember ? <MemberMembershipsView /> : (
        <EmptyState
          title="Membresías"
          description="Aquí se mostrarán los planes activos. Aún no hay datos."
        />
      )}
    </div>
  );
}
