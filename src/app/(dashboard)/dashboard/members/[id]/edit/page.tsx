import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { MemberFormWrapper } from "@/features/members/components/member-form-wrapper";
import { fetchMemberById } from "@/features/members/data/mock-members";

interface MemberEditPageProps {
  params: Promise<{ id: string }>;
}

export default async function MemberEditPage({ params }: MemberEditPageProps) {
  const { id } = await params;
  const member = await fetchMemberById(id);
  if (!member) notFound();

  const memberBasic = {
    id: member.id,
    email: member.email,
    firstName: member.firstName,
    lastName: member.lastName,
    phone: member.phone,
    dateOfBirth: member.dateOfBirth,
    joinedAt: member.joinedAt,
    membershipStatus: member.membershipStatus,
    membershipPlanName: member.membershipPlanName,
    membershipEndsAt: member.membershipEndsAt,
  };

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Editar miembro"
        subtitle={`${member.firstName} ${member.lastName}`}
      >
        <Button asChild variant="outline" size="sm">
          <Link href={`/dashboard/members/${id}`}>← Volver al perfil</Link>
        </Button>
      </DashboardPageHeader>
      <MemberFormWrapper mode="edit" member={memberBasic} />
    </div>
  );
}
