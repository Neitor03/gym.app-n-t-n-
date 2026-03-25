"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { AssignedPlanEditForm } from "./assigned-plan-edit-form";
import { getAssignedPlanById } from "@/lib/mock-db";
import { fetchMemberById } from "@/features/members/data/mock-members";
import { MOCK_USERS } from "@/lib/auth-client";
import type { AssignedWorkoutPlan } from "@/types/workout";

export function TrainerAssignedDetailClient({ assignmentId }: { assignmentId: string }) {
  const [assignment, setAssignment] = useState<AssignedWorkoutPlan | null | undefined>(undefined);
  const [memberName, setMemberName] = useState<string>("");

  useEffect(() => {
    const a = getAssignedPlanById(assignmentId);
    setAssignment(a ?? null);
    if (a) {
      if (a.memberId === MOCK_USERS.member.id) setMemberName(MOCK_USERS.member.name);
      else fetchMemberById(a.memberId).then((m) => setMemberName(m ? `${m.firstName} ${m.lastName}` : a.memberId));
    }
  }, [assignmentId]);

  if (assignment === undefined) return <div className="animate-pulse text-muted-foreground">Cargando…</div>;
  if (assignment === null) notFound();

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Plan asignado"
        subtitle={`${assignment.plan.planName} · ${memberName || "…"}`}
      />
      <div className="flex gap-2">
        <Link href="/trainer/assigned">
          <Button variant="outline">Volver a Planes asignados</Button>
        </Link>
      </div>
      <AssignedPlanEditForm assignment={assignment} context="trainer" />
    </div>
  );
}
