import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";

export default function MembersLoading() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Miembros"
        subtitle="Gestiona los miembros del gimnasio"
      />
      <div className="h-10 w-full max-w-md animate-pulse rounded-md bg-muted" />
      <div className="h-64 animate-pulse rounded-lg border border-border bg-card" />
    </div>
  );
}
