import { getMockSession } from "@/lib/auth-server";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RoleBadge } from "@/components/shared/role-badge";

export default function TrainerProfilePage() {
  const session = getMockSession();
  const user = session?.user;

  if (!user) return null;

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Perfil"
        subtitle="Tu información de entrenador"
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
    </div>
  );
}
