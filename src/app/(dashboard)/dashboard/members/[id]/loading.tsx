import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";

export default function MemberProfileLoading() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader title="Cargando…" subtitle="" />
      <div className="h-48 animate-pulse rounded-lg border border-border bg-card" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-32 animate-pulse rounded-lg border border-border bg-card" />
        <div className="h-32 animate-pulse rounded-lg border border-border bg-card" />
      </div>
    </div>
  );
}
