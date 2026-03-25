import Link from "next/link";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export default function MemberNotFound() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader title="Miembro no encontrado" subtitle="" />
      <EmptyState
        title="No se encontró el miembro"
        description="El enlace puede ser incorrecto o el miembro ya no existe."
      >
        <Button asChild>
          <Link href="/dashboard/members">Ver lista de miembros</Link>
        </Button>
      </EmptyState>
    </div>
  );
}
