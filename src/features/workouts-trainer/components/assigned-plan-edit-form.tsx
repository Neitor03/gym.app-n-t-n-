"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { saveAssignedPlanContent } from "@/lib/mock-db";
import type { AssignedWorkoutPlan, AssignedPlanContent, AssignedPlanDay } from "@/types/workout";

export type AssignedPlanFormContext = "dashboard" | "trainer";

const DAY_OPTIONS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

export function AssignedPlanEditForm({
  assignment,
  context = "dashboard",
}: {
  assignment: AssignedWorkoutPlan;
  context?: AssignedPlanFormContext;
}) {
  const [plan, setPlan] = useState<AssignedPlanContent>(JSON.parse(JSON.stringify(assignment.plan)));

  function updateDay(dayIndex: number, upd: Partial<AssignedPlanDay>) {
    setPlan((p) => ({
      ...p,
      week: p.week.map((d, i) => (i === dayIndex ? { ...d, ...upd } : d)),
    }));
  }

  function updateExercise(
    dayIndex: number,
    exIndex: number,
    upd: Partial<{ name: string; sets: number; reps: string; status: "done" | "pending" }>
  ) {
    setPlan((p) => ({
      ...p,
      week: p.week.map((d, i) =>
        i === dayIndex
          ? {
              ...d,
              exercises: d.exercises.map((e, ei) => (ei === exIndex ? { ...e, ...upd } : e)),
            }
          : d
      ),
    }));
  }

  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const updated = saveAssignedPlanContent(assignment.id, plan);
    if (updated) {
      if (context === "trainer") router.push(`/trainer/assigned/${assignment.id}`);
      else router.push(`/dashboard/workouts/assigned/${assignment.id}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Datos del plan (solo este miembro)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="planName">Nombre del plan</Label>
            <Input
              id="planName"
              value={plan.planName}
              onChange={(e) => setPlan((p) => ({ ...p, planName: e.target.value }))}
            />
          </div>
          <div>
            <Label htmlFor="goal">Objetivo</Label>
            <Input
              id="goal"
              value={plan.goal}
              onChange={(e) => setPlan((p) => ({ ...p, goal: e.target.value }))}
            />
          </div>
          <p className="text-sm text-muted-foreground">
            Los cambios solo afectan a este miembro. La plantilla original no se modifica.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Semana (personaliza ejercicios para este miembro)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {plan.week.map((day, dayIndex) => (
            <div key={dayIndex} className="rounded-md border border-border p-3 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={day.day}
                  onChange={(e) => updateDay(dayIndex, { day: e.target.value })}
                  className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                >
                  {DAY_OPTIONS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <Input
                  placeholder="Foco"
                  value={day.focus}
                  onChange={(e) => updateDay(dayIndex, { focus: e.target.value })}
                  className="max-w-[200px]"
                />
              </div>
              <ul className="space-y-2 pl-2">
                {day.exercises.map((ex, exIndex) => (
                  <li key={exIndex} className="flex flex-wrap items-center gap-2 text-sm">
                    <Input
                      value={ex.name}
                      onChange={(e) => updateExercise(dayIndex, exIndex, { name: e.target.value })}
                      className="w-[180px]"
                    />
                    <Input
                      type="number"
                      min={1}
                      value={ex.sets}
                      onChange={(e) =>
                        updateExercise(dayIndex, exIndex, { sets: Number(e.target.value) || 1 })
                      }
                      className="w-14"
                    />
                    <Input
                      value={ex.reps}
                      onChange={(e) => updateExercise(dayIndex, exIndex, { reps: e.target.value })}
                      className="w-16"
                    />
                    <Button
                      type="button"
                      variant={ex.status === "done" ? "default" : "secondary"}
                      size="sm"
                      onClick={() =>
                        updateExercise(dayIndex, exIndex, {
                          status: ex.status === "done" ? "pending" : "done",
                        })
                      }
                    >
                      {ex.status === "done" ? "LISTO" : "PENDIENTE"}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </CardContent>
      </Card>

      <Button type="submit">Guardar cambios (solo este plan)</Button>
    </form>
  );
}
