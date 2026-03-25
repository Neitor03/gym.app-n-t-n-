import { getMockSession } from "@/lib/auth-server";
import { TrainerStudentsPageClient } from "@/features/workouts-trainer/components/trainer-students-page-client";

export default function TrainerStudentsPage() {
  const session = getMockSession();
  const trainerId = session?.user?.role === "trainer" ? session.user.id : "";
  return <TrainerStudentsPageClient trainerId={trainerId} />;
}
