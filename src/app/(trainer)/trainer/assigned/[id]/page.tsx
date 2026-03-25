import { TrainerAssignedDetailClient } from "@/features/workouts-trainer/components/trainer-assigned-detail-client";

export default async function TrainerAssignedDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <TrainerAssignedDetailClient assignmentId={id} />;
}
