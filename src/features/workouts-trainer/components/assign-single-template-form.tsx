"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { assignTemplateToMember } from "@/lib/mock-db";
import type { WorkoutTemplate } from "@/types/workout";

type MemberOption = { id: string; label: string };

interface AssignSingleTemplateFormProps {
  template: WorkoutTemplate;
  members: MemberOption[];
  trainerId: string;
}

export function AssignSingleTemplateForm({ template, members, trainerId }: AssignSingleTemplateFormProps) {
  const [memberId, setMemberId] = useState("");
  const [assignedAt, setAssignedAt] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [submitting, setSubmitting] = useState(false);

  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!memberId) return;
    setSubmitting(true);
    const dateValue = assignedAt ? `${assignedAt}T12:00:00.000Z` : undefined;
    const assignment = assignTemplateToMember(memberId, template.id, dateValue, trainerId);
    setSubmitting(false);
    if (assignment) router.push("/trainer/assigned");
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-4">
      <div className="rounded-md border border-border bg-muted/30 p-3 text-sm">
        <p className="font-medium text-foreground">{template.planName}</p>
        <p className="text-muted-foreground">{template.goal || "—"}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {template.trainingDaysPerWeek} días/semana · {template.week.length} bloques
        </p>
      </div>
      <div>
        <Label htmlFor="member">Alumno</Label>
        <select
          id="member"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
          className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          required
        >
          <option value="">Selecciona un alumno</option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="assignedAt">Fecha de inicio (opcional)</Label>
        <Input
          id="assignedAt"
          type="date"
          value={assignedAt}
          onChange={(e) => setAssignedAt(e.target.value)}
          className="mt-1 max-w-[200px]"
        />
      </div>
      <p className="text-sm text-muted-foreground">
        Se creará una copia del plan para este alumno. Podrás editarla después sin modificar la plantilla original.
      </p>
      <Button type="submit" disabled={submitting}>
        {submitting ? "Asignando…" : "Asignar plan"}
      </Button>
    </form>
  );
}
