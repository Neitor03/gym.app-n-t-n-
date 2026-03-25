import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";

export default function NewMemberLoading() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader title="Nuevo miembro" subtitle="Alta de un nuevo miembro" />
      <div className="h-96 animate-pulse rounded-lg border border-border bg-card" />
    </div>
  );
}
