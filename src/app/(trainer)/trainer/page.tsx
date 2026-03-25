import { getMockSession } from "@/lib/auth-server";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { StatCard } from "@/components/shared/stat-card";

export default function TrainerHomePage() {
  const session = getMockSession();
  const name = session?.user?.name?.split(" ")[0] ?? "Entrenador";

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title={`Hola, ${name}`}
        subtitle="Resumen de tu área de entrenador"
      />
      <section
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        aria-label="Resumen"
      >
        <StatCard
          id="students"
          title="Alumnos asignados"
          value="—"
          subtitle="Total de alumnos que tienes asignados"
        />
        <StatCard
          id="templates"
          title="Plantillas"
          value="—"
          subtitle="Plantillas de entrenamiento creadas"
        />
        <StatCard
          id="assigned-plans"
          title="Planes asignados activos"
          value="—"
          subtitle="Planes de entrenamiento actualmente asignados"
        />
      </section>
      <section className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground">Accesos rápidos</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Usa el menú lateral para ir a Mis plantillas, Mis alumnos o Planes asignados.
        </p>
      </section>
    </div>
  );
}
