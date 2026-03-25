"use client";

import { useState, useCallback, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockMemberWorkoutPlan } from "../data/mock-member-data";
import { saveAssignedPlanContent, saveMemberCompletion } from "@/lib/mock-db";
import type { AssignedWorkoutPlan } from "@/types/workout";
import type { MemberWorkoutDay, MemberWorkoutExercise, MemberExerciseStatus } from "../data/mock-member-data";

/** Plan shape compatible with assigned plan or mock. */
export type MemberWorkoutPlanProp = {
  planName: string;
  goal: string;
  nextSession: string;
  completedThisWeek: number;
  totalSessions: number;
  week: MemberWorkoutDay[];
};

function getInitialExerciseState(week: MemberWorkoutDay[]): Record<string, MemberExerciseStatus> {
  const state: Record<string, MemberExerciseStatus> = {};
  week.forEach((day) => {
    day.exercises.forEach((ex) => {
      state[`${day.day}-${ex.name}`] = ex.status;
    });
  });
  return state;
}

function ExerciseRow({
  dayKey,
  exercise,
  status,
  onToggle,
}: {
  dayKey: string;
  exercise: MemberWorkoutExercise;
  status: MemberExerciseStatus;
  onToggle: () => void;
}) {
  const isDone = status === "done";
  return (
    <li className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border/60 bg-background px-3 py-2 text-sm">
      <div className="flex flex-col">
        <span className="font-medium text-foreground">{exercise.name}</span>
        <span className="text-xs text-muted-foreground">
          {exercise.sets} series · {exercise.reps} reps
        </span>
      </div>
      <Button
        type="button"
        variant={isDone ? "default" : "secondary"}
        size="sm"
        className="min-w-[90px] text-[11px]"
        onClick={onToggle}
        aria-pressed={isDone}
        aria-label={isDone ? "Marcar como pendiente" : "Marcar como listo"}
      >
        {isDone ? "LISTO" : "PENDIENTE"}
      </Button>
    </li>
  );
}

function DayProgress({ completed, total }: { completed: number; total: number }) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-muted-foreground">
        {completed} de {total} ejercicios
      </span>
      <div className="h-1.5 flex-1 max-w-[120px] rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-[width]"
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={completed}
          aria-valuemin={0}
          aria-valuemax={total}
        />
      </div>
    </div>
  );
}

export function MemberWorkoutsView({
  assignment,
  memberId,
  fallbackCompletion,
}: {
  assignment: AssignedWorkoutPlan | null;
  memberId: string;
  fallbackCompletion?: Record<string, "done" | "pending">;
}) {
  const plan: MemberWorkoutPlanProp = assignment
    ? assignment.plan
    : mockMemberWorkoutPlan;
  const [exerciseStatus, setExerciseStatus] = useState<Record<string, MemberExerciseStatus>>(() => {
    if (assignment) return getInitialExerciseState(assignment.plan.week);
    if (fallbackCompletion && Object.keys(fallbackCompletion).length > 0) return fallbackCompletion as Record<string, MemberExerciseStatus>;
    return getInitialExerciseState(mockMemberWorkoutPlan.week);
  });

  const hasFallbackData = !assignment && fallbackCompletion != null && Object.keys(fallbackCompletion).length > 0;
  useEffect(() => {
    if (assignment) {
      setExerciseStatus(getInitialExerciseState(assignment.plan.week));
    } else if (hasFallbackData) {
      setExerciseStatus(fallbackCompletion as Record<string, MemberExerciseStatus>);
    }
  }, [assignment?.id, hasFallbackData]);

  const toggleExercise = useCallback(
    (day: string, name: string) => {
      const key = `${day}-${name}`;
      const nextStatus: MemberExerciseStatus = exerciseStatus[key] === "done" ? "pending" : "done";

      if (assignment) {
        const nextExerciseStatus = { ...exerciseStatus, [key]: nextStatus };
        setExerciseStatus(nextExerciseStatus);
        const newWeek = plan.week.map((d) => ({
          ...d,
          exercises: d.exercises.map((ex) => ({
            ...ex,
            status: nextExerciseStatus[`${d.day}-${ex.name}`] ?? ex.status,
          })),
        }));
        const completedThisWeek = newWeek.reduce(
          (acc, d) => acc + d.exercises.filter((e) => e.status === "done").length,
          0
        );
        saveAssignedPlanContent(assignment.id, {
          ...assignment.plan,
          week: newWeek,
          completedThisWeek,
        });
      } else {
        setExerciseStatus((prev) => {
          const next = { ...prev, [key]: nextStatus };
          if (memberId) saveMemberCompletion(memberId, next);
          return next;
        });
      }
    },
    [assignment, memberId, plan.week, exerciseStatus]
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Mi plan de la semana</CardTitle>
          <CardDescription>Plan fuerza 3 días, pensado para seguir en sala</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="font-medium text-foreground">{plan.planName}</p>
          <p className="text-sm text-muted-foreground">Objetivo: {plan.goal}</p>
          <p className="text-xs text-muted-foreground">
            Siguiente sesión: {plan.nextSession} · {plan.completedThisWeek} de {plan.totalSessions} sesiones esta semana
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Semana de entrenamiento</CardTitle>
          <CardDescription>Pulsa en cada ejercicio para marcar LISTO o PENDIENTE durante la sesión</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {plan.week.map((day) => {
            const exercises = day.exercises;
            const completed = exercises.filter((ex) => exerciseStatus[`${day.day}-${ex.name}`] === "done").length;
            const total = exercises.length;
            return (
              <section
                key={day.day}
                className="space-y-3 rounded-md border border-border bg-card/60 p-3"
                aria-label={`Entrenamiento ${day.day}`}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{day.day}</p>
                    <p className="text-sm text-muted-foreground">{day.focus}</p>
                  </div>
                  <DayProgress completed={completed} total={total} />
                </div>
                <ul className="space-y-2">
                  {exercises.map((ex) => (
                    <ExerciseRow
                      key={ex.name}
                      dayKey={day.day}
                      exercise={ex}
                      status={exerciseStatus[`${day.day}-${ex.name}`] ?? ex.status}
                      onToggle={() => toggleExercise(day.day, ex.name)}
                    />
                  ))}
                </ul>
              </section>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
