"use client";

import { useState, useEffect } from "react";
import { MemberWorkoutsView } from "./member-workouts-view";
import { getAssignedPlanForMember, getMemberCompletion } from "@/lib/mock-db";
import type { AssignedWorkoutPlan } from "@/types/workout";

export function MemberWorkoutsClient({ memberId }: { memberId: string }) {
  const [assignment, setAssignment] = useState<AssignedWorkoutPlan | null>(null);
  const [fallbackCompletion, setFallbackCompletion] = useState<Record<string, "done" | "pending"> | undefined>();

  useEffect(() => {
    const plan = getAssignedPlanForMember(memberId);
    setAssignment(plan ?? null);
    if (!plan) setFallbackCompletion(getMemberCompletion(memberId));
  }, [memberId]);

  return (
    <MemberWorkoutsView
      assignment={assignment}
      memberId={memberId}
      fallbackCompletion={fallbackCompletion}
    />
  );
}
