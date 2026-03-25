import { getMockSession } from "@/lib/auth-server";
import { TrainerAssignedPageClient } from "@/features/workouts-trainer/components/trainer-assigned-page-client";

export default function TrainerAssignedPage() {
  const session = getMockSession();
  const trainerId = session?.user?.role === "trainer" ? session.user.id : "";
  return <TrainerAssignedPageClient trainerId={trainerId} />;
}
