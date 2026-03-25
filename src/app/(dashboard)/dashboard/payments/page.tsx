import { getMockSession } from "@/lib/auth-server";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { MemberPaymentsView } from "@/features/member-dashboard/components/member-payments-view";

export default function PaymentsPage() {
  const session = getMockSession();
  const isMember = session?.user.role === "member";

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Pagos"
        subtitle={isMember ? "Tu historial y próximos pagos" : "Historial y estado de pagos"}
      />
      {isMember ? <MemberPaymentsView /> : (
        <EmptyState
          title="Pagos"
          description="Aquí se mostrará el historial de pagos. Aún no hay datos."
        />
      )}
    </div>
  );
}
