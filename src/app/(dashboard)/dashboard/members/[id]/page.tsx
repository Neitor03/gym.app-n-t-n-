import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { MemberProfileView } from "@/features/members/components/member-profile-view";
import { fetchMemberById } from "@/features/members/data/mock-members";

interface MemberProfilePageProps {
  params: Promise<{ id: string }>;
}

export default async function MemberProfilePage({ params }: MemberProfilePageProps) {
  const { id } = await params;
  const member = await fetchMemberById(id);
  if (!member) notFound();

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title={`${member.firstName} ${member.lastName}`}
        subtitle="Perfil del miembro"
      >
        <Button asChild variant="outline" size="sm">
          <Link href="/dashboard/members">← Volver a miembros</Link>
        </Button>
      </DashboardPageHeader>
      <MemberProfileView member={member} />
    </div>
  );
}
