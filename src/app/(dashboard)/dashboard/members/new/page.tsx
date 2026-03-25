import Link from "next/link";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { MemberFormWrapper } from "@/features/members/components/member-form-wrapper";

export default function NewMemberPage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Nuevo miembro"
        subtitle="Alta de un nuevo miembro en el gimnasio"
      >
        <Button asChild variant="outline" size="sm">
          <Link href="/dashboard/members">← Volver a miembros</Link>
        </Button>
      </DashboardPageHeader>
      <MemberFormWrapper mode="create" />
    </div>
  );
}
