import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MembershipStatusBadge } from "@/features/members/components/membership-status-badge";
import { AttendanceSummarySection } from "@/features/members/components/attendance-summary-section";
import { PaymentSummarySection } from "@/features/members/components/payment-summary-section";
import type { MemberWithDetails } from "@/types/member";

function formatDate(value: string | undefined): string {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

interface MemberProfileViewProps {
  member: MemberWithDetails;
}

export function MemberProfileView({ member }: MemberProfileViewProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle className="text-2xl">
              {member.firstName} {member.lastName}
            </CardTitle>
            <p className="mt-1 text-muted-foreground">{member.email}</p>
            {member.phone && (
              <p className="mt-1 text-sm text-muted-foreground">{member.phone}</p>
            )}
            <div className="mt-3">
              <MembershipStatusBadge status={member.membershipStatus} />
            </div>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href={`/dashboard/members/${member.id}/edit`}>Editar perfil</Link>
          </Button>
        </CardHeader>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Membresía</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              <span className="text-muted-foreground">Plan:</span>{" "}
              {member.membershipPlanName ?? "—"}
            </p>
            <p>
              <span className="text-muted-foreground">Alta:</span>{" "}
              {formatDate(member.joinedAt)}
            </p>
            <p>
              <span className="text-muted-foreground">Fin:</span>{" "}
              {formatDate(member.membershipEndsAt)}
            </p>
          </CardContent>
        </Card>
        {member.dateOfBirth && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Datos personales</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <p>
                <span className="text-muted-foreground">Fecha de nacimiento:</span>{" "}
                {formatDate(member.dateOfBirth)}
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {member.attendance && (
        <AttendanceSummarySection data={member.attendance} />
      )}

      {member.payment && (
        <PaymentSummarySection data={member.payment} />
      )}
    </div>
  );
}
