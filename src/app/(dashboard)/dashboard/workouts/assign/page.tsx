import { DashboardAssignPageClient } from "@/features/workouts-trainer/components/dashboard-assign-page-client";
import { fetchMembersList } from "@/features/members/data/mock-members";
import { MOCK_USERS } from "@/lib/auth-client";

export default async function AssignTemplatePage() {
  const membersRes = await fetchMembersList({ pageSize: 100 });
  const fromList = membersRes.items.map((m) => ({
    id: m.id,
    label: `${m.firstName} ${m.lastName} (${m.email})`,
  }));
  const demoMember = MOCK_USERS.member;
  const members = [
    { id: demoMember.id, label: `${demoMember.name} (${demoMember.email})` },
    ...fromList.filter((m) => m.id !== demoMember.id),
  ];

  return <DashboardAssignPageClient members={members} />;
}
