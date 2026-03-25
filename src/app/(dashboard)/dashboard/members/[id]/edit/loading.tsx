import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";

export default function MemberEditLoading() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader title="Editar miembro" subtitle="Cargando…" />
      <div className="h-96 animate-pulse rounded-lg border border-border bg-card" />
    </div>
  );
}
