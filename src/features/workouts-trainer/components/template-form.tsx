"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { saveTemplate, updateTemplate } from "@/lib/mock-db";
import type { WorkoutTemplate, TemplateDay } from "@/types/workout";

export type TemplateFormContext = "dashboard" | "trainer";

const DAY_OPTIONS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

function emptyDay(): TemplateDay {
  return { day: "Lunes", focus: "", exercises: [{ name: "", sets: 3, reps: "10" }] };
}

export function TemplateForm({
  template,
  context = "dashboard",
}: {
  template?: WorkoutTemplate | null;
  context?: TemplateFormContext;
}) {
  const isEdit = !!template?.id;
  const [planName, setPlanName] = useState(template?.planName ?? "");
  const [goal, setGoal] = useState(template?.goal ?? "");
  const [trainingDaysPerWeek, setTrainingDaysPerWeek] = useState(template?.trainingDaysPerWeek ?? 3);
  const [week, setWeek] = useState<TemplateDay[]>(
    template?.week?.length ? JSON.parse(JSON.stringify(template.week)) : [emptyDay()]
  );

  function addDay() {
    setWeek((w) => [...w, emptyDay()]);
  }

  function removeDay(i: number) {
    setWeek((w) => w.filter((_, idx) => idx !== i));
  }

  function updateDay(i: number, upd: Partial<TemplateDay>) {
    setWeek((w) => w.map((d, idx) => (idx === i ? { ...d, ...upd } : d)));
  }

  function addExercise(dayIndex: number) {
    setWeek((w) =>
      w.map((d, idx) =>
        idx === dayIndex
          ? { ...d, exercises: [...d.exercises, { name: "", sets: 3, reps: "10" }] }
          : d
      )
    );
  }

  function removeExercise(dayIndex: number, exIndex: number) {
    setWeek((w) =>
      w.map((d, idx) =>
        idx === dayIndex
          ? { ...d, exercises: d.exercises.filter((_, ei) => ei !== exIndex) }
          : d
      )
    );
  }

  function updateExercise(dayIndex: number, exIndex: number, upd: Partial<{ name: string; sets: number; reps: string }>) {
    setWeek((w) =>
      w.map((d, idx) =>
        idx === dayIndex
          ? {
              ...d,
              exercises: d.exercises.map((e, ei) => (ei === exIndex ? { ...e, ...upd } : e)),
            }
          : d
      )
    );
  }

  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      planName: planName.trim() || "Sin nombre",
      goal: goal.trim() || "",
      trainingDaysPerWeek,
      week: week.map((d) => ({
        day: d.day,
        focus: d.focus.trim() || d.day,
        exercises: d.exercises.filter((ex) => ex.name.trim()).map((ex) => ({
          name: ex.name.trim(),
          sets: ex.sets || 3,
          reps: ex.reps || "10",
          restSeconds: ex.restSeconds,
        })),
      })),
    };
    if (isEdit && template) {
      const updated = updateTemplate(template.id, payload);
      if (updated && context === "trainer") router.push("/trainer/templates");
      else if (updated) router.push("/dashboard/workouts/templates");
    } else {
      const tpl = saveTemplate(payload);
      if (context === "trainer") router.push(`/trainer/templates/${tpl.id}/edit`);
      else router.push(`/dashboard/workouts/templates/${tpl.id}/edit`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Datos del plan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="planName">Nombre del plan</Label>
            <Input
              id="planName"
              value={planName}
              onChange={(e) => setPlanName(e.target.value)}
              placeholder="Ej. Plan fuerza 3 días"
            />
          </div>
          <div>
            <Label htmlFor="goal">Objetivo</Label>
            <Input
              id="goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Ej. Aumentar fuerza"
            />
          </div>
          <div>
            <Label htmlFor="days">Días de entrenamiento por semana</Label>
            <Input
              id="days"
              type="number"
              min={1}
              max={7}
              value={trainingDaysPerWeek}
              onChange={(e) => setTrainingDaysPerWeek(Number(e.target.value) || 1)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Semana tipo</CardTitle>
          <Button type="button" variant="outline" size="sm" onClick={addDay}>
            Añadir día
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {week.map((day, dayIndex) => (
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
                  placeholder="Foco (ej. Pecho + bíceps)"
                  value={day.focus}
                  onChange={(e) => updateDay(dayIndex, { focus: e.target.value })}
                  className="max-w-[200px]"
                />
                {week.length > 1 && (
                  <Button type="button" variant="ghost" size="sm" onClick={() => removeDay(dayIndex)}>
                    Quitar día
                  </Button>
                )}
              </div>
              <ul className="space-y-2 pl-2">
                {day.exercises.map((ex, exIndex) => (
                  <li key={exIndex} className="flex flex-wrap items-center gap-2 text-sm">
                    <Input
                      placeholder="Ejercicio"
                      value={ex.name}
                      onChange={(e) => updateExercise(dayIndex, exIndex, { name: e.target.value })}
                      className="w-[180px]"
                    />
                    <Input
                      type="number"
                      min={1}
                      value={ex.sets}
                      onChange={(e) => updateExercise(dayIndex, exIndex, { sets: Number(e.target.value) || 1 })}
                      className="w-14"
                    />
                    <span className="text-muted-foreground">series</span>
                    <Input
                      placeholder="reps"
                      value={ex.reps}
                      onChange={(e) => updateExercise(dayIndex, exIndex, { reps: e.target.value })}
                      className="w-16"
                    />
                    {day.exercises.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeExercise(dayIndex, exIndex)}
                      >
                        Quitar
                      </Button>
                    )}
                  </li>
                ))}
                <li>
                  <Button type="button" variant="outline" size="sm" onClick={() => addExercise(dayIndex)}>
                    + Ejercicio
                  </Button>
                </li>
              </ul>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button type="submit">{isEdit ? "Guardar plantilla" : "Crear plantilla"}</Button>
      </div>
    </form>
  );
}
