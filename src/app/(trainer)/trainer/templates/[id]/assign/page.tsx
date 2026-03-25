import { getMockSession } from "@/lib/auth-server";
import { getMembersByTrainer } from "@/features/members/data/mock-members";
import { TrainerAssignPageClient } from "@/features/workouts-trainer/components/trainer-assign-page-client";

export default async function AssignTemplatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = getMockSession();
  const trainerId = session?.user?.role === "trainer" ? session.user.id : "";
  const { id } = await params;
  const trainerMembers = getMembersByTrainer(trainerId);
  const members = trainerMembers.map((m) => ({
    id: m.id,
    label: `${m.firstName} ${m.lastName} (${m.email})`,
  }));

  return (
    <TrainerAssignPageClient
      templateId={id}
      members={members}
      trainerId={trainerId}
    />
  );
}
