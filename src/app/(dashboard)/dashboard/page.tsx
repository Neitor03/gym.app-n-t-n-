import { getMockSession } from "@/lib/auth-server";
import { dashboardCardsByRole } from "@/config/dashboard-cards";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { StatCard } from "@/components/shared/stat-card";
import { MemberDashboardView } from "@/features/member-dashboard/components/member-dashboard-view";

export default function DashboardHomePage() {
  const session = getMockSession();
  if (!session?.user) return null;
  const { user } = session;
  const role = user.role;

  if (role === "member") {
    return <MemberDashboardView user={user} />;
  }

  const cards = dashboardCardsByRole[role] ?? dashboardCardsByRole.member;
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Inicio"
        subtitle="Resumen de tu actividad y métricas principales"
      />
      <section
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        aria-label="Tarjetas de resumen"
      >
        {cards.map((card) => (
          <StatCard
            key={card.id}
            id={card.id}
            title={card.title}
            value={card.value}
            subtitle={card.subtitle}
            trend={card.trend}
          />
        ))}
      </section>
      <section className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground">
          Actividad reciente
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Aquí se mostrará la actividad reciente según tu rol.
        </p>
        <div className="mt-4 rounded-md border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
          Sin actividad reciente
        </div>
      </section>
    </div>
  );
}
