"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getMembersByTrainer } from "@/features/members/data/mock-members";
import { getAssignedPlanForMember } from "@/lib/mock-db";
import type { Member } from "@/types/member";

export function TrainerStudentsPageClient({ trainerId }: { trainerId: string }) {
  const [members, setMembers] = useState<Member[]>([]);

  useEffect(() => {
    setMembers(getMembersByTrainer(trainerId));
  }, [trainerId]);

  if (members.length === 0) {
    return (
      <div className="space-y-6">
        <DashboardPageHeader title="Mis alumnos" subtitle="Alumnos que tienes asignados" />
        <div className="rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
          No tienes alumnos asignados.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DashboardPageHeader title="Mis alumnos" subtitle="Alumnos que tienes asignados" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((m) => {
          const assignedPlan = getAssignedPlanForMember(m.id);
          return (
            <li key={m.id}>
              <Card className="flex h-full flex-col">
                <CardHeader className="flex flex-row items-start justify-between space-y-0 py-3">
                  <CardTitle className="text-base">
                    {m.firstName} {m.lastName}
                  </CardTitle>
                  <Badge variant={m.membershipStatus === "active" ? "default" : "secondary"} className="shrink-0">
                    {m.membershipStatus === "active" ? "Activo" : m.membershipStatus}
                  </Badge>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-2 py-0 pb-4 text-sm">
                  <p className="text-muted-foreground">{m.email}</p>
                  <p className="text-xs text-muted-foreground">
                    Plan actual: {assignedPlan ? assignedPlan.plan.planName : "Ninguno"}
                  </p>
                  {assignedPlan && (
                    <Link href={`/trainer/assigned/${assignedPlan.id}`} className="mt-auto pt-2">
                      <Button variant="outline" size="sm">Ver / Editar plan</Button>
                    </Link>
                  )}
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
