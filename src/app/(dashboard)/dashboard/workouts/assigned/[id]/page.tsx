import { DashboardAssignedDetailClient } from "@/features/workouts-trainer/components/dashboard-assigned-detail-client";

export default function AssignedPlanDetailPage({ params }: { params: { id: string } }) {
  return <DashboardAssignedDetailClient assignmentId={params.id} />;
}
