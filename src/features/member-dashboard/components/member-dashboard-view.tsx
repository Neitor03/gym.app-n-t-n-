import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import {
  mockMemberWorkout,
  mockMemberMembership,
  mockMemberPayment,
  mockMemberProgress,
  mockMemberNextClass,
} from "../data/mock-member-summary";
import type { User } from "@/types/user";

interface MemberDashboardViewProps {
  user: User;
}

export function MemberDashboardView({ user }: MemberDashboardViewProps) {
  const firstName = user?.name?.split(" ")?.[0] ?? user?.name ?? "Usuario";

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title={`Hola, ${firstName}`}
        subtitle="Tu resumen y actividad en el gimnasio"
      />

      {/* Welcome / Resumen rápido */}
      <section className="rounded-lg border border-border bg-card p-6" aria-label="Bienvenida">
        <h2 className="text-lg font-semibold text-foreground">Mi espacio</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Aquí tienes todo lo importante de tu membresía, entrenamientos y próximas clases.
        </p>
      </section>

      {/* Tarjetas de resumen */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Resúmenes">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Entrenamiento actual</CardTitle>
            <CardDescription>Plan y próxima sesión</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            <p className="font-medium text-foreground">{mockMemberWorkout.planName}</p>
            <p className="text-sm text-muted-foreground">{mockMemberWorkout.nextSession}</p>
            <p className="text-sm text-muted-foreground">
              {mockMemberWorkout.completedThisWeek} sesiones esta semana · {mockMemberWorkout.totalSessions} totales
            </p>
            <Link href="/dashboard/workouts" className="inline-block pt-2">
              <Button variant="outline" size="sm">Ver mi plan</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Membresía</CardTitle>
            <CardDescription>Estado y vigencia</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            <p className="font-medium text-foreground">{mockMemberMembership.planName}</p>
            <Badge variant={mockMemberMembership.status === "active" ? "default" : "secondary"}>
              {mockMemberMembership.status === "active" ? "Activa" : mockMemberMembership.status}
            </Badge>
            <p className="text-sm text-muted-foreground">Válida hasta {mockMemberMembership.validUntil}</p>
            <Link href="/dashboard/memberships" className="inline-block pt-2">
              <Button variant="outline" size="sm">Ver detalles</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Pagos</CardTitle>
            <CardDescription>Último pago y próximo</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            <p className="text-sm text-muted-foreground">Último: {mockMemberPayment.lastPayment} · {mockMemberPayment.amount}</p>
            <p className="text-sm text-muted-foreground">Próximo: {mockMemberPayment.nextDue}</p>
            <Link href="/dashboard/payments" className="inline-block pt-2">
              <Button variant="outline" size="sm">Ver pagos</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Progreso</CardTitle>
            <CardDescription>Objetivo actual</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            <p className="font-medium text-foreground">{mockMemberProgress.goal}</p>
            <p className="text-sm text-muted-foreground">{mockMemberProgress.current} {mockMemberProgress.unit}</p>
            <Link href="/dashboard/progress" className="inline-block pt-2">
              <Button variant="outline" size="sm">Ver progreso</Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Próxima clase */}
      <section>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Próxima clase</CardTitle>
            <CardDescription>Tu siguiente clase programada</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-medium text-foreground">{mockMemberNextClass.nextClass}</p>
            <p className="text-sm text-muted-foreground">{mockMemberNextClass.time} · {mockMemberNextClass.name}</p>
            <Link href="/dashboard/classes" className="inline-block pt-2">
              <Button variant="outline" size="sm">Ver horarios</Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Perfil */}
      <section>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Perfil</CardTitle>
            <CardDescription>Tu información personal</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{user?.name ?? "—"} · {user?.email ?? "—"}</p>
            <Link href="/dashboard/profile" className="inline-block pt-2">
              <Button variant="outline" size="sm">Ver y editar perfil</Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
