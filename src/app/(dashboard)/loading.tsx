export default function DashboardLayoutLoading() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="h-9 w-56 animate-pulse rounded-md bg-muted" />
      <div className="h-64 animate-pulse rounded-lg border border-border bg-card" />
    </div>
  );
}
