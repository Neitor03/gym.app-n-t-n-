"use client";

import { useState, useEffect } from "react";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { AssignedPlansList } from "./assigned-plans-list";
import { getAssignedPlansByTrainer, getTemplateById } from "@/lib/mock-db";
import { fetchMemberById } from "@/features/members/data/mock-members";
import { MOCK_USERS } from "@/lib/auth-client";
import type { AssignedWorkoutPlan } from "@/types/workout";

export function TrainerAssignedPageClient({ trainerId }: { trainerId: string }) {
  const [assigned, setAssigned] = useState<AssignedWorkoutPlan[]>([]);
  const [memberNames, setMemberNames] = useState<Record<string, string>>({});

  useEffect(() => {
    const plans = getAssignedPlansByTrainer(trainerId);
    setAssigned(plans);
    const ids = [...new Set(plans.map((a) => a.memberId))];
    const names: Record<string, string> = {};
    ids.forEach((id) => {
      if (id === MOCK_USERS.member.id) names[id] = MOCK_USERS.member.name;
      else names[id] = id;
    });
    const otherIds = ids.filter((id) => id !== MOCK_USERS.member.id);
    Promise.all(otherIds.map((id) => fetchMemberById(id))).then((members) => {
      otherIds.forEach((id, i) => {
        const m = members[i];
        if (m) names[id] = `${m.firstName} ${m.lastName}`;
      });
      setMemberNames(names);
    });
  }, [trainerId]);

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Planes asignados"
        subtitle="Planes de entrenamiento que has asignado a alumnos"
      />
      <AssignedPlansList
        assigned={assigned}
        memberNames={memberNames}
        basePath="/trainer/assigned"
      />
    </div>
  );
}
