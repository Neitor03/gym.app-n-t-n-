import Link from "next/link";
import { getMockSession } from "@/lib/auth-server";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RoleBadge } from "@/components/shared/role-badge";
import {
  mockMemberMembershipDetail,
  mockMemberPaymentDetail,
  mockMemberProgressDetail,
  mockMemberClassesDetail,
} from "@/features/member-dashboard/data/mock-member-data";

export default function ProfilePage() {
  const session = getMockSession();
  const user = session?.user;

  if (!user) return null;

  const isMember = user.role === "member";

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Perfil"
        subtitle="Tu información y preferencias"
      />

      <Card>
        <CardHeader>
          <CardTitle>Datos personales</CardTitle>
          <CardDescription>Información de tu cuenta</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Nombre</p>
            <p className="text-foreground">{user.name}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Correo</p>
            <p className="text-foreground">{user.email}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Rol</p>
            <RoleBadge role={user.role} />
          </div>
        </CardContent>
      </Card>

      {isMember && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Resumen de tu cuenta</CardTitle>
              <CardDescription>Membresía, pagos y actividad</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-md border border-border p-3">
                  <p className="text-sm font-medium text-muted-foreground">Membresía</p>
                  <p className="font-medium text-foreground">{mockMemberMembershipDetail.planName}</p>
                  <p className="text-sm text-muted-foreground">Válida hasta {mockMemberMembershipDetail.validUntil}</p>
                  <Link href="/dashboard/memberships" className="mt-2 inline-block">
                    <Button variant="outline" size="sm">Ver detalles</Button>
                  </Link>
                </div>
                <div className="rounded-md border border-border p-3">
                  <p className="text-sm font-medium text-muted-foreground">Próximo pago</p>
                  <p className="font-medium text-foreground">{mockMemberPaymentDetail.nextDue}</p>
                  <p className="text-sm text-muted-foreground">{mockMemberPaymentDetail.amount}</p>
                  <Link href="/dashboard/payments" className="mt-2 inline-block">
                    <Button variant="outline" size="sm">Ver pagos</Button>
                  </Link>
                </div>
                <div className="rounded-md border border-border p-3">
                  <p className="text-sm font-medium text-muted-foreground">Objetivo actual</p>
                  <p className="font-medium text-foreground">{mockMemberProgressDetail.goal}</p>
                  <p className="text-sm text-muted-foreground">{mockMemberProgressDetail.current} {mockMemberProgressDetail.unit}</p>
                  <Link href="/dashboard/progress" className="mt-2 inline-block">
                    <Button variant="outline" size="sm">Ver progreso</Button>
                  </Link>
                </div>
                <div className="rounded-md border border-border p-3">
                  <p className="text-sm font-medium text-muted-foreground">Próxima clase</p>
                  <p className="font-medium text-foreground">{mockMemberClassesDetail.nextClass}</p>
                  <p className="text-sm text-muted-foreground">{mockMemberClassesDetail.time} · {mockMemberClassesDetail.room}</p>
                  <Link href="/dashboard/classes" className="mt-2 inline-block">
                    <Button variant="outline" size="sm">Ver clases</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
