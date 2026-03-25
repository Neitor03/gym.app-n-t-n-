"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { AssignedPlansList } from "./assigned-plans-list";
import { getAssignedPlans } from "@/lib/mock-db";
import { fetchMemberById } from "@/features/members/data/mock-members";
import { MOCK_USERS } from "@/lib/auth-client";
import type { AssignedWorkoutPlan } from "@/types/workout";

export function DashboardAssignedPageClient() {
  const [assigned, setAssigned] = useState<AssignedWorkoutPlan[]>([]);
  const [memberNames, setMemberNames] = useState<Record<string, string>>({});

  useEffect(() => {
    const plans = getAssignedPlans();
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
  }, []);

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Planes asignados"
        subtitle="Planes asignados a miembros. Editar no modifica la plantilla original."
      />
      <div className="flex gap-2">
        <Link href="/dashboard/workouts">
          <Button variant="outline">Volver a entrenamientos</Button>
        </Link>
        <Link href="/dashboard/workouts/assign">
          <Button>Asignar a miembro</Button>
        </Link>
      </div>
      <AssignedPlansList assigned={assigned} memberNames={memberNames} />
    </div>
  );
}
